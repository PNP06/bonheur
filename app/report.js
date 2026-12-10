// Rapport du test, sur le modèle du rapport de Papillon : d'abord « ta fleur en une page » (la fleur, ce qui
// pèse, ce qui tient, par quoi commencer, trois questions à emporter), puis le détail pas à pas (la semaine, les
// priorités, ce qui te porte, tous les pétales, tes réponses). Imprimable en PDF. Calculs dans engine.js.

import { summaries, priorities, protectors, consolidations, actionPlan, progress, statusText } from './engine.js';
import { escapeHtml } from './markdown.js';
import { answerLabel } from './resume.js';
import { fleurSVG, petalsOf, FLEUR_LEGENDE } from './fleur.js';
import { CHAPTERS } from './content.js';
import { RAPPELS } from './formation.js';

const rLvl = (d) => `lvl-${d.status.lvl}`;
const rPill = (d) => `<span class="pill ${rLvl(d)}">${escapeHtml(d.status.label)}</span>`;
const rScore = (d) => (d.score === null ? '—' : d.score.toFixed(1).replace('.', ','));

/** Sections du rapport, pour les fils d'Ariane : [id, libellé long, libellé court]. */
export const REPORT_SECTIONS = [
  ['resume', 'Ta fleur en une page', 'Synthèse'],
  ['avant', 'Avant de lire', 'Avant de lire'],
  ['plan', '1 · Cette semaine', 'Plan'],
  ['priorites', '2 · Ce qui pèse', 'Priorités'],
  ['maintenir', '3 · Ce qui te porte', 'Maintenir'],
  ['scores', '4 · Tous les pétales', 'Pétales'],
  ['apres', '5 · Et maintenant ?', 'Et après'],
  ['reponses', 'Tes réponses', 'Annexe'],
];

// Le parcours du rapport, comme celui de Papillon : chaque étape est une question, puis ce que la partie contient.
const ETAPES = {
  plan: ['Par quoi commencer cette semaine ?', 'Cette partie est faite pour agir tout de suite. Une à trois actions, choisies pour les pétales les plus courts : deux pour un pétale rouge, une pour les autres priorités. Teste-les sept jours, à une dose qui reste facile.'],
  priorites: ['Qu’est-ce qui pèse le plus en ce moment ?', 'Cette partie détaille les pétales à travailler d’abord : ce que le domaine regarde, ce que disent tes réponses, d’autres pistes d’action, le chapitre des racines qui l’éclaire, et une question à te poser.'],
  maintenir: ['Qu’est-ce qui te porte déjà ?', 'Cette partie regarde ce qui tient. Ces pétales ne sont pas à optimiser : ils sont à protéger pendant que tu corriges le reste, parce qu’ils aident souvent à le corriger.'],
  scores: ['Comment se lit chaque pétale ?', 'Cette partie montre les douze pétales côte à côte, avec leur moyenne sur 4 et leur zone. Un pétale sans assez de réponses n’est pas pris en compte : il ne compte ni pour ni contre toi.'],
  apres: ['Et maintenant ?', 'Cette partie dit quoi faire après la semaine d’essai : comment savoir si une action t’aide, quand la revoir, quand refaire le test, et quand en parler à quelqu’un.'],
};
const etapeHead = (id, n) => `<div class="opener"><span class="opener-num" aria-hidden="true">${n}</span><p class="opener-k">Étape ${n} sur 5</p><h2>${ETAPES[id][0]}</h2></div>
    <p class="bh-step-intro">${ETAPES[id][1]}</p>`;
/** Lien « Pour comprendre » vers le chapitre des racines qui éclaire un domaine. */
function chapLink(id) {
  const r = RAPPELS[id];
  if (!r) return '';
  const i = CHAPTERS.findIndex((c) => c.id === r[0]);
  return i < 0 ? '' : `<p class="bh-chap"><span>Pour comprendre</span><a href="#comprendre/${r[0]}">Chapitre ${i + 1} · ${escapeHtml(CHAPTERS[i].short)}</a> ${escapeHtml(r[1])}</p>`;
}
const chapA = (id, label) => { const i = CHAPTERS.findIndex((c) => c.id === id); return `<a href="#comprendre/${id}">${label || `chapitre ${i + 1}`}</a>`; };

/**
 * @param {object} cfg configuration du test
 * @param {{answers: object, skipped: object}} state réponses
 * @param {{date: string, who: string}} meta
 */
export function reportHTML(cfg, state, meta, opts = {}) {
  const all = summaries(cfg, state), prio = priorities(cfg, state), prot = protectors(cfg, state), cons = consolidations(cfg, state);
  const plan = actionPlan(cfg, state), p = progress(cfg, state);
  const hasEligible = all.some((d) => d.eligible);
  const maxPrio = String(cfg.thresholds.priorityMax).replace('.', ',');
  const need = `Réponds à au moins ${cfg.thresholds.minAnswers} questions dans un domaine pour faire apparaître des priorités.`;
  const noPrio = hasEligible ? `Aucune priorité sous ${maxPrio} sur 4 pour le moment : protège ce qui te porte déjà.` : need;
  const noPlan = hasEligible ? 'Aucune action prioritaire nécessaire : les domaines évalués sont déjà protecteurs.' : need;
  const who = opts.example ? 'Camille' : meta.who;
  const ids = new Set([...prio, ...prot].map((d) => d.id));
  const middle = all.filter((d) => !ids.has(d.id) && !d.skipped && d.score !== null && d.answered >= cfg.thresholds.minAnswers).sort((a, b) => a.score - b.score);
  const blank = all.filter((d) => d.skipped || d.score === null || d.answered < cfg.thresholds.minAnswers);
  const asks = (prio.length ? prio : middle).slice(0, 3).filter((d) => d.ask);
  const midSub = middle.some((d) => d.score <= cfg.thresholds.red) ? 'Autres pétales hors des trois premières priorités (dont un signal rouge).' : 'Ni rouges, ni encore protecteurs.';
  const col = (k, title, sub, list, empty) => `<div class="bh-col ${k}"><p class="bh-col-k">${title}</p><p class="bh-col-s">${sub}</p>${list.length ? `<ul>${list.map((d) => `<li><a href="#${k === 'c-prio' ? `prio-${d.id}` : k === 'c-prot' ? `maint-${d.id}` : 'scores'}" data-anchor="${k === 'c-prio' ? `prio-${d.id}` : k === 'c-prot' ? `maint-${d.id}` : 'scores'}">${escapeHtml(d.title)}</a> <span>${rScore(d)}${d.complete ? '' : ' · provisoire'}</span></li>`).join('')}</ul>` : `<p class="bh-col-none">${empty}</p>`}</div>`;
  const petals = petalsOf(all).map((x, i) => ({ ...x, note: all[i].score === null ? '' : rScore(all[i]) }));

  return `<div class="report">
  <section class="rep-page bh-syn" id="resume" data-label="Ta fleur en une page">
    <p class="eyebrow">Synthèse</p>
    <h1 class="rep-title">${opts.example ? 'La fleur de Camille' : 'Ta fleur en une page'}</h1>
    <p class="bh-status">${p.answered} réponses sur ${p.total} · ${p.covered} domaine${p.covered > 1 ? 's' : ''} sur ${cfg.domains.length} parcourus${p.done < p.total ? ' · résultats provisoires' : ''}</p>
    <p class="rep-intro">Chaque pétale est un domaine de ta vie. Plus il est long, plus il te porte ; sa couleur dit par où commencer. Ce n’est ni une note ni un diagnostic : une photographie de ces dernières semaines.</p>
    <figure class="bh-syn-fleur" id="r-fleur" data-sub="La fleur">${fleurSVG(petals, { center: who ? who.slice(0, 12) : 'Toi', title: who ? `La fleur de ${who}` : 'Ta fleur' , cls: 'fl-report' })}${FLEUR_LEGENDE}</figure>
    <p class="muted small bh-syn-cap">Le chiffre sous chaque nom est la moyenne des réponses, sur 4. <a href="#comprendre/systeme">Pourquoi corriger le rouge d’abord : Les racines, chapitre 6</a>.</p>
    <div class="bh-cols" id="r-cols" data-sub="Ce qui pèse, ce qui tient">
      ${col('c-prio', 'À travailler d’abord', 'Les pétales les plus courts, trois au plus.', prio, noPrio)}
      ${col('c-mid', 'À surveiller', midSub, middle, 'Aucun.')}
      ${col('c-prot', 'Ce qui te porte', 'À protéger, pas à optimiser.', prot, 'Pas encore de pétale protecteur complet.')}
    </div>
    ${blank.length ? `<p class="muted small">Non pris en compte : ${blank.map((d) => escapeHtml(d.title)).join(', ')} (${blank.some((d) => d.skipped) ? 'ignoré ou ' : ''}pas assez de réponses).</p>` : ''}
    <div class="bh-start" id="r-semaine" data-sub="Par quoi commencer"><h2>Par quoi commencer</h2>
      ${plan.length ? `<ol>${plan.map(({ domain, action }) => `<li><b>${escapeHtml(domain.title)} (${escapeHtml(domain.status.label)})</b> ${escapeHtml(action)}</li>`).join('')}</ol>` : `<p>${noPlan}</p>`}
      <p class="muted small">Une à trois actions suffisent. Teste-les sept jours, puis réévalue dans 2 à 4 semaines.</p>
    </div>
    ${asks.length ? `<div class="bh-asks" id="r-asks" data-sub="Trois questions à emporter"><h2>${asks.length === 1 ? 'Une question' : `${asks.length === 2 ? 'Deux' : 'Trois'} questions`} à emporter</h2>
      ${asks.map((d) => `<p><span>Pour toi · ${escapeHtml(d.title)}</span>${escapeHtml(d.ask)}</p>`).join('')}</div>` : ''}
    <p class="bh-syn-next"><a class="btn primary" href="#avant" data-anchor="avant">Comprendre pas à pas · 5 étapes ↓</a></p>
    ${opts.example ? '' : `<dl class="rep-meta">${[['Date', meta.date], ['Prénom ou initiales', meta.who], ['Version du test', cfg.version]].map(([l, v]) => `<div><dt>${l}</dt><dd>${v ? escapeHtml(v) : '<span class="blank">—</span>'}</dd></div>`).join('')}</dl>`}
  </section>

  <section class="rep-page bh-avant" id="avant" data-label="Avant de lire">
    <p class="eyebrow">Avant de lire</p>
    <h2>Ce que ${opts.example ? 'cette fleur' : 'ta fleur'} dit, et ce qu’elle ne dit pas</h2>
    <p class="rep-intro">${p.answered} réponses sur ${p.total}, regardées domaine par domaine. La suite se lit en cinq étapes, de la plus concrète à la plus large : ce que tu peux faire cette semaine, puis le détail.</p>
    <div class="bh-avant-cols">
      <div data-sub="Ce qu’elle apporte"><h3>Ce qu’elle apporte</h3><ul class="plain">
        <li><b>Une vue d’ensemble :</b> douze domaines côte à côte, au lieu d’une seule note.</li>
        <li><b>Un ordre :</b> les pétales les plus courts d’abord, trois au plus.</li>
        <li><b>Un point de départ :</b> une à trois actions à tester sept jours.</li></ul></div>
      <div data-sub="Comment elle est calculée"><h3>Comment elle est calculée</h3><ul class="plain">
        <li>Chaque pétale est la moyenne de tes réponses, de 0 à 4.</li>
        <li>Rouge jusqu’à ${String(cfg.thresholds.red).replace('.', ',')}, orange jusqu’à ${String(cfg.thresholds.orange).replace('.', ',')}, acceptable jusqu’à ${String(cfg.thresholds.ok).replace('.', ',')}, protecteur au-delà.</li>
        <li>Il faut au moins ${cfg.thresholds.minAnswers} réponses dans un domaine pour qu’il compte.</li></ul></div>
    </div>
    <div class="bh-rappels" data-sub="Ce que les racines t’ont appris"><h3>Ce que les racines t’ont appris pour la lire</h3><ol>
      <li><b>Ce n’est pas une note.</b> Le bonheur a plusieurs dimensions, qui peuvent aller dans des sens différents (${chapA('definir', 'chapitre 1')}).</li>
      <li><b>C’est une semaine ordinaire.</b> La fleur décrit ces dernières semaines, pas tes meilleurs ni tes pires jours, et ne te compare à personne (${chapA('illusions', 'chapitre 4')}).</li>
      <li><b>Le rouge d’abord.</b> Corriger un état rouge rapporte plus qu’optimiser ce qui va déjà bien (${chapA('systeme', 'chapitre 6')}).</li>
      <li><b>Peu d’actions, faciles.</b> Une à trois actions qui tiennent valent mieux qu’un programme complet (${chapA('plan-action', 'chapitre 7')}).</li>
    </ol></div>
    <p class="bh-limite">Ce n’est ni un diagnostic ni une échelle validée : une aide pour choisir où agir. Si quelque chose pèse lourdement et depuis longtemps, parle-en à ton médecin ou à un psychologue, cette fleur en main. En cas de détresse, appelle le <b>3114</b>, 24 h/24.</p>
  </section>

  <section class="rep-page" id="plan" data-label="À faire cette semaine">
    ${etapeHead('plan', 1)}
    ${plan.length ? `<ol class="bh-actions">${plan.map(({ domain, action }, i) => `<li id="act-${i + 1}" data-sub="${escapeHtml(domain.title)}"><span class="bh-actions-n">${i + 1}</span><div><b>${escapeHtml(domain.title)}</b><p>${escapeHtml(action)}</p></div></li>`).join('')}</ol>` : `<p>${noPlan}</p>`}
    <div class="bh-howto"><p class="pre-label">Pour que ça tienne</p><ul>
      <li>Choisis un moment précis de la journée pour chaque action, et accroche-la à une habitude qui existe déjà.</li>
      <li>Garde une dose facile : mieux vaut dix minutes tenues sept jours qu’une heure abandonnée le troisième.</li>
      <li>Note chaque soir, en un mot, si tu l’as faite. Pas de note sur ton humeur : seulement le fait.</li>
    </ul></div>
    <p class="muted small">Les actions viennent du plan d’action du guide (${chapA('plan-action', 'Les racines, chapitre 7')}).</p>
  </section>

  <section class="rep-page" id="priorites" data-label="Priorités probables">
    ${etapeHead('priorites', 2)}
    ${prio.length ? prio.map((d) => `<div class="domain" id="prio-${d.id}" data-sub="${escapeHtml(d.title)}">
      <div class="domain-head"><h3>${escapeHtml(d.title)}</h3>${rPill(d)}</div>
      <p>${escapeHtml(d.focus)}</p>
      <p class="muted small">${escapeHtml(statusText(d))}</p>
      <ul class="list">${(d.primaryActions || [d.actions]).map((a) => `<li>${escapeHtml(a)}</li>`).join('')}</ul>
      <p class="muted small"><b>Autres pistes :</b> ${escapeHtml(d.actions)}</p>
      ${chapLink(d.id)}
      ${d.ask ? `<p class="bh-ask1"><span>Une question à te poser</span>${escapeHtml(d.ask)}</p>` : ''}
    </div>`).join('') : `<p>${noPrio}</p>`}
  </section>

  <section class="rep-page" id="maintenir" data-label="À maintenir">
    ${etapeHead('maintenir', 3)}
    ${prot.length || cons.length ? `${prot.map((d) => `<div class="domain" id="maint-${d.id}" data-sub="${escapeHtml(d.title)}"><div class="domain-head"><h3>${escapeHtml(d.title)}</h3>${rPill(d)}</div><p>${escapeHtml(d.maintain)}</p></div>`).join('')}
      ${cons.map((d) => `<div class="domain" id="cons-${d.id}" data-sub="${escapeHtml(d.title)} (à consolider)"><div class="domain-head"><h3>${escapeHtml(d.title)}</h3><span class="pill lvl-1">à consolider</span></div><p>${escapeHtml(d.maintain)}</p></div>`).join('')}`
      : '<p class="muted">Les domaines à maintenir apparaissent dès qu’un domaine complet atteint un score protecteur.</p>'}
  </section>

  <section class="rep-page" id="scores" data-label="Tous les pétales">
    ${etapeHead('scores', 4)}
    <ol class="bh-petals">${all.map((d) => `<li class="${rLvl(d)}"><span class="bh-petals-t">${escapeHtml(d.title)}</span><span class="bh-score"><i style="--s:${d.score === null ? 0 : (d.score / 4).toFixed(3)}"></i></span><span class="bh-petals-v">${rScore(d)}</span>${rPill(d)}<span class="bh-petals-n">${d.skipped ? 'ignoré' : `${d.answered}/${d.total} réponses`}</span></li>`).join('')}</ol>
  </section>

  <section class="rep-page" id="apres" data-label="Et maintenant ?">
    ${etapeHead('apres', 5)}
    <div class="bh-apres">
      <div data-sub="Après sept jours"><h3>Après sept jours</h3><p>Regarde ce que tu as noté. Une action <b>aide</b> si elle tient sans effort héroïque et si quelque chose bouge : un réveil plus facile, une soirée plus calme, un échange de plus. Garde-la, et ajoute-en une seule autre si tu le veux.</p></div>
      <div data-sub="Quand revoir une action"><h3>Quand revoir une action</h3><p>Revois-la si elle dégrade ton sommeil, devient une obligation rigide, ou produit plus de culpabilité que de changement. Ce n’est pas un échec : c’est la dose ou le moment qui ne vont pas (${chapA('plan-action', 'chapitre 7')}).</p></div>
      <div data-sub="Refaire le test"><h3>Dans 2 à 4 semaines</h3><p>Refais le test. Ta fleur aura changé un peu, pas tout : c’est normal, le bien-être bouge lentement, par la répétition. Compare-la à elle-même, pas à une autre.</p></div>
      <div data-sub="En parler à quelqu’un"><h3>En parler à quelqu’un</h3><p>Si un pétale reste rouge malgré tes essais, si le sommeil, l’humeur ou la santé se dégradent, parle-en à ton médecin ou à un psychologue : cette fleur est un bon point de départ. En cas de détresse, le <b>3114</b> répond 24 h/24, gratuitement.</p></div>
    </div>
    ${prio.length ? `<div class="bh-relire" data-sub="À relire"><p class="pre-label">À relire dans les racines</p><ul>${[...new Set([...prio.map((d) => RAPPELS[d.id]?.[0]).filter(Boolean), 'plan-action'])].map((id) => { const i = CHAPTERS.findIndex((c) => c.id === id); return `<li>${chapA(id, `Chapitre ${i + 1} · ${escapeHtml(CHAPTERS[i].short)}`)}</li>`; }).join('')}</ul></div>` : ''}
  </section>

  <section class="rep-page" id="reponses" data-label="Tes réponses">
    <p class="eyebrow">Annexe</p>
    <h2>Tes réponses</h2>
    ${cfg.domains.map((d) => `<h3 id="rep-${d.id}" data-sub="${escapeHtml(d.title)}">${escapeHtml(d.title)}</h3>
      ${state.skipped[d.id] ? '<p class="muted">Domaine ignoré.</p>' : `<table class="annex"><tbody>${d.questions.map((q, i) => `<tr><td class="num">${i + 1}</td><td>${escapeHtml(q)}</td><td><b>${escapeHtml(answerLabel(cfg, state.answers[d.id]?.[i]))}</b></td></tr>`).join('')}</tbody></table>`}`).join('')}
    <p class="muted small">Lecture prudente : cette synthèse sert à orienter l’action. Elle ne constitue pas un diagnostic médical. Si le fonctionnement quotidien se détériore, parle-en à un professionnel. En cas de détresse : 3114, 24 h/24.</p>
  </section>
  <footer class="site">La méthode Fleur · bonheur.ddlab.fr · un projet DD Lab</footer>
</div>`;
}
