// La fleur (app/fleur.js), l'exemple de Camille (app/exemple.js) et le rapport « votre fleur en une page ».
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fleurSVG, petalsOf, FLEUR_NOMS } from '../app/fleur.js';
import { CAMILLE, camilleState } from '../app/exemple.js';
import { summaries, priorities, actionPlan, domainScore } from '../app/engine.js';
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
