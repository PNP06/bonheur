// Où en est la personne dans Comprendre, sur le modèle de la chrysalide de Papillon (PNP06/Psytest, app/prerequis.js) :
// un chapitre est terminé quand ses trois situations sont réussies ; le test final s'ouvre quand les huit le sont ;
// le questionnaire s'ouvre quand le test final est terminé (décision de David, 1er décembre 2026).
// Comme les réponses du questionnaire, cet état reste dans ce navigateur (localStorage) et voyage dans le fichier de
// reprise (app/resume.js). Rien n'est envoyé. Les personnes qui avaient déjà commencé le questionnaire gardent l'accès.

import { CHAPTERS } from './content.js';

const PARCOURS_KEY = 'bonheur-comprendre-v1';
const pState = { done: new Set(), quiz: false, premier: null };

/** Stockage du navigateur, s'il existe (absent dans les tests node). */
const pStore = () => { try { return globalThis.localStorage || null; } catch { return null; } };

function pSave() {
  try { pStore()?.setItem(PARCOURS_KEY, JSON.stringify({ done: [...pState.done], quiz: pState.quiz, premier: pState.premier })); } catch { /* stockage indisponible */ }
}

/** Relit l'état gardé dans ce navigateur. */
export function parcoursLoad() {
  try {
    const raw = JSON.parse(pStore()?.getItem(PARCOURS_KEY) || 'null');
    if (!raw) return;
    (raw.done || []).forEach((id) => { if (CHAPTERS.some((c) => c.id === id)) pState.done.add(id); });
    pState.quiz = !!raw.quiz && chapitresRestants().length === 0;
    pState.premier = Number.isInteger(raw.premier) ? raw.premier : null;
  } catch { /* état illisible : on repart de zéro */ }
}

/** Vrai si les trois situations du chapitre ont été réussies (pendant cette visite ou une précédente). */
export const chapitreFini = (id) => pState.done.has(id);
/** Chapitres pas encore terminés, dans l'ordre. */
export const chapitresRestants = () => CHAPTERS.filter((c) => !pState.done.has(c.id)).map((c) => c.id);
/** Vrai quand les huit chapitres sont terminés et le test final aussi. */
export const comprendreFini = () => pState.quiz && chapitresRestants().length === 0;
/** Bonnes réponses du premier coup au test final, si on le sait. */
export const quizPremier = () => pState.premier;

/** Le chapitre vient d'être terminé. Renvoie vrai s'il ne l'était pas encore. */
export function chapitreTermine(id) {
  if (pState.done.has(id) || !CHAPTERS.some((c) => c.id === id)) return false;
  pState.done.add(id); pSave();
  return true;
}
/** Le test final vient d'être terminé (il ne compte que si les huit chapitres le sont). */
export function quizFini(premier) {
  if (chapitresRestants().length) return false;
  pState.quiz = true;
  if (Number.isInteger(premier) && (pState.premier === null || premier > pState.premier)) pState.premier = premier;
  pSave();
  return true;
}

/** Ce que le fichier de reprise garde de Comprendre : un chiffre par chapitre, puis le test final. */
export function parcoursCode() {
  return `${CHAPTERS.map((c) => (pState.done.has(c.id) ? '1' : '0')).join('')}${pState.quiz ? 'q' : ''}`;
}
/** Reprend l'état écrit par parcoursCode (sans rien retirer de ce qui est déjà fait). */
export function parcoursFromCode(code) {
  const s = String(code || '');
  if (!/^[01]*q?$/.test(s)) return;
  [...s.replace('q', '')].forEach((x, i) => { if (x === '1' && CHAPTERS[i]) pState.done.add(CHAPTERS[i].id); });
  if (s.endsWith('q') && chapitresRestants().length === 0) pState.quiz = true;
  pSave();
}

/** Remet tout à zéro (tests, et « Effacer ma progression »). */
export function parcoursReset() {
  pState.done.clear(); pState.quiz = false; pState.premier = null;
  try { pStore()?.removeItem(PARCOURS_KEY); } catch { /* rien */ }
}
