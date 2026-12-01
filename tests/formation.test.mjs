// Pédagogie de Comprendre (app/formation.js) : chaque chapitre est accompagné, les exercices ne se devinent pas.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CHAPTERS } from '../app/content.js';
import { ACCOMP, EXERCICES, QUIZ, TEMPS, RAPPELS, exerciceHTML, quizHTML, cxSteps } from '../app/formation.js';
import { LECONS } from '../app/lecons.js';
import { SCHEMAS, schemaHTML } from '../app/schemas.js';

const cfg = JSON.parse(readFileSync(new URL('../app/data/questionnaire.json', import.meta.url), 'utf8'));

test('chaque chapitre a ses objectifs, son idée de départ, son exercice et ses liens vers le questionnaire', () => {
  for (const c of CHAPTERS) {
    const a = ACCOMP[c.id];
    assert.ok(a, c.id);
    assert.ok(a.objectifs.length >= 2 && a.arrive && a.rassure && a.question, c.id);
    for (const d of a.domaines) assert.ok(cfg.domains.some((x) => x.id === d), `${c.id} → ${d}`);
    assert.ok(EXERCICES[c.id]?.sits.length >= 3, `exercice de ${c.id}`);
    const html = exerciceHTML(c.id, { key: '<p>À retenir</p>', next: ['#comprendre/garder', 'Pour finir'] });
    // Pas à pas comme la chrysalide : point de départ, une situation par écran, synthèse ; seul le premier écran est visible.
    assert.equal((html.match(/class="cx-panel/g) || []).length, cxSteps(c.id).length, c.id);
    assert.equal((html.match(/data-cx-step="\d+"(?: data-sit="\d+")? hidden/g) || []).length, cxSteps(c.id).length - 1, c.id);
    assert.match(html, /Ce qu’il faut retenir/);
  }
  assert.ok(Object.keys(TEMPS).every((id) => CHAPTERS.some((c) => c.id === id)));
  assert.equal(CHAPTERS[0].id in TEMPS, true);
});

test('les réponses sont bien formées et la bonne réponse ne se devine pas (longueur, place)', () => {
  const retries = Object.values(LECONS).flat().map((l) => [l.retry[0], l.retry[1], l.retry[2], 'autre exemple']);
  const all = [...Object.values(EXERCICES).flatMap((e) => e.sits), ...retries, ...QUIZ];
  let longest = 0;
  const place = new Map();
  for (const [q, answers, good, why] of all) {
    assert.ok(q && why && answers.length >= 3, q);
    assert.ok(Number.isInteger(good) && good >= 0 && good < answers.length, q);
    const max = Math.max(...answers.map((a) => a.length));
    if (answers[good].length === max && answers.filter((a) => a.length === max).length === 1) longest++;
    place.set(good, (place.get(good) || 0) + 1);
  }
  assert.ok(longest <= all.length / 3, `bonne réponse la plus longue dans ${longest} questions sur ${all.length}`);
  for (const [k, n] of place) assert.ok(n <= all.length * 0.45, `bonne réponse en ${'ABCD'[k]} dans ${n} questions sur ${all.length}`);
});

test('le test final s’affiche une question à la fois', () => {
  const html = quizHTML();
  assert.equal((html.match(/class="pre-quiz-item"/g) || []).length, QUIZ.length);
  assert.equal((html.match(/data-q="\d+" hidden/g) || []).length, QUIZ.length - 1);
});

test('questionnaire : une échelle en mots, des mots clés présents dans chaque question', () => {
  assert.deepEqual(cfg.scale.map((s) => s.label), ['Non, pas du tout', 'Plutôt non', 'En partie', 'Plutôt oui', 'Oui, tout à fait']);
  for (const d of cfg.domains) {
    assert.equal(d.keys.length, d.questions.length, d.id);
    d.keys.forEach((ks, i) => { for (const k of ks) assert.ok(d.questions[i].toLowerCase().includes(k.toLowerCase()), `${d.id} ${i + 1} : « ${k} »`); });
  }
});

test('chaque partie du questionnaire rappelle un chapitre de Comprendre', () => {
  for (const d of cfg.domains) {
    const r = RAPPELS[d.id];
    assert.ok(r && r[1], d.id);
    assert.ok(CHAPTERS.some((c) => c.id === r[0]), `${d.id} → ${r[0]}`);
  }
});

test('chaque notion est enseignée avant d’être appliquée, et a un autre exemple en cas d’erreur', () => {
  for (const c of CHAPTERS) {
    const ls = LECONS[c.id];
    assert.equal(ls?.length, EXERCICES[c.id].sits.length, c.id);
    for (const l of ls) {
      assert.ok(l.nom && l.titre && l.recu && l.key[0] && l.key[1] && l.exemple, `${c.id} : ${l.nom}`);
      assert.ok(l.retry[1].length === 3 && l.retry[2] >= 0 && l.retry[2] < 3, `${c.id} : ${l.nom}`);
    }
    const html = exerciceHTML(c.id);
    html.split('data-sit="').slice(1).forEach((panel) => {
      const learn = panel.indexOf('Ce qu’il faut savoir'), apply = panel.indexOf('data-ans="0"');
      assert.ok(learn > 0 && apply > learn, `${c.id} : la leçon vient avant la question`);
    });
  }
});

test('chaque notion part du vécu, a une figure, s’explique en détail, cite ses études et propose un essai', () => {
  const figs = new Set();
  for (const [id, ls] of Object.entries(LECONS)) for (const l of ls) {
    const n = `${id} : ${l.nom}`;
    assert.ok(l.vecu && l.essai, n);
    assert.ok(SCHEMAS.includes(l.fig), `${n} : figure ${l.fig}`);
    figs.add(l.fig);
    assert.ok(l.detail?.length >= 2 && l.detail.every(([h, t]) => h && t), n);
    assert.ok(l.etudes?.length >= 2, n);
    for (const [qui, an, quoi, niv] of l.etudes) assert.ok(qui && /\d/.test(an) && quoi && niv, `${n} : ${qui}`);
    const html = exerciceHTML(id);
    assert.ok(html.includes(`data-sx="${l.fig}"`), `${n} : la figure est affichée`);
  }
  assert.equal(figs.size, SCHEMAS.length, 'une figure différente par notion');
  for (const f of SCHEMAS) assert.ok(/<svg|<ol|<div/.test(schemaHTML(f)) && !schemaHTML(f).includes('NaN'), f);
});
