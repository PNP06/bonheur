// Deuxième passe (1er décembre 2026) : le parcours de Comprendre qui ouvre le questionnaire, la fleur qui se construit
// chapitre après chapitre, le fichier de reprise qui garde la progression, et le rapport en étapes.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CHAPTERS } from '../app/content.js';
import { chapitreTermine, chapitresRestants, quizFini, comprendreFini, parcoursCode, parcoursFromCode, parcoursReset, chapitreFini, parcoursDetails, parcoursRestore, noteChapitre, chapitreEnCours, noteQuiz, quizEnCours, diplomeActuel, diplomeOuvert, diplomeTelecharge, diplomeCharge } from '../app/parcours.js';
import { diplomeCle, cleValide, ajouterCle, lireCle, cleTexte } from '../app/diplome.js';
import { PIECES, fleurEtape, camilleState } from '../app/exemple.js';
import { exerciceHTML } from '../app/formation.js';
import { serialize, parse } from '../app/resume.js';
import { reportHTML, REPORT_SECTIONS } from '../app/report.js';
import { emptyState } from '../app/engine.js';

const cfg = JSON.parse(readFileSync(new URL('../app/data/questionnaire.json', import.meta.url), 'utf8'));
beforeEach(() => parcoursReset());

test('le test final ne compte qu’une fois les huit chapitres terminés, et ouvre alors le questionnaire', () => {
  assert.equal(comprendreFini(), false);
  assert.equal(chapitreTermine('inconnu'), false);
  CHAPTERS.slice(0, -1).forEach((c) => assert.equal(chapitreTermine(c.id), true));
  assert.equal(chapitreTermine(CHAPTERS[0].id), false, 'un chapitre ne se termine qu’une fois');
  assert.equal(quizFini(9), false);
  assert.equal(comprendreFini(), false);
  chapitreTermine(CHAPTERS.at(-1).id);
  assert.deepEqual(chapitresRestants(), []);
  assert.equal(quizFini(9), true);
  assert.equal(comprendreFini(), true);
});

test('la progression voyage dans le fichier de reprise, avec ou sans réponses', () => {
  chapitreTermine('definir'); chapitreTermine('illusions');
  const code = parcoursCode();
  assert.equal(code, '10010000');
  const txt = serialize(cfg, emptyState(cfg), 0, new Date(2026, 11, 1), code);
  assert.match(txt, /Les racines : 2 chapitres terminés sur 8/);
  const r = parse(cfg, txt);
  assert.equal(r.parcours, code);
  parcoursReset();
  parcoursFromCode(r.parcours);
  assert.ok(chapitreFini('definir') && chapitreFini('illusions') && !chapitreFini('systeme'));
  parcoursFromCode('abc'); // un bloc abîmé est ignoré
  assert.equal(parcoursCode(), code);
  assert.equal(parse(cfg, serialize(cfg, emptyState(cfg), 0)).parcours, '', 'un ancien fichier reste lisible');
  parcoursFromCode('11111111q');
  assert.equal(comprendreFini(), true);
});

test('la fleur gagne une pièce par chapitre, dans l’ordre des chapitres', () => {
  assert.deepEqual(PIECES.map((p) => p.ch), CHAPTERS.map((c) => c.id));
  const one = fleurEtape(1, cfg), two = fleurEtape(2, cfg), four = fleurEtape(4, cfg), eight = fleurEtape(8, cfg);
  assert.ok(!/fl-c"/.test(one) && /fl-c"/.test(two), 'le cœur arrive au chapitre 2');
  assert.ok(!/fl-ghost/.test(fleurEtape(3, cfg)) && /fl-ghost/.test(four), 'le contour arrive au chapitre 4');
  assert.ok(!/lv-3/.test(fleurEtape(5, cfg)) && /lv-3/.test(fleurEtape(6, cfg)), 'les couleurs arrivent au chapitre 6');
  assert.ok(!/fl-link/.test(fleurEtape(7, cfg)) && /fl-link/.test(eight), 'les liens arrivent au chapitre 8');
  for (let n = 1; n <= 8; n++) assert.ok(!/NaN|undefined/.test(fleurEtape(n, cfg)), `étape ${n}`);
});

test('un chapitre pas encore terminé ferme les étapes au-delà de la première situation', () => {
  const piece = { ...PIECES[2], n: 3, total: 8, svg: '<svg></svg>' };
  const locked = exerciceHTML('determinants', { piece });
  assert.equal((locked.match(/data-cx-go="\d"(?: aria-current="step")? disabled/g) || []).length, 3);
  assert.match(locked, /pièce 3 sur 8/);
  const open = exerciceHTML('determinants', { piece, done: true });
  assert.doesNotMatch(open.split('cx-panel')[0], / disabled/);
  assert.match(exerciceHTML('illusions'), /Point d’étape · 4 chapitres sur 8/);
  assert.match(locked, /data-cx-go="1">1 · Qualité des liens<\/button>/, 'les onglets nomment les notions');
});

test('le rapport se lit en étapes : synthèse, avant de lire, cinq questions, annexe', () => {
  const html = reportHTML(cfg, camilleState(cfg), { date: '', who: '' }, { example: true });
  let last = -1;
  for (const [id] of REPORT_SECTIONS) {
    const at = html.indexOf(`id="${id}"`);
    assert.ok(at > last, `section ${id} à sa place`);
    last = at;
  }
  assert.equal((html.match(/class="opener-k">Étape \d sur 5/g) || []).length, 5);
  assert.match(html, /Pour comprendre<\/span><a href="#comprendre\/determinants">/);
  assert.ok(!/NaN|undefined/.test(html));
});

test('le test final délivre le diplôme, et c’est le diplôme téléchargé ou chargé qui ouvre le questionnaire', () => {
  CHAPTERS.forEach((c) => chapitreTermine(c.id));
  assert.equal(diplomeActuel(), null);
  quizFini(10);
  const cle = diplomeActuel();
  assert.ok(cleValide(cle) && cle.premier === 10);
  assert.equal(diplomeOuvert(), false, 'le test final seul n’ouvre pas encore le questionnaire');
  diplomeTelecharge();
  assert.equal(diplomeOuvert(), true);
  assert.equal(parcoursCode(), `11111111q:${cleTexte(cle)}`);
  const r = parse(cfg, serialize(cfg, emptyState(cfg), 0, new Date(), parcoursCode()));
  parcoursReset();
  parcoursFromCode(r.parcours);
  assert.equal(diplomeOuvert(), true, 'le fichier de reprise rouvre le questionnaire');
});

test('la clé du diplôme se range dans l’image PNG et se relit ; une clé modifiée est refusée', () => {
  // Plus petit PNG valide (1 × 1), avec son bloc IEND final.
  const png = Uint8Array.from(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64'));
  assert.equal(lireCle(png), null);
  assert.equal(lireCle(new Uint8Array([1, 2, 3])), undefined);
  const cle = diplomeCle('2026-12-01', 9);
  const back = lireCle(ajouterCle(png, cle));
  assert.deepEqual(back, cle);
  assert.equal(cleValide({ ...back, premier: 12 }), false);
  assert.equal(diplomeCharge({ ...cle, code: 'ZZZZ' }), false);
  assert.equal(diplomeCharge(back), true);
  assert.ok(diplomeOuvert() && comprendreFini() && chapitresRestants().length === 0);
});


test('une deuxième tentative améliore le score du diplôme sans invalider la précédente clé', () => {
  CHAPTERS.forEach((c) => chapitreTermine(c.id));
  quizFini(7);
  const before = diplomeActuel();
  quizFini(11);
  const after = diplomeActuel();
  assert.equal(before.premier, 7);
  assert.equal(after.premier, 11);
  assert.equal(after.date, before.date);
  assert.ok(cleValide(before) && cleValide(after));
});

test('le transfert v2 restaure les exercices et l’étape ouverte sur un autre navigateur', () => {
  noteChapitre('definir', { ev: [['a', 0, 1], ['o', 0]], step: 1 });
  noteQuiz({ ev: [['a', 0, 2]] });
  const saved = parcoursDetails();
  const file = serialize(cfg, emptyState(cfg), 0, new Date(), parcoursCode(), saved);
  parcoursReset();
  const parsed = parse(cfg, file);
  parcoursFromCode(parsed.parcours);
  parcoursRestore(parsed.progression);
  assert.deepEqual(chapitreEnCours('definir'), { ev: [['a', 0, 1], ['o', 0]], step: 1 });
  assert.deepEqual(quizEnCours(), { ev: [['a', 0, 2]] });
});

test('un bloc d’exercices inconnu ne remplace pas un état valide', () => {
  noteChapitre('definir', { ev: [['a', 0, 1]], step: 1 });
  const previous = chapitreEnCours('definir');
  parcoursRestore({ encours: { definir: { ev: [['inject', 900000]], step: -1 } } });
  assert.deepEqual(chapitreEnCours('definir'), previous);
});

test('un PNG avec des métadonnées altérées est rejeté, sans erreur JavaScript non contrôlée', () => {
  const png = Uint8Array.from(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64'));
  const b = ajouterCle(png, diplomeCle('2026-12-01', 9));
  const pos = Buffer.from(b).indexOf('bonheur-diplome-comprendre');
  assert.ok(pos > 0);
  b[pos] ^= 1;
  assert.throws(() => lireCle(b), /CRC/);
  const wrong = b.slice();
  new DataView(wrong.buffer).setUint32(8, 0xffffffff);
  assert.throws(() => lireCle(wrong), /tronqué/);
});
