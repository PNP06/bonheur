// La progression dans les racines (réponses et étape de chaque chapitre, réponses du test final) est gardée dans le
// navigateur à chaque geste et relue au retour (demande de David, 1er décembre 2026).
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

const mem = new Map();
globalThis.localStorage = { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) };
const P = await import('../app/parcours.js');
const { CHAPTERS } = await import('../app/content.js');
const id = CHAPTERS[0].id;

beforeEach(() => { P.parcoursReset(); mem.clear(); });

test('un chapitre commencé et le test final commencé survivent à un rechargement', () => {
  P.noteChapitre(id, { ev: [['a', 0, 1], ['o', 0], ['r', 0, 2], ['a', 1, 0]], step: 2 });
  P.noteQuiz({ ev: [['a', 0, 1], ['n', 0]] });
  const raw = JSON.parse(mem.get('bonheur-comprendre-v1'));
  assert.equal(raw.encours[id].step, 2);
  // Nouveau chargement : on vide l'état en mémoire sans toucher au stockage, puis on relit.
  const saved = mem.get('bonheur-comprendre-v1');
  P.parcoursReset(); mem.set('bonheur-comprendre-v1', saved);
  assert.equal(P.chapitreEnCours(id), null);
  P.parcoursLoad();
  assert.deepEqual(P.chapitreEnCours(id), { ev: [['a', 0, 1], ['o', 0], ['r', 0, 2], ['a', 1, 0]], step: 2 });
  assert.deepEqual(P.quizEnCours(), { ev: [['a', 0, 1], ['n', 0]] });
});

test('un état abîmé ou inconnu est ignoré, et recommencer le test final efface ses réponses', () => {
  P.noteChapitre('inconnu', { ev: [], step: 0 });
  P.noteChapitre(id, { ev: [['a', 'x']], step: 0 });
  assert.equal(P.chapitreEnCours('inconnu'), null);
  assert.equal(P.chapitreEnCours(id), null);
  P.noteQuiz({ ev: [['a', 0, 1]] });
  P.noteQuiz(null);
  assert.equal(P.quizEnCours(), null);
  mem.set('bonheur-comprendre-v1', JSON.stringify({ done: [], encours: { [id]: { ev: 'oops' } }, qz: { ev: [[1]] } }));
  P.parcoursLoad();
  assert.equal(P.chapitreEnCours(id), null);
  assert.equal(P.quizEnCours(), null);
});
