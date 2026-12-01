import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { emptyState } from '../app/engine.js';
import { serialize, parse, fingerprint } from '../app/resume.js';

const cfg = JSON.parse(readFileSync(new URL('../app/data/questionnaire.json', import.meta.url), 'utf8'));

test('aller-retour du fichier de reprise, avec un domaine ignoré', () => {
  const s = emptyState(cfg);
  s.answers.sommeil = [0, 1, 2, 3, 4];
  s.answers.sens = [4, null, 2, null, 0];
  s.skipped.couple = true;
  const r = parse(cfg, serialize(cfg, s, 3));
  assert.deepEqual(r.state, s);
  assert.equal(r.screen, 3);
  assert.deepEqual(r.warnings, []);
});

test('le fichier est lisible par la personne', () => {
  const s = emptyState(cfg);
  s.answers.sommeil[0] = 4;
  const txt = serialize(cfg, s);
  assert.match(txt, /== Sommeil et rythmes ==/);
  assert.match(txt, /Réponse : 4 · Oui, tout à fait/);
  assert.match(txt, /Réponses données : 1 sur 60/);
});

test('un fichier sans bloc ou abîmé est refusé avec un message clair', () => {
  assert.throws(() => parse(cfg, 'bonjour'), /bloc technique introuvable/);
  const txt = serialize(cfg, emptyState(cfg)).replace(/r2=[^\r\n]+/, 'r2=%GG');
  assert.throws(() => parse(cfg, txt), /abîmé/);
});

test('un questionnaire modifié depuis la pause produit un avertissement', () => {
  const txt = serialize(cfg, emptyState(cfg));
  const changed = structuredClone(cfg);
  changed.domains[0].questions[0] += ' (reformulée)';
  assert.ok(parse(changed, txt).warnings.length >= 1);
});


test('v2 : le réordonnancement des domaines et des questions conserve les bonnes réponses', () => {
  const state = emptyState(cfg);
  state.answers.sommeil = [0, 1, 2, 3, 4];
  state.answers.sens = [4, 3, 2, 1, 0];
  const text = serialize(cfg, state, 0);
  const moved = structuredClone(cfg);
  moved.domains.reverse();
  const sleep = moved.domains.find((d) => d.id === 'sommeil');
  sleep.questions.reverse();
  sleep.questionIds.reverse();
  const back = parse(moved, text);
  assert.deepEqual(back.state.answers.sommeil, [4, 3, 2, 1, 0]);
  assert.deepEqual(back.state.answers.sens, [4, 3, 2, 1, 0]);
  assert.equal(back.screen, moved.domains.findIndex((d) => d.id === 'sommeil'));
});

test('v2 : une reformulation signale une vérification mais garde l’identité de la question', () => {
  const state = emptyState(cfg);
  state.answers.sommeil[0] = 2;
  const text = serialize(cfg, state);
  const changed = structuredClone(cfg);
  changed.domains[0].questions[0] += ' (précisée)';
  const r = parse(changed, text);
  assert.equal(r.state.answers.sommeil[0], 2);
  assert.ok(r.warnings.some((w) => /reformulée/.test(w)));
});

test('v1 : la reprise d’une ancienne sauvegarde conserve les questions reconnues malgré le nouvel ordre', () => {
  const state = emptyState(cfg);
  state.answers.sommeil[0] = 4;
  const file = serialize(cfg, state);
  const legacyAnswers = cfg.domains.map((d) => (state.skipped[d.id] ? 'x' : '') + d.questions.map((_, i) => {
    const v = state.answers[d.id]?.[i];
    return v === null || v === undefined ? '.' : String(v);
  }).join('')).join('-');
  const legacy = file.replace(/v=2;[^\r\n]+/, 'v=1;cfg=' + cfg.version + ';fp=' + fingerprint(cfg) + ';ecran=0')
    .replace(/r2=[^\r\n]+/, 'r=' + legacyAnswers);
  const moved = structuredClone(cfg);
  moved.domains.reverse();
  const back = parse(moved, legacy);
  assert.equal(back.state.answers.sommeil[0], 4);
  assert.ok(back.warnings.length > 0);
});

test('v2 : un JSON de sauvegarde corrompu ne modifie aucune réponse', () => {
  const text = serialize(cfg, emptyState(cfg));
  assert.throws(() => parse(cfg, text.replace(/r2=[^\r\n]+/, 'r2=%GG')), /abîmé/);
});

test('v2 : une ligne technique coupée par une messagerie se relit quand même', () => {
  const s = emptyState(cfg);
  s.answers.sommeil = [0, 1, 2, 3, 4];
  s.answers.travail[2] = 3;
  const txt = serialize(cfg, s, 2);
  // Coupe la longue ligne r2= tous les 76 caractères, comme un courriel.
  const cut = txt.replace(/^(r2=.*)$/m, (l) => l.match(/.{1,76}/g).join('\r\n'));
  assert.notEqual(cut, txt);
  const r = parse(cfg, cut);
  assert.deepEqual(r.state, s);
  assert.deepEqual(r.warnings, []);
});

test('v2 : bloc technique abîmé, les réponses sont reprises par leur texte lisible', () => {
  const s = emptyState(cfg);
  s.answers.sommeil = [0, 1, 2, 3, 4];
  s.skipped.couple = true;
  const txt = serialize(cfg, s, 0).replace(/^r2=.*$/m, 'r2=%7B%22abime');
  const r = parse(cfg, txt);
  assert.deepEqual(r.state, s);
  assert.match(r.warnings.join(' '), /texte lisible/);
});
