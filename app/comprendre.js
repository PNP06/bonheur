// Page « Comprendre » : le guide scientifique, conduit comme une formation (sur le modèle de la chrysalide de Papillon).
// Une page à la fois : l'entrée (#comprendre), un chapitre par page (#comprendre/<chapitre>, docs/01 à docs/08 rendus
// tels quels), puis « Pour finir » (#comprendre/garder : dix actions, six erreurs, test final).
// Chaque chapitre : objectifs, idée de départ, « À retenir », le texte, l'exercice « À toi de jouer », ce que ça ne change
// pas, le lien vers le test, puis « précédent / suivant ». Les accompagnements sont dans app/formation.js.
// Fils d'Ariane latéraux : les pages à gauche, les sous-parties de la page à droite. Classes .pre-* (home.css, bonheur.css).

import { CHAPTERS, BONUS, TOUS_CHAPITRES, ESSENTIEL, SUMMARY_ACTIONS, SUMMARY_ERRORS } from './content.js';
import { escapeHtml, renderMarkdown, splitTitle, keyIdeaOf } from './markdown.js';
import { OBJECTIF_GENERAL, TEMPS, exerciceHTML, quizHTML, cxSteps, liensQuestionnaire } from './formation.js';
import { preuveHTML } from './schemas.js';
import { PIECES, fleurEtape } from './exemple.js';
import { chapitreFini, chapitresRestants, comprendreFini, diplomeActuel, diplomeOuvert } from './parcours.js';

/** Minutes de lecture d'un chapitre (environ 200 mots par minute, exercice compris). */
export function readingMinutes(md) {
  const words = (md || '').replace(/https?:\/\/\S+/g, '').split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.round(words / 200) + 2);
}

/** Les pages des racines, dans l'ordre : [clé, adresse, numéro, libellé]. */
const cPages = () => [['intro', '#comprendre', '', 'Introduction'], ...CHAPTERS.map((c, i) => [c.id, `#comprendre/${c.id}`, String(i + 1).padStart(2, '0'), c.short]), ['garder', '#comprendre/garder', '', 'Pour finir'],
  ...BONUS.map((c, i) => [c.id, `#comprendre/${c.id}`, String(CHAPTERS.length + i + 1).padStart(2, '0'), `${c.short} (bonus)`])];
export const comprendrePageOf = (sub) => (cPages().some(([k]) => k === sub) ? sub : 'intro');

const cFil = (listId, cur) => {
  const P = cPages(), ci = P.findIndex(([k]) => k === cur);
  return `<ol class="fil" id="${listId}">${P.map(([k, href, n, label], i) => {
    const done = chapitreFini(k) || (k === 'garder' && comprendreFini());
    return `<li class="${i < ci ? 'past' : i === ci ? 'here' : ''}${done ? ' done' : ''}" data-page="${k}"><a href="${href}"${i === ci ? ' aria-current="page"' : ''}><span class="num">${done ? '✓' : n}</span><span>${escapeHtml(label)}</span>${done ? '<span class="sr-only"> (terminé)</span>' : ''}</a></li>`;
  }).join('')}</ol>`;
};

function pager(cur) {
  const P = cPages(), i = P.findIndex(([k]) => k === cur);
  const prev = P[i - 1], next = P[i + 1];
  const lab = ([, , n, t]) => `${n ? `${Number(n)} · ` : ''}${escapeHtml(t)}`;
  const prevK = prev ? (prev[0] === 'intro' ? 'Retour à' : 'Chapitre précédent') : '';
  const nextK = !next ? '' : cur === 'intro' ? 'Commencer la lecture' : next[0] === 'garder' ? 'Pour finir' : BONUS.some((c) => c.id === next[0]) ? 'Pour aller plus loin, en bonus' : 'Chapitre suivant';
  // Comme dans la chrysalide : « Chapitre suivant » n'apparaît qu'une fois le chapitre terminé (la liste reste libre).
  const locked = CHAPTERS.some((c) => c.id === cur) && !chapitreFini(cur);
  return `<nav class="pre-pager" aria-label="Changer de page">
    ${prev ? `<a class="pre-pager-prev" href="${prev[1]}"><span>← ${prevK}</span><b>${lab(prev)}</b></a>` : '<span></span>'}
    ${next ? `<a class="pre-pager-next" href="${next[1]}"${locked ? ' hidden' : ''}><span>${nextK} →</span><b>${lab(next)}</b></a>` : ''}
    ${locked ? '<p class="pre-pager-lock">Applique les trois notions pour passer au chapitre suivant.</p>' : ''}
  </nav>`;
}

let cLast = '';
/** Met à jour le fil de droite selon la position de lecture (appelé au défilement). */
export function comprendreSpy(root = document) {
  const page = root.querySelector('.pre-sec');
  if (!page) return;
  const line = window.innerHeight * 0.35;
  const subs = [...page.querySelectorAll('[data-sub]')].filter((x) => !x.closest('[hidden]'));
  const sig = `${page.id}:${subs.map((x) => x.id).join(',')}`;
  let curSub = null;
  for (const s of subs) { if (s.getBoundingClientRect().top <= line) curSub = s; else break; }
  const box = root.querySelector('#ch-sub');
  if (box && (sig !== cLast || !box.children.length)) {
    cLast = sig;
    box.innerHTML = subs.map((s) => `<li data-for="${s.id}"><a href="#${s.id}" data-anchor="${s.id}"><span></span><span>${escapeHtml(s.dataset.sub)}</span></a></li>`).join('');
    box.dataset.fresh = '1';
  }
  const si = subs.indexOf(curSub);
  root.querySelectorAll('#ch-sub li').forEach((li, i) => { li.className = i < si ? 'past' : i === si ? 'here' : ''; });
  const sub = root.querySelector('#ch-rh-s');
  if (sub) sub.textContent = curSub ? curSub.dataset.sub : '';
}
export const resetComprendreSpy = () => { cLast = ''; };

function introHTML(docs) {
  const mins = CHAPTERS.map((c) => readingMinutes(docs[c.doc]));
  const total = mins.reduce((a, b) => a + b, 0);
  const groups = [];
  CHAPTERS.forEach((c, i) => {
    if (TEMPS[c.id] || !groups.length) groups.push({ temps: TEMPS[c.id] || '', items: [] });
    groups[groups.length - 1].items.push([c, i]);
  });
  const num = Object.fromEntries(CHAPTERS.map((c, i) => [c.id, i + 1]));
  return `<section id="ch-intro" class="pre-sec pre-entree" aria-labelledby="ch-intro-t">
    <header class="pre-head">
      <p class="eyebrow">Étape 1 sur 3 · Les racines</p>
      <h1 id="ch-intro-t">Ce que la science sait du bonheur, et ce qu’elle ne sait pas</h1>
      <p class="pre-racines">Une fleur tient par ses racines. Avant de voir la tienne, tu apprends ce qui la nourrit : huit chapitres, un test final, et un diplôme qui ouvre le test.</p>
      <p class="pre-central">Le bonheur durable n’est pas une émotion isolée. C’est une <b>organisation de vie</b> qui protège le corps, les relations, l’autonomie, la compétence et le sens. Ce guide rassemble les données <b>les plus solides</b> (méta-analyses, essais randomisés, cohortes longitudinales) et sépare ce qui est <b>établi</b> de ce qui est plausible, discuté ou simplement populaire.</p>
    </header>
    <p class="pre-objectif"><span class="pre-label">L’objectif</span>${escapeHtml(OBJECTIF_GENERAL)}</p>
    <h2 id="ch-intro-parcours" data-sub="Le parcours">Le parcours, en quatre temps</h2>
    <ol class="bh-temps">${groups.map((g) => `<li><p class="bh-temps-k">${escapeHtml(g.temps)}</p><ul>${g.items.map(([c, i]) => `<li><a href="#comprendre/${c.id}"><span class="num">${String(i + 1).padStart(2, '0')}</span><span>${escapeHtml(c.short)}</span><span class="muted">${mins[i]} min</span></a></li>`).join('')}</ul></li>`).join('')}</ol>
    ${BONUS.map((c) => `<p class="pre-bonus-intro"><span class="pre-label">En bonus</span><a href="#comprendre/${c.id}">Chapitre ${CHAPTERS.length + BONUS.indexOf(c) + 1} · ${escapeHtml(c.short)}</a> : sachant tout ça, comment prendre une grande décision. Facultatif, à lire quand tu veux.</p>`).join('')}
    <h2 id="ch-intro-chap" data-sub="Comment se passe un chapitre">Comment se passe un chapitre</h2>
    <ol class="cx-how">
      <li><b>Point de départ</b><span>L’idée avec laquelle on arrive souvent, et ce que tu sauras faire à la fin.</span></li>
      <li><b>Trois notions, enseignées puis appliquées</b><span>Pour chacune : l’idée reçue de départ, ce qu’il faut savoir, un exemple concret, puis une situation où l’appliquer. En cas d’erreur, l’explication s’affiche et un autre exemple te permet de t’entraîner.</span></li>
      <li><b>La synthèse</b><span>Ce qu’il faut retenir, et la pièce que le chapitre ajoute à ta fleur.</span></li>
      <li><b>La version longue</b><span>Sous le pas à pas, le texte complet, ses tableaux et ses sources, pour aller plus loin. Tu peux le replier.</span></li>
    </ol>
    <h2 id="ch-intro-preuve" data-sub="Les niveaux de preuve">Lire les niveaux de preuve : A, B, C, D</h2>
    <p>Dans chaque notion, « Ce que montrent les études » donne l’auteur, l’année, le résultat, et une lettre : le <b>niveau de preuve</b>. Il dit <b>à quel point on peut être sûr</b> que l’effet est réel, pas s’il est grand.</p>
    <div class="bh-niveaux">
      <div class="bh-niv"><span class="niv" aria-hidden="true">A</span><p><strong>Niveau A · Très solide.</strong> Plusieurs essais où l’on a tiré au sort qui reçoit l’action et qui ne la reçoit pas, réunis dans une méta-analyse. Le hasard et les biais n’expliquent pas le résultat.</p></div>
      <div class="bh-niv"><span class="niv" aria-hidden="true">B</span><p><strong>Niveau B · Solide.</strong> Des études qui suivent beaucoup de personnes pendant des années, ou des essais moins nombreux. Le lien est net ; le sens de la cause est probable, pas certain.</p></div>
      <div class="bh-niv"><span class="niv" aria-hidden="true">C</span><p><strong>Niveau C · À confirmer.</strong> Un lien observé, mais on ne sait pas bien qui entraîne quoi, ou les résultats varient d’une étude à l’autre. Une piste à tester avec prudence.</p></div>
      <div class="bh-niv"><span class="niv" aria-hidden="true">D</span><p><strong>Niveau D · Hypothèse.</strong> Un mécanisme plausible, des premiers résultats, des études sur l’animal. Intéressant, pas encore utilisable seul.</p></div>
    </div>
    <p class="muted small">Deux lettres (par exemple A-B) : le niveau se situe entre les deux, selon les études. Un témoignage, même enthousiaste, n’a pas de lettre : il dit qu’une personne va mieux, pas pourquoi.</p>
    ${preuveHTML()}
    <p class="pre-entree-fil">Tu entres avec une idée du bonheur. <b>Tu sors avec de quoi lire une fleur.</b> À chaque chapitre, une pièce de ta fleur se met en place : les pétales, le cœur, leur longueur, leur contour, ce qui te porte, les couleurs, le plan, les liens.</p>
    <figure class="cx-intro-fleur">${fleurEtape(PIECES.length, cfgOf())}<figcaption>La fleur complète, telle que tu sauras la lire à la fin (ici, celle de Camille, un exemple fictif).</figcaption></figure>
    <ul class="pre-contrat">
      <li><b>Huit chapitres</b> d’environ dix minutes en pas à pas. Les versions longues font de ${Math.min(...mins)} à ${Math.max(...mins)} minutes (environ ${Math.round(total / 5) * 5} minutes en tout).</li>
      <li><b>Un chapitre est terminé</b> quand ses trois notions sont appliquées. On peut se tromper : l’explication s’affiche, et un autre exemple permet de réessayer.</li>
      <li>À la fin, <b>dix actions à garder</b> et un <b>test final</b>, qui te donne <b>ton diplôme</b> : c’est lui qui <b>ouvre le test</b>. On répond mieux, et surtout on lit mieux sa fleur, après avoir compris ce qu’elle montre.</li>
      <li><b>À ton rythme.</b> Ta progression reste dans ce navigateur, rien n’est envoyé. « Enregistrer ma progression » télécharge un petit fichier pour reprendre ailleurs.</li>
      <li><b>Un niveau de preuve</b> (A à D, expliqué ci-dessus) pour chaque étude citée, pour distinguer le solide du discuté.</li>
    </ul>
    ${etatHTML()}
    <section class="pre-ess" aria-labelledby="ch-intro-ess">
      <h2 id="ch-intro-ess" data-sub="L’essentiel en six idées">Pas le temps de tout lire ? L’essentiel en six idées</h2>
      <ol>${ESSENTIEL.map(([id, t], i) => `<li><span class="pre-ess-n">${String(i + 1).padStart(2, '0')}</span><p>${t}</p><a href="#comprendre/${id}">Lire le chapitre ${num[id]}</a></li>`).join('')}</ol>
    </section>
  </section>`;
}

let cfgCur = null;
const cfgOf = () => cfgCur || { domains: [], thresholds: { red: 1.5, orange: 2.2, ok: 3.0 } };

/** Où tu en es (page d'entrée), dès qu'un chapitre est terminé. */
function etatHTML() {
  const reste = chapitresRestants(), faits = CHAPTERS.length - reste.length;
  if (!faits) return '';
  const nextId = reste[0];
  const i = CHAPTERS.findIndex((c) => c.id === nextId);
  return `<aside class="pre-verrou cx-etat" aria-label="Où tu en es"><p class="pre-label">Où tu en es</p>
    <p class="pre-verrou-t">${diplomeOuvert() ? '<b>Les racines sont terminées, diplôme en poche.</b> Le test est ouvert.' : comprendreFini() ? '<b>Les racines sont terminées.</b> Télécharge ton diplôme : il ouvre le test.' : reste.length ? `<b>${faits} chapitre${faits > 1 ? 's' : ''} terminé${faits > 1 ? 's' : ''} sur ${CHAPTERS.length}.</b>` : '<b>Les huit chapitres sont terminés.</b> Il reste le test final.'}</p>
    <div class="actions">${diplomeOuvert() ? '<a class="btn primary" href="#questionnaire">Aller au test</a>' : comprendreFini() ? '<a class="btn primary" href="#comprendre/garder">Aller à mon diplôme</a>' : reste.length ? `<a class="btn primary" href="#comprendre/${nextId}">Reprendre : chapitre ${i + 1} · ${escapeHtml(CHAPTERS[i].short)}</a>` : '<a class="btn primary" href="#comprendre/garder">Aller au test final</a>'}</div></aside>`;
}

function chapterHTML(docs, resolveDoc, domains, id) {
  const i = CHAPTERS.findIndex((c) => c.id === id);
  const bonus = i < 0;
  const c = bonus ? BONUS.find((b) => b.id === id) : CHAPTERS[i];
  const md = docs[c.doc] || '';
  const { title, body } = splitTitle(md);
  const key = keyIdeaOf(md);
  const html = renderMarkdown(body, { prefix: `ch-${c.id}-`, resolveDoc }, { shift: 1, subLevel: 2 });
  const n = CHAPTERS.length;
  const next = bonus ? (diplomeOuvert() ? ['#questionnaire', 'Aller au test'] : ['#comprendre/garder', 'Pour finir : le test final'])
    : CHAPTERS[i + 1] ? [`#comprendre/${CHAPTERS[i + 1].id}`, `Chapitre ${i + 2} · ${CHAPTERS[i + 1].short}`] : ['#comprendre/garder', 'Pour finir : le test final'];
  const pc = bonus ? null : PIECES[i];
  return `<section id="ch-${c.id}" class="pre-sec" aria-labelledby="ch-${c.id}-t">
    ${TEMPS[c.id] ? `<p class="pre-temps">${escapeHtml(TEMPS[c.id])}</p>` : ''}
    <div class="cx-head"><p class="cx-where">${bonus ? `Chapitre ${CHAPTERS.length + BONUS.indexOf(c) + 1} · bonus · environ 10 minutes pas à pas` : `Chapitre ${i + 1} sur ${n} · environ 10 minutes pas à pas`}</p><button type="button" class="pre-keep" data-keep>Enregistrer ma progression</button></div>
    <h1 id="ch-${c.id}-t" class="pre-h">${escapeHtml(title || c.short)}</h1>
    ${bonus ? `<p class="pre-bonus"><b>Chapitre bonus, facultatif.</b> Il ne compte ni pour le test final ni pour le diplôme. Il sert le jour où ton plan demande une décision plus lourde qu’une habitude : changer de poste, déménager, se lancer.</p>` : ''}
    ${exerciceHTML(c.id, {
      key: key ? renderMarkdown(key, { resolveDoc }, { subLevel: 0 }) : '',
      piece: pc && domains.length ? { ...pc, n: i + 1, total: PIECES.length, svg: fleurEtape(i + 1, cfgOf(), { labels: false }) } : null,
      links: liensQuestionnaire(c.id, domains),
      next,
      done: chapitreFini(c.id),
    })}
    <details class="cx-long" id="ch-${c.id}-long" open><summary><span>Le chapitre complet, version longue</span><span class="muted small">environ ${readingMinutes(md)} minutes · sources et niveaux de preuve</span></summary><div class="prose">${html}</div></details>
  </section>`;
}

/** Les chapitres à terminer avant le test final (comme le verrou de la chrysalide). */
export function verrouHTML() {
  const reste = chapitresRestants();
  return `<p class="pre-label">Pour ouvrir le test final</p>
    <p class="pre-verrou-t">${reste.length ? `<b>Il te reste ${reste.length === 1 ? 'un chapitre' : `${reste.length} chapitres`} à terminer.</b> Le test final s’ouvre quand les huit le sont : trois notions appliquées dans chacun.` : '<b>Les huit chapitres sont terminés.</b> Le test final t’attend.'}</p>
    <ul class="pre-ticks">${CHAPTERS.map((c, i) => {
      const ok = chapitreFini(c.id);
      return `<li class="${ok ? 'ok' : 'no'}"><span aria-hidden="true">${ok ? '✓' : '○'}</span>${ok ? `${i + 1} · ${escapeHtml(c.short)}` : `<a href="#comprendre/${c.id}">${i + 1} · ${escapeHtml(c.short)}</a>`}<span class="sr-only">${ok ? ' (terminé)' : ' (à terminer)'}</span></li>`;
    }).join('')}</ul>`;
}

/** Le diplôme (dessiné et téléchargé par main.js avec app/diplome.js), comme le diplôme de la chrysalide. */
function diplomeHTML() {
  return `<section id="ch-diplome" class="pre-diplome" aria-labelledby="ch-dip-t"${diplomeActuel() ? '' : ' hidden'}>
    <p class="pre-label">Les racines sont terminées</p>
    <h2 id="ch-dip-t" data-sub="Ton diplôme">Diplôme : les racines du bonheur</h2>
    <p>Télécharge ton diplôme : c’est une image à garder, et c’est aussi <b>la clé du test</b>. Il s’ouvre dès le téléchargement, et reste ouvert dans ce navigateur. Sur un autre appareil, il suffira de charger le diplôme.</p>
    <div class="pre-dip-form">
      <label for="dip-prenom">Ton prénom sur le diplôme <span class="muted">(facultatif, écrit seulement dans l’image)</span></label>
      <input id="dip-prenom" maxlength="30" autocomplete="off">
      <label class="pre-dip-check" for="dip-score"><input type="checkbox" id="dip-score"> Afficher mon score du test final</label>
    </div>
    <div class="pre-dip-view"><canvas id="dip-canvas" width="2000" height="1414" role="img" aria-label="Aperçu de ton diplôme : les racines du bonheur"></canvas></div>
    <div class="actions"><button type="button" class="btn primary" id="dip-dl">Télécharger mon diplôme</button></div>
    <p class="privacy" id="dip-done"${diplomeOuvert() ? '' : ' hidden'}>Diplôme téléchargé. Garde-le : il ouvre le test.</p>
    <p class="muted small">Le diplôme ne contient aucune réponse. Il atteste un parcours de lecture, pas une compétence. Comme tout se passe sur ton appareil, rien n’empêche d’en fabriquer un : il sert de repère et de clé, pas de preuve.</p>
  </section>`;
}

/** Sortie des racines (après le test final) : préparer à répondre, dire ce que fera la fleur, ouvrir le test. */
function sortieHTML() {
  return `<section id="ch-sortie" class="pre-sortie" aria-labelledby="ch-sortie-t"${diplomeOuvert() ? '' : ' hidden'}>
    <p class="pre-label">Diplôme en poche · le test est ouvert</p>
    <h2 id="ch-sortie-t" data-sub="Avant le test">La fleur est prête. Il lui manque tes réponses.</h2>
    <p>Ce que tu viens de lire sert deux fois : pour répondre aux questions, et pour lire ta fleur. Quatre conseils avant de commencer.</p>
    <ol class="pre-conseils">
      <li><b>Pense à une semaine ordinaire</b>, pas à tes meilleurs ni à tes pires jours (chapitre 4).</li>
      <li><b>Réponds pour ce que tu vis</b>, pas pour ce que tu voudrais vivre. Une réponse basse n’est pas une faute : c’est elle qui dit où agir.</li>
      <li><b>Dans le doute, passe.</b> Une question passée ne compte pas dans le calcul.</li>
      <li><b>Ne cherche pas à tout corriger.</b> La fleur montrera trois pétales au plus à travailler d’abord (chapitres 6 et 7).</li>
    </ol>
    <p class="pre-sortie-lim">Ta fleur n’est ni un diagnostic ni une note. Elle montre ce qui te porte, ce qui pèse, et par quoi commencer. Si quelque chose pèse lourdement et depuis longtemps, c’est le moment d’en parler à un médecin ou à un psychologue, fleur en main.</p>
    <a class="btn anis" href="#questionnaire">Commencer le test</a>
  </section>`;
}

function garderHTML() {
  const reste = chapitresRestants();
  return `<section id="ch-garder" class="pre-sec" aria-labelledby="ch-garder-t">
    <p class="eyebrow">Pour finir</p>
    <h1 id="ch-garder-t" class="pre-h">Ce qu’il faut garder</h1>
    <div class="pre-conv">
      <h2 id="ch-garder-actions" data-sub="Dix actions rentables">Dix actions à garder après lecture</h2>
      <p class="pre-conv-lead">Les actions les plus rentables, d’après l’ensemble du guide. Une à trois suffisent pour commencer.</p>
      <ol>${SUMMARY_ACTIONS.map((a) => `<li><span>${escapeHtml(a)}</span></li>`).join('')}</ol>
      <h3 id="ch-garder-erreurs" data-sub="Six erreurs à éviter">Et six erreurs à éviter</h3>
      <ul class="bh-errors">${SUMMARY_ERRORS.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}</ul>
    </div>
    <aside class="pre-verrou" id="ch-verrou" aria-label="Les chapitres terminés"${reste.length ? '' : ' hidden'}>${verrouHTML()}</aside>
    <div id="ch-quiz-wrap"${reste.length ? ' hidden' : ''}>${quizHTML()}</div>
    ${diplomeHTML()}
    ${sortieHTML()}
    <div class="home-links">
      <a href="#lire/synthese-detail"><b>Synthèse exécutive</b><span>Vingt enseignements, dix erreurs et dix actions, en deux pages.</span></a>
      <a href="#comprendre/decider"><b>Bonus · Comment décider</b><span>Sachant tout ça, comment choisir un poste, un logement, un changement de vie.</span></a>
      <a href="#exemple"><b>Le rapport de Camille</b><span>Voir, sur un exemple fictif, à quoi ressemble une fleur et son plan.</span></a>
    </div>
  </section>`;
}

/**
 * @param {Record<string,string>} docs contenu Markdown des documents, par chemin (docs/…)
 * @param {(path: string) => string|null} resolveDoc adresse du site pour un document du dépôt
 * @param {string} sub page demandée : 'intro', un identifiant de chapitre, ou 'garder'
 * @param {object|null} cfg configuration du test (domaines, seuils) : liens et fleur en construction
 */
export function comprendreHTML(docs, resolveDoc, sub = 'intro', cfg = null) {
  cfgCur = cfg;
  const domains = cfg?.domains || [];
  const cur = comprendrePageOf(sub);
  const P = cPages(), label = P.find(([k]) => k === cur);
  const body = cur === 'intro' ? introHTML(docs) : cur === 'garder' ? garderHTML() : chapterHTML(docs, resolveDoc, domains, cur);
  return `<div class="layout pre-layout">
  <aside class="rail rail-left" aria-label="Pages des racines"><p class="rail-title">Les racines</p>${cFil('ch-fil', cur)}</aside>
  <article class="pre bh-guide" data-page="${cur}">
  <details class="runhead only-narrow" id="ch-runhead"><summary><span class="rh-k" id="ch-rh-k">${label[2] ? `${label[2]} · ` : ''}${escapeHtml(label[3])}</span><span class="rh-s" id="ch-rh-s"></span></summary>${cFil('ch-fil-2', cur)}</details>
  ${body}
  ${pager(cur)}
  <p class="muted small pre-foot">Ce guide relève de l’information scientifique générale et de l’aide à la décision. Il ne remplace pas une évaluation médicale, psychologique ou psychiatrique en cas de trouble mental, douleur chronique, insomnie sévère, idées suicidaires, addiction, traumatisme, violence relationnelle ou isolement majeur.</p>
  </article>
  <aside class="rail rail-right" aria-label="Dans cette page">${TOUS_CHAPITRES.some((c) => c.id === cur)
    ? `<p class="rail-title">Dans ce chapitre</p><ol class="fil" id="cx-fil" data-static="1">${cxSteps(cur).map((t, k) => `<li class="${k ? '' : 'here'}"><button type="button" data-cx-rail="${k}"><span></span><span>${escapeHtml(t)}</span></button></li>`).join('')}<li><a href="#ch-${cur}-long" data-cx-long><span></span><span>Version longue</span></a></li></ol>`
    : '<p class="rail-title">Dans cette page</p><ol class="fil" id="ch-sub"></ol>'}</aside>
</div>`;
}
