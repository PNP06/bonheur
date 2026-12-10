import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { emptyState, normalizeState, classify, summaries, priorities, protectors, consolidations, actionPlan, progress, textSummary } from '../app/engine.js';

const cfg = JSON.parse(readFileSync(new URL('../app/data/questionnaire.json', import.meta.url), 'utf8'));
const fill = (state, id, v) => { state.answers[id] = state.answers[id].map(() => v); return state; };

test('les zones suivent les seuils de l’ancien site', () => {
  assert.equal(classify(cfg, 1.4).key, 'red');
  assert.equal(classify(cfg, 1.5).key, 'orange');
  assert.equal(classify(cfg, 2.4).key, 'orange');
  assert.equal(classify(cfg, 3.4).key, 'ok');
  assert.equal(classify(cfg, 3.5).key, 'green');
  assert.equal(classify(cfg, null).key, 'empty');
});

test('état vide : aucune priorité, aucun plan', () => {
  const s = emptyState(cfg);
  assert.deepEqual(priorities(cfg, s), []);
  assert.deepEqual(actionPlan(cfg, s), []);
  assert.equal(progress(cfg, s).done, 0);
  assert.equal(progress(cfg, s).total, 60);
});

test('priorités : trois au plus, du plus bas au plus haut, et deux actions pour un domaine rouge', () => {
  const s = emptyState(cfg);
  cfg.domains.forEach((d) => fill(s, d.id, 3));
  fill(s, 'sommeil', 1); fill(s, 'numerique', 2); fill(s, 'activite', 2); fill(s, 'travail', 2);
  const p = priorities(cfg, s).map((d) => d.id);
  assert.equal(p.length, 3);
  assert.equal(p[0], 'sommeil');
  const plan = actionPlan(cfg, s);
  assert.equal(plan.filter((a) => a.domain.id === 'sommeil').length, 2);
  assert.ok(plan.length <= 5);
});

test('un domaine incomplet passe après les domaines complets, sauf s’il est rouge', () => {
  const s = emptyState(cfg);
  fill(s, 'relations', 2);
  s.answers.sommeil = [2, 2, 2, null, null];
  assert.deepEqual(priorities(cfg, s).map((d) => d.id), ['relations', 'sommeil']);
  s.answers.sommeil = [0, 0, 0, null, null];
  assert.deepEqual(priorities(cfg, s).map((d) => d.id), ['sommeil', 'relations']);
});

test('FL-04 : un rouge à 0/4 sur quatre réponses n’est pas évincé par trois domaines complets à 2,6', () => {
  const s = emptyState(cfg);
  const ids = cfg.domains.filter((d) => !d.optional).map((d) => d.id);
  for (const id of ids.slice(0, 3)) s.answers[id] = [3, 3, 3, 2, 2];
  s.answers[ids[3]] = [0, 0, 0, 0, null];
  const prio = priorities(cfg, s).map((d) => d.id);
  assert.equal(prio[0], ids[3]);
  assert.equal(prio.length, 3);
});

test('protecteurs et domaines à consolider', () => {
  const s = emptyState(cfg);
  fill(s, 'sens', 4); fill(s, 'relations', 3);
  assert.deepEqual(protectors(cfg, s).map((d) => d.id), ['sens']);
  assert.deepEqual(consolidations(cfg, s).map((d) => d.id), ['relations']);
});

test('le domaine facultatif ignoré n’entre dans aucun calcul', () => {
  const s = emptyState(cfg);
  fill(s, 'couple', 0);
  s.skipped.couple = true;
  assert.equal(summaries(cfg, s).find((d) => d.id === 'couple').score, null);
  assert.deepEqual(priorities(cfg, s), []);
  assert.equal(progress(cfg, s).done, 5);
});

test('normalizeState rejette les valeurs invalides et le saut d’un domaine obligatoire', () => {
  const s = normalizeState(cfg, { answers: { sommeil: [0, 4, 5, -1, 'x'] }, skipped: { sommeil: true, couple: true } });
  assert.deepEqual(s.answers.sommeil, [0, 4, null, null, null]);
  assert.equal(s.skipped.sommeil, false);
  assert.equal(s.skipped.couple, true);
});

test('la synthèse texte reprend priorités et avertissement', () => {
  const s = emptyState(cfg);
  fill(s, 'sommeil', 1);
  const t = textSummary(cfg, s);
  assert.match(t, /1\. Sommeil et rythmes - 1,0\/4 · priorité rouge/);
  assert.match(t, /ne constitue pas un diagnostic/);
});


test('une seule réponse ne dessine pas de pétale exploitable, malgré une moyenne calculable', () => {
  const s = emptyState(cfg);
  s.answers.sommeil[0] = 0;
  const d = summaries(cfg, s).find((x) => x.id === 'sommeil');
  assert.equal(d.rawScore, 0);
  assert.equal(d.eligible, false);
  assert.equal(d.score, null);
  assert.equal(d.status.key, 'empty');
  assert.deepEqual(priorities(cfg, s), []);
});

test('un domaine facultatif ignoré permet un test terminé sans 60 réponses données', () => {
  const s = emptyState(cfg);
  for (const d of cfg.domains) {
    if (d.optional) s.skipped[d.id] = true;
    else fill(s, d.id, 3);
  }
  const p = progress(cfg, s);
  assert.equal(p.done, p.total);
  assert.equal(p.answered, p.total - 5);
});

test('FL-03 : un domaine complet à 2,6/4 retenu en priorité ne figure pas aussi dans les consolidations', () => {
  const s = emptyState(cfg);
  cfg.domains.forEach((d) => fill(s, d.id, 4));
  s.answers.sommeil = [3, 3, 3, 2, 2]; // moyenne exacte : 2,6/4
  assert.deepEqual(priorities(cfg, s).map((d) => d.id), ['sommeil']);
  assert.deepEqual(consolidations(cfg, s).map((d) => d.id), []);
  const txt = textSummary(cfg, s);
  assert.match(txt, /Priorités probables :\n1\. Sommeil et rythmes/);
  assert.match(txt, /À consolider :\nAucun domaine en consolidation/);
});

test('FL-03 : un domaine complet à 2,6/4 hors des trois priorités reste éligible à la consolidation sans doublon', () => {
  const s = emptyState(cfg);
  cfg.domains.forEach((d) => fill(s, d.id, 4));
  fill(s, 'sommeil', 1);
  fill(s, 'relations', 1);
  fill(s, 'activite', 2);
  s.answers.travail = [3, 3, 3, 2, 2]; // 2,6/4, hors top 3
  const prioIds = priorities(cfg, s).map((d) => d.id);
  const consIds = consolidations(cfg, s).map((d) => d.id);
  assert.deepEqual(prioIds, ['sommeil', 'relations', 'activite']);
  assert.deepEqual(consIds, ['travail']);
  assert.ok(prioIds.every((id) => !consIds.includes(id)));
});

test('cohérence synthèse texte : un profil tout protecteur ne demande pas de compléter le test', () => {
  const s = emptyState(cfg);
  cfg.domains.forEach((d) => fill(s, d.id, 4));
  const txt = textSummary(cfg, s);
  assert.doesNotMatch(txt, /complète au moins|Complète davantage/);
  assert.match(txt, /aucun domaine à 2,6\/4 ou moins/);
  assert.match(txt, /déjà protecteurs/);
});
