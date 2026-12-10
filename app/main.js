// Interface du site Bonheur, organisée comme Psytest : pages de lecture (accueil, Comprendre, Le test,
// L'Art d'être heureux, Méthode et sources, documents complémentaires), questionnaire par parties et rapport.
// Rien n'est envoyé : les réponses restent dans ce navigateur (localStorage) ou dans un fichier de reprise.
import { emptyState, normalizeState, summaries, progress, domainScore, classify } from './engine.js';
import { serialize, parse } from './resume.js';
import { reportHTML, REPORT_SECTIONS } from './report.js';
import { methodeHTML } from './methode.js';
import { homeHTML, homeAnim, HOME_SECTIONS } from './home.js';
import { camilleState } from './exemple.js';
import { fleurSVG, petalsOf } from './fleur.js';
import { comprendreHTML, comprendreSpy, resetComprendreSpy, comprendrePageOf } from './comprendre.js';
import { wireFormation, RAPPELS, cxSteps } from './formation.js';
import { presentationHTML } from './presentation.js';
import { parcoursLoad, parcoursReset, chapitreFini, chapitreTermine, chapitreEnCours, noteChapitre, quizEnCours, noteQuiz, quizFini, comprendreFini, chapitresRestants, parcoursCode, parcoursFromCode, parcoursDetails, parcoursRestore, diplomeActuel, diplomeOuvert, diplomeTelecharge, diplomeCharge } from './parcours.js';
import { dessinerDiplome, dipPolicesPretes, diplomePNG, diplomeNomFichier, lireCle, cleValide } from './diplome.js';
import { QUIZ } from './formation.js';
import { artHTML, artBind } from './art.js';
import { CHAPTERS, BONUS, TOUS_CHAPITRES, ANNEXES } from './content.js';
import { escapeHtml, renderMarkdown, splitTitle } from './markdown.js';
import { textSummary } from './engine.js';

const $ = (sel, root = document) => root.querySelector(sel);
const esc = escapeHtml;
const STORAGE_KEY = 'bonheur-questionnaire-v3'; // même clé que l'ancien site : les réponses déjà saisies sont conservées

let cfg, DOCS = {}, ART = null;
const state = { view: 'home', screen: 0, pos: 'open', landing: null, sub: [], q: null, notice: null, meta: { date: new Date().toLocaleDateString('fr-FR'), who: '' } };

function readJSON(id) {
  const el = document.getElementById(id);
  return el ? JSON.parse(el.textContent) : null;
}

// ---------- Réponses : gardées dans ce navigateur ----------
function loadAnswers() {
  try { const raw = JSON.parse(localStorage.getItem(STORAGE_KEY)); return raw ? normalizeState(cfg, raw) : emptyState(cfg); } catch { return emptyState(cfg); }
}
function saveAnswers() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.q)); } catch { /* stockage indisponible : le fichier de reprise reste possible */ }
}
// Le dernier endroit du parcours (racines, test, fleur) et, dans le test, la question ouverte : au retour sur le site,
// on y revient tout seul (demande de David, 1er décembre 2026). Les pages annexes ne le changent pas.
const LIEU_KEY = 'bonheur-lieu-v1';
function saveLieu() {
  const v = state.view;
  if (!['comprendre', 'screen', 'end'].includes(v)) return;
  try { localStorage.setItem(LIEU_KEY, JSON.stringify({ h: location.hash, p: v === 'screen' ? state.pos : null })); } catch { /* rien */ }
}
function loadLieu() {
  try {
    const x = JSON.parse(localStorage.getItem(LIEU_KEY) || 'null');
    if (!x || typeof x.h !== 'string' || !/^#(comprendre|questionnaire\/\d+|plan)\b/.test(x.h)) return null;
    return { h: x.h, p: x.p === 'open' || x.p === 'review' || Number.isInteger(x.p) ? x.p : null };
  } catch { return null; }
}
const started = () => progress(cfg, state.q).answered > 0;
// Le test s'ouvre avec le diplôme des racines du bonheur, téléchargé ou chargé (décisions de David, 1er décembre 2026,
// comme dans Papillon). Les personnes qui avaient déjà commencé à répondre gardent l'accès.
const qOpen = () => diplomeOuvert() || started();

// ---------- Icônes (style Lucide, comme Psytest et ddlab.fr) ----------
const ICONS = {
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pause: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  left: '<path d="M15 6l-6 6 6 6"/>',
  right: '<path d="M9 6l6 6-6 6"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  upload: '<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',
  print: '<path d="M7 9V4h10v5M7 17H5a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2"/><rect x="7" y="14" width="10" height="6" rx="1"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  compass: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z"/>',
  trending: '<path d="M22 7 13.5 15.5 8.5 10.5 2 17"/><path d="M16 7h6v6"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  phone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
  briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
};
const icon = (name) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
// Pictogramme et teinte de chaque domaine (teintes DD Lab : sapin, orange, anis, crème)
const DOMAIN_LOOK = {
  sommeil: ['moon', 'sapin'], relations: ['users', 'orange'], activite: ['zap', 'anis'], sante: ['heart', 'creme'],
  autonomie: ['compass', 'sapin'], competence: ['trending', 'orange'], sens: ['target', 'anis'], finances: ['wallet', 'creme'],
  numerique: ['phone', 'sapin'], travail: ['briefcase', 'orange'], couple: ['link', 'anis'], environnement: ['sun', 'creme'],
};
const look = (d) => DOMAIN_LOOK[d.id] || ['target', 'sapin'];

// ---------- Pages et adresses ----------
// Pages de lecture du menu : [vue, ancre, libellé long, libellé court]
const PAGES = [
  ['home', '#', 'Accueil', 'Accueil'],
  ['comprendre', '#comprendre', '1 · Les racines', '1 Racines'],
  ['questionnaire', '#questionnaire', '2 · Le test', '2 Test'],
  ['art', '#art/adulte', 'L’Art d’être heureux', 'L’Art'],
  ['methode', '#methode', 'Méthode et sources', 'Méthode'],
];
const navOf = (view) => (view === 'lire' ? 'methode' : view);

const chapterOfDoc = new Map(TOUS_CHAPITRES.map((c) => [c.doc, c.id]));
const annexOfDoc = new Map(ANNEXES.map((a) => [a.doc, a.id]));
/** Adresse du site pour un document du dépôt (liens entre documents Markdown). */
function resolveDoc(path) {
  if (chapterOfDoc.has(path)) return `#comprendre/${chapterOfDoc.get(path)}`;
  if (annexOfDoc.has(path)) return `#lire/${annexOfDoc.get(path)}`;
  return null;
}

function safeDecode(s) {
  try { return decodeURIComponent(s); } catch { return s; }
}

/** Anciennes adresses (#/synthese, #/lire/…, #/art-heureux/…) vers les nouvelles. */
function legacy(hash) {
  const m = hash.match(/^#\/(.*)$/);
  if (!m) return null;
  const [page, id = '', ...rest] = safeDecode(m[1]).split('/').filter(Boolean);
  if (!page || page === 'accueil') return '#';
  if (page === 'synthese' || page === 'guide') return '#comprendre';
  if (page === 'questionnaire') return '#questionnaire';
  if (page === 'tableau-de-bord') return '#lire/tableau-de-bord';
  if (page === 'sources') return '#lire/references';
  if (page === 'art-heureux') return `#art/${[id || 'adulte', ...rest].join('/')}`;
  if (page === 'lire') {
    if (TOUS_CHAPITRES.some((c) => c.id === id)) return `#comprendre/${id}`;
    if (id === 'synthese-detail' || ANNEXES.some((a) => a.id === id)) return `#lire/${id}`;
    return '#comprendre';
  }
  return '#';
}

function route() {
  const old = legacy(location.hash);
  if (old !== null) history.replaceState(null, '', old === '#' ? location.pathname : old);
  const [page = '', ...sub] = safeDecode(location.hash.replace(/^#/, '')).split('/').filter(Boolean);
  state.sub = sub;
  if (page === 'comprendre') state.view = 'comprendre';
  else if (page === 'questionnaire' && sub[0] && /^\d+$/.test(sub[0]) && !qOpen()) state.view = 'questionnaire';
  else if (page === 'questionnaire' && sub[0] && /^\d+$/.test(sub[0])) {
    const screen = Math.min(Math.max(+sub[0] - 1, 0), cfg.domains.length - 1);
    // Nouvelle partie : on arrive sur son ouverture (ou sur son résumé quand on revient en arrière).
    if (state.view !== 'screen' || screen !== state.screen) state.pos = state.landing ?? 'open';
    state.landing = null;
    state.view = 'screen'; state.screen = screen;
  }
  else if (page === 'questionnaire') state.view = 'questionnaire';
  else if (page === 'plan') state.view = 'end';
  else if (page === 'exemple') state.view = 'exemple';
  else if (page === 'art' && ART) state.view = 'art';
  else if (page === 'methode') state.view = 'methode';
  else if (page === 'lire' && ANNEXES.some((a) => a.id === sub[0])) state.view = 'lire';
  else state.view = 'home';
}

/** Change de page par l'adresse (le bouton Retour du navigateur fonctionne). */
const goHash = (h) => { if (location.hash === h) { route(); render(); window.scrollTo(0, 0); } else location.hash = h; };
const goScreen = (i) => goHash(`#questionnaire/${i + 1}`);

// ---------- En-tête et pied de page ----------
function progressBar() {
  const segs = summaries(cfg, state.q).map((d) => {
    const p = d.skipped ? 100 : Math.round((100 * d.answered) / d.total);
    return `<i style="--w:${d.total};--p:${p}%" class="${state.view === 'screen' && d.index === state.screen ? 'current' : ''}"></i>`;
  }).join('');
  const pr = progress(cfg, state.q);
  const pct = Math.round((100 * pr.done) / pr.total);
  return `<div class="progress" role="progressbar" aria-label="Progression du test" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-valuetext="${pr.done} réponses sur ${pr.total}">${segs}</div>`;
}

function siteNav() {
  const cur = navOf(state.view);
  return `<nav class="site-nav" aria-label="Pages du site">${PAGES.map(([v, hash, long, short]) =>
    `<a href="${hash}"${v === 'home' ? ' class="nav-home"' : ''}${cur === v ? ' aria-current="page"' : ''}>${long !== short ? `<span class="lbl-long">${long}</span><span class="lbl-short">${short}</span>` : long}</a>`).join('')}</nav>`;
}

// Parcours des racines dans l'en-tête (comme la chrysalide) : une case par page, celles déjà ouvertes en sapin.
function journeyHTML() {
  const pages = ['intro', ...CHAPTERS.map((c) => c.id), 'garder', ...BONUS.map((c) => c.id)];
  const cur = comprendrePageOf(state.sub[0]);
  const ci = CHAPTERS.findIndex((c) => c.id === cur), bonus = BONUS.some((c) => c.id === cur);
  const left = bonus ? `Chapitre bonus · <span id="cx-jt">${esc(cxSteps(cur)[0])}</span>` : ci >= 0 ? `Chapitre ${ci + 1} sur ${CHAPTERS.length} · <span id="cx-jt">${esc(cxSteps(cur)[0])}</span>` : cur === 'intro' ? `Introduction · ${CHAPTERS.length} chapitres` : 'Pour finir · dix actions et le test final';
  const right = bonus ? 'Facultatif, hors diplôme' : ci >= 0 ? (ci < CHAPTERS.length - 1 ? `${CHAPTERS.length - 1 - ci} chapitre${CHAPTERS.length - 1 - ci > 1 ? 's' : ''} après celui-ci` : 'Dernier chapitre') : cur === 'intro' ? `${CHAPTERS.length} chapitres à parcourir` : '';
  return `<div class="journey"><p><span>${left}</span><span>${right}</span></p><ol aria-hidden="true">${pages.map((k) => `<li data-j="${k}" class="${k === cur ? 'cur' : ''}${chapitreFini(k) || (k === 'garder' && comprendreFini()) ? ' seen' : ''}"></li>`).join('')}</ol></div>`;
}

function header(title, sub = '') {
  const reading = !['screen', 'end', 'exemple'].includes(state.view);
  return `<header class="top"><a class="skip-main" id="skip-main" href="#app">Aller au contenu</a><div class="top-row">
      <a class="brand" href="#" aria-label="Bonheur, accueil"><i>DD</i><span>Bonheur</span></a>
      ${reading ? siteNav() : `<div class="top-title"><b>${esc(title)}</b>${sub ? `<span>${sub}</span>` : ''}</div>`}
      ${state.view === 'comprendre' ? `<button class="btn small top-keep" data-keep>${icon('download')}<span>Enregistrer<span class="lbl-long"> ma progression</span></span></button>` : ''}
      ${state.view === 'screen' ? `<button class="btn small" id="pause">${icon('pause')}<span>Pause<span class="lbl-long"> et sauvegarde</span></span></button>` : ''}
      ${state.view === 'end' || state.view === 'exemple' ? `<a class="btn small" href="#">${icon('left')}<span>Accueil</span></a>` : ''}
    </div>
    ${state.view === 'screen' ? progressBar() : state.view === 'comprendre' ? journeyHTML() : '<div class="top-pad"></div>'}
  </header>`;
}

function siteFooter() {
  return `<footer class="site"><span>Information générale, pas diagnostic. Un projet <a href="https://ddlab.fr" rel="noopener">DD Lab</a>.</span><span><a href="#comprendre">Les racines</a> · <a href="#questionnaire">Le test</a> · <a href="#art/adulte">L’Art d’être heureux</a> · <a href="#methode">Méthode et sources</a> · Version du test ${esc(cfg.version)}</span>
    <span><a href="https://ddlab.fr/mentions-legales#bonheur">© 2026 David Devesa · Mentions légales</a></span>
    <span><button type="button" class="hv-linkbtn" id="reset-progress">Effacer ma progression locale</button></span></footer>`;
}

/** Première partie à faire : la première incomplète (ou la première). */
const firstOpen = () => Math.max(summaries(cfg, state.q).findIndex((d) => !d.complete && !d.skipped), 0);

// ---------- Vues de lecture ----------
function homeView() {
  return `${header('Bonheur')}${homeHTML({ cfg, started: started(), open: qOpen(), notice: state.notice })}${siteFooter()}`;
}
function comprendreView() {
  return `${header('Les racines')}${comprendreHTML(DOCS, resolveDoc, state.sub[0], cfg)}${siteFooter()}`;
}
function questionnaireView() {
  return `${header('Le test')}${presentationHTML(cfg, { started: started(), first: firstOpen(), notice: state.notice, locked: !qOpen() })}${siteFooter()}`;
}
function methodeView() {
  return `${header('Méthode et sources')}${methodeHTML(cfg)}${siteFooter()}`;
}
function artView() {
  return `${header('L’Art d’être heureux')}${artHTML(ART, state.sub)}${siteFooter()}`;
}

/** Documents complémentaires : un document par page, sommaire à gauche, sous-parties à droite. */
function lireView() {
  const a = ANNEXES.find((x) => x.id === state.sub[0]);
  const { title, body } = splitTitle(DOCS[a.doc] || '');
  const html = renderMarkdown(body, { prefix: 'doc-', resolveDoc }, { shift: 0, subLevel: 2 });
  const fil = (id) => `<ol class="fil" id="${id}">${ANNEXES.map((x) => `<li class="${x.id === a.id ? 'here' : ''}"><a href="#lire/${x.id}"><span class="num"></span><span>${esc(x.title)}</span></a></li>`).join('')}</ol>`;
  return `${header(a.title)}
  <div class="layout pre-layout">
    <aside class="rail rail-left" aria-label="Documents complémentaires"><p class="rail-title">Documents</p>${fil('doc-fil')}</aside>
    <article class="pre bh-guide">
      <header class="pre-head">
        <p class="eyebrow">${esc(a.kicker)}</p>
        <h1>${esc(title || a.title)}</h1>
        <p class="pre-central">${esc(a.description)}</p>
        ${html.includes('class="mermaid"') ? '<p>Les diagrammes sont chargés depuis jsDelivr à ta demande. Tes réponses restent dans ton navigateur.</p><button class="btn small" id="load-diagrams" type="button">Afficher les diagrammes</button><p class="muted small" id="diagram-status" role="status"></p>' : ''}
      </header>
      <details class="runhead only-narrow" id="doc-runhead"><summary><span class="rh-k">Documents</span><span class="rh-s">${esc(a.title)}</span></summary>${fil('doc-fil-2')}</details>
      <section class="pre-sec" id="doc"><div class="prose">${html}</div></section>
      <div class="actions" style="margin-top:24px"><a class="btn" href="#methode">${icon('left')}Méthode et sources</a><a class="btn primary" href="#questionnaire">Le test</a></div>
    </article>
    <aside class="rail rail-right" aria-label="Dans ce document"><p class="rail-title">Dans ce document</p><ol class="fil" id="doc-sub">${
      [...html.matchAll(/<h2 id="([^"]+)" data-sub="([^"]*)"/g)].map(([, id, t]) => `<li data-for="${id}"><a href="#${id}" data-anchor="${id}"><span></span><span>${t}</span></a></li>`).join('')}</ol></aside>
  </div>
  ${siteFooter()}`;
}

// ---------- Questionnaire : une question à la fois (comme Papillon, PNP06/Psytest 2.0.13) ----------
// Chaque domaine : un écran d'ouverture, ses cinq questions une par une, puis un résumé de la partie.
// state.pos : 'open' (ouverture), un numéro de question (0 à 4) ou 'review' (résumé).

const WHEN_DEFAULT = 'Ces dernières semaines';
const WHEN_RE = /^(Sur les 7 derniers jours|Cette semaine),\s*/;
const capFirst = (t) => t.charAt(0).toUpperCase() + t.slice(1);
/** Période d'une question et texte affiché : le début de phrase qui répète la période passe dans la pastille. */
function questionParts(d, i) {
  const q = d.questions[i];
  const m = q.match(WHEN_RE);
  return m ? { when: 'Ces 7 derniers jours', text: capFirst(q.slice(m[0].length)) } : { when: WHEN_DEFAULT, text: q };
}
/** Souligne les mots clés de la question (questionnaire.json, champ keys), à l'écran seulement. */
function keyed(text, keys) {
  if (!keys?.length) return esc(text);
  const low = text.toLowerCase(), spans = [];
  for (const k of [...keys].sort((a, b) => b.length - a.length)) {
    const i = low.indexOf(k.toLowerCase());
    if (i >= 0 && !spans.some(([a, b]) => i < b && i + k.length > a)) spans.push([i, i + k.length]);
  }
  spans.sort((a, b) => a[0] - b[0]);
  let out = '', p = 0;
  for (const [a, b] of spans) { out += `${esc(text.slice(p, a))}<mark class="kw">${esc(text.slice(a, b))}</mark>`; p = b; }
  return out + esc(text.slice(p));
}

const answerOf = (d, i) => state.q.answers[d.id]?.[i];
const isAnswered = (d, i) => Number.isInteger(answerOf(d, i));
const firstMissingQ = (d) => d.questions.findIndex((_, i) => !isAnswered(d, i));

function answersHTML(d, i) {
  const v = answerOf(d, i);
  const gauge = (k) => `<span class="gauge g5" aria-hidden="true">${[0, 1, 2, 3, 4].map((j) => `<i class="${j <= k ? 'on' : ''}"></i>`).join('')}</span>`;
  return `<div class="answers graded" role="radiogroup" aria-labelledby="q-label">${cfg.scale.map((s, k) =>
    `<button type="button" class="ans${v === s.code ? ' sel' : ''}" role="radio" aria-checked="${v === s.code}" data-a="${s.code}"><span class="key" aria-hidden="true">${k + 1}</span><span class="lbl">${esc(s.label)}</span>${gauge(k)}</button>`).join('')}</div>`;
}

function questionCard(d, i) {
  const { when, text } = questionParts(d, i);
  const before = i > 0 ? questionParts(d, i - 1).when : null;
  const changed = before && before !== when;
  return `<article class="qcard" id="item-${d.id}-${i}">
    <p class="when${changed ? ' changed' : ''}">${icon('clock')}<span>${esc(when)}</span></p>${changed ? '<p class="when-chg" role="status">La période change</p>' : ''}
    <h2 class="qt" id="q-label" tabindex="-1"><span class="sr-only">Question ${i + 1} sur ${d.questions.length}, ${esc(when)} : </span>${keyed(text, d.keys?.[i])}</h2>
    ${answersHTML(d, i)}
  </article>`;
}

function openingView(d) {
  const st = domainScore(state.q, d);
  const first = state.screen === 0;
  const n = cfg.domains.length;
  const whens = [...new Set(d.questions.map((_, i) => questionParts(d, i).when))];
  let body;
  if (st.skipped) {
    body = `<div class="note gate"><p>Tu as indiqué que ce domaine ne te concerne pas en ce moment : il n’entre pas dans le plan.</p><div class="actions"><button class="btn primary" id="next">${state.screen === n - 1 ? 'Voir ma fleur' : 'Partie suivante'}${icon('right')}</button><button class="btn small" id="unskip">Y répondre finalement</button></div></div>`;
  } else {
    body = `<div class="actions"><button class="btn primary big" id="begin">${st.answered && !st.complete ? 'Reprendre' : st.complete ? 'Revoir mes réponses' : 'Commencer'}${icon('right')}</button>${d.optional ? '<button class="btn" id="skip-domain">Ce domaine ne me concerne pas</button>' : ''}</div>`;
  }
  return `<section class="opening">
    <p class="k">Partie ${state.screen + 1} sur ${n}${d.optional ? ' · facultative' : ''}</p>
    <h2 tabindex="-1" id="q-label">${esc(d.title)}</h2>
    <p class="opening-focus">${esc(d.focus)}</p>
    <p class="when-big">${icon('clock')}<span>${esc(WHEN_DEFAULT)}</span></p>
    <p class="muted">${d.questions.length} questions${st.answered ? `, dont ${st.answered} déjà répondue${st.answered > 1 ? 's' : ''}` : ''}. ${whens.length > 1 ? 'Elles portent sur ta situation de ces dernières semaines, sauf quand une autre période est indiquée au-dessus de la question.' : 'Réponds selon ta situation réelle, pas selon celle que tu voudrais.'}</p>
    ${RAPPELS[d.id] ? `<p class="step-chrys"><b>Rappel des racines, <a href="#comprendre/${RAPPELS[d.id][0]}">chapitre ${CHAPTERS.findIndex((c) => c.id === RAPPELS[d.id][0]) + 1}</a>.</b> ${esc(RAPPELS[d.id][1])}</p>` : ''}
    ${d.optional ? '<p class="muted small">Cette partie est facultative : si elle ne te concerne pas en ce moment, elle n’entre pas dans le calcul.</p>' : ''}
    ${state.screen === Math.floor(n / 2) ? `<p class="bh-midway"><b>Point d’étape · la moitié du chemin.</b> ${state.screen} parties sur ${n} : la fleur a déjà ${summaries(cfg, state.q).filter((x) => x.score !== null).length} pétales. C’est un bon moment pour une pause : « Pause et sauvegarde » garde tes réponses.</p>` : ''}
    ${first ? `<p class="kbd-tip"><b>Pour aller vite.</b> Touche une réponse : la question suivante arrive d’elle-même, au même endroit. « Précédente » permet toujours de revenir.<span class="only-fine"> Sur ordinateur, les touches <kbd>1</kbd> à <kbd>5</kbd> répondent, <kbd>←</kbd> pour revenir, <kbd>→</kbd> pour passer.</span></p>` : ''}
    ${body}
  </section>`;
}

/** Résumé de la partie : chaque réponse (un toucher ramène à la question), puis ce que donne le domaine. */
function reviewView(d) {
  const st = domainScore(state.q, d);
  const last = state.screen === cfg.domains.length - 1;
  const missing = st.total - st.answered;
  const cls = classify(cfg, st.score);
  const enough = st.answered >= cfg.thresholds.minAnswers;
  const row = (_, i) => {
    const v = answerOf(d, i);
    return `<li><button type="button" data-jump="${i}" class="${Number.isInteger(v) ? '' : 'miss'}"><span class="rv-q">${esc(questionParts(d, i).text)}</span><span class="rv-a">${Number.isInteger(v) ? esc(cfg.scale[v].label) : '<i>Sans réponse</i>'}</span></button></li>`;
  };
  return `<section class="review">
    <p class="k">Fin de la partie ${state.screen + 1}</p>
    <h2 tabindex="-1" id="q-label">${esc(d.title)}</h2>
    <p class="muted">${missing ? `${missing} question${missing > 1 ? 's' : ''} sans réponse. Tu peux y revenir, ou continuer : rien n’est bloquant.` : 'Toutes les questions ont une réponse.'} Touche une ligne pour changer la réponse.</p>
    <ol class="rv-list">${d.questions.map(row).join('')}</ol>
    ${enough ? `<div class="rv-result lvl-${cls.lvl}"><p class="pre-label">Ce que donne ce domaine</p><p><b>${esc(capFirst(cls.label))}</b> · ${st.score.toFixed(1).replace('.', ',')} sur 4</p></div>` : ''}
    <figure class="rv-fleur">${fleurSVG(petalsOf(summaries(cfg, state.q)), { center: 'Toi', title: 'Ta fleur en train de se dessiner', cls: 'fl-mini' })}<figcaption><b>Ta fleur se dessine.</b> ${summaries(cfg, state.q).filter((x) => x.score !== null).length} pétale${summaries(cfg, state.q).filter((x) => x.score !== null).length > 1 ? 's' : ''} sur ${cfg.domains.length}. Elle sera complète à la fin du test.</figcaption></figure>
    <div class="bh-help">
      <div><b>Si ce domaine ressort bas</b><p>${esc(d.primaryActions?.[0] || d.actions)}</p></div>
      <div><b>Si ce domaine est solide</b><p>${esc(d.maintain)}</p></div>
    </div>
    ${last ? `<div class="bh-before"><p class="pre-label">Avant de voir ta fleur</p><ol>
      <li><b>Ce n’est pas une note</b> : douze pétales, qui peuvent aller dans des sens différents.</li>
      <li><b>Le rouge d’abord</b> : trois pétales au plus à travailler, le reste est à protéger.</li>
      <li><b>Une à trois actions</b>, sept jours, puis on regarde ce qui a bougé.</li></ol></div>` : ''}
    <div class="actions"><button class="btn primary big" id="next">${last ? 'Voir ma fleur' : 'Partie suivante'}${icon('right')}</button></div>
  </section>`;
}

function partsFil() {
  return `<ol class="fil">${summaries(cfg, state.q).map((d) => {
    const p = d.skipped ? 100 : Math.round((100 * d.answered) / d.total);
    const full = d.complete || d.skipped;
    const cls = [d.index === state.screen ? 'here' : full ? 'past' : '', full ? 'complete' : ''].join(' ');
    return `<li class="${cls}"><button data-go="${d.index}" style="--p:${p}%" ${d.index === state.screen ? 'aria-current="step"' : ''}><span class="num">${d.index + 1}</span><span>${esc(d.title)}</span><span class="cnt">${d.skipped ? '—' : `${d.answered}/${d.total}`}</span></button></li>`;
  }).join('')}</ol>`;
}

function screenView() {
  const d = cfg.domains[state.screen];
  if (typeof state.pos === 'number' && (state.pos < 0 || state.pos >= d.questions.length)) state.pos = 'open';
  if (state.q.skipped[d.id] && state.pos !== 'open') state.pos = 'open';
  const pr = progress(cfg, state.q), st = domainScore(state.q, d);
  const n = cfg.domains.length;
  const qi = typeof state.pos === 'number' ? state.pos : null;
  const [ic, tint] = look(d);
  const body = qi !== null ? questionCard(d, qi) : state.pos === 'review' ? reviewView(d) : openingView(d);
  const dots = `<ol class="qdots" aria-hidden="true">${d.questions.map((_, i) => `<li class="${i === qi ? 'cur' : isAnswered(d, i) ? 'done' : ''}"></li>`).join('')}</ol>`;
  const answered = qi !== null && isAnswered(d, qi);
  return `${header(d.title, `Partie ${state.screen + 1}/${n} · <span id="top-count">${pr.done}</span>/${pr.total}<span class="lbl-long"> réponses</span>`)}
  <div class="qwrap">
    <div class="qbar">
      ${qi === null ? `<button class="btn ghost small" id="prev">${icon('left')}${state.pos === 'open' && state.screen === 0 ? 'Présentation' : 'Précédente'}</button>` : '<span></span>'}
      <span class="qpart"><span class="ti t-${tint}">${icon(ic)}</span><span>${esc(d.title)}</span></span>
      <span class="qcount">${qi !== null ? `Question <b>${qi + 1}</b>/${d.questions.length}` : st.skipped ? '—' : `${st.answered}/${st.total}`}</span>
    </div>
    ${dots}
    ${state.notice ? `<div class="note warn">${state.notice}</div>` : ''}
    <div class="stage${qi !== null ? ' is-q' : ''}" id="stage" aria-live="polite">${body}</div>
    ${qi !== null ? `<div class="qnav"><button class="btn ghost small" id="prev2">${icon('left')}Précédente</button><button class="btn ${answered ? 'primary' : 'ghost'} small" id="skip">${answered ? 'Suivante' : 'Passer'}${icon('right')}</button></div>` : ''}
    <details class="parts"><summary>Tous les domaines</summary><div id="parts-fil">${partsFil()}</div></details>
  </div>`;
}

// ---------- Rapport ----------
const reportFil = (id) => `<ol class="fil" id="${id}">${REPORT_SECTIONS.map(([sid, label]) => `<li data-sec="${sid}"><a href="#${sid}" data-anchor="${sid}"><span class="num"></span><span>${esc(label)}</span></a></li>`).join('')}</ol>`;

function endView() {
  const pr = progress(cfg, state.q);
  const complete = pr.done === pr.total;
  return `${header('Ta fleur et ton plan', `${pr.answered} réponses sur ${pr.total}`)}
  <div class="layout">
    <aside class="rail rail-left" aria-label="Sommaire du rapport"><p class="rail-title">Sommaire</p>${reportFil('rep-fil')}</aside>
    <div class="content">
      <section class="toolbar">
        <div style="display:grid;gap:8px">
          <p class="eyebrow">Étape 3 sur 3 · Ta fleur</p>
          <h2>${complete ? 'Ta fleur est prête' : 'Ta fleur, à compléter'}</h2>
          <p class="sub">${pr.answered} réponses sur ${pr.total}. ${complete ? 'Garde-la, teste une à trois actions pendant 7 jours, puis réévalue dans 2 à 4 semaines.' : 'Les résultats sont provisoires : tu peux revenir compléter les domaines à tout moment, le plan se met à jour.'}</p>
        </div>
        <div class="meta-form">
          <label for="meta-who">Prénom ou initiales (facultatif)<input id="meta-who" value="${esc(state.meta.who)}" autocomplete="off"></label>
        </div>
        <div class="actions">
          <button class="btn anis" id="print">${icon('print')}Enregistrer en PDF</button>
          <button class="btn" id="copy-sum">${icon('copy')}Copier la synthèse</button>
          <button class="btn" id="dl-sum">${icon('download')}Synthèse (.txt)</button>
          <button class="btn" id="pause2">${icon('download')}Mes réponses (fichier de reprise)</button>
          <button class="btn ghost" id="back">${icon('left')}Revenir aux questions</button>
        </div>
        <p class="privacy" id="sum-status" aria-live="polite">${icon('lock')}<span>Rien ne quitte ton navigateur. Pour le PDF : dans la fenêtre d’impression, choisis « Enregistrer au format PDF ».</span></p>
        <p class="bh-reset"><button class="hv-linkbtn" id="reset" type="button">Effacer mes réponses de ce navigateur</button></p>
      </section>
      <details class="runhead only-narrow" id="runhead"><summary><span class="rh-k" id="rh-k">Résumé</span><span class="rh-s" id="rh-s"></span></summary>${reportFil('rep-fil-2')}</details>
      <div id="report">${reportHTML(cfg, state.q, state.meta)}</div>
    </div>
    <aside class="rail rail-right" aria-label="Sur cette section"><p class="rail-title">Sur cette section</p><ol class="fil" id="sub-fil"></ol></aside>
  </div>`;
}

/** Le rapport de Camille : exemple fictif, calculé par le même moteur (comme le rapport de Julie dans Papillon). */
function exempleView() {
  return `${header('Le rapport de Camille', 'Exemple fictif')}
  <div class="layout">
    <aside class="rail rail-left" aria-label="Sommaire du rapport"><p class="rail-title">Le parcours</p>${reportFil('rep-fil')}</aside>
    <div class="content">
      <section class="bh-exbanner">
        <p class="pill-k">Exemple fictif</p>
        <h2>Le rapport de Camille</h2>
        <p>Camille, 41 ans, n’existe pas : ses réponses ont été inventées. Le rapport ci-dessous est celui que le test calcule pour elle, de la même façon qu’il le fera pour toi.</p>
        <div class="actions"><a class="btn primary" href="#comprendre">Entrer dans les racines</a><a class="btn" href="#questionnaire">Faire le test</a><a class="btn ghost" href="#">${icon('left')}Retour à l’accueil</a></div>
      </section>
      <details class="runhead only-narrow" id="runhead"><summary><span class="rh-k" id="rh-k">Synthèse</span><span class="rh-s" id="rh-s"></span></summary>${reportFil('rep-fil-2')}</details>
      <div id="report">${reportHTML(cfg, camilleState(cfg), { date: '', who: '' }, { example: true })}</div>
    </div>
    <aside class="rail rail-right" aria-label="Sur cette section"><p class="rail-title">Sur cette section</p><ol class="fil" id="sub-fil"></ol></aside>
  </div>`;
}

// ---------- Rendu ----------
function render() {
  const app = $('#app');
  app.className = ['home', 'comprendre', 'questionnaire', 'screen', 'end', 'exemple', 'lire'].includes(state.view) ? 'wide' : '';
  lastSec = '';
  resetComprendreSpy();
  const views = { home: homeView, comprendre: comprendreView, questionnaire: questionnaireView, methode: methodeView, art: artView, lire: lireView, screen: screenView, end: endView, exemple: exempleView };
  app.innerHTML = (views[state.view] || homeView)();
  document.title = { home: 'Bonheur · La méthode Fleur', comprendre: `${{ intro: 'Les racines', garder: 'Pour finir' }[comprendrePageOf(state.sub[0])] || TOUS_CHAPITRES.find((c) => c.id === state.sub[0])?.short || 'Les racines'} · Bonheur`, questionnaire: 'Le test · Bonheur', methode: 'Méthode et sources · Bonheur', art: 'L’Art d’être heureux · Bonheur', lire: `${ANNEXES.find((a) => a.id === state.sub[0])?.title || 'Lire'} · Bonheur`, screen: `${cfg.domains[state.screen].title} · Le test`, end: 'Ta fleur · Bonheur', exemple: 'Le rapport de Camille · Bonheur' }[state.view];
  bind();
  // Menu défilant sur téléphone : la page en cours reste visible.
  const nav = document.querySelector('.site-nav'), curLink = nav?.querySelector('[aria-current]');
  if (nav && curLink && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = curLink.offsetLeft - nav.offsetLeft - 40;
  if (state.view === 'home') homeAnim();
  if (state.view === 'art') artBind(ART, state.sub, () => { const y = window.scrollY; render(); window.scrollTo(0, y); });
  spy();
}

let mermaidReady;
function loadMermaid() {
  if (!mermaidReady) {
    mermaidReady = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js';
      script.integrity = 'sha384-WmdflGW9aGfoBdHc4rRyWzYuAjEmDwMdGdiPNacbwfGKxBW/SO6guzuQ76qjnSlr';
      script.crossOrigin = 'anonymous';
      script.onload = () => resolve(window.mermaid);
      script.onerror = () => { script.remove(); reject(new Error('Mermaid indisponible')); };
      document.head.append(script);
    }).then((mermaid) => {
      mermaid.initialize({ startOnLoad: false, theme: 'base', securityLevel: 'strict', themeVariables: { primaryColor: '#e6efe9', primaryTextColor: '#0f2f2a', primaryBorderColor: '#123a33', lineColor: '#e8794f', secondaryColor: '#f6efe2', tertiaryColor: '#fffdf8', fontFamily: 'Inter, sans-serif' } });
      return mermaid;
    }).catch((error) => { mermaidReady = null; throw error; });
  }
  return mermaidReady;
}

async function renderMermaid(event) {
  const button = event.currentTarget;
  const status = $('#diagram-status');
  const blocks = [...document.querySelectorAll('.mermaid')];
  button.disabled = true;
  try {
    const mermaid = await loadMermaid();
    if (!button.isConnected) return;
    await mermaid.run({ nodes: blocks });
    status.textContent = 'Diagrammes affichés.';
  } catch {
    blocks.forEach((b) => b.classList.add('mermaid-fallback'));
    status.textContent = 'Diagrammes indisponibles. Leur description reste accessible.';
    button.disabled = false;
  }
}

// ---------- Fils d'Ariane : suivre la lecture ----------
let spyFrame = 0;
let lastSec = '';
function spy() {
  cancelAnimationFrame(spyFrame);
  spyFrame = requestAnimationFrame(() => {
    const line = window.innerHeight * 0.35;
    if (state.view === 'comprendre') {
      comprendreSpy();
      const box = $('#ch-sub');
      if (box?.dataset.fresh) { delete box.dataset.fresh; box.querySelectorAll('[data-anchor]').forEach(bindAnchor); }
    } else if (state.view === 'lire') {
      const subs = [...document.querySelectorAll('#doc [data-sub]')];
      let cur = null;
      for (const s of subs) { if (s.getBoundingClientRect().top <= line) cur = s; else break; }
      const ci = subs.indexOf(cur);
      document.querySelectorAll('#doc-sub li').forEach((li, k) => { li.className = k < ci ? 'past' : k === ci ? 'here' : ''; });
    } else if (state.view === 'home') {
      const secs = HOME_SECTIONS.map(([id]) => document.getElementById(id)).filter(Boolean);
      let ci = 0;
      secs.forEach((s, k) => { if (s.getBoundingClientRect().top <= line) ci = k; });
      document.querySelectorAll('#hv-fil li').forEach((li, k) => { li.className = k < ci ? 'past' : k === ci ? 'here' : ''; });
    } else if (state.view === 'end' || state.view === 'exemple') {
      const secs = [...document.querySelectorAll('#report .rep-page')];
      let cur = secs[0];
      for (const s of secs) { if (s.getBoundingClientRect().top <= line) cur = s; else break; }
      if (!cur) return;
      const idx = secs.indexOf(cur);
      for (const fil of ['#rep-fil', '#rep-fil-2']) document.querySelectorAll(`${fil} li`).forEach((li, k) => { li.className = k < idx ? 'past' : k === idx ? 'here' : ''; });
      const subs = [...cur.querySelectorAll('[data-sub]')];
      let curSub = null;
      for (const s of subs) { if (s.getBoundingClientRect().top <= line) curSub = s; else break; }
      if (cur.id !== lastSec) {
        lastSec = cur.id;
        $('#sub-fil').innerHTML = subs.length
          ? subs.map((s) => `<li data-for="${s.id}"><a href="#${s.id}" data-anchor="${s.id}"><span></span><span>${esc(s.dataset.sub)}</span></a></li>`).join('')
          : `<li class="here"><a href="#${cur.id}" data-anchor="${cur.id}"><span></span><span>${esc(cur.dataset.label || '')}</span></a></li>`;
        $('#sub-fil').querySelectorAll('[data-anchor]').forEach(bindAnchor);
      }
      const si = subs.indexOf(curSub);
      document.querySelectorAll('#sub-fil li[data-for]').forEach((li, k) => { li.className = k < si ? 'past' : k === si ? 'here' : ''; });
      if ($('#rh-k')) { $('#rh-k').textContent = cur.dataset.label || ''; $('#rh-s').textContent = curSub ? curSub.dataset.sub : ''; }
    }
  });
}
window.addEventListener('scroll', spy, { passive: true });
window.addEventListener('resize', spy);

// ---------- Interactions ----------
const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
/** Sommaires internes : défiler sans changer de page. */
function bindAnchor(a) {
  a.addEventListener('click', (e) => {
    const el = document.getElementById(a.dataset.anchor);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: smooth() });
    a.closest('details')?.removeAttribute('open');
  });
}

// ---------- Questionnaire : avancer, revenir, répondre ----------
let advanceTimer = 0;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Redessine l'écran du test sans bouger la page : la carte reste au même endroit. */
function show(focus = true) {
  clearTimeout(advanceTimer);
  render();
  saveLieu();
  window.scrollTo(0, 0);
  state.notice = null;
  if (focus) $('#q-label')?.focus({ preventScroll: true });
}
function nextDomain() { if (state.screen === cfg.domains.length - 1) goHash('#plan'); else goScreen(state.screen + 1); }
/** Domaine précédent : on arrive sur son résumé. */
function prevDomain() {
  if (state.screen === 0) { goHash('#questionnaire'); return; }
  state.landing = 'review';
  goScreen(state.screen - 1);
}
/** Question suivante du domaine, ou son résumé, ou le domaine suivant. */
function stepForward() {
  const d = cfg.domains[state.screen];
  if (state.pos === 'open') {
    if (state.q.skipped[d.id]) { nextDomain(); return; }
    const m = firstMissingQ(d);
    state.pos = m >= 0 ? m : 0;
  } else if (state.pos === 'review') { nextDomain(); return; }
  else state.pos = state.pos < d.questions.length - 1 ? state.pos + 1 : 'review';
  show();
}
function stepBack() {
  const d = cfg.domains[state.screen];
  if (state.pos === 'review') state.pos = d.questions.length - 1;
  else if (typeof state.pos === 'number') state.pos = state.pos > 0 ? state.pos - 1 : 'open';
  else { prevDomain(); return; }
  show();
}
/** Après une réponse : la suivante arrive d'elle-même. */
function setAnswer(i, v) {
  const d = cfg.domains[state.screen];
  state.q.answers[d.id][i] = v;
  state.q.skipped[d.id] = false;
  saveAnswers();
  show(false);
  document.querySelector('.ans.sel')?.focus({ preventScroll: true });
  if (!reduced()) advanceTimer = setTimeout(() => { if (state.view === 'screen' && state.pos === i) stepForward(); }, 380);
}

// Clavier : chiffres pour répondre, flèches pour avancer ou revenir, Entrée pour continuer.
document.addEventListener('keydown', (e) => {
  if (state.view !== 'screen' || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
  if (e.target.closest?.('input, textarea, select, summary, a')) return;
  const qi = typeof state.pos === 'number' ? state.pos : null;
  if (e.key === 'ArrowLeft') { e.preventDefault(); stepBack(); return; }
  if (e.key === 'ArrowRight') { e.preventDefault(); stepForward(); return; }
  if (e.key === 'Enter' && !e.target.closest?.('button')) { e.preventDefault(); stepForward(); return; }
  if (qi === null) return;
  const k = Number(e.key);
  if (k >= 1 && k <= cfg.scale.length) { e.preventDefault(); setAnswer(qi, cfg.scale[k - 1].code); }
});

/** Conseils avant la première question (une fois par visite, tant qu'aucune réponse n'est donnée). */
let tipsSeen = false;
const START_TIPS = [
  ['Pense à une semaine ordinaire.', 'Ni ta pire semaine, ni la meilleure : ta situation réelle de ces dernières semaines, sauf quand une autre période est indiquée au-dessus de la question.'],
  ['Réponds à la première impression.', 'Celle qui te vient en premier est souvent la plus juste. Les mots soulignés disent ce qui compte dans la question.'],
  ['Dans le doute, passe.', '« Passer » laisse la question sans réponse : elle ne compte pas dans le calcul. Mieux vaut cela que deviner.'],
  ['Décris, ne te juge pas.', 'Une réponse basse n’est pas une faute : c’est elle qui permet au plan de choisir où agir d’abord.'],
];
function openTips() {
  tipsSeen = true;
  const d = dialog(`<p class="eyebrow">Avant de commencer · 10 à 15 minutes, en une ou plusieurs fois</p>
    <h2 id="tips-title">Quatre conseils pour bien répondre</h2>
    <ol class="start-tips">${START_TIPS.map(([h, p]) => `<li><b>${h}</b> <span>${p}</span></li>`).join('')}</ol>
    <p class="privacy">${icon('lock')}<span>Tes réponses restent <b>dans ce navigateur</b>, rien n’est envoyé. Pour changer d’appareil, « Pause et sauvegarde » télécharge un fichier.</span></p>
    <div class="actions"><button class="btn primary" data-close>J’ai compris, je commence</button><button class="btn" id="tips-resume">Reprendre grâce à mon fichier</button></div>`);
  d.classList.add('start-dialog');
  d.setAttribute('aria-labelledby', 'tips-title');
  $('#tips-resume', d).addEventListener('click', () => { d.close(); openResume(); });
  d.addEventListener('close', () => $('#q-label')?.focus({ preventScroll: true }));
}

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
}
function download(text, name) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
const stamp = () => { const d = new Date(), p = (x) => String(x).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };
const setStatus = (msg) => { const s = $('#sum-status'); if (s) s.innerHTML = `${icon('check')}<span>${esc(msg)}</span>`; };

function bind() {
  document.querySelectorAll('[data-anchor]').forEach(bindAnchor);
  $('#load-diagrams')?.addEventListener('click', renderMermaid);
  $('#skip-main')?.addEventListener('click', (event) => {
    const heading = $('#app h1, #app h2');
    if (!heading) return;
    event.preventDefault();
    heading.tabIndex = -1;
    heading.focus();
  });
  $('#resume')?.addEventListener('click', openResume);
  $('#resume-bottom')?.addEventListener('click', openResume);
  $('#pause')?.addEventListener('click', openPause);
  $('#pause2')?.addEventListener('click', openPause);
  $('#back')?.addEventListener('click', () => goScreen(firstOpen()));
  $('#print')?.addEventListener('click', () => window.print());
  $('#meta-who')?.addEventListener('input', (e) => { state.meta.who = e.target.value; $('#report').innerHTML = reportHTML(cfg, state.q, state.meta); lastSec = ''; document.querySelectorAll('#report [data-anchor]').forEach(bindAnchor); spy(); });
  $('#copy-sum')?.addEventListener('click', async () => setStatus(await copyText(textSummary(cfg, state.q)) ? 'Synthèse copiée.' : 'Copie indisponible : utilise le téléchargement.'));
  $('#dl-sum')?.addEventListener('click', () => { download(textSummary(cfg, state.q), `synthese-bonheur-${stamp()}.txt`); setStatus('Synthèse téléchargée.'); });
  $('#reset')?.addEventListener('click', () => {
    if (!confirm('Effacer toutes tes réponses de ce navigateur ?')) return;
    state.q = emptyState(cfg); saveAnswers(); goHash('#questionnaire');
  });
  $('#reset-progress')?.addEventListener('click', () => {
    if (!confirm('Effacer les réponses, la progression et l’accès au test gardés dans ce navigateur ? Garde ton fichier de reprise si tu veux retrouver ta progression.')) return;
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(LIEU_KEY);
    } catch {
      toast('Impossible d’effacer les données gardées dans ce navigateur.');
      return;
    }
    parcoursReset();
    clearTimeout(advanceTimer);
    state.q = emptyState(cfg);
    state.screen = 0;
    state.pos = 'open';
    state.landing = null;
    state.meta.who = '';
    goHash('#');
    toast('Ta progression locale a été effacée.');
  });
  document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => goScreen(Number(b.dataset.go))));
  if (state.view === 'screen') {
    const d = cfg.domains[state.screen];
    $('#prev')?.addEventListener('click', stepBack);
    $('#prev2')?.addEventListener('click', stepBack);
    $('#skip')?.addEventListener('click', stepForward);
    $('#begin')?.addEventListener('click', stepForward);
    $('#next')?.addEventListener('click', nextDomain);
    $('#skip-domain')?.addEventListener('click', () => { state.q.skipped[d.id] = true; saveAnswers(); nextDomain(); });
    $('#unskip')?.addEventListener('click', () => { state.q.skipped[d.id] = false; saveAnswers(); state.pos = 0; show(); });
    document.querySelectorAll('.ans[data-a]').forEach((b) => b.addEventListener('click', () => setAnswer(state.pos, Number(b.dataset.a))));
    document.querySelectorAll('[data-jump]').forEach((b) => b.addEventListener('click', () => { state.pos = Number(b.dataset.jump); show(); }));
  }
  wireFormation(document, {
    saved: chapitreEnCours, keep: noteChapitre, quizSaved: quizEnCours, quizKeep: noteQuiz,
    onStep: (k, total) => {
      const steps = cxSteps(state.sub[0]);
      if ($('#cx-jt')) $('#cx-jt').textContent = steps[k] || '';
      document.querySelectorAll('#cx-fil li').forEach((li, i) => { if (i < total) li.className = i < k ? 'past' : i === k ? 'here' : ''; });
    },
    // Chapitre terminé : la suite s'ouvre, le parcours le note (comme la chrysalide).
    onDone: (id) => {
      if (!chapitreTermine(id)) return;
      document.querySelectorAll('.pre-pager-next').forEach((a) => { a.hidden = false; });
      document.querySelectorAll('.pre-pager-lock').forEach((p) => p.remove());
      document.querySelectorAll(`.fil li[data-page="${id}"]`).forEach((li) => { li.classList.add('done'); const n = li.querySelector('.num'); if (n) n.textContent = '✓'; });
      document.querySelector(`.journey li[data-j="${id}"]`)?.classList.add('seen');
    },
    onQuiz: (premier) => {
      if (!quizFini(premier)) return;
      const dip = $('#ch-diplome');
      if (dip) { dip.hidden = false; drawDiplome(); }
      document.querySelectorAll('.fil li[data-page="garder"]').forEach((li) => { li.classList.add('done'); const n = li.querySelector('.num'); if (n) n.textContent = '✓'; });
      document.querySelector('.journey li[data-j="garder"]')?.classList.add('seen');
    },
  });
  document.querySelectorAll('[data-keep]').forEach((b) => b.addEventListener('click', openPause));
  wireDiplome();
  document.querySelectorAll('[data-cx-rail]').forEach((b) => b.addEventListener('click', () => $('.cx')?.cxShow?.(Number(b.dataset.cxRail))));
  $('[data-cx-long]')?.addEventListener('click', (e) => { e.preventDefault(); const det = $('.cx-long'); if (det) { det.open = true; det.scrollIntoView({ behavior: smooth() }); } });
}

// ---------- Le diplôme (comme celui de la chrysalide) ----------
function drawDiplome() {
  const c = $('#dip-canvas'), cle = diplomeActuel();
  if (!c || !cle) return;
  dipPolicesPretes().then(() => dessinerDiplome(c, { cle, prenom: $('#dip-prenom')?.value || '', score: !!$('#dip-score')?.checked, total: QUIZ.length }));
}
function wireDiplome() {
  if (!$('#dip-canvas')) return;
  drawDiplome();
  $('#dip-prenom')?.addEventListener('input', drawDiplome);
  $('#dip-score')?.addEventListener('change', drawDiplome);
  $('#dip-dl')?.addEventListener('click', async () => {
    const cle = diplomeActuel();
    if (!cle) return;
    try {
      const blob = await diplomePNG($('#dip-canvas'), cle);
      const url = URL.createObjectURL(blob);
      const a = Object.assign(document.createElement('a'), { href: url, download: diplomeNomFichier(cle) });
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      diplomeTelecharge();
      $('#dip-done').hidden = false;
      const out = $('#ch-sortie');
      if (out) { out.hidden = false; out.scrollIntoView({ behavior: smooth(), block: 'start' }); }
      document.querySelectorAll('.fil li[data-page="garder"]').forEach((li) => { li.classList.add('done'); const n = li.querySelector('.num'); if (n) n.textContent = '✓'; });
    } catch (e) { $('#dip-done').hidden = false; $('#dip-done').textContent = e.message; }
  });
}

// ---------- Fenêtre d'accueil ----------
// Comme dans Papillon (app/main.js, BIENVENUE) : à l'ouverture du site, quelle que soit la page d'arrivée, une fois par
// onglet (un rechargement ne la rouvre pas), et pas quand on reprend son parcours. Le texte dit où restent les données : ici, dans ce navigateur.
const BIENVENUE = {
  titre: 'La méthode Fleur est faite pour t’aider',
  texte: 'Elle se fait en deux temps. <b>D’abord les racines</b> : huit chapitres courts pour comprendre, qui expliquent puis font appliquer, puis un test final qui te délivre un diplôme. <b>Ensuite le test</b> : une centaine de questions sur douze domaines de ta vie, et un rapport qui te dit par quoi commencer.',
  points: ['Aucun cookie', 'Aucun compte', 'Aucune donnée envoyée', 'Gratuit'],
  vie: 'Tes réponses et ta progression restent dans ce navigateur, sur ton appareil. Rien n’est envoyé. Pour changer d’appareil ou garder une trace, enregistre ta progression : tu télécharges un fichier que tu es seul à garder. C’est une aide pour s’orienter, pas un diagnostic.',
  bouton: 'C’est parti',
  reprendre: 'Reprendre grâce à mon fichier',
};
function openBienvenue() {
  const B = BIENVENUE;
  const d = dialog(`<p class="eyebrow">Bienvenue</p><h2 id="welcome-title">${B.titre}</h2><p>${B.texte}</p>
    <ul class="welcome-points">${B.points.map((t) => `<li>${icon('check')}<span>${t}</span></li>`).join('')}</ul>
    <p class="muted small">${B.vie}</p>
    <div class="actions"><button class="btn primary" data-close autofocus>${B.bouton}</button><button class="btn ghost" id="welcome-resume">${B.reprendre}</button></div>`);
  d.classList.add('welcome');
  d.setAttribute('aria-labelledby', 'welcome-title');
  $('#welcome-resume', d).addEventListener('click', () => { d.close(); openResume(); });
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
}

/** Petit message qui s'efface tout seul (lu par les lecteurs d'écran). */
function toast(text) {
  const t = document.createElement('p');
  t.className = 'bh-toast'; t.setAttribute('role', 'status'); t.textContent = text;
  document.body.append(t);
  setTimeout(() => t.classList.add('out'), 6000);
  setTimeout(() => t.remove(), 6600);
  t.addEventListener('click', () => t.remove());
}

// ---------- Pause et reprise par fichier ----------
function dialog(html) {
  const d = document.createElement('dialog');
  d.innerHTML = `<div class="stack">${html}</div>`;
  document.body.append(d);
  d.addEventListener('close', () => d.remove());
  d.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => d.close()));
  d.showModal();
  return d;
}

function openPause() {
  const text = serialize(cfg, state.q, state.screen, new Date(), parcoursCode(), parcoursDetails());
  const pr = progress(cfg, state.q);
  const inC = state.view === 'comprendre';
  const faits = CHAPTERS.length - chapitresRestants().length;
  const d = dialog(`<p class="eyebrow">${inC ? (comprendreFini() ? 'Les racines sont terminées' : `Les racines · ${faits} chapitre${faits > 1 ? 's' : ''} terminé${faits > 1 ? 's' : ''} sur ${CHAPTERS.length}`) : `${pr.answered} réponses sur ${pr.total}`}</p><h2>${inC ? 'Enregistrer ma progression' : 'Faire une pause'}</h2>
    <p>${inC ? 'Ta progression' : 'Tes réponses'} reste${inC ? '' : 'nt'} gardée${inC ? '' : 's'} <b>dans ce navigateur</b> : tu peux fermer l’onglet et revenir plus tard. Pour reprendre sur un autre appareil ou garder une trace, <b>télécharge le fichier</b> : il contient où tu en es dans les racines et tes réponses.</p>
    <div class="actions"><button class="btn primary" id="dl">${icon('download')}Télécharger ${inC ? 'ma progression' : 'mes réponses'}</button><button class="btn ghost" data-close>${inC ? 'Continuer la lecture' : 'Continuer à répondre'}</button></div>
    <p id="dl-done" class="privacy" hidden>${icon('check')}<span>Fichier téléchargé.</span></p>
    <details><summary>Le téléchargement ne marche pas ?</summary><p style="margin-block:8px">Copie ce texte et colle-le dans un fichier ou une note :</p>
      <textarea id="pause-text" readonly>${esc(text)}</textarea><div class="actions"><button class="btn small" id="copy">Copier le texte</button><span id="copied" class="muted small"></span></div></details>`);
  $('#dl', d).addEventListener('click', () => { download(text, `bonheur-reponses-${stamp()}.txt`); $('#dl-done', d).hidden = false; });
  $('#copy', d).addEventListener('click', async () => {
    const ta = $('#pause-text', d);
    if (await copyText(ta.value)) $('#copied', d).textContent = 'Copié.';
    else { ta.focus(); ta.select(); $('#copied', d).textContent = 'Texte sélectionné : copie-le avec Ctrl+C ou un appui long.'; }
  });
}

function openResume() {
  const d = dialog(`<h2>Reprendre avec mon diplôme ou mon fichier</h2>
    <p>Ton diplôme des racines du bonheur (une image) ouvre le test. Ton fichier de pause reprend où tu en étais, dans les racines et dans tes réponses. Ils sont lus dans cet onglet, sans être envoyés nulle part.</p>
    <label class="dropzone" id="drop">${icon('upload')}<b>Choisir mon diplôme ou mon fichier</b><span class="muted small">ou le glisser ici (diplome-comprendre-bonheur-….png, ou bonheur-reponses-….txt)</span><input type="file" id="resume-file" accept=".txt,.png,text/plain,image/png"></label>
    <p id="resume-error" class="error" role="alert"></p>
    <details><summary>Ou coller le texte du fichier</summary><textarea id="resume-text" placeholder="Colle ici le contenu du fichier"></textarea>
      <div class="actions"><button class="btn small" id="resume-paste">Reprendre avec ce texte</button></div></details>
    <div class="actions"><button class="btn ghost" data-close>Annuler</button></div>`);
  const load = (text) => {
    try {
      const r = parse(cfg, text);
      if (r.parcours) parcoursFromCode(r.parcours);
      if (r.progression) parcoursRestore(r.progression);
      const incoming = progress(cfg, r.state);
      if (incoming.answered > 0 || !started()) { state.q = r.state; saveAnswers(); }
      const pr = progress(cfg, state.q);
      state.notice = r.warnings.length ? esc(r.warnings.join(' ')) : null;
      d.close();
      // Un fichier avec des réponses ramène au test (à la fleur s'il est complet) ; sinon, là où l'on en était dans les racines.
      if (qOpen() && pr.done === pr.total) goHash('#plan');
      else if (qOpen()) goScreen(r.screen);
      else { const reste = chapitresRestants(); goHash(reste.length ? `#comprendre/${reste[0]}` : '#comprendre/garder'); }
    } catch (e) { $('#resume-error', d).textContent = e.message; }
  };
  // Une image : on y cherche la clé du diplôme ; un texte : c'est un fichier de reprise.
  const loadFile = async (f) => {
    try {
      if (f.size > 10 * 1024 * 1024) throw new Error('Fichier trop volumineux (maximum 10 Mo).');
      if (/\.png$/i.test(f.name) || f.type === 'image/png') {
        const cle = lireCle(await f.arrayBuffer());
        if (!cle) { $('#resume-error', d).textContent = 'Cette image ne contient pas de clé de diplôme. Choisis le fichier « diplome-comprendre-bonheur-….png » téléchargé à la fin des racines.'; return; }
        if (!cleValide(cle) || !diplomeCharge(cle)) { $('#resume-error', d).textContent = 'La clé de ce diplôme ne correspond pas : l’image a peut-être été abîmée ou modifiée. Essaie ton fichier de pause, ou refais le test final.'; return; }
        state.notice = 'Diplôme chargé : le test est ouvert.';
        d.close();
        goHash('#questionnaire');
        return;
      }
      load(await f.text());
    } catch (e) {
      $('#resume-error', d).textContent = e?.message || 'Ce fichier est illisible. Aucune réponse n’a été importée.';
    }
  };
  $('#resume-file', d).addEventListener('change', async (e) => { const f = e.target.files[0]; if (f) loadFile(f); });
  $('#resume-paste', d).addEventListener('click', () => load($('#resume-text', d).value));
  const drop = $('#drop', d);
  drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('over'); });
  drop.addEventListener('dragleave', () => drop.classList.remove('over'));
  drop.addEventListener('drop', async (e) => { e.preventDefault(); drop.classList.remove('over'); const f = e.dataTransfer.files[0]; if (f) loadFile(f); });
}

// ---------- Démarrage ----------
function onRoute() {
  document.querySelectorAll('dialog[open]').forEach((d) => d.close()); // une fenêtre ne suit pas d'une page à l'autre
  route();
  render();
  saveLieu();
  // Lien direct vers une sous-partie : #comprendre/<chapitre>/<ancre>, #lire/<doc>/<ancre>
  const target = state.view === 'comprendre' && state.sub[1] ? `ch-${state.sub[0]}-${state.sub[1]}` : state.view === 'lire' && state.sub[1] ? `doc-${state.sub[1]}` : '';
  const el = target && document.getElementById(target);
  if (el) requestAnimationFrame(() => el.scrollIntoView()); else window.scrollTo(0, 0);
  if (state.view === 'screen') {
    $('#q-label')?.focus({ preventScroll: true });
    if (!tipsSeen && !started()) openTips();
  }
  state.notice = null; // un avertissement de reprise ne s'affiche qu'une fois
}

try {
  cfg = readJSON('bonheur-config');
  DOCS = readJSON('bonheur-docs') || {};
  ART = readJSON('bonheur-art');
  if (!cfg) throw new Error('configuration absente');
  state.q = loadAnswers();
  parcoursLoad();
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('hashchange', onRoute);
  // Retour sur le site sans adresse précise : on reprend là où l'on s'était arrêté, sans fenêtre d'accueil.
  // Une fois par onglet : recharger la page laisse où l'on est, sans rouvrir la fenêtre d'accueil.
  let vu = false;
  try { vu = !!sessionStorage.getItem('bonheur-vu'); sessionStorage.setItem('bonheur-vu', '1'); } catch { /* rien */ }
  const lieu = !vu && !location.hash && loadLieu();
  const reprise = lieu && (lieu.h.startsWith('#comprendre') || qOpen());
  if (reprise) {
    if (lieu.p !== null) state.landing = lieu.p;
    history.replaceState(null, '', lieu.h);
  }
  onRoute();
  if (reprise) toast('Tu reprends là où tu t’étais arrêté. Ta progression est gardée dans ce navigateur.');
  else if (!vu && !document.querySelector('dialog[open]')) openBienvenue();
} catch (e) {
  $('#app').innerHTML = `<p class="note alert" style="margin-top:32px">Le site n’a pas pu se charger (${esc(e.message)}). Recharge la page.</p>`;
}
