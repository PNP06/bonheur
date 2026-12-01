// Rapport du questionnaire, sur le modèle du rapport de Papillon : d'abord « votre fleur en une page » (la fleur, ce qui
// pèse, ce qui tient, par quoi commencer, trois questions à emporter), puis le détail pas à pas (la semaine, les
// priorités, ce qui vous porte, tous les pétales, vos réponses). Imprimable en PDF. Calculs dans engine.js.

import { summaries, priorities, protectors, consolidations, actionPlan, progress, statusText } from './engine.js';
import { escapeHtml } from './markdown.js';
import { answerLabel } from './resume.js';
import { fleurSVG, petalsOf, FLEUR_LEGENDE } from './fleur.js';

const rLvl = (d) => `lvl-${d.status.lvl}`;
const rPill = (d) => `<span class="pill ${rLvl(d)}">${escapeHtml(d.status.label)}</span>`;
const rScore = (d) => (d.score === null ? '—' : d.score.toFixed(1).replace('.', ','));

/** Sections du rapport, pour les fils d'Ariane : [id, libellé long, libellé court]. */
export const REPORT_SECTIONS = [
  ['resume', 'Votre fleur en une page', 'Synthèse'],
  ['plan', 'À faire cette semaine', 'Plan'],
  ['priorites', 'Priorités probables', 'Priorités'],
  ['maintenir', 'Ce qui vous porte', 'Maintenir'],
  ['scores', 'Tous les pétales', 'Pétales'],
  ['reponses', 'Vos réponses', 'Annexe'],
];

/**
 * @param {object} cfg configuration du questionnaire
 * @param {{answers: object, skipped: object}} state réponses
 * @param {{date: string, who: string}} meta
 */
export function reportHTML(cfg, state, meta, opts = {}) {
  const all = summaries(cfg, state), prio = priorities(cfg, state), prot = protectors(cfg, state), cons = consolidations(cfg, state);
  const plan = actionPlan(cfg, state), p = progress(cfg, state);
  const need = `Répondez à au moins ${cfg.thresholds.minAnswers} questions dans un domaine pour faire apparaître des priorités.`;
  const who = opts.example ? 'Camille' : meta.who;
  const ids = new Set([...prio, ...prot].map((d) => d.id));
  const middle = all.filter((d) => !ids.has(d.id) && !d.skipped && d.score !== null && d.answered >= cfg.thresholds.minAnswers).sort((a, b) => a.score - b.score);
  const blank = all.filter((d) => d.skipped || d.score === null || d.answered < cfg.thresholds.minAnswers);
  const asks = (prio.length ? prio : middle).slice(0, 3).filter((d) => d.ask);
  const col = (k, title, sub, list, empty) => `<div class="bh-col ${k}"><p class="bh-col-k">${title}</p><p class="bh-col-s">${sub}</p>${list.length ? `<ul>${list.map((d) => `<li><a href="#${k === 'c-prio' ? `prio-${d.id}` : k === 'c-prot' ? `maint-${d.id}` : 'scores'}" data-anchor="${k === 'c-prio' ? `prio-${d.id}` : k === 'c-prot' ? `maint-${d.id}` : 'scores'}">${escapeHtml(d.title)}</a> <span>${rScore(d)}</span></li>`).join('')}</ul>` : `<p class="bh-col-none">${empty}</p>`}</div>`;
  const petals = petalsOf(all).map((x, i) => ({ ...x, note: all[i].score === null ? '' : rScore(all[i]) }));

  return `<div class="report">
  <section class="rep-page bh-syn" id="resume" data-label="Votre fleur en une page">
    <p class="eyebrow">Synthèse</p>
    <h1 class="rep-title">${opts.example ? 'La fleur de Camille' : 'Votre fleur en une page'}</h1>
    <p class="bh-status">${p.answered} réponses sur ${p.total} · ${p.covered} domaine${p.covered > 1 ? 's' : ''} sur ${cfg.domains.length} parcourus${p.answered < p.total ? ' · résultats provisoires' : ''}</p>
    <p class="rep-intro">Chaque pétale est un domaine de votre vie. Plus il est long, plus il vous porte ; sa couleur dit par où commencer. Ce n’est ni une note ni un diagnostic : une photographie de ces dernières semaines.</p>
    <figure class="bh-syn-fleur" id="r-fleur" data-sub="La fleur">${fleurSVG(petals, { center: who ? who.slice(0, 12) : 'Vous', title: who ? `La fleur de ${who}` : 'Votre fleur' , cls: 'fl-report' })}${FLEUR_LEGENDE}</figure>
    <p class="muted small bh-syn-cap">Le chiffre sous chaque nom est la moyenne des réponses, sur 4. <a href="#comprendre/systeme">Pourquoi corriger le rouge d’abord : Comprendre, chapitre 6</a>.</p>
    <div class="bh-cols" id="r-cols" data-sub="Ce qui pèse, ce qui tient">
      ${col('c-prio', 'À travailler d’abord', 'Les pétales les plus courts, trois au plus.', prio, need)}
      ${col('c-mid', 'À surveiller', 'Ni rouges, ni encore protecteurs.', middle, 'Aucun.')}
      ${col('c-prot', 'Ce qui vous porte', 'À protéger, pas à optimiser.', prot, 'Pas encore de pétale protecteur complet.')}
    </div>
    ${blank.length ? `<p class="muted small">Non pris en compte : ${blank.map((d) => escapeHtml(d.title)).join(', ')} (${blank.some((d) => d.skipped) ? 'ignoré ou ' : ''}pas assez de réponses).</p>` : ''}
    <div class="bh-start" id="r-semaine" data-sub="Par quoi commencer"><h2>Par quoi commencer</h2>
      ${plan.length ? `<ol>${plan.map(({ domain, action }) => `<li><b>${escapeHtml(domain.title)} (${escapeHtml(domain.status.label)})</b> ${escapeHtml(action)}</li>`).join('')}</ol>` : `<p>${need}</p>`}
      <p class="muted small">Une à trois actions suffisent. Testez-les sept jours, puis réévaluez dans 2 à 4 semaines.</p>
    </div>
    ${asks.length ? `<div class="bh-asks" id="r-asks" data-sub="Trois questions à emporter"><h2>${asks.length === 1 ? 'Une question' : `${asks.length === 2 ? 'Deux' : 'Trois'} questions`} à emporter</h2>
      ${asks.map((d) => `<p><span>Pour vous · ${escapeHtml(d.title)}</span>${escapeHtml(d.ask)}</p>`).join('')}</div>` : ''}
    <p class="bh-syn-next"><a class="btn primary" href="#plan" data-anchor="plan">Comprendre pas à pas · ${REPORT_SECTIONS.length - 1} étapes ↓</a></p>
    ${opts.example ? '' : `<dl class="rep-meta">${[['Date', meta.date], ['Prénom ou initiales', meta.who], ['Version du questionnaire', cfg.version]].map(([l, v]) => `<div><dt>${l}</dt><dd>${v ? escapeHtml(v) : '<span class="blank">—</span>'}</dd></div>`).join('')}</dl>`}
  </section>

  <section class="rep-page" id="plan" data-label="À faire cette semaine">
    <div class="opener"><span class="opener-num" aria-hidden="true">7</span><p class="opener-k">Plan sur 7 jours</p><h2>À faire cette semaine</h2></div>
    ${plan.length ? `<ol class="bh-actions">${plan.map(({ domain, action }, i) => `<li id="act-${i + 1}" data-sub="${escapeHtml(domain.title)}"><span class="bh-actions-n">${i + 1}</span><div><b>${escapeHtml(domain.title)}</b><p>${escapeHtml(action)}</p></div></li>`).join('')}</ol>` : `<p>${need}</p>`}
    <p class="muted small">Les actions viennent du plan d’action du guide. Deux actions pour un domaine en priorité rouge, une pour les autres priorités.</p>
  </section>

  <section class="rep-page" id="priorites" data-label="Priorités probables">
    <p class="eyebrow">Priorités</p>
    <h2>Priorités probables</h2>
    ${prio.length ? prio.map((d) => `<div class="domain" id="prio-${d.id}" data-sub="${escapeHtml(d.title)}">
      <div class="domain-head"><h3>${escapeHtml(d.title)}</h3>${rPill(d)}</div>
      <p>${escapeHtml(d.focus)}</p>
      <p class="muted small">${escapeHtml(statusText(d))}</p>
      <ul class="list">${(d.primaryActions || [d.actions]).map((a) => `<li>${escapeHtml(a)}</li>`).join('')}</ul>
      <p class="muted small"><b>Autres pistes :</b> ${escapeHtml(d.actions)}</p>
    </div>`).join('') : `<p>${need}</p>`}
  </section>

  <section class="rep-page" id="maintenir" data-label="À maintenir">
    <p class="eyebrow">Points forts</p>
    <h2>Ce qui vous porte</h2>
    ${prot.length || cons.length ? `${prot.map((d) => `<div class="domain" id="maint-${d.id}" data-sub="${escapeHtml(d.title)}"><div class="domain-head"><h3>${escapeHtml(d.title)}</h3>${rPill(d)}</div><p>${escapeHtml(d.maintain)}</p></div>`).join('')}
      ${cons.map((d) => `<div class="domain" id="cons-${d.id}" data-sub="${escapeHtml(d.title)} (à consolider)"><div class="domain-head"><h3>${escapeHtml(d.title)}</h3><span class="pill lvl-1">à consolider</span></div><p>${escapeHtml(d.maintain)}</p></div>`).join('')}`
      : '<p class="muted">Les domaines à maintenir apparaissent dès qu’un domaine complet atteint un score protecteur.</p>'}
  </section>

  <section class="rep-page" id="scores" data-label="Tous les pétales">
    <p class="eyebrow">Vue d’ensemble</p>
    <h2>Tous les pétales</h2>
    <ol class="bh-petals">${all.map((d) => `<li class="${rLvl(d)}"><span class="bh-petals-t">${escapeHtml(d.title)}</span><span class="bh-score"><i style="--s:${d.score === null ? 0 : (d.score / 4).toFixed(3)}"></i></span><span class="bh-petals-v">${rScore(d)}</span>${rPill(d)}<span class="bh-petals-n">${d.skipped ? 'ignoré' : `${d.answered}/${d.total} réponses`}</span></li>`).join('')}</ol>
  </section>

  <section class="rep-page" id="reponses" data-label="Vos réponses">
    <p class="eyebrow">Annexe</p>
    <h2>Vos réponses</h2>
    ${cfg.domains.map((d) => `<h3 id="rep-${d.id}" data-sub="${escapeHtml(d.title)}">${escapeHtml(d.title)}</h3>
      ${state.skipped[d.id] ? '<p class="muted">Domaine ignoré.</p>' : `<table class="annex"><tbody>${d.questions.map((q, i) => `<tr><td class="num">${i + 1}</td><td>${escapeHtml(q)}</td><td><b>${escapeHtml(answerLabel(cfg, state.answers[d.id]?.[i]))}</b></td></tr>`).join('')}</tbody></table>`}`).join('')}
    <p class="muted small">Lecture prudente : cette synthèse sert à orienter l’action. Elle ne constitue pas un diagnostic médical. Si le fonctionnement quotidien se détériore, parlez-en à un professionnel. En cas de détresse : 3114, 24 h/24.</p>
  </section>
  <footer class="site">Guide opérationnel du bonheur · bonheur.ddlab.fr · un projet DD Lab</footer>
</div>`;
}
