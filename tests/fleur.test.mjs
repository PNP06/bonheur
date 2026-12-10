// La fleur (app/fleur.js), l'exemple de Camille (app/exemple.js) et le rapport « votre fleur en une page ».
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fleurSVG, petalsOf, FLEUR_NOMS } from '../app/fleur.js';
import { CAMILLE, camilleState } from '../app/exemple.js';
import { summaries, priorities, actionPlan, domainScore, emptyState } from '../app/engine.js';
import { reportHTML } from '../app/report.js';

const cfg = JSON.parse(readFileSync(new URL('../app/data/questionnaire.json', import.meta.url), 'utf8'));

test('la fleur a un pétale et un nom par domaine, et un pétale vide pour un domaine sans réponse', () => {
  for (const d of cfg.domains) assert.ok(FLEUR_NOMS[d.id], d.id);
  const svg = fleurSVG(petalsOf(summaries(cfg, camilleState(cfg))), { center: 'Camille' });
  assert.equal((svg.match(/class="fl-petal/g) || []).length, cfg.domains.length);
  assert.equal((svg.match(/class="fl-p lv-/g) || []).length, cfg.domains.length);
  const empty = fleurSVG(cfg.domains.map((d) => ({ id: d.id, score: null, lvl: 'na' })));
  assert.equal((empty.match(/class="fl-p /g) || []).length, 0);
  assert.ok(!/NaN|undefined/.test(svg));
});

test('les réponses inventées de Camille donnent exactement ses moyennes et son plan', () => {
  const st = camilleState(cfg);
  for (const d of cfg.domains) assert.ok(Math.abs(domainScore(st, d).score - CAMILLE[d.id]) < 1e-9, d.id);
  assert.deepEqual(priorities(cfg, st).map((d) => d.id), ['sommeil', 'numerique', 'activite']);
  assert.equal(actionPlan(cfg, st).length, 4);
});

test('le rapport commence par la fleur en une page et ses questions à emporter', () => {
  for (const d of cfg.domains) assert.ok(d.ask && d.ask.endsWith('?'), `question à emporter : ${d.id}`);
  const html = reportHTML(cfg, camilleState(cfg), { date: '', who: '' }, { example: true });
  assert.ok(html.indexOf('class="fleur') < html.indexOf('id="plan"'));
  assert.match(html, /La fleur de Camille/);
  assert.match(html, /Trois questions à emporter/);
  assert.ok(!/NaN|undefined/.test(html));
});

test('FL-03 : dans le rapport, un domaine complet à 2,6/4 n’apparaît pas à la fois dans Ce qui pèse et Ce qui te porte', () => {
  const st = emptyState(cfg);
  for (const d of cfg.domains) st.answers[d.id] = [4, 4, 4, 4, 4];
  st.answers.sommeil = [3, 3, 3, 2, 2]; // 2,6/4
  const html = reportHTML(cfg, st, { date: '10/12/2026', who: 'Test' });
  assert.match(html, /id="prio-sommeil"/);
  assert.doesNotMatch(html, /id="cons-sommeil"/);
});

test('cohérence du rapport : domaine facultatif ignoré, profil tout protecteur et signal rouge hors top 3', () => {
  // 1. Test complet avec domaine facultatif ignoré : pas de mention « résultats provisoires »
  const optSkipped = emptyState(cfg);
  for (const d of cfg.domains) {
    if (d.optional) optSkipped.skipped[d.id] = true;
    else optSkipped.answers[d.id] = [4, 4, 4, 4, 4];
  }
  const htmlFull = reportHTML(cfg, optSkipped, { date: '10/12/2026', who: 'Test' });
  assert.doesNotMatch(htmlFull, /résultats provisoires/);
  assert.doesNotMatch(htmlFull, /Réponds à au moins 3 questions/);

  // 2. Trois domaines complets à 2,6/4 + un domaine rouge incomplet (4/5 à 0,0/4) :
  // le rouge passe en tête des priorités (FL-04), avec la mention provisoire.
  const edge = emptyState(cfg);
  for (const d of cfg.domains) edge.answers[d.id] = [4, 4, 4, 4, 4];
  for (const id of ['relations', 'activite', 'travail']) edge.answers[id] = [3, 3, 3, 2, 2];
  edge.answers.sommeil = [0, 0, 0, 0, null];
  const htmlEdge = reportHTML(cfg, edge, { date: '10/12/2026', who: 'Test' });
  assert.match(htmlEdge, /c-prio"><p class="bh-col-k">À travailler d’abord<\/p><p class="bh-col-s">[^<]*<\/p><ul><li><a href="#prio-sommeil"[^>]*>[^<]*<\/a> <span>0,0 · provisoire<\/span>/);
  assert.match(htmlEdge, /Ni rouges, ni encore protecteurs/);

  // 3. Quatre rouges : le quatrième reste hors du top 3 et « À surveiller » le signale.
  const reds = emptyState(cfg);
  for (const d of cfg.domains) reds.answers[d.id] = [4, 4, 4, 4, 4];
  for (const id of ['sommeil', 'relations', 'activite', 'travail']) reds.answers[id] = [1, 1, 1, 1, 1];
  const htmlReds = reportHTML(cfg, reds, { date: '10/12/2026', who: 'Test' });
  assert.match(htmlReds, /dont un signal rouge/);
  assert.doesNotMatch(htmlReds, /Ni rouges, ni encore protecteurs/);
});
