// Chapitre bonus « Comment décider » (demande de David, 1er décembre 2026) : même format pas à pas que les huit
// chapitres, mais facultatif. Il ne compte ni pour le test final ni pour le diplôme, et n'ajoute pas de pièce à la fleur.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { CHAPTERS, BONUS } from '../app/content.js';
import { ACCOMP, EXERCICES, exerciceHTML, cxSteps } from '../app/formation.js';
import { LECONS } from '../app/lecons.js';
import { PIECES } from '../app/exemple.js';
import { chapitreTermine, chapitreFini, chapitresRestants, parcoursCode, parcoursReset, parcoursDetails, parcoursRestore, noteChapitre, chapitreEnCours } from '../app/parcours.js';

beforeEach(() => parcoursReset());

test('chaque chapitre bonus a son texte long, son accompagnement et trois notions complètes', () => {
  assert.ok(BONUS.length >= 1);
  for (const c of BONUS) {
    assert.ok(!CHAPTERS.some((x) => x.id === c.id), c.id);
    assert.ok(existsSync(new URL(`../${c.doc}`, import.meta.url)), c.doc);
    const a = ACCOMP[c.id];
    assert.ok(a && a.objectifs.length >= 2 && a.arrive && a.rassure && a.question, c.id);
    assert.equal(EXERCICES[c.id]?.sits.length, 3, c.id);
    assert.equal(LECONS[c.id]?.length, 3, c.id);
    const html = exerciceHTML(c.id, { key: '<p>À retenir</p>', next: ['#comprendre/garder', 'Pour finir'] });
    assert.equal((html.match(/class="cx-panel/g) || []).length, cxSteps(c.id).length, c.id);
    assert.ok(!html.includes('cx-piece-next'), `${c.id} : pas de pièce de fleur`);
  }
  assert.equal(PIECES.length, CHAPTERS.length, 'la fleur garde une pièce par chapitre du parcours');
});

test('un chapitre bonus se termine sans compter pour le test final ni pour le fichier de reprise', () => {
  const code = parcoursCode();
  const avant = chapitresRestants();
  assert.equal(chapitreTermine(BONUS[0].id), true);
  assert.equal(chapitreFini(BONUS[0].id), true);
  assert.deepEqual(chapitresRestants(), avant);
  assert.equal(parcoursCode(), code);
});

test('le fichier de reprise garde le chapitre bonus commencé ou terminé, et accepte un ancien fichier sans lui', () => {
  const id = BONUS[0].id;
  noteChapitre(id, { ev: [['a', 0, 1]], step: 2 });
  chapitreTermine(id);
  const details = JSON.parse(JSON.stringify(parcoursDetails()));
  assert.deepEqual(details.bonus, [id]);
  const code = parcoursCode();
  parcoursReset();
  assert.equal(parcoursRestore(details), true);
  assert.equal(chapitreFini(id), true);
  assert.deepEqual(chapitreEnCours(id), { ev: [['a', 0, 1]], step: 2 });
  assert.equal(parcoursCode(), code, 'le code du parcours (diplôme) ne change pas');
  parcoursReset();
  assert.equal(parcoursRestore({ encours: {}, qz: null }), true, 'ancien fichier v2 sans bonus');
  assert.equal(chapitreFini(id), false);
  parcoursRestore({ bonus: ['inconnu', CHAPTERS[0].id] });
  assert.equal(chapitreFini(CHAPTERS[0].id), false, 'un chapitre du parcours ne se valide pas par ce champ');
});
