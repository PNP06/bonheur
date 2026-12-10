// Où en est la personne dans les racines, sur le modèle de la chrysalide de Papillon (PNP06/Psytest, app/prerequis.js) :
// un chapitre est terminé quand ses trois situations sont réussies ; le test final s'ouvre quand les huit le sont ;
// le test final terminé délivre le diplôme (app/diplome.js), et c'est le diplôme, téléchargé ou chargé, qui ouvre le
// questionnaire (décisions de David, 1er décembre 2026, comme dans Papillon).
// Comme les réponses du test, cet état reste dans ce navigateur (localStorage) et voyage dans le fichier de
// reprise (app/resume.js). Rien n'est envoyé. Les personnes qui avaient déjà commencé le test gardent l'accès.

import { CHAPTERS, BONUS, TOUS_CHAPITRES } from './content.js';
import { diplomeCle, cleValide, cleTexte, cleDepuisTexte, dipAujourdhui } from './diplome.js';

const PARCOURS_KEY = 'bonheur-comprendre-v1';
// cle : la clé du diplôme, dès le test final terminé ; ouvert : le diplôme a été téléchargé ou chargé.
// encours : pour chaque chapitre, les réponses déjà données et l'étape où l'on était ; qz : les réponses du test final.
// Ils permettent de reprendre exactement où l'on s'était arrêté après avoir fermé l'onglet (demande de David, 1er décembre 2026).
/** Vrai pour un chapitre à pas à pas, du parcours ou bonus. */
const estChapitre = (id) => TOUS_CHAPITRES.some((c) => c.id === id);
const pState = { done: new Set(), quiz: false, premier: null, cle: null, ouvert: false, encours: {}, qz: null };

/** Stockage du navigateur, s'il existe (absent dans les tests node). */
const pStore = () => { try { return globalThis.localStorage || null; } catch { return null; } };

function pSave() {
  try { pStore()?.setItem(PARCOURS_KEY, JSON.stringify({ done: [...pState.done], quiz: pState.quiz, premier: pState.premier, cle: pState.cle ? cleTexte(pState.cle) : '', ouvert: pState.ouvert, encours: pState.encours, qz: pState.qz })); } catch { /* stockage indisponible */ }
}

/** Relit l'état gardé dans ce navigateur. */
export function parcoursLoad() {
  try {
    const raw = JSON.parse(pStore()?.getItem(PARCOURS_KEY) || 'null');
    if (!raw) return;
    (raw.done || []).forEach((id) => { if (estChapitre(id)) pState.done.add(id); });
    pState.quiz = !!raw.quiz && chapitresRestants().length === 0;
    pState.premier = Number.isInteger(raw.premier) ? raw.premier : null;
    const k = cleDepuisTexte(raw.cle);
    if (k && cleValide(k)) { pState.cle = k; pState.ouvert = !!raw.ouvert; if (raw.ouvert) { CHAPTERS.forEach((c) => pState.done.add(c.id)); pState.quiz = true; } }
    else if (pState.quiz) pState.cle = diplomeCle(dipAujourdhui(), pState.premier);
    const ec = raw.encours && typeof raw.encours === 'object' ? raw.encours : {};
    Object.keys(ec).forEach((id) => { if (estChapitre(id) && enCoursValide(ec[id])) pState.encours[id] = ec[id]; });
    if (enCoursValide(raw.qz)) pState.qz = raw.qz;
  } catch { /* état illisible : on repart de zéro */ }
}

/** Une progression en cours lisible : { ev: [[type, i, j?], …], step?: nombre }. */
function enCoursValide(x) {
  return !!x && Array.isArray(x.ev) && x.ev.length < 500 && x.ev.every((e) => {
    if (!Array.isArray(e) || !['a', 'r', 'o', 'n'].includes(e[0])) return false;
    const length = ['a', 'r'].includes(e[0]) ? 3 : 2;
    return e.length === length && e.slice(1).every((v) => Number.isInteger(v) && v >= 0 && v <= 100);
  }) && (x.step === undefined || (Number.isInteger(x.step) && x.step >= 0 && x.step <= 100));
}
/** Où l'on en était dans un chapitre (réponses données, étape ouverte), ou null. */
export const chapitreEnCours = (id) => pState.encours[id] || null;
/** Garde la progression d'un chapitre dans ce navigateur, à chaque réponse et à chaque étape. */
export function noteChapitre(id, x) {
  if (!estChapitre(id) || !enCoursValide(x)) return;
  pState.encours[id] = { ev: x.ev, step: x.step }; pSave();
}
/** Où l'on en était dans le test final, ou null. */
export const quizEnCours = () => pState.qz;
/** Garde les réponses du test final (null pour l'effacer quand on le recommence). */
export function noteQuiz(x) {
  if (x !== null && !enCoursValide(x)) return;
  pState.qz = x; pSave();
}

/** Vrai si les trois notions du chapitre ont été appliquées (pendant cette visite ou une précédente). */
export const chapitreFini = (id) => pState.done.has(id);
/** Chapitres pas encore terminés, dans l'ordre. */
export const chapitresRestants = () => CHAPTERS.filter((c) => !pState.done.has(c.id)).map((c) => c.id);
/** Vrai quand les huit chapitres sont terminés et le test final aussi. */
export const comprendreFini = () => pState.quiz && chapitresRestants().length === 0;
/** Bonnes réponses du premier coup au test final, si on le sait. */
export const quizPremier = () => pState.premier;

/** Le chapitre vient d'être terminé. Renvoie vrai s'il ne l'était pas encore. */
export function chapitreTermine(id) {
  if (pState.done.has(id) || !estChapitre(id)) return false;
  pState.done.add(id); pSave();
  return true;
}
/** Le test final vient d'être terminé (il ne compte que si les huit chapitres le sont) : le diplôme est délivré. */
export function quizFini(premier) {
  if (chapitresRestants().length) return false;
  pState.quiz = true;
  if (Number.isInteger(premier) && (pState.premier === null || premier > pState.premier)) pState.premier = premier;
  // Le diplôme existant conserve sa date ; le meilleur score doit suivre une nouvelle tentative.
  if (!pState.cle || pState.cle.premier !== pState.premier) {
    pState.cle = diplomeCle(pState.cle?.date || dipAujourdhui(), pState.premier);
  }
  pSave();
  return true;
}

/** La clé du diplôme, une fois le test final terminé (ou un diplôme chargé). */
export const diplomeActuel = () => pState.cle;
/** Le diplôme ouvre le test : téléchargé dans ce navigateur, ou chargé (image ou fichier de reprise). */
export const diplomeOuvert = () => !!pState.cle && pState.ouvert;
/** Le diplôme vient d'être téléchargé : le test s'ouvre, et le reste dans ce navigateur. */
export function diplomeTelecharge() { if (pState.cle) { pState.ouvert = true; pSave(); } }
/** Un diplôme valide a été chargé : Les racines sont terminées et le test s'ouvre. Faux si la clé ne va pas. */
export function diplomeCharge(cle) {
  if (!cleValide(cle)) return false;
  pState.cle = cle; pState.ouvert = true; pState.quiz = true;
  if (pState.premier === null) pState.premier = cle.premier;
  CHAPTERS.forEach((c) => pState.done.add(c.id));
  pSave();
  return true;
}

/** Ce que le fichier de reprise garde des racines : un chiffre par chapitre, « q » si le test final est fini, puis la clé du diplôme. */
export function parcoursCode() {
  return `${CHAPTERS.map((c) => (pState.done.has(c.id) ? '1' : '0')).join('')}${pState.quiz ? 'q' : ''}${pState.cle && pState.ouvert ? `:${cleTexte(pState.cle)}` : ''}`;
}
/** Reprend l'état écrit par parcoursCode (sans rien retirer de ce qui est déjà fait). */
export function parcoursFromCode(code) {
  const [s, cle] = String(code || '').split(':');
  if (!/^[01]*q?$/.test(s)) return;
  const k = cleDepuisTexte(cle);
  if (k && cleValide(k)) { diplomeCharge(k); return; }
  [...s.replace('q', '')].forEach((x, i) => { if (x === '1' && CHAPTERS[i]) pState.done.add(CHAPTERS[i].id); });
  if (s.endsWith('q') && chapitresRestants().length === 0) pState.quiz = true;
  if (pState.quiz && !pState.cle) pState.cle = diplomeCle(dipAujourdhui(), pState.premier);
  pSave();
}

/** Détails transférables d'un chapitre ou du test final (format de sauvegarde v2).
 * bonus : les chapitres bonus terminés. Ils voyagent ici et non dans parcoursCode(), qui ne décrit que le parcours
 * du diplôme (décision de David, 10 décembre 2026 : la progression du bonus ne se perd pas en changeant d'appareil). */
export function parcoursDetails() {
  return JSON.parse(JSON.stringify({ encours: pState.encours, qz: pState.qz, bonus: BONUS.filter((c) => pState.done.has(c.id)).map((c) => c.id) }));
}

/** Réimporte uniquement les états structurés valides, sans effacer le parcours local. */
export function parcoursRestore(details) {
  if (!details || typeof details !== 'object' || Array.isArray(details)) return false;
  const encours = details.encours;
  if (encours && typeof encours === 'object' && !Array.isArray(encours)) {
    for (const [id, value] of Object.entries(encours)) {
      if (estChapitre(id) && enCoursValide(value)) pState.encours[id] = { ev: value.ev, step: value.step };
    }
  }
  // Anciens fichiers v2 sans « bonus » : rien à faire.
  if (Array.isArray(details.bonus)) details.bonus.forEach((id) => { if (BONUS.some((c) => c.id === id)) pState.done.add(id); });
  if (details.qz !== undefined && details.qz !== null && enCoursValide(details.qz)) pState.qz = details.qz;
  pSave();
  return true;
}

/** Remet tout à zéro (tests, et « Effacer ma progression »). */
export function parcoursReset() {
  pState.done.clear(); pState.quiz = false; pState.premier = null; pState.cle = null; pState.ouvert = false; pState.encours = {}; pState.qz = null;
  try { pStore()?.removeItem(PARCOURS_KEY); } catch { /* rien */ }
}
