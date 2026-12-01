// Page « Le questionnaire » : présentation avant de commencer, sur le modèle de la page « Le test » de Papillon
// (étape 2 sur 3) : une promesse sur fond sapin avec des repères chiffrés, puis l'essentiel en courtes sections.
// Le détail du calcul reste sur la page Méthode et sources. Classes .hv-* (home.css) et .bh-* (bonheur.css).

import { escapeHtml } from './markdown.js';
import { fleurSVG } from './fleur.js';
import { CHAPTERS } from './content.js';
import { chapitresRestants, comprendreFini } from './parcours.js';

/** La porte du questionnaire, tant que Comprendre n'est pas terminé (comme la porte du test de Papillon). */
function porteHTML() {
  const reste = chapitresRestants(), faits = CHAPTERS.length - reste.length;
  const where = reste.length ? CHAPTERS.findIndex((c) => c.id === reste[0]) : -1;
  return `<aside class="bh-porte" aria-label="Pour ouvrir le questionnaire">
    <p class="pre-label">Pour ouvrir le questionnaire</p>
    <p><b>Le questionnaire s’ouvre avec le diplôme de Comprendre.</b> Huit chapitres courts, puis un test final qui vous le donne : de quoi bien répondre, et surtout de quoi lire votre fleur. Vous avez déjà votre diplôme ? Chargez-le.</p>
    <ol class="bh-porte-track" aria-hidden="true">${CHAPTERS.map((c) => `<li class="${reste.includes(c.id) ? '' : 'ok'}"></li>`).join('')}<li class="${comprendreFini() ? 'ok ' : ''}bh-porte-q"></li></ol>
    <p class="bh-porte-n">${faits ? `${faits} chapitre${faits > 1 ? 's' : ''} terminé${faits > 1 ? 's' : ''} sur ${CHAPTERS.length}` : 'Aucun chapitre terminé pour l’instant'}${reste.length ? '' : comprendreFini() ? ' · test final réussi : il reste à télécharger votre diplôme' : ' · il reste le test final'}.</p>
    <div class="hv-ctas">${where >= 0 ? `<a class="btn anis" href="#comprendre/${CHAPTERS[where].id}">${faits ? `Reprendre : chapitre ${where + 1}` : 'Commencer par Comprendre'}</a>` : `<a class="btn anis" href="#comprendre/garder">${comprendreFini() ? 'Aller à mon diplôme' : 'Passer le test final'}</a>`}<button class="btn hv-ghost" id="resume" type="button">Charger mon diplôme ou mon fichier</button></div>
  </aside>`;
}

/**
 * @param {object} cfg configuration du questionnaire (data/questionnaire.json)
 * @param {{started: boolean, first: number, notice: string|null, locked?: boolean}} ctx first : première partie à faire
 *   (0 = la première) ; locked : Comprendre n'est pas terminé, le questionnaire est fermé
 */
export function presentationHTML(cfg, ctx) {
  const n = cfg.domains.reduce((s, d) => s + d.questions.length, 0);
  const t = cfg.thresholds, num = (x) => String(x).replace('.', ',');
  const ghost = cfg.domains.map((d, i) => ({ id: d.id, score: 1.6 + ((i * 7) % 5) * 0.55, lvl: [0, 1, 2, 1, 0][(i * 3) % 5] }));
  return `<div class="hv bh-qpage">
  <section class="hv-hero bh-hero bh-qhero">
    <div class="hv-hero-text">
      <p class="bh-kicker">Étape 2 sur 3 · Le questionnaire</p>
      <h1>Prêt(e) à voir <em>votre fleur ?</em></h1>
      <p class="hv-lead">Un seul questionnaire regarde les douze domaines que la recherche relie au bonheur durable. Il part de votre situation réelle, et vous rend une fleur : ce qui vous porte, ce qui pèse, et les premières actions à tester.</p>
      <ul class="bh-stats">
        <li><b>12</b> domaines regardés ensemble</li>
        <li><b>${n}</b> questions, une à la fois</li>
        <li><b>10 à 15</b> minutes, en une ou plusieurs fois</li>
        <li><b>0</b> réponse gardée par le site</li>
      </ul>
      ${ctx.notice ? `<div class="note">${ctx.notice}</div>` : ''}
      ${ctx.locked ? porteHTML() : `<div class="hv-ctas">
        <a class="btn anis" href="#questionnaire/${ctx.first + 1}">${ctx.started ? 'Continuer le questionnaire' : 'Commencer le questionnaire'}</a>
        ${ctx.started ? '<a class="btn hv-ghost" href="#plan">Voir ma fleur</a>' : ''}
        <button class="btn hv-ghost" id="resume" type="button">Reprendre grâce à mon fichier</button>
      </div>
      <p class="hv-small">Comprendre est terminé : vous avez de quoi répondre, et de quoi lire votre fleur. <a href="#comprendre/garder">Relire les conseils de fin</a>.</p>`}
    </div>
    <figure class="bh-hero-card bh-qcard">${fleurSVG(ghost, { center: 'Vous', grow: true, title: 'Une fleur en train de pousser', cls: 'fl-dark' })}</figure>
  </section>

  <nav class="bh-chips" aria-label="Sur cette page">${[['q-bref', 'En bref'], ['q-domains', 'Ce qu’il explore'], ['q-calc', 'Comment la fleur est calculée'], ['q-tips', 'Conseils'], ['q-is', 'Ce que ce n’est pas']].map(([id, l]) => `<a href="#${id}" data-anchor="${id}">${l}</a>`).join('')}</nav>

  <section class="hv-section" id="q-bref" aria-labelledby="q-bref-t">
    <h2 id="q-bref-t">En bref</h2>
    <ol class="bh-how3">
      <li><b>Vous répondez.</b> Une partie par domaine : une ouverture, cinq questions une par une, puis un résumé où chaque réponse se corrige d’un toucher.</li>
      <li><b>Vous lisez votre fleur.</b> Trois priorités au plus, les actions à tester cette semaine, ce qui vous porte déjà.</li>
      <li><b>Vous réévaluez.</b> Une à trois actions pendant sept jours, puis le questionnaire à nouveau dans 2 à 4 semaines.</li>
    </ol>
  </section>

  <section class="hv-section" id="q-domains" aria-labelledby="q-domains-t">
    <h2 id="q-domains-t">Les douze pétales, dans l’ordre</h2>
    <p class="bh-lead">D’abord ce qui soutient tout le reste (sommeil, liens, corps, santé), puis les marges de choix et de sens, enfin le cadre matériel, numérique et quotidien.</p>
    <ol class="bh-domlist">${cfg.domains.map((d, i) => `<li><span>${i + 1}</span><div><b>${escapeHtml(d.title)}${d.optional ? ' <em>facultatif</em>' : ''}</b><p>${escapeHtml(d.focus)}</p></div></li>`).join('')}</ol>
  </section>

  <section class="hv-section" id="q-calc" aria-labelledby="q-calc-t">
    <h2 id="q-calc-t">Comment la fleur est calculée</h2>
    <div class="bh-calc">
      <div>
        <p>Chaque pétale reçoit la moyenne de vos réponses, de 0 (« Non, pas du tout ») à 4 (« Oui, tout à fait »).</p>
        <ul class="bh-zones">
          <li><i class="lv-3"></i><b>Priorité rouge</b> jusqu’à ${num(t.red)}</li>
          <li><i class="lv-2"></i><b>Zone orange</b> jusqu’à ${num(t.orange)}</li>
          <li><i class="lv-1"></i><b>Acceptable</b> jusqu’à ${num(t.ok)}</li>
          <li><i class="lv-0"></i><b>Vous porte</b> au-delà</li>
        </ul>
        <p class="muted">Le plan commence par les pétales les plus courts, sous ${num(t.priorityMax)} : corriger un état rouge rapporte plus qu’optimiser ce qui va déjà bien. Le détail est dans <a href="#methode">Méthode et sources</a>.</p>
      </div>
      <blockquote class="home-example">
        <p class="home-ex-label">Exemple : Camille</p>
        <p>Son sommeil ressort à 1,2 sur 4, ses écrans à 1,6, son activité physique à 2,0. Ses relations et le sens de ce qu’elle fait sont solides.</p>
        <p class="home-ex-out">Son plan propose deux actions sur le sommeil, une sur les notifications et une marche courte. <a href="#exemple">Voir son rapport</a>.</p>
      </blockquote>
    </div>
  </section>

  <section class="hv-section" id="q-tips" aria-labelledby="q-tips-t">
    <h2 id="q-tips-t">Quatre conseils pour bien répondre</h2>
    <div class="bh-tiles">
      <div><b>Pensez à une semaine ordinaire.</b> Ni la pire, ni la meilleure : votre situation réelle, sauf quand une autre période est indiquée.</div>
      <div><b>Répondez à la première impression.</b> Les mots soulignés disent ce qui compte dans la question.</div>
      <div><b>Dans le doute, passez.</b> Une question passée ne compte pas dans le calcul. Mieux vaut cela que deviner.</div>
      <div><b>Décrivez, ne vous jugez pas.</b> Une réponse basse n’est pas une faute : c’est elle qui dit où agir d’abord.</div>
    </div>
    <p class="hv-small-muted">Faire une pause : vos réponses restent dans ce navigateur${ctx.started ? ' (vous avez déjà commencé)' : ''}. Pour changer d’appareil, « Pause et sauvegarde » télécharge un fichier que vous seul gardez.</p>
  </section>

  <section class="hv-section" id="q-is" aria-labelledby="q-is-t">
    <h2 id="q-is-t">Ce que c’est, et ce que ce n’est pas</h2>
    <div class="home-split">
      <div class="home-yes"><h3>C’est</h3><ul>
        <li>Une aide pour choisir une à trois actions, fondée sur les déterminants documentés par la recherche.</li>
        <li>Une photographie de ce qui vous porte et de ce qui pèse, en ce moment.</li>
        <li>Un point de départ, à refaire dans 2 à 4 semaines.</li></ul></div>
      <div class="home-no"><h3>Ce n’est pas</h3><ul>
        <li>Un diagnostic ni une évaluation clinique.</li>
        <li>Un test validé : les questions s’appuient sur les déterminants du guide, pas sur une échelle validée.</li>
        <li>Un service d’urgence. En cas de détresse, appelez le <b>3114</b>, 24 h/24.</li></ul></div>
    </div>
    <div class="hv-ctas hv-ctas-center" style="margin-top:28px">${ctx.locked ? '<a class="btn primary" href="#comprendre">Commencer par Comprendre</a>' : `<a class="btn primary" href="#questionnaire/${ctx.first + 1}">${ctx.started ? 'Continuer le questionnaire' : 'Commencer le questionnaire'}</a>`}</div>
  </section>
</div>`;
}
