// Page d'accueil, sur le modèle de l'accueil de Papillon (papillon.ddlab.fr, PNP06/Psytest app/home.js) :
// une promesse sur fond sapin, l'histoire d'une personne fictive (Camille) racontée en six temps, l'image de la méthode
// (la fleur), la méthode en trois étapes avec des extraits du vrai rapport de Camille, « Et après ? », ce qu'est ce guide,
// puis l'appel final. Fil d'Ariane à gauche (sections de la page). Classes .hv-* (home.css) et .bh-* (bonheur.css).

import { summaries, priorities, actionPlan, protectors } from './engine.js';
import { fleurSVG, petalsOf, FLEUR_LEGENDE } from './fleur.js';
import { camilleState, HISTOIRE, CAMILLE_PLAN } from './exemple.js';
import { CHAPTERS } from './content.js';

const escH = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Sections de l'accueil, pour le fil d'Ariane de gauche : [id, libellé, numéro]. */
export const HOME_SECTIONS = [
  ['hv-top', 'Accueil', ''], ['hv-histoire', 'L’histoire de Camille', ''], ['hv-methode', 'La méthode', ''],
  ['hv-etape-1', 'Comprendre', '1'], ['hv-etape-2', 'Le questionnaire', '2'], ['hv-etape-3', 'Votre fleur', '3'],
  ['hv-apres', 'Et après ?', ''], ['hv-guide', 'Ce qu’est ce guide', ''],
];

/** La fleur de Camille (calculée par le moteur à partir de ses réponses inventées). */
function camille(cfg) {
  const st = camilleState(cfg);
  return { st, sums: summaries(cfg, st), prio: priorities(cfg, st), plan: actionPlan(cfg, st), prot: protectors(cfg, st) };
}

function heroHTML(ctx, c) {
  return `<section class="hv-hero bh-hero" id="hv-top" data-label="Accueil">
    <div class="hv-hero-text">
      <p class="bh-kicker">Bonheur, le guide opérationnel</p>
      <h1>On vous vend le bonheur. <em>La science l’étudie.</em></h1>
      <p class="hv-lead">Méthodes miracles en 21 jours, coachs autoproclamés, compléments « anti-déprime » : le bonheur est devenu un business, et il attire beaucoup de charlatans. Pendant ce temps, des philosophes y réfléchissent depuis 2 500 ans, et des chercheurs, souvent payés par vos impôts, passent leur vie à mesurer ce qui rend vraiment heureux. <b>Ce guide vous rend ce savoir, gratuitement, et en tire de vraies actions pour votre semaine.</b></p>
      <ul class="bh-preuves">
        <li><b>2 500 ans</b><span>de réflexion, d’Aristote et Épicure à Viktor Frankl</span></li>
        <li><b>Des centaines d’études</b><span>sur le sommeil, les liens, l’argent, le travail, l’attention</span></li>
        <li><b>De vraies actions</b><span>classées par niveau de preuve, pas par effet de mode</span></li>
      </ul>
      <ol class="bh-pills">${['Comprendre', 'Le questionnaire', 'Votre fleur'].map((t, i) => `<li><a href="#hv-etape-${i + 1}" data-anchor="hv-etape-${i + 1}"><b>${i + 1}</b>${t}</a></li>`).join('')}</ol>
      <div class="hv-ctas">
        <a class="btn anis" href="#hv-methode" data-anchor="hv-methode">Découvrir la méthode ↓</a>
        <button class="btn hv-ghost" id="resume" type="button">Reprendre grâce à mon fichier</button>
      </div>
      <p class="hv-small">Gratuit. Rien n’est enregistré : vos réponses restent sur votre appareil.${ctx.started ? ' <a href="#questionnaire">Continuer le questionnaire</a>.' : ''}</p>
      ${ctx.notice ? `<div class="note">${ctx.notice}</div>` : ''}
    </div>
    <figure class="bh-hero-card">
      <p class="bh-card-k">Exemple fictif · Camille, 41 ans</p>
      <p class="bh-card-q">« Je suis fatiguée de tout. »</p>
      ${fleurSVG(petalsOf(c.sums), { center: 'Camille', grow: true, title: 'La fleur de Camille', cls: 'fl-dark' })}
      <figcaption>Ce n’était pas « tout ». Trois pétales courts, et beaucoup qui tiennent.</figcaption>
    </figure>
  </section>`;
}

function histoireHTML(c) {
  const N = HISTOIRE.length;
  return `<section class="bh-story" id="hv-histoire" data-label="L’histoire de Camille" aria-label="L’histoire de Camille, en ${N} temps">
    <div class="bh-story-stage">
      <div class="bh-story-text" aria-live="polite">${HISTOIRE.map((s, i) => `<div class="bh-story-step" data-story="${i}"${i ? ' hidden' : ''}>
        <p class="bh-story-k">${escH(s.k)}</p><h2>${escH(s.t)}</h2><p>${escH(s.p)}</p>
        ${i === N - 1 ? '<div class="hv-ctas"><a class="btn anis" href="#hv-methode" data-anchor="hv-methode">Comment ça marche ↓</a><a class="btn hv-ghost" href="#exemple">Voir le rapport de Camille</a></div>' : ''}
      </div>`).join('')}</div>
      <div class="bh-story-viz" data-show="none" data-step="0">
        <div class="bh-short"><span class="bh-short-a">« Je suis fatiguée de tout »</span><i></i><span class="bh-short-b">Tout changer</span></div>
        <div class="bh-story-fleur">${fleurSVG(petalsOf(c.sums), { center: 'Camille', title: 'La fleur de Camille', cls: 'fl-dark' })}</div>
        <ol class="bh-story-plan">${CAMILLE_PLAN.map(([d, a]) => `<li><b>${escH(d)}</b>${escH(a)}</li>`).join('')}</ol>
      </div>
    </div>
    <div class="bh-story-bar">
      <ol class="bh-story-prog" aria-hidden="true">${HISTOIRE.map((_, i) => `<li class="${i ? '' : 'on'}"></li>`).join('')}</ol>
      <button type="button" class="bh-round" data-story-go="-1" aria-label="Temps précédent">‹</button>
      <button type="button" class="bh-round" data-story-go="1" aria-label="Temps suivant">›</button>
      <a class="bh-skip-story" href="#hv-methode" data-anchor="hv-methode">Passer l’histoire ↓</a>
    </div>
  </section>`;
}

function homeMethodeHTML(cfg) {
  const demo = cfg.domains.map((d, i) => ({ id: d.id, score: [3.4, 3.8, 2.2, 3.0, 2.8, 3.6, 3.2, 1.2, 2.6, 2.0, 3.0, 3.6][i % 12], lvl: [0, 0, 2, 1, 1, 0, 1, 3, 2, 2, 1, 0][i % 12] }));
  return `<section class="hv-section bh-methode" id="hv-methode" data-label="La méthode">
    <p class="bh-eyebrow">La méthode</p>
    <h2>Une fleur, pas une note</h2>
    <p class="bh-lead">Les tests de bonheur en ligne donnent une note sur 10. Une note ne dit ni ce qui va, ni ce qui pèse, ni quoi faire lundi. Ici, chaque domaine de votre vie devient un pétale : on voit d’un coup d’œil ce qui vous porte, ce qui s’abîme, et où agir d’abord.</p>
    <div class="bh-explain">
      <figure class="bh-explain-fig">${fleurSVG(demo, { center: 'Vous', title: 'Une fleur d’exemple' })}${FLEUR_LEGENDE}</figure>
      <ol class="bh-ideas">
        <li><b>Au centre, vous.</b> Ce que vous vivez en ce moment, avec vos mots : pas une moyenne de la population.</li>
        <li><b>Un pétale par domaine.</b> Douze domaines que la recherche relie au bonheur durable, du sommeil au cadre de vie.</li>
        <li><b>La longueur : ce qui vous porte.</b> Un pétale long vous protège ; un pétale court pèse. Le contour pâle montre la taille possible.</li>
        <li><b>La couleur : par où commencer.</b> Corriger un pétale rouge rapporte plus qu’optimiser ce qui va déjà bien. Trois priorités au plus.</li>
      </ol>
    </div>
    <p class="bh-note">Une fleur est une photographie, pas un diagnostic. Elle change avec les semaines : c’est fait pour.</p>
  </section>`;
}

function etapesHTML(cfg, c) {
  const n = cfg.domains.reduce((s, d) => s + d.questions.length, 0);
  const prioList = c.prio.map((d, i) => `<li><b>${i + 1}. ${escH(d.title)}</b> ${d.score.toFixed(1).replace('.', ',')} sur 4 · ${escH(d.status.label)}</li>`).join('');
  return `<section class="hv-section bh-etapes" aria-labelledby="hv-etapes-t">
    <p class="bh-eyebrow">Le parcours</p>
    <h2 id="hv-etapes-t">La méthode en trois étapes</h2>
    <p class="bh-lead">Comprendre d’abord ce qui compte vraiment, et avec quel niveau de preuve. Répondre ensuite, une fois. Puis lire sa fleur, et choisir quoi tester cette semaine.</p>

    <article class="bh-etape" id="hv-etape-1" data-label="Comprendre">
      <header><span class="bh-etape-n">1</span><div><p class="bh-etape-k">Étape 1 sur 3 · 8 chapitres d’environ 5 minutes, puis un test final</p><h3>Comprendre</h3><p>Ce que la science sait du bonheur, et ce qu’elle ne sait pas.</p></div></header>
      <div class="bh-etape-body">
        <ol class="bh-chaps">${CHAPTERS.map((ch, i) => `<li><a href="#comprendre/${ch.id}"><span>${String(i + 1).padStart(2, '0')}</span>${escH(ch.short)}</a></li>`).join('')}</ol>
        <div class="bh-extrait">
          <p class="bh-extrait-k">Extrait du chapitre 4 · Illusions et biais</p>
          <p class="bh-extrait-q">« Quand j’aurai cette maison, ce poste, cette personne, ce sera bon. »</p>
          <p>On imagine le futur à partir de ce qu’on ressent aujourd’hui, et on s’habitue plus vite qu’on ne le croit. Chaque chapitre part d’une idée comme celle-ci, l’explique avec ce que montre la recherche, puis vous la fait appliquer à des situations concrètes.</p>
          <a class="hv-more" href="#comprendre/illusions">Essayer ce chapitre →</a>
        </div>
      </div>
      <a class="btn primary" href="#comprendre">Entrer dans Comprendre</a>
    </article>

    <article class="bh-etape" id="hv-etape-2" data-label="Le questionnaire">
      <header><span class="bh-etape-n">2</span><div><p class="bh-etape-k">Étape 2 sur 3 · ${n} questions, 10 à 15 minutes</p><h3>Répondre au questionnaire</h3><p>Douze domaines regardés ensemble, au lieu d’une seule note.</p></div></header>
      <div class="bh-tiles">
        <div><b>Douze domaines à la fois.</b> Sommeil, relations, corps, santé, autonomie, compétence, sens, argent, écrans, travail, couple (facultatif) et cadre de vie.</div>
        <div><b>Une question à la fois.</b> De « Non, pas du tout » à « Oui, tout à fait ». Les mots clés sont soulignés ; dans le doute, on passe.</div>
        <div><b>Il s’ouvre avec un diplôme.</b> Le test final de Comprendre vous donne un diplôme, qui ouvre le questionnaire : on répond mieux, et on lit mieux sa fleur, quand on sait ce qu’elle montre.</div>
        <div><b>Rien n’est enregistré.</b> Pas de compte, pas de cookie, pas de serveur : tout se calcule sur votre appareil.</div>
      </div>
      <a class="hv-more" href="#questionnaire">Voir comment se passe le questionnaire →</a>
    </article>

    <article class="bh-etape" id="hv-etape-3" data-label="Votre fleur">
      <header><span class="bh-etape-n">3</span><div><p class="bh-etape-k">Étape 3 sur 3 · le même rapport pour vous, à garder ou imprimer</p><h3>Lire sa fleur, et agir</h3><p>Voici trois extraits du rapport que le questionnaire produit à partir des réponses inventées de Camille.</p></div></header>
      <div class="bh-tabs" role="tablist" aria-label="Extraits du rapport de Camille">
        <button type="button" role="tab" aria-selected="true" data-tab="0">La fleur</button>
        <button type="button" role="tab" aria-selected="false" data-tab="1">Par quoi commencer</button>
        <button type="button" role="tab" aria-selected="false" data-tab="2">Cette semaine</button>
      </div>
      <div class="bh-tabpanel" data-panel="0">${fleurSVG(petalsOf(c.sums), { center: 'Camille', title: 'La fleur de Camille', cls: 'fl-report' })}${FLEUR_LEGENDE}</div>
      <div class="bh-tabpanel" data-panel="1" hidden><ol class="bh-prio-mini">${prioList}</ol><p class="muted small">Les trois domaines les plus bas, s’ils sont sous ${String(cfg.thresholds.priorityMax).replace('.', ',')} sur 4. Ce qui tient (${c.prot.map((d) => escH(d.title.split(',')[0].toLowerCase())).join(', ')}) est à maintenir.</p></div>
      <div class="bh-tabpanel" data-panel="2" hidden><ol class="bh-actions">${c.plan.map(({ domain, action }, i) => `<li><span class="bh-actions-n">${i + 1}</span><div><b>${escH(domain.title)}</b><p>${escH(action)}</p></div></li>`).join('')}</ol></div>
      <a class="btn primary" href="#exemple">Voir le rapport complet de Camille</a>
    </article>
  </section>`;
}

function apresHTML(ctx) {
  return `<section class="hv-section" id="hv-apres" data-label="Et après ?">
    <p class="bh-eyebrow">Et après ?</p>
    <h2>Le rapport n’est pas une fin</h2>
    <p class="bh-lead">Voici ce que vous pouvez en faire.</p>
    <div class="bh-after">
      <div><b>Tester sept jours</b><p>Une à trois actions, à une dose facile. Pas un programme : un essai.</p></div>
      <div><b>Protéger ce qui tient</b><p>Les pétales longs ne sont pas à optimiser. Ce sont eux qui vous portent pendant que vous corrigez le reste.</p></div>
      <div><b>Réévaluer dans un mois</b><p>Repassez le questionnaire dans 2 à 4 semaines : la fleur montre ce qui a bougé.</p></div>
      <div><b>En parler</b><p>À un proche, ou à un professionnel si un domaine reste rouge ou si le quotidien se dégrade.</p></div>
    </div>
    <h3 class="bh-h3">Pour aller plus loin</h3>
    <div class="bh-more">
      <a href="#art/adulte"><b>L’Art d’être heureux, en 50 règles →</b><span>Une adaptation pratique de Schopenhauer : partez de ce que vous traversez (une décision, du stress, de la solitude). Aussi en <span class="u">édition 10–15 ans</span>.</span></a>
      <a href="#methode"><b>Méthode et sources →</b><span>Niveaux de preuve, calcul des scores, tableau de bord, matrice d’actions et références.</span></a>
      <a href="https://papillon.ddlab.fr" rel="noopener"><b>La méthode Papillon ↗</b><span>Un auto-bilan guidé de santé mentale, construit avec un psy : pour mieux se comprendre avant d’en parler.</span></a>
    </div>
    ${ctx.started ? '<p class="hv-small-muted">Vous avez déjà commencé le questionnaire : <a href="#plan">voir votre fleur</a>.</p>' : ''}
  </section>`;
}

function guideHTML(ctx) {
  return `<section class="hv-section" id="hv-guide" data-label="Ce qu’est ce guide">
    <h2>Ce qu’est ce guide</h2>
    <p class="bh-lead">Une synthèse de la recherche sur le bonheur, rendue <b>utilisable</b> : elle sépare ce qui est établi de ce qui est plausible, discuté ou simplement populaire, et la transforme en choix concrets.</p>
    <div class="hv-grid4 bh-grid3">
      <div><b>Fondé sur la recherche</b>Méta-analyses, essais randomisés, grandes cohortes. Chaque chapitre donne ses sources et un niveau de preuve.</div>
      <div><b>Pensé pour agir</b>Pas une note sur votre vie : une façon de choisir quoi changer maintenant, au lieu de tout vouloir changer.</div>
      <div><b>Rien n’est envoyé</b>Tout se calcule sur votre appareil. Pas de compte, pas de cookie, pas de serveur.</div>
    </div>
    <p class="hv-small-muted">Le questionnaire aide à s’orienter ; ce n’est ni un diagnostic ni une échelle validée. En cas de détresse, appelez le <a class="tel" href="tel:3114">3114</a>, 24 h/24, gratuitement.</p>
  </section>
  <section class="hv-section hv-end bh-end" aria-labelledby="hv-ready">
    ${fleurSVG([...Array(12)].map((_, i) => ({ id: `p${i}`, score: 2.6 + (i % 3) * 0.5, lvl: i % 3 === 1 ? 1 : 0 })), { labels: false, title: 'Une fleur', cls: 'fl-end' })}
    <h2 id="hv-ready">Prêt à cultiver ?</h2>
    <p>Tout commence par Comprendre : huit chapitres courts pour savoir ce qui compte vraiment, et lire votre fleur. Le test final vous donne un diplôme, qui ouvre le questionnaire.</p>
    <div class="hv-ctas hv-ctas-center">
      <a class="btn primary" href="#comprendre">Entrer dans Comprendre</a>
      ${ctx.open ? `<a class="btn" href="#questionnaire">${ctx.started ? 'Continuer le questionnaire' : 'Aller au questionnaire'}</a>` : ''}
      <button class="btn ghost" id="resume-bottom">Reprendre grâce à mon fichier</button>
    </div>
  </section>`;
}

/**
 * @param {{cfg: object, started: boolean, notice: string|null}} ctx notice : HTML déjà échappé
 */
export function homeHTML(ctx) {
  const c = camille(ctx.cfg);
  return `<div class="layout bh-home-layout">
  <aside class="rail rail-left" aria-label="Sections de l’accueil"><p class="rail-title">Bonheur</p><ol class="fil" id="hv-fil">${HOME_SECTIONS.map(([id, t, n], i) => `<li class="${i ? '' : 'here'}"><a href="#${id}" data-anchor="${id}"><span class="num">${n}</span><span>${escH(t)}</span></a></li>`).join('')}</ol></aside>
  <div class="hv bh-home">
  ${heroHTML(ctx, c)}
  ${histoireHTML(c)}
  ${homeMethodeHTML(ctx.cfg)}
  ${etapesHTML(ctx.cfg, c)}
  ${apresHTML(ctx)}
  ${guideHTML(ctx)}
  </div>
</div>`;
}

// ---------- L'histoire de Camille et les extraits ----------
let storyTimer = 0;

/** Branche l'histoire (six temps, lecture automatique une fois visible) et les onglets des extraits. */
export function homeAnim() {
  clearInterval(storyTimer);
  const box = document.getElementById('hv-histoire');
  if (!box) return;
  const steps = [...box.querySelectorAll('[data-story]')], viz = box.querySelector('.bh-story-viz');
  const prog = [...box.querySelectorAll('.bh-story-prog li')];
  const N = steps.length;
  let cur = 0;
  const show = (k) => {
    cur = (k + N) % N;
    const s = HISTOIRE[cur];
    steps.forEach((el, i) => { el.hidden = i !== cur; });
    prog.forEach((li, i) => li.classList.toggle('on', i <= cur));
    viz.dataset.show = s.show; viz.dataset.step = String(cur);
    const hl = new Set(s.hl || []);
    viz.querySelectorAll('.fl-petal').forEach((g) => g.classList.toggle('dim', hl.size > 0 && !hl.has(g.dataset.id)));
  };
  const stop = () => clearInterval(storyTimer);
  box.querySelectorAll('[data-story-go]').forEach((b) => b.addEventListener('click', () => { stop(); show(cur + Number(b.dataset.storyGo)); }));
  show(0);
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      io.disconnect();
      storyTimer = setInterval(() => { if (!box.isConnected || cur === N - 1) { stop(); return; } show(cur + 1); }, 6500);
    }, { threshold: 0.5 });
    io.observe(box);
  }
  document.querySelectorAll('.bh-tabs').forEach((tabs) => {
    const host = tabs.parentElement;
    tabs.querySelectorAll('[data-tab]').forEach((t) => t.addEventListener('click', () => {
      tabs.querySelectorAll('[data-tab]').forEach((x) => x.setAttribute('aria-selected', String(x === t)));
      host.querySelectorAll('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== t.dataset.tab; });
    }));
  });
}
