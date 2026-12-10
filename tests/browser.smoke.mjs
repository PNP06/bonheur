// Parcours de non-régression exécuté sur Chromium dans la CI de pull request.
// Vérifie un vrai navigateur, pas uniquement le moteur Node.js.
import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { serialize } from '../app/resume.js';
import { emptyState } from '../app/engine.js';

const root = resolve('site');
const cfg = JSON.parse(readFileSync('app/data/questionnaire.json', 'utf8'));
const mime = { '.html': 'text/html; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png', '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8' };
const server = createServer((req, res) => {
  const part = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const target = resolve(root, '.' + (part === '/' ? '/index.html' : part));
  if (!target.startsWith(root + sep) || !existsSync(target)) {
    res.writeHead(404); res.end('Not found'); return;
  }
  res.setHeader('content-type', mime[extname(target)] || 'application/octet-stream');
  res.end(readFileSync(target));
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const port = server.address().port;
const base = 'http://127.0.0.1:' + port;
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const failures = [];
try {
  for (const width of [390, 1280]) {
    const context = await browser.newContext({ viewport: { width, height: 850 }, reducedMotion: width === 390 ? 'reduce' : 'no-preference' });
    const page = await context.newPage();
    page.on('pageerror', (err) => failures.push(width + ': ' + err.message));
    await page.goto(base, { waitUntil: 'load' });
    const welcome = page.locator('dialog[open] [data-close]').first();
    if (await welcome.count()) await welcome.click();
    await page.evaluate(() => {
      localStorage.setItem('bonheur-questionnaire-v3', JSON.stringify({
        // Une réponse dans un autre domaine autorise la reprise sans préremplir le sommeil.
        answers: { relations: [2, null, null, null, null] }, skipped: {},
      }));
    });
    // Le changement de fragment seul ne relit pas localStorage : recharger le document.
    await page.reload({ waitUntil: 'load' });
    await page.goto(base + '/#questionnaire/1');
    await page.locator('#begin').click({ timeout: 8000 });
    await page.locator('button[data-a="3"]').click();
    if (width === 390) {
      await page.waitForTimeout(450);
      assert.equal(await page.locator('button[data-a="3"]').getAttribute('aria-checked'), 'true');
      await page.locator('#skip').click();
    }
    await page.locator('#q-label').filter({ hasText: /heure de réveil/i }).waitFor();
    const answers = await page.evaluate(() => JSON.parse(localStorage.getItem('bonheur-questionnaire-v3')).answers.sommeil);
    assert.equal(answers[0], 3, 'réponse gardée automatiquement');
    assert.match(await page.locator('#q-label').innerText(), /heure de réveil/i);
    await page.close();
    const back = await context.newPage();
    back.on('pageerror', (err) => failures.push(width + ' reprise: ' + err.message));
    await back.goto(base, { waitUntil: 'load' });
    assert.match(back.url(), /#questionnaire\/1$/, 'reprise à la même partie');
    assert.match(await back.locator('#q-label').innerText(), /heure de réveil/i, 'reprise à la même question');
    await context.close();
  }

  // Petit téléphone (320 px) : pas de défilement horizontal, menu du haut entièrement visible.
  {
    // Comme un vrai téléphone : barres de défilement superposées (sinon certains Chromium sans écran retirent 15 px).
    const small = await browser.newContext({ viewport: { width: 320, height: 700 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
    const p = await small.newPage();
    p.on('pageerror', (err) => failures.push('320: ' + err.message));
    for (const h of ['#', '#comprendre', '#comprendre/definir', '#comprendre/garder', '#questionnaire', '#methode', '#art/adulte', '#exemple']) {
      await p.goto(base + '/' + h, { waitUntil: 'load' });
      // Mesurer avec les polices du site, pas la police de secours (plus large) affichée pendant leur chargement.
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(150);
      const r = await p.evaluate(() => {
        const nav = document.querySelector('.site-nav');
        return { over: document.documentElement.scrollWidth - document.documentElement.clientWidth, navOver: nav ? nav.scrollWidth - nav.clientWidth : 0, sizes: nav ? `nav ${nav.scrollWidth}/${nav.clientWidth}, page ${document.documentElement.clientWidth}` : '' };
      });
      assert.equal(r.over, 0, '320 px : débordement horizontal sur ' + h);
      assert.ok(r.navOver <= 1, '320 px : menu du haut coupé sur ' + h + ' (' + r.sizes + ')');
    }
    await small.close();
  }

  const routing = await browser.newContext();
  for (const hash of ['#comprendre/%', '#/lire/%']) {
    const navigation = await routing.newPage();
    navigation.on('pageerror', (err) => failures.push('navigation : ' + err.message));
    await navigation.goto(base + '/' + hash, { waitUntil: 'load' });
    assert.match(await navigation.title(), /^Les racines · Bonheur$/, 'la page reste accessible avec un fragment incomplet');
    await navigation.close();
  }
  await routing.close();

  const context = await browser.newContext({ viewport: { width: 390, height: 850 } });
  const page = await context.newPage();
  page.on('pageerror', (err) => failures.push('import: ' + err.message));
  await page.goto(base, { waitUntil: 'load' });
  await page.locator('#welcome-resume').click();
  const file = serialize(cfg, emptyState(cfg), 0, new Date(), '10000000', {
    encours: { definir: { ev: [['a', 0, 1]], step: 1 } }, qz: null,
  });
  await page.locator('#resume-file').setInputFiles({
    name: 'bonheur-reponses-test.txt', mimeType: 'text/plain', buffer: Buffer.from(file),
  });
  await page.waitForTimeout(250);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('bonheur-comprendre-v1')));
  assert.deepEqual(saved.encours.definir, { ev: [['a', 0, 1]], step: 1 });
  assert.ok(saved.done.includes('definir'));

  await page.goto(base + '/#methode');
  await page.locator('#skip-main').press('Enter');
  assert.ok(await page.evaluate(() => document.activeElement.matches('h1, h2')), 'le lien d’évitement place le focus sur le contenu');
  await page.evaluate(() => {
    localStorage.setItem('bonheur-questionnaire-v3', '{}');
    localStorage.setItem('bonheur-lieu-v1', '{}');
    localStorage.setItem('autre-donnee', 'conserver');
  });
  page.once('dialog', async (dialog) => dialog.accept());
  await page.locator('#reset-progress').click();
  assert.deepEqual(await page.evaluate(() => Object.keys(localStorage)), ['autre-donnee']);

  const cdnRequests = [];
  await page.route('https://cdn.jsdelivr.net/**', (route) => {
    cdnRequests.push(route.request().url());
    return route.abort();
  });
  await page.goto(base + '/#lire/infographies');
  await page.locator('#load-diagrams').waitFor();
  assert.equal(cdnRequests.length, 0, 'aucune requête au CDN avant la demande');
  await page.locator('#load-diagrams').click();
  await page.getByText('Diagrammes indisponibles.', { exact: false }).waitFor();
  assert.equal(cdnRequests.length, 1);
  assert.equal(await page.locator('script[src*="mermaid"]').count(), 0, 'un chargement en échec ne reste pas dans la page');
  await context.close();
  assert.deepEqual(failures, [], 'aucune erreur JS dans les parcours navigateur');
  process.stdout.write('PASS navigateur Chromium : mobile, desktop, reprise, import\n');
} finally {
  await browser.close();
  await new Promise((ok) => server.close(ok));
}
