// Schémas et courbes de Comprendre (retour de David, 1er décembre 2026 : « ça manque de schéma, de courbe »).
// Une figure par notion (champ `fig` de app/lecons.js). SVG pur, couleurs prises dans la charte (classes sx-*),
// lisibles en clair et en sombre. Les figures marquées « schématique » illustrent un mécanisme sans données réelles ;
// les autres reprennent les chiffres publiés de l'étude citée sous la figure.
// Certaines sont interactives : boutons [data-sx-opt] gérés par wireSchemas().

const SX_W = 560, SX_H = 250, SX_L = 48, SX_R = 540, SX_T = 26, SX_B = 206;

function sxEsc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

// Courbe lissée (Catmull-Rom → Bézier) à partir de points [x, y] en coordonnées SVG.
function sxLisse(p) {
  if (p.length < 3) return `M${p.map((q) => q.join(' ')).join('L')}`;
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
    // Points de contrôle bornés entre b et c : la courbe ne dépasse jamais ses points (pas de creux inventé).
    const lo = Math.min(b[1], c[1]), hi = Math.max(b[1], c[1]), cl = (v) => Math.min(hi, Math.max(lo, v));
    const c1 = [b[0] + (c[0] - a[0]) / 6, cl(b[1] + (c[1] - a[1]) / 6)], c2 = [c[0] - (e[0] - b[0]) / 6, cl(c[1] - (e[1] - b[1]) / 6)];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
  }
  return d;
}

// Repère : x et y dans [0, 1] → coordonnées SVG.
const sxX = (v) => SX_L + v * (SX_R - SX_L), sxY = (v) => SX_B - v * (SX_B - SX_T);
const sxPts = (vals, x0 = 0, x1 = 1) => vals.map((v, i) => [sxX(x0 + (x1 - x0) * i / (vals.length - 1)), sxY(v)]);

function sxAxes(xlab, ylab) {
  return `<g class="sx-axe"><line x1="${SX_L}" y1="${SX_B}" x2="${SX_R}" y2="${SX_B}"/><line x1="${SX_L}" y1="${SX_T - 8}" x2="${SX_L}" y2="${SX_B}"/></g>
  <text class="sx-lab" x="${SX_R}" y="${SX_B + 22}" text-anchor="end">${sxEsc(xlab)}</text>
  <text class="sx-lab" x="${SX_L - 10}" y="${(SX_T + SX_B) / 2}" text-anchor="middle" transform="rotate(-90 ${SX_L - 10} ${(SX_T + SX_B) / 2})" dy="-14">${sxEsc(ylab)}</text>`;
}
const sxTxt = (x, y, t, cls = 'sx-note', anchor = 'start') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${sxEsc(t)}</text>`;
const sxSvg = (label, body, h = SX_H) => `<svg class="sx-svg" viewBox="0 0 ${SX_W} ${h}" role="img" aria-label="${sxEsc(label)}" focusable="false">${body}</svg>`;

function sxFig(id, svg, legende, { opts = null, note = '', schematique = true, cles = null } = {}) {
  return `<figure class="sx" data-sx="${id}">
    ${opts ? `<div class="sx-opts" role="group" aria-label="Choisir ce que montre la figure">${opts.map((o, i) => `<button type="button" class="sx-opt" data-sx-opt="${i}" aria-pressed="${i ? 'false' : 'true'}">${sxEsc(o)}</button>`).join('')}</div>` : ''}
    ${cles ? `<p class="sx-cles">${cles.map(([c, t]) => `<span><i class="sx-cle sx-cle-${c}"></i>${sxEsc(t)}</span>`).join('')}</p>` : ''}
    <div class="sx-art">${svg}</div>
    ${note ? `<p class="sx-dyn" role="status">${note}</p>` : ''}
    <figcaption>${legende}${schematique ? ' <span class="sx-tag">Schéma, sans données réelles</span>' : ''}</figcaption>
  </figure>`;
}

// ——— 1. Définir le bonheur ———
function sxPlaisir() {
  const plaisir = [.45, .5, .42, .48, .88, .5, .44, .4, .16, .38, .46, .82, .5, .44, .4, .22, .3, .45, .5, .92, .55, .46, .42, .48, .44, .84, .5, .46, .44, .48];
  const satis = Array.from({ length: 30 }, (_, i) => .6 + .06 * i / 29);
  const P = sxPts(plaisir), S = sxPts(satis);
  return sxFig('plaisir', sxSvg('Sur un mois, le plaisir monte et descend chaque jour ; la satisfaction de vie bouge à peine',
    `${sxAxes('30 jours', 'intensité')}
    <path class="sx-l sx-b" d="${sxLisse(P)}"/><path class="sx-l sx-a" d="${sxLisse(S)}"/>
    ${sxTxt(P[4][0], P[4][1] - 8, 'un bon restaurant', 'sx-note', 'middle')}${sxTxt(P[8][0], P[8][1] + 16, 'une dispute', 'sx-note', 'middle')}
    ${sxTxt(P[19][0], P[19][1] - 8, 'une fête', 'sx-note', 'middle')}
`),
  'Deux mesures du bien-être, deux rythmes. Le plaisir réagit à la journée ; la satisfaction de vie réagit à ce qui dure (travail, liens, santé).',
  { cles: [['a', 'Satisfaction de vie : un jugement, stable'], ['c', 'Plaisir : des moments, qui varient']] });
}

function sxCurseurs() {
  const q = [
    [SX_L, SX_T, 'S’épanouir', 'sans trouble', 'a'], [300, SX_T, 'S’épanouir', 'malgré un trouble', 'a'],
    [SX_L, 118, 'Languir', 'sans trouble', 'b'], [300, 118, 'Trouble', 'et languissement', 'n'],
  ];
  return sxFig('curseurs', sxSvg('Deux axes séparés : la présence d’un trouble, et la santé mentale positive. Quatre cases en résultent.',
    `${q.map(([x, y, a, b, c], i) => `<g class="sx-q sx-q${c}" data-sx-q="${i}"><rect x="${x}" y="${y}" width="240" height="88" rx="12"/>
      ${sxTxt(x + 120, y + 40, a, 'sx-k', 'middle')}${sxTxt(x + 120, y + 62, b, 'sx-note', 'middle')}</g>`).join('')}
    ${sxTxt(SX_L + 120, 228, '← pas de trouble', 'sx-lab', 'middle')}${sxTxt(420, 228, 'un trouble →', 'sx-lab', 'middle')}
    <text class="sx-lab" x="30" y="118" text-anchor="middle" transform="rotate(-90 30 118)">élan, sens, liens →</text>`, 240),
  'Pour Corey Keyes (2002), on se place sur deux curseurs à la fois. La case en bas à gauche est celle qu’on oublie : aucun trouble, et pourtant peu d’élan, de sens ou de liens.',
  { opts: ['Languir sans trouble', 'S’épanouir malgré un trouble'], note: '<b>Languir sans trouble :</b> « je ne suis pas malade », mais les journées sont plates, sans projet ni lien qui porte. Dans l’enquête de Keyes, environ une personne sur huit était dans ce cas.' });
}

function sxTableau() {
  const rows = [['Humeur', 8], ['Satisfaction', 6], ['Relations', 7], ['Sommeil', 3], ['Activité', 4], ['Sens', 6]];
  const moy = Math.round(rows.reduce((s, r) => s + r[1], 0) / rows.length * 10) / 10;
  const bar = (y, lab, v, cls) => `<g class="sx-row">${sxTxt(150, y + 14, lab, 'sx-lab', 'end')}<rect class="sx-track" x="160" y="${y}" width="340" height="18" rx="4"/><rect class="${cls}" x="160" y="${y}" width="${v * 34}" height="18" rx="4"/>${sxTxt(166 + v * 34, y + 14, `${String(v).replace('.', ',')} / 10`, 'sx-note')}</g>`;
  return sxFig('tableau', sxSvg('Un tableau de bord à six indicateurs : le sommeil est bas alors que l’humeur est bonne. La moyenne, 5,7 sur 10, le cache.',
    `<g class="sx-vue sx-vue0">${rows.map(([l, v], i) => bar(20 + i * 34, l, v, v <= 3 ? 'sx-fb' : 'sx-fa')).join('')}</g>
    <g class="sx-vue sx-vue1">${bar(100, 'Une seule note', moy, 'sx-fn')}${sxTxt(330, 160, 'Où est le problème ? Impossible à dire.', 'sx-note', 'middle')}</g>`, 230),
  'Exemple fictif. Le détail montre un sommeil bas (en orange) ; la note unique le noie dans la moyenne.',
  { opts: ['Le détail', 'Une seule note'], note: 'Le détail montre où agir : <b>le sommeil (3 sur 10)</b>, même si l’humeur est bonne.' });
}

// ——— 2. Neuroscience ———
function sxVouloir() {
  const n = 12, V = sxPts(Array.from({ length: n }, (_, i) => .3 + .55 * (1 - Math.exp(-i / 4)))), A = sxPts(Array.from({ length: n }, (_, i) => .6 - .25 * i / (n - 1)));
  return sxFig('vouloir', sxSvg('Au fil des répétitions, l’envie monte pendant que le plaisir ressenti baisse ; l’écart grandit.',
    `${sxAxes('répétitions de la même habitude', 'intensité')}
    <path class="sx-gap" d="${sxLisse(V)} L${A.slice().reverse().map((p) => p.join(' ')).join(' L')} Z"/>
    <path class="sx-l sx-b" d="${sxLisse(V)}"/><path class="sx-l sx-a" d="${sxLisse(A)}"/>
    ${sxTxt(SX_R - 4, V[n - 1][1] - 10, 'Vouloir (l’envie d’y retourner)', 'sx-k sx-kb', 'end')}
    ${sxTxt(SX_R - 4, A[n - 1][1] + 20, 'Aimer (le plaisir ressenti)', 'sx-k sx-ka', 'end')}
    ${sxTxt(sxX(.62), sxY(.58), '« encore une minute »', 'sx-note', 'middle')}`),
  'Ce que décrit la théorie de Robinson et Berridge (1993) : la répétition peut renforcer l’envie sans renforcer le plaisir. L’écart coloré est ce que tu sens quand tu rouvres l’application sans en avoir vraiment envie… mais en en ayant besoin.');
}

function sxSerotonine() {
  const sat = ['Sommeil', 'Liens', 'Gènes', 'Événements de vie', 'Santé physique', 'Stress qui dure', 'Façon de penser'];
  const cx = 370, cy = 122;
  return sxFig('serotonine', sxSvg('À gauche, l’idée simple : un réservoir de sérotonine. À droite, ce que montrent les études : l’humeur dépend de nombreux facteurs reliés entre eux.',
    `<g class="sx-barre"><rect class="sx-track" x="40" y="44" width="110" height="140" rx="14"/><rect class="sx-fn" x="40" y="134" width="110" height="50" rx="10"/>
    ${sxTxt(95, 30, 'L’idée simple', 'sx-k', 'middle')}${sxTxt(95, 210, '« un réservoir vide »', 'sx-note', 'middle')}
    <line class="sx-croix" x1="30" y1="40" x2="160" y2="190"/><line class="sx-croix" x1="160" y1="40" x2="30" y2="190"/></g>
    ${sxTxt(cx, 22, 'Ce que montrent les études', 'sx-k', 'middle')}
    ${sat.map((s, i) => { const a = -Math.PI / 2 + Math.PI / 7 + i * 2 * Math.PI / sat.length, x = cx + Math.cos(a) * 140, y = cy + 14 + Math.sin(a) * 84, w = s.length * 6.6 + 20; return `<line class="sx-lien" x1="${cx}" y1="${cy + 14}" x2="${x}" y2="${y}"/><g class="sx-noeud"><rect x="${x - w / 2}" y="${y - 13}" width="${w}" height="26" rx="13"/>${sxTxt(x, y + 5, s, 'sx-note', 'middle')}</g>`; }).join('')}
    <circle class="sx-centre" cx="${cx}" cy="${cy + 14}" r="30"/>${sxTxt(cx, cy + 19, 'Humeur', 'sx-k sx-on', 'middle')}`, 236),
  'La revue de Moncrieff et ses collègues (2022) ne trouve pas de preuve solide d’un simple « manque de sérotonine ». L’humeur dépend d’un ensemble de facteurs, que la plupart des traitements touchent par plusieurs voies.');
}

function sxPlasticite() {
  const stage = sxPts([.05, .55, .42, .33, .27, .23, .2, .18, .17, .16, .15, .15, .15]);
  const jour = sxPts(Array.from({ length: 13 }, (_, i) => .05 + .65 * (1 - Math.exp(-i / 5))));
  return sxFig('plasticite', sxSvg('Un stage intensif d’un week-end donne un pic qui retombe ; quinze minutes par jour construisent un changement qui monte et reste.',
    `${sxAxes('12 semaines', 'changement installé')}
    <path class="sx-l sx-b" d="${sxLisse(stage)}"/><path class="sx-l sx-a" d="${sxLisse(jour)}"/>
    ${sxTxt(stage[1][0] + 8, stage[1][1] - 8, 'Stage d’un week-end', 'sx-k sx-kb')}
    ${sxTxt(SX_R - 4, jour[12][1] - 12, '15 minutes par jour', 'sx-k sx-ka', 'end')}`),
  'Le cerveau change par la répétition. Draganski et ses collègues (2004) ont vu une zone du cerveau se densifier chez des personnes qui apprenaient à jongler pendant trois mois… et revenir en arrière trois mois après l’arrêt.');
}

// ——— 3. Déterminants ———
function sxLiens() {
  const rows = [['Vivre seul', 32], ['Isolement social', 29], ['Sentiment de solitude', 26]];
  return sxFig('liens', sxSvg('Hausse du risque de décès pendant la période étudiée : vivre seul +32 %, isolement social +29 %, sentiment de solitude +26 %.',
    `${sxTxt(20, 24, 'Hausse du risque de décès pendant le suivi', 'sx-k')}
    ${rows.map(([l, v], i) => { const y = 50 + i * 52; return `<g class="sx-row"><title>${l} : +${v} %</title>${sxTxt(200, y + 21, l, 'sx-lab', 'end')}<rect class="sx-track" x="212" y="${y}" width="300" height="30" rx="4"/><rect class="sx-fb" x="212" y="${y}" width="${v * 8}" height="30" rx="4"/>${sxTxt(220 + v * 8, y + 21, `+${v} %`, 'sx-k')}</g>`; }).join('')}
    ${sxTxt(20, 220, 'Méta-analyse : 70 études, 3,4 millions de personnes, suivies 7 ans en moyenne.', 'sx-note')}`, 232),
  'Holt-Lunstad et ses collègues (2015). Le sentiment de solitude (se sentir seul, même entouré) pèse presque autant que l’isolement réel : c’est la qualité du lien qui compte.', { schematique: false });
}

function sxArgent() {
  const lg = (r) => Math.log(r / 500) / Math.log(20); // 500 € → 0 ; 10 000 € → 1
  const C = Array.from({ length: 40 }, (_, i) => { const r = 500 + i * 9500 / 39; return [sxX((r - 500) / 9500), sxY(.08 + .82 * lg(r))]; });
  const mk = (a, b, cls) => { const xa = sxX((a - 500) / 9500), xb = sxX((b - 500) / 9500), ya = sxY(.08 + .82 * lg(a)), yb = sxY(.08 + .82 * lg(b));
    return `<g class="sx-vue ${cls}"><line class="sx-guide" x1="${xa}" y1="${ya}" x2="${xb}" y2="${ya}"/><line class="sx-fleche" x1="${xb}" y1="${ya}" x2="${xb}" y2="${yb}"/><circle class="sx-pt" cx="${xa}" cy="${ya}" r="5"/><circle class="sx-pt" cx="${xb}" cy="${yb}" r="5"/></g>`; };
  return sxFig('argent', sxSvg('Le bien-être monte vite avec le revenu quand on part de bas, puis de plus en plus lentement. Gagner 600 € de plus à 1 200 € compte environ quatre fois plus qu’à 6 000 €.',
    `${sxAxes('revenu mensuel (de 500 € à 10 000 €)', 'bien-être')}
    <path class="sx-l sx-a" d="${sxLisse(C)}"/>${mk(1200, 1800, 'sx-vue0')}${mk(6000, 6600, 'sx-vue1')}
    ${sxTxt(sxX(.03), sxY(.12), 'manque : chaque euro compte', 'sx-note')}${sxTxt(SX_R - 4, sxY(.98), 'sécurité : chaque euro compte moins', 'sx-note', 'end')}`),
  'Forme générale des grandes enquêtes (Kahneman et Deaton, 2010 ; Killingsworth, 2021) : le bien-être suit à peu près le logarithme du revenu. Chaque doublement apporte à peu près le même gain, donc chaque euro compte moins à mesure qu’on en a.',
  { opts: ['+600 € à partir de 1 200 €', '+600 € à partir de 6 000 €'], note: 'À 1 200 €, 600 € de plus, c’est <b>+50 %</b> de revenu : le gain de bien-être est net (la flèche est haute).' });
}

function sxSommeil() {
  // g de Hedges traduit en « sur 100 personnes qui ont mieux dormi, combien vont mieux que la moyenne du groupe témoin » (U3 de Cohen = Φ(g)).
  const rows = [['Symptômes dépressifs', .63, 74], ['Anxiété', .51, 69], ['Rumination', .49, 69], ['Stress', .42, 66]];
  const x = (v) => 200 + (v - 50) * 6.4;
  return sxFig('sommeil', sxSvg('Sur 100 personnes qui ont amélioré leur sommeil, combien vont mieux que la moyenne de celles qui n’ont rien changé ? Dépression 74, anxiété 69, rumination 69, stress 66. Sans effet, ce serait 50.',
    `${sxTxt(20, 20, 'Sur 100 personnes qui ont mieux dormi, combien vont mieux', 'sx-k')}${sxTxt(20, 38, 'que la moyenne de celles qui n’ont rien changé ?', 'sx-k')}
    ${rows.map(([l, g, u], i) => { const y = 54 + i * 38; return `<g class="sx-row"><title>${l} : ${u} sur 100 (taille d’effet ${String(g).replace('.', ',')})</title>${sxTxt(190, y + 18, l, 'sx-lab', 'end')}<rect class="sx-track" x="${x(50)}" y="${y}" width="${x(100) - x(50)}" height="24" rx="4"/><rect class="sx-fa" x="${x(50)}" y="${y}" width="${x(u) - x(50)}" height="24" rx="4"/>${sxTxt(x(u) + 6, y + 18, `${u} sur 100`, 'sx-k')}</g>`; }).join('')}
    <line class="sx-guide" x1="${x(50)}" y1="48" x2="${x(50)}" y2="210"/>${sxTxt(x(50), 226, '50 = aucun effet (pile ou face)', 'sx-note', 'middle')}
    ${sxTxt(x(100), 226, '100', 'sx-note', 'end')}`, 236),
  'Scott et ses collègues (2021), 65 essais, 8 608 personnes. Oui, ça s’améliore : sans effet, les barres s’arrêteraient à 50, la ligne pointillée ; elles vont au-delà. Pour la dépression, 74 personnes sur 100 vont mieux que la moyenne du groupe qui n’a rien changé. Et plus le sommeil s’améliorait, plus la santé mentale suivait.', { schematique: false });
}

// ——— 4. Illusions ———
const SX_ADAPT = [
  ['Une promotion', [.5, .5, .5, .86, .72, .6, .54, .51, .5, .5, .5], [.5, .5, .5, .86, .86, .85, .85, .84, .84, .84, .84],
    '<b>Une promotion :</b> un vrai pic, puis le retour vers le niveau de base en quelques mois. Le nouveau salaire devient « le salaire », les nouvelles tâches deviennent « le travail ». Ce qu’on imaginait (en orange) restait en haut.'],
  ['Un mariage', [.5, .5, .56, .74, .64, .56, .52, .5, .5, .5, .5], [.5, .5, .56, .74, .78, .8, .8, .8, .8, .8, .8],
    '<b>Un mariage :</b> le bien-être monte avant et autour de l’événement, puis revient en moyenne au niveau d’avant en deux ans environ (Lucas et ses collègues, 2003). En moyenne seulement : la qualité du couple fait ensuite la différence.'],
  ['Perdre son emploi', [.5, .5, .5, .18, .28, .34, .38, .4, .41, .42, .42], [.5, .5, .5, .12, .12, .14, .14, .15, .15, .15, .15],
    '<b>Perdre son emploi :</b> la chute est forte et le retour <b>incomplet</b>, même des années après (Lucas et ses collègues, 2004). L’adaptation n’est pas totale pour tout : c’est pour cela que le chômage reste un vrai risque à prendre au sérieux.'],
  ['Un deuil', [.5, .5, .48, .14, .22, .3, .36, .41, .45, .47, .48], [.5, .5, .48, .1, .1, .1, .12, .12, .12, .12, .12],
    '<b>Un deuil :</b> la douleur est profonde, et la remontée prend des années. Mais elle a lieu le plus souvent, plus que ce qu’on imagine sur le moment. Les psychologues parlent de « système immunitaire psychologique » (Gilbert et ses collègues, 1998).'],
];
function sxAdaptation() {
  const [, reel, imagine] = SX_ADAPT[0];
  return sxFig('adaptation', sxSvg('La courbe du bonheur dans le temps : un niveau de base, un pic ou une chute après un événement, puis un retour vers la base. Ce qu’on imaginait reste en haut.',
    `${sxAxes('le temps (années)', 'bien-être')}
    <line class="sx-base" x1="${SX_L}" y1="${sxY(.5)}" x2="${SX_R}" y2="${sxY(.5)}"/>${sxTxt(SX_L + 6, sxY(.5) + 18, 'ton niveau de base', 'sx-note')}
    <line class="sx-guide" x1="${sxX(.3)}" y1="${SX_T - 8}" x2="${sxX(.3)}" y2="${SX_B}"/>${sxTxt(sxX(.3), SX_T - 12, 'l’événement', 'sx-note', 'middle')}
    <path class="sx-l sx-b sx-tir" data-sx-imagine d="${sxLisse(sxPts(imagine))}"/><path class="sx-l sx-a" data-sx-reel d="${sxLisse(sxPts(reel))}"/>
`),
  'Courbes moyennes, d’après la méta-analyse de Luhmann et ses collègues (2012 : 313 échantillons, plus de 65 000 personnes). Chaque personne a sa propre courbe ; la forme générale, elle, revient d’une étude à l’autre.',
  { opts: SX_ADAPT.map((s) => s[0]), note: SX_ADAPT[0][3], cles: [['a', 'Ce qui se passe, en moyenne'], ['b', 'Ce qu’on imaginait']] });
}

function sxComparaison() {
  const amis = ['Chloé', 'Karim', 'Julie'], best = [4, 1, 5];
  return sxFig('comparaison', sxSvg('Trois amis, sept jours chacun. On ne voit en ligne que le meilleur jour de chacun ; les dix-huit autres jours, ordinaires, restent invisibles.',
    `${sxTxt(20, 20, 'Leur semaine', 'sx-k')}
    ${amis.map((a, i) => `${sxTxt(80, 54 + i * 40, a, 'sx-lab', 'end')}${Array.from({ length: 7 }, (_, j) => `<rect class="${j === best[i] ? 'sx-jour sx-top' : 'sx-jour'}" x="${92 + j * 40}" y="${36 + i * 40}" width="32" height="28" rx="6"/>${j === best[i] ? sxTxt(108 + j * 40, 55 + i * 40, '★', 'sx-k sx-on', 'middle') : ''}`).join('')}`).join('')}
    ${sxTxt(372, 20, 'Ce que tu vois', 'sx-k')}
    ${best.map((_, i) => `<rect class="sx-jour sx-top" x="${380 + i * 40}" y="76" width="32" height="28" rx="6"/>${sxTxt(396 + i * 40, 95, '★', 'sx-k sx-on', 'middle')}`).join('')}
    ${sxTxt(372, 130, '3 « meilleurs jours »', 'sx-note')}${sxTxt(372, 148, 'contre tes 7 jours entiers', 'sx-note')}
    <g class="sx-vue sx-vue1">${sxTxt(20, 186, 'Tu compares tes 7 jours (bons et ordinaires) à 3 jours choisis.', 'sx-k')}${sxTxt(20, 206, 'La comparaison est truquée d’avance, sans que personne ne mente.', 'sx-note')}</g>`, 220),
  'Comparer son quotidien aux meilleurs moments des autres, c’est la comparaison sociale « vers le haut » (Festinger, 1954). Dans une expérience, faire défiler Facebook sans interagir baissait l’humeur dans la journée (Verduyn et ses collègues, 2015).',
  { opts: ['Ce que tu vois', 'Pourquoi c’est truqué'] });
}

function sxControle() {
  const cx = 280, cy = 126;
  return sxFig('controle', sxSvg('Trois cercles : au centre ce que je contrôle, autour ce que j’influence, à l’extérieur ce que je subis. Exemple du pique-nique.',
    `<circle class="sx-c3" cx="${cx}" cy="${cy}" r="116"/><circle class="sx-c2" cx="${cx}" cy="${cy}" r="80"/><circle class="sx-c1" cx="${cx}" cy="${cy}" r="44"/>
    ${sxTxt(cx, cy - 2, 'Je contrôle', 'sx-k sx-on sx-s', 'middle')}${sxTxt(cx, cy + 14, 'lieu, heure', 'sx-note sx-on', 'middle')}
    ${sxTxt(cx, cy - 56, 'J’influence', 'sx-k', 'middle')}${sxTxt(cx, cy + 66, 'qui vient', 'sx-note', 'middle')}
    ${sxTxt(cx, cy - 92, 'Je subis', 'sx-k', 'middle')}${sxTxt(cx, cy + 102, 'la météo, une grève', 'sx-note', 'middle')}
    ${sxTxt(20, 40, 'Agir ici :', 'sx-k')}${sxTxt(20, 58, 'au centre, et un peu', 'sx-note')}${sxTxt(20, 74, 'dans le 2e cercle.', 'sx-note')}
    ${sxTxt(540, 40, 'Accepter ici :', 'sx-k', 'end')}${sxTxt(540, 58, 'le 3e cercle, en', 'sx-note', 'end')}${sxTxt(540, 74, 'préparant un plan B.', 'sx-note', 'end')}`),
  'L’illusion de contrôle étend à tort le cercle du centre. Dans l’expérience de Langer (1975), ceux qui avaient choisi eux-mêmes leur billet de loterie demandaient en moyenne plus de quatre fois plus pour le revendre que ceux à qui on l’avait donné : comme si choisir changeait la chance de gagner.');
}

// ——— 5. Philosophies ———
function sxEpicure() {
  const tiers = [['Désirs vains', 'statut, gloire, toujours plus', 'Jamais rassasiés', 'sx-t3', 190], ['Naturels non nécessaires', 'mets fins, confort, luxe', 'Sans s’y enchaîner', 'sx-t2', 280], ['Naturels et nécessaires', 'manger, dormir, être en sécurité, des amis', 'À satisfaire d’abord', 'sx-t1', 370]];
  return sxFig('epicure', sxSvg('Les trois sortes de désirs selon Épicure : à la base les désirs naturels et nécessaires, au milieu les naturels non nécessaires, au sommet les désirs vains.',
    tiers.map(([t, ex, conseil, cls, w], i) => { const y = 22 + i * 66, mid = 362, x = mid - w / 2; return `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="56" rx="10"/>${sxTxt(mid, y + 24, t, 'sx-k' + (i === 2 ? ' sx-on' : ''), 'middle')}${sxTxt(mid, y + 42, ex, 'sx-note' + (i === 2 ? ' sx-on' : ''), 'middle')}<text class="sx-lab" x="10" y="${y + 33}">${sxEsc(conseil)}</text>`; }).join(''), 230),
  'Lettre à Ménécée (vers 300 avant notre ère). Plus on monte, plus le désir est coûteux et vite usé. Les études sur le matérialisme (Dittmar et ses collègues, 2014) vont dans son sens.');
}

function sxStoiciens() {
  const box = (x, y, w, t, s, cls = 'sx-noeud') => `<g class="${cls}"><rect x="${x}" y="${y}" width="${w}" height="46" rx="10"/>${sxTxt(x + w / 2, y + 20, t, 'sx-k', 'middle')}${sxTxt(x + w / 2, y + 37, s, 'sx-note', 'middle')}</g>`;
  return sxFig('stoiciens', sxSvg('Un même fait, deux interprétations, deux émotions différentes.',
    `${box(14, 96, 150, 'Le fait', 'la réunion est annulée')}
    <path class="sx-lien" d="M164 119 C190 119 190 56 216 56"/><path class="sx-lien" d="M164 119 C190 119 190 182 216 182"/>
    ${box(216, 33, 190, 'Interprétation 1', '« il ne me respecte pas »', 'sx-noeud sx-nb')}${box(216, 159, 190, 'Interprétation 2', '« il est débordé »', 'sx-noeud sx-na')}
    <line class="sx-lien" x1="406" y1="56" x2="428" y2="56"/><line class="sx-lien" x1="406" y1="182" x2="428" y2="182"/>
    ${box(428, 33, 120, 'Colère', 'rumination', 'sx-noeud sx-nb')}${box(428, 159, 120, 'Agacement', 'qui passe', 'sx-noeud sx-na')}`, 230),
  'Le réflexe 1 des stoïciens en image. Épictète (Manuel, vers 125) : « Ce qui trouble les hommes, ce ne sont pas les choses, mais les jugements qu’ils portent sur les choses. » Les thérapies cognitives (Beck, Ellis) reposent sur la même idée : agir sur l’interprétation change l’émotion.');
}

function sxSens() {
  const piliers = ['Sommeil', 'Liens', 'Santé', 'Sécurité'];
  return sxFig('sens', sxSvg('Le sens est un toit posé sur quatre piliers : sommeil, liens, santé, sécurité matérielle. Sans un pilier, le toit penche.',
    `<g class="sx-toit"><path class="sx-fa" d="M110 70 L280 18 L450 70 Z"/>${sxTxt(280, 58, 'Le sens', 'sx-k sx-on', 'middle')}</g>
    ${piliers.map((p, i) => `<g class="sx-pilier${i === 0 ? ' sx-p0' : ''}"><rect class="sx-track" x="${130 + i * 86}" y="78" width="58" height="120" rx="6"/>${sxTxt(159 + i * 86, 144, p, 'sx-note', 'middle')}</g>`).join('')}
    <rect class="sx-fn" x="100" y="198" width="360" height="12" rx="4"/>`, 226),
  'Viktor Frankl (Découvrir un sens à sa vie, 1946) : le sens aide à traverser l’épreuve. Mais il repose sur des conditions de base. Retire un pilier pour voir.',
  { opts: ['Tous les piliers', 'Sans sommeil'], note: 'Les quatre piliers tiennent : le sens peut porter l’effort.' });
}

// ——— 6. Système ———
function sxExposition() {
  const choc = [[sxX(0), sxY(0)], [sxX(.08), sxY(0)], [sxX(.1), sxY(.92)], [sxX(.13), sxY(.92)], [sxX(.15), sxY(0)], [sxX(1), sxY(0)]];
  const chro = [[sxX(0), sxY(0)], [sxX(.02), sxY(.24)], [sxX(1), sxY(.24)], [sxX(1), sxY(0)]];
  const poly = (p) => p.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ');
  return sxFig('exposition', sxSvg('Un choc bref et intense contre un souci faible mais permanent. Sur deux mois, la charge cumulée du souci permanent est bien plus grande.',
    `${sxAxes('deux mois', 'intensité du stress')}
    <g class="sx-vue sx-vue1"><path class="sx-aire sx-ab" d="${poly(choc)} Z"/><path class="sx-aire sx-aa" d="${poly(chro)} Z"/></g>
    <path class="sx-l sx-b" d="${poly(choc)}"/><path class="sx-l sx-a" d="${poly(chro)}"/>
    ${sxTxt(sxX(.16), sxY(.86), 'Une grosse dispute, réglée le lendemain', 'sx-k sx-kb')}
    ${sxTxt(SX_R - 4, sxY(.3), 'Une tension sourde, chaque jour', 'sx-k sx-ka', 'end')}`),
  'Risque = intensité × durée × vulnérabilité. La dispute est intense mais brève ; la tension est faible mais dure. Sa surface, la charge cumulée, est la plus grande : le corps paie l’addition de tout ce qui dure, c’est la « charge allostatique » décrite par Bruce McEwen (1998).',
  { opts: ['L’intensité', 'La charge cumulée'], note: 'Regarde la hauteur : la dispute semble bien plus grave.' });
}

// Quatre boucles fréquentes : [nom, maillons, maillon facile, ce qu'on fait sur ce maillon].
const SX_BOUCLE = [
  ['Le stress', ['Stress au travail', 'Nuits plus courtes', 'Irritabilité', 'Moins de sport', 'Moins d’amis', 'Moins de soutien'], 1, 'Le maillon facile : <b>les nuits</b>. On ne change pas de travail en une semaine ; on peut fixer son heure de lever. Plus d’énergie, plus de patience, et la boucle repart dans l’autre sens.'],
  ['La solitude', ['Se sentir seul', 'Devenir méfiant', 'Décliner les invitations', 'Voir moins de monde', 'Moins de soutien'], 2, 'Le maillon facile : <b>les invitations</b>. Dire oui à une seule, ou proposer un café à une personne fiable. Un bon moment rend la suivante plus facile.'],
  ['L’argent', ['Une dette', 'L’angoisse', 'Ne plus ouvrir le courrier', 'Frais de retard', 'Dette plus grosse'], 2, 'Le maillon facile : <b>le courrier</b>. L’ouvrir, puis appeler le créancier ou un conseiller budget. L’angoisse baisse dès qu’on sait où l’on en est.'],
  ['La tâche repoussée', ['Repousser', 'Culpabiliser', 'Se concentrer moins', 'La tâche grossit', 'La redouter plus'], 0, 'Le maillon facile : <b>repousser</b>. Dix minutes sur la tâche, minuteur en marche, sans viser de la finir. Commencer coûte plus que continuer.'],
];
function sxBoucles() {
  const cx = 280, cy = 116, n = 6;
  const pos = Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + Math.cos(a) * 190, cy + Math.sin(a) * 84]; });
  const [, m0, f0] = SX_BOUCLE[0];
  return sxFig('boucles', sxSvg('Une boucle de maillons : chacun entraîne le suivant, et le dernier revient au premier. Quatre exemples : le stress, la solitude, l’argent, la tâche repoussée.',
    `<ellipse class="sx-orbite" cx="${cx}" cy="${cy}" rx="190" ry="84"/>
    ${pos.map(([x, y], i) => `<g class="sx-noeud${i === f0 ? ' sx-facile' : ''}" data-sx-b="${i}"${i < m0.length ? '' : ' style="display:none"'}><rect x="${x - 78}" y="${y - 15}" width="156" height="30" rx="15"/><text class="sx-note" data-sx-m="${i}" x="${x}" y="${y + 5}" text-anchor="middle">${sxEsc(m0[i] || '')}</text></g>`).join('')}
    ${sxTxt(cx, cy + 2, 'chaque maillon', 'sx-note', 'middle')}${sxTxt(cx, cy + 18, 'entraîne le suivant ↻', 'sx-note', 'middle')}`, 226),
  'Quatre boucles fréquentes. On ne les casse pas d’un coup : on choisit le maillon le plus facile (encadré), celui où un geste de quinze minutes suffit.',
  { opts: SX_BOUCLE.map((b) => b[0]), note: SX_BOUCLE[0][3] });
}

function sxSignaux() {
  const rows = [['Humeur basse', 'Sommeil bas', 'Le sommeil'], ['Humeur basse', 'Relations basses', 'Un contact planifié'], ['Satisfaction basse', 'Sens bas', 'Clarifier ses valeurs'], ['Stress haut', 'Autonomie basse', 'Négocier une marge'], ['Finances dans le rouge', '', 'Budget et conseil']];
  return `<figure class="sx sx-html" data-sx="signaux"><div class="sx-grid" role="table" aria-label="Table de lecture : deux signaux et le premier levier">
    <div class="sx-gh" role="row"><span role="columnheader">Signal 1</span><span role="columnheader">Signal 2</span><span role="columnheader">Premier levier</span></div>
    ${rows.map(([a, b, c]) => `<div class="sx-gr" role="row"><span role="cell" class="sx-voyant">${sxEsc(a)}</span><span role="cell" class="${b ? 'sx-voyant' : ''}">${b ? sxEsc(b) : '—'}</span><span role="cell" class="sx-levier">→ ${sxEsc(c)}</span></div>`).join('')}
  </div><figcaption>Comme deux voyants allumés sur un tableau de bord : un seul signal est vague, deux ensemble désignent souvent la cause.</figcaption></figure>`;
}

// ——— 7. Plan d'action ———
function sxHabitude() {
  const C = Array.from({ length: 30 }, (_, i) => { const t = i / 29; let v = .9 * (1 - Math.exp(-t * 4.2)); if (i === 9) v -= .05; return [sxX(t), sxY(v)]; });
  const x66 = sxX(66 / 160);
  return sxFig('habitude', sxSvg('L’automatisme d’une habitude monte vite au début, puis plafonne. La moitié des participants y arrivaient en 66 jours ; un jour manqué ne cassait pas la courbe.',
    `${sxAxes('jours (0 à 160)', 'automatisme')}
    <path class="sx-l sx-a" d="${sxLisse(C)}"/>
    <line class="sx-guide" x1="${x66}" y1="${SX_T}" x2="${x66}" y2="${SX_B}"/>${sxTxt(x66 + 6, SX_B - 30, '66 jours (médiane)', 'sx-k')}${sxTxt(x66 + 6, SX_B - 12, 'de 18 à 254 jours selon les personnes', 'sx-note')}
    ${sxTxt(C[9][0] - 6, C[9][1] - 14, 'un jour manqué', 'sx-note', 'end')}`),
  'Lally et ses collègues (2010) ont suivi 96 personnes qui installaient une nouvelle habitude (boire un verre d’eau au déjeuner, courir avant le dîner…). Les habitudes simples s’installaient plus vite. D’où le conseil : peu d’actions, simples, répétées.', { schematique: false });
}

/** La pyramide des preuves, montrée dans l'introduction des racines (plus dans une notion). */
export function preuveHTML() {
  const n = [['Méta-analyses d’essais', 'A', 'sx-t1', 160], ['Essais randomisés', 'A–B', 'sx-t1', 250], ['Études qui suivent des personnes', 'B–C', 'sx-t2', 340], ['Avis, témoignages, mécanismes', 'C–D', 'sx-t3', 430]];
  return sxFig('preuve', sxSvg('La pyramide des preuves : en bas les avis et témoignages, puis les études d’observation, les essais randomisés, et au sommet les méta-analyses d’essais.',
    n.map(([t, lv, cls, w], i) => { const y = 20 + i * 50; return `<rect class="${cls}" x="${280 - w / 2}" y="${y}" width="${w}" height="42" rx="8"/>${sxTxt(280, y + 26, t, 'sx-k' + (cls === 'sx-t1' ? ' sx-on' : ''), 'middle')}${sxTxt(280 + w / 2 + 10, y + 26, lv, 'sx-k')}`; }).join('')
    + sxTxt(20, 240, 'Plus on monte, moins le hasard et les biais peuvent expliquer le résultat.', 'sx-note'), 250),
  'Les lettres A, B, C, D du guide suivent cette pyramide. Une marche quotidienne contre la déprime s’appuie sur le sommet ; beaucoup de compléments à la mode, sur la base.');
}

function sxChoisir() {
  const idees = [['Courir 1 h chaque matin', 1], ['Méditer 30 minutes', 1], ['Nouveau régime strict', 0], ['Marcher 15 min à midi', 3], ['Écrire à un ami', 3], ['Couper les notifications', 3], ['Apprendre le piano', 0]];
  const filtres = [['Plusieurs', 'domaines ?'], ['Moins de', '15 min ?'], ['Même un', 'mauvais jour ?']];
  const fx = (k) => 262 + k * 84;
  return sxFig('choisir', sxSvg('Sept idées passent trois filtres : plusieurs domaines, moins de 15 minutes, faisable même un mauvais jour. Trois passent les trois : marcher à midi, écrire à un ami, couper les notifications.',
    `${filtres.map(([a, b], k) => `${sxTxt(fx(k), 16, a, 'sx-note', 'middle')}${sxTxt(fx(k), 32, b, 'sx-note', 'middle')}`).join('')}
    ${idees.map(([t, ok], i) => { const y = 42 + i * 28;
      return `${sxTxt(226, y + 15, t, ok === 3 ? 'sx-k' : 'sx-note', 'end')}${filtres.map((_, k) => `<circle class="${k < ok ? 'sx-fa' : k === ok ? 'sx-fb' : 'sx-track'}" cx="${fx(k)}" cy="${y + 10}" r="8"/>${k === ok && ok < 3 ? sxTxt(fx(k), y + 14, '×', 'sx-k sx-on', 'middle') : ''}`).join('')}${ok === 3 ? sxTxt(fx(2) + 18, y + 15, '→ on garde', 'sx-k sx-ka') : ''}`; }).join('')}`, 246),
  'Exemple fictif : la liste de Paul. Une idée s’arrête au premier filtre qu’elle ne passe pas (croix orange). Trois passent les trois ; Paul en garde deux pour commencer, et met le reste sur une liste « plus tard ».');
}

function sxArret() {
  const B = sxPts([.05, .3, .45, .52, .55, .56, .56, .56, .56, .56, .56]), Co = sxPts([.1, .16, .26, .4, .56, .66, .32, .2, .18, .18, .18]);
  return sxFig('arret', sxSvg('Le bénéfice d’une action monte puis plafonne ; son coût (fatigue, culpabilité) grimpe jusqu’à le dépasser. On ajuste la dose, et le coût retombe.',
    `${sxAxes('semaines', 'intensité')}
    <line class="sx-guide" x1="${Co[4][0]}" y1="${SX_T}" x2="${Co[4][0]}" y2="${SX_B}"/>${sxTxt(Co[4][0], SX_T - 6, 'le coût dépasse : on revoit', 'sx-note', 'middle')}
    <path class="sx-l sx-a" d="${sxLisse(B)}"/><path class="sx-l sx-b" d="${sxLisse(Co)}"/>
    ${sxTxt(SX_R - 4, B[10][1] - 10, 'Bénéfice', 'sx-k sx-ka', 'end')}${sxTxt(SX_R - 4, Co[10][1] + 20, 'Coût, après ajustement', 'sx-k sx-kb', 'end')}
    ${sxTxt(Co[5][0] + 8, Co[5][1] - 6, 'Coût', 'sx-k sx-kb')}`),
  'Exemple : courir 45 minutes à 6 h. Le bénéfice est là, mais le sommeil s’effrite et la culpabilité monte les jours ratés. Passer à 20 minutes de marche à midi garde l’essentiel du bénéfice.');
}

// ——— 8. Dix variables ———
function sxDix() {
  const v = [['Relations proches fiables', 'le plus transversal'], ['Sommeil', 'effet rapide'], ['Santé suivie', 'condition des autres'], ['Activité physique', 'rendement multiple'], ['Autonomie', 'moins de contrainte'], ['Compétence', 'progresser'], ['Sens', 'tolérance à l’effort'], ['Sécurité financière', 'marge de choix'], ['Régulation émotionnelle', 'moins de rumination'], ['Environnement attentionnel', 'moins de comparaison']];
  return `<figure class="sx sx-html" data-sx="dix"><ol class="sx-dix">${v.map(([a, b], i) => `<li style="--r:${1 - i * .07}"><b>${i + 1}</b><span>${sxEsc(a)}</span><small>${sxEsc(b)}</small></li>`).join('')}</ol>
  <figcaption>Le classement du chapitre 8, du plus transversal au plus ciblé. Un rang moyen : ton premier levier dépend de ta situation.</figcaption></figure>`;
}

const SX_RESEAU = {
  noeuds: [['Sommeil', 95, 70], ['Régulation émotionnelle', 290, 28], ['Relations', 480, 70], ['Humeur', 290, 128], ['Activité physique', 95, 178], ['Stress', 290, 228], ['Autonomie', 470, 176], ['Argent', 470, 230], ['Sens', 180, 222]],
  liens: [[0, 1], [0, 3], [1, 2], [2, 3], [2, 5], [2, 0], [4, 0], [4, 3], [7, 6], [6, 5], [5, 0], [8, 4], [8, 3]],
  // [variable choisie, note] : les flèches directes s'allument en plein, les effets par ricochet en pointillé.
  choix: [[0, '<b>Sommeil</b> → régulation émotionnelle et humeur, directement. Par ricochet, la régulation émotionnelle apaise les relations. Trois domaines bougent.'],
    [4, '<b>Activité physique</b> → sommeil et humeur. Par ricochet, le sommeil agit sur la régulation émotionnelle. Un geste, quatre domaines.'],
    [2, '<b>Relations fiables</b> → humeur, sommeil et stress (le soutien amortit). Par ricochet, moins de stress aide encore le sommeil. C’est le carrefour le plus large : la première des dix variables.'],
    [7, '<b>Argent</b> → autonomie, qui allège le stress, qui pèse sur le sommeil. Une chaîne plus longue : l’effet est réel surtout quand l’argent manque.']],
};
function sxInteractions() {
  const { noeuds, liens, choix } = SX_RESEAU;
  return sxFig('interactions', sxSvg('Réseau des variables. Le sommeil agit sur la régulation émotionnelle et l’humeur ; l’activité physique sur le sommeil et l’humeur ; les relations sur l’humeur, le sommeil et le stress ; l’argent sur l’autonomie, qui allège le stress ; le stress pèse sur le sommeil ; le sens donne l’élan de bouger.',
    `<defs><marker id="sx-pointe" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L10 5 L0 10 Z" class="sx-pointe"/></marker></defs>
    ${liens.map(([a, b]) => { const [ta, x1, y1] = noeuds[a], [tb, x2, y2] = noeuds[b], dx = x2 - x1, dy = y2 - y1;
      // On part du bord de la pastille de départ et on s'arrête au bord de celle d'arrivée.
      const bord = (t) => { const hw = t.length * 3.6 + 16, hh = 18; return Math.min(hw / Math.abs(dx || 1e-9), hh / Math.abs(dy || 1e-9)); };
      const k1 = bord(ta), k2 = bord(tb);
      return `<line class="sx-arc" data-sx-de="${a}" data-sx-vers="${b}" marker-end="url(#sx-pointe)" x1="${(x1 + dx * k1).toFixed(1)}" y1="${(y1 + dy * k1).toFixed(1)}" x2="${(x2 - dx * k2).toFixed(1)}" y2="${(y2 - dy * k2).toFixed(1)}"/>`; }).join('')}
    ${noeuds.map(([t, x, y], i) => `<g class="sx-noeud" data-sx-n="${i}"><rect x="${x - t.length * 3.6 - 12}" y="${y - 14}" width="${t.length * 7.2 + 24}" height="28" rx="14"/>${sxTxt(x, y + 5, t, 'sx-note', 'middle')}</g>`).join('')}`, 256),
  'Choisis une variable : ses effets directs s’allument en trait plein, ses effets par ricochet en pointillé. Les flèches résument le chapitre 8 et les études citées ; elles ne mesurent pas la force de chaque effet.',
  { opts: choix.map(([n]) => noeuds[n][0]), note: choix[0][1], cles: [['c', 'Effet direct'], ['b', 'Effet par ricochet']] });
}

const SX_PROFILS = [
  ['Isolement', 'Des relations fiables', 'Proposer un café à une personne fiable cette semaine.'],
  ['Sédentarité, humeur basse', 'L’activité physique', 'Marcher dix minutes dehors, quatre jours cette semaine.'],
  ['Stress matériel', 'La sécurité financière', 'Lister les dépenses du mois et prendre rendez-vous avec un conseiller budget.'],
  ['Travail subi', 'L’autonomie', 'Repérer une marge négociable (une plage horaire, une priorité) et la demander.'],
  ['Rumination, conflits', 'La régulation émotionnelle', 'À la prochaine contrariété, écrire le fait, puis deux lectures possibles.'],
  ['Vide, « à quoi bon »', 'Le sens et la contribution', 'Donner une heure à quelqu’un ou à une cause, cette semaine.'],
];
function sxProfil() {
  return `<figure class="sx sx-html" data-sx="profil"><div class="sx-opts" role="group" aria-label="Choisir un profil">${SX_PROFILS.map(([p], i) => `<button type="button" class="sx-opt" data-sx-opt="${i}" aria-pressed="${i ? 'false' : 'true'}">${sxEsc(p)}</button>`).join('')}</div>
    <p class="sx-verdict" role="status"><span class="pre-label">La variable à améliorer d’abord</span><b>${sxEsc(SX_PROFILS[0][1])}</b><span class="sx-geste"><span class="pre-label">Un premier geste</span>${sxEsc(SX_PROFILS[0][2])}</span></p>
    <figcaption>La table du chapitre 8 : un profil, une variable, un premier geste. Choisis le profil qui te ressemble.</figcaption></figure>`;
}

// ——— 9. Comment décider (chapitre bonus) ———
// Hugo, exemple fictif : [ligne, valeur A, valeur B, texte A, texte B, visible dès la première vue].
const SX_SEMAINE = [['Salaire net par mois', 2600, 3000, '2 600 €', '3 000 €', 1], ['Trajet par semaine', 100, 450, '1 h 40', '7 h 30', 0],
  ['Soirs à la maison', 5, 3, '5 soirs', '3 soirs', 0], ['Séances de sport', 3, 1, '3 séances', '1 séance', 0]];
function sxSemaine() {
  const max = (r) => Math.max(r[1], r[2]);
  return sxFig('semaine', sxSvg('Hugo compare deux postes. Au moment de choisir, il voit le salaire : 2 600 € contre 3 000 €. Une semaine ordinaire montre le reste : 1 h 40 de trajet contre 7 h 30, 5 soirs à la maison contre 3, 3 séances de sport contre 1.',
    `${SX_SEMAINE.map((r, i) => { const y = 14 + i * 56, w = (v) => Math.max(6, (v / max(r)) * 250);
      return `<g class="${r[5] ? '' : 'sx-vue sx-vue1'}">${sxTxt(166, y + 24, r[0], 'sx-k', 'end')}
        <rect class="sx-fa" x="178" y="${y + 6}" width="${w(r[1]).toFixed(1)}" height="16" rx="4"/>${sxTxt(184 + w(r[1]), y + 19, `A · ${r[3]}`, 'sx-note')}
        <rect class="sx-fb" x="178" y="${y + 26}" width="${w(r[2]).toFixed(1)}" height="16" rx="4"/>${sxTxt(184 + w(r[2]), y + 39, `B · ${r[4]}`, 'sx-note')}</g>`; }).join('')}
    <g class="sx-vue sx-vue0">${sxTxt(280, 120, 'Au moment de choisir, l’attention se fixe', 'sx-note', 'middle')}${sxTxt(280, 140, 'sur ce qui change et se voit : le salaire.', 'sx-note', 'middle')}</g>`, 240),
  'Exemple fictif : les deux postes de Hugo. Le poste B paie plus, mais le trajet revient chaque jour. Les longs trajets vont avec une satisfaction de vie plus basse, que le salaire ne compense pas (Stutzer et Frey, 2008).',
  { opts: ['Ce que j’imagine', 'Une semaine ordinaire'], note: 'Le poste B semble meilleur : 400 € de plus par mois.', cles: [['a', 'Poste A'], ['c', 'Poste B']] });
}

function sxAssez() {
  const Q = sxPts([.12, .45, .62, .72, .77, .8, .82, .83, .84, .84, .85]), S = sxPts([.12, .44, .6, .68, .66, .6, .54, .48, .43, .39, .36]);
  return sxFig('assez', sxSvg('Plus on compare d’options, plus la meilleure trouvée est un peu meilleure, mais de moins en moins. La satisfaction, elle, monte puis baisse : chaque option écartée laisse un regret.',
    `${sxAxes('nombre d’options comparées', 'niveau')}
    <line class="sx-guide" x1="${Q[3][0]}" y1="${SX_T}" x2="${Q[3][0]}" y2="${SX_B}"/>${sxTxt(Q[3][0] + 6, SX_T + 4, 'critères remplis : on s’arrête', 'sx-note')}
    <path class="sx-l sx-a" d="${sxLisse(Q)}"/><path class="sx-l sx-b" d="${sxLisse(S)}"/>
    ${sxTxt(SX_R - 4, Q[10][1] - 10, 'Qualité de l’option choisie', 'sx-k sx-ka', 'end')}${sxTxt(SX_R - 4, S[10][1] + 22, 'Satisfaction avec ce choix', 'sx-k sx-kb', 'end')}`),
  'Au-delà d’un certain point, comparer encore rapporte peu et coûte beaucoup : du temps, du doute, des regrets. Les études sur les « maximiseurs » (Schwartz, 2002 ; Iyengar, 2006) vont dans ce sens.',
  { cles: [['a', 'Ce que l’on obtient'], ['c', 'Ce que l’on en ressent']] });
}

function sxRegret() {
  const A = sxPts([.85, .7, .5, .36, .28, .24, .22]), N = sxPts([.25, .3, .4, .54, .66, .74, .8]);
  const t = ['1 semaine', '1 mois', '6 mois', '1 an', '5 ans', '10 ans', '20 ans'];
  return sxFig('regret', sxSvg('Le regret d’avoir agi est fort au début puis s’efface. Le regret de ne pas avoir agi est faible au début, puis grandit avec les années.',
    `${sxAxes('', 'regret')}
    ${t.map((x, i) => (i % 2 ? '' : sxTxt(A[i][0], SX_B + 18, x, 'sx-note', i === 0 ? 'start' : i === t.length - 1 ? 'end' : 'middle'))).join('')}
    ${sxTxt(280, SX_B + 38, 'temps écoulé depuis la décision', 'sx-lab', 'middle')}
    <path class="sx-l sx-b" d="${sxLisse(A)}"/><path class="sx-l sx-a" d="${sxLisse(N)}"/>
    ${sxTxt(A[0][0] + 10, A[0][1] - 8, '« Je n’aurais pas dû »', 'sx-k sx-kb')}${sxTxt(SX_R - 4, N[6][1] - 10, '« Si j’avais osé »', 'sx-k sx-ka', 'end')}`, 256),
  'D’après Gilovich et Medvec (1995) : à court terme on regrette ce qu’on a fait, à long terme ce qu’on n’a pas fait. Les courbes montrent cette tendance, pas des valeurs mesurées.',
  { cles: [['c', 'Regret d’avoir changé'], ['a', 'Regret de ne pas avoir changé']] });
}

const SX_FIGS = { plaisir: sxPlaisir, curseurs: sxCurseurs, tableau: sxTableau, vouloir: sxVouloir, serotonine: sxSerotonine, plasticite: sxPlasticite,
  liens: sxLiens, argent: sxArgent, sommeil: sxSommeil, adaptation: sxAdaptation, comparaison: sxComparaison, controle: sxControle,
  epicure: sxEpicure, stoiciens: sxStoiciens, sens: sxSens, exposition: sxExposition, boucles: sxBoucles, signaux: sxSignaux,
  habitude: sxHabitude, choisir: sxChoisir, arret: sxArret, dix: sxDix, interactions: sxInteractions, profil: sxProfil,
  semaine: sxSemaine, assez: sxAssez, regret: sxRegret };

export const SCHEMAS = Object.keys(SX_FIGS);
export function schemaHTML(id) { return SX_FIGS[id] ? SX_FIGS[id]() : ''; }

// Ce que fait chaque bouton : (figure, index) → texte de la note sous la figure.
const SX_ACTIONS = {
  curseurs: (f, i) => { f.querySelectorAll('[data-sx-q]').forEach((q) => q.classList.toggle('on', Number(q.dataset.sxQ) === [2, 1][i])); return [
    '<b>Languir sans trouble :</b> « je ne suis pas malade », mais les journées sont plates, sans projet ni lien qui porte. Dans l’enquête de Keyes, environ une personne sur huit était dans ce cas.',
    '<b>S’épanouir malgré un trouble :</b> un trouble soigné ou stabilisé n’empêche pas une vie riche de sens et de liens. C’est la situation de Nora, dans l’exercice de cette notion.'][i]; },
  tableau: (f, i) => ['Le détail montre où agir : <b>le sommeil (3 sur 10)</b>, même si l’humeur est bonne.', 'Une seule note, <b>5,7 sur 10</b> : « ça va à peu près ». Le sommeil a disparu dans la moyenne.'][i],
  argent: (f, i) => ['À 1 200 €, 600 € de plus, c’est <b>+50 %</b> de revenu : le gain de bien-être est net (la flèche est haute).', 'À 6 000 €, les mêmes 600 €, c’est <b>+10 %</b> : la flèche est environ quatre fois plus petite. L’argent compte encore, mais beaucoup moins.'][i],
  adaptation: (f, i) => { const [, reel, imagine, note] = SX_ADAPT[i]; f.querySelector('[data-sx-reel]').setAttribute('d', sxLisse(sxPts(reel))); f.querySelector('[data-sx-imagine]').setAttribute('d', sxLisse(sxPts(imagine))); return note; },
  comparaison: () => '',
  sens: (f, i) => ['Les quatre piliers tiennent : le sens peut porter l’effort.', 'Sans sommeil, le toit penche : le même projet, porteur hier, devient écrasant. Le sens ne remplace pas les conditions de base.'][i],
  semaine: (f, i) => ['Le poste B semble meilleur : <b>400 € de plus</b> par mois.', 'La semaine ordinaire change la balance : <b>près de 6 heures de trajet en plus</b>, deux soirs de moins à la maison, deux séances de sport en moins. Ce qui revient chaque jour pèse plus que ce qui brille au moment de choisir.'][i],
  exposition: (f, i) => ['Regarde la hauteur : la dispute semble bien plus grave.', 'Regarde maintenant la surface : la tension de chaque jour pèse <b>bien plus lourd</b> au total. C’est ce qui use le sommeil et l’humeur.'][i],
  boucles: (f, i) => {
    const [, m, fac, note] = SX_BOUCLE[i], n = m.length, cx = 280, cy = 116;
    f.querySelectorAll('[data-sx-b]').forEach((g) => {
      const k = Number(g.dataset.sxB), a = -Math.PI / 2 + k * 2 * Math.PI / n, x = cx + Math.cos(a) * 190, y = cy + Math.sin(a) * 84;
      g.style.display = k >= n ? 'none' : ''; g.classList.toggle('sx-facile', k === fac);
      g.querySelector('rect').setAttribute('x', (x - 78).toFixed(1)); g.querySelector('rect').setAttribute('y', (y - 15).toFixed(1));
      const t = g.querySelector('text'); t.setAttribute('x', x.toFixed(1)); t.setAttribute('y', (y + 5).toFixed(1)); t.textContent = m[k] || '';
    });
    return note;
  },
  interactions: (f, i) => {
    const [n, note] = SX_RESEAU.choix[i];
    const direct = new Set(SX_RESEAU.liens.filter(([a]) => a === n).map(([, b]) => b));
    f.querySelectorAll('[data-sx-de]').forEach((l) => {
      const a = Number(l.dataset.sxDe), b = Number(l.dataset.sxVers);
      l.classList.toggle('on', a === n);
      l.classList.toggle('on2', a !== n && direct.has(a) && b !== n && !direct.has(b));
    });
    const ricochet = new Set(SX_RESEAU.liens.filter(([a, b]) => direct.has(a) && b !== n && !direct.has(b)).map(([, b]) => b));
    f.querySelectorAll('[data-sx-n]').forEach((g) => { const k = Number(g.dataset.sxN); g.classList.toggle('on', k === n || direct.has(k)); g.classList.toggle('on2', ricochet.has(k)); });
    return note;
  },
  profil: (f, i) => { f.querySelector('.sx-verdict b').textContent = SX_PROFILS[i][1]; f.querySelector('.sx-geste').lastChild.textContent = SX_PROFILS[i][2]; return null; },
};

export function wireSchemas(root = document) {
  root.querySelectorAll('figure.sx[data-sx]').forEach((f) => {
    if (f.dataset.sxWired) return;
    f.dataset.sxWired = '1';
    const act = SX_ACTIONS[f.dataset.sx], dyn = f.querySelector('.sx-dyn');
    const pick = (i) => {
      f.dataset.sxVue = String(i);
      f.querySelectorAll('[data-sx-opt]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.sxOpt) === i)));
      const t = act ? act(f, i) : null;
      if (dyn && t) dyn.innerHTML = t;
    };
    f.querySelectorAll('[data-sx-opt]').forEach((b) => b.addEventListener('click', () => pick(Number(b.dataset.sxOpt))));
    if (f.querySelector('[data-sx-opt]')) pick(0);
  });
}
