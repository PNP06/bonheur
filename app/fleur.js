// La fleur : le visuel signature de Bonheur, comme le papillon l'est pour Papillon (PNP06/Psytest).
// Au centre, vous. Autour, un pétale par domaine du questionnaire, dans l'ordre du questionnaire (le sommeil en haut,
// puis dans le sens des aiguilles d'une montre). Plus le pétale est long, plus le domaine vous porte ; sa couleur dit
// sa zone (protecteur, acceptable, zone orange, priorité rouge). Le contour pâle montre la taille complète du pétale.
// Pur : renvoie du SVG en texte (pas de document), réutilisé par l'accueil, Comprendre et le rapport.

/** Noms courts des domaines, pour les étiquettes autour de la fleur. */
export const FLEUR_NOMS = {
  sommeil: 'Sommeil', relations: 'Relations', activite: 'Activité', sante: 'Santé', autonomie: 'Autonomie',
  competence: 'Compétence', sens: 'Sens', finances: 'Finances', numerique: 'Numérique', travail: 'Travail',
  couple: 'Couple', environnement: 'Cadre de vie',
};

const escFl = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const r1 = (x) => Math.round(x * 10) / 10;

/** Contour d'un pétale pointé vers le haut, de r0 à r0 + len, demi-largeur w. */
export function petalPath(r0, len, w) {
  const a = -r0, b = -(r0 + len);
  return `M0 ${r1(a)} C${r1(w)} ${r1(a - len * 0.25)} ${r1(w * 0.95)} ${r1(a - len * 0.8)} 0 ${r1(b)} C${r1(-w * 0.95)} ${r1(a - len * 0.8)} ${r1(-w)} ${r1(a - len * 0.25)} 0 ${r1(a)}Z`;
}

/**
 * @param {Array<{id:string, label?:string, score:number|null, lvl:number|string, note?:string}>} petals un par domaine
 * @param {{center?: string, labels?: boolean, hl?: string[], grow?: boolean, title?: string, cls?: string,
 *   ghost?: boolean, core?: boolean, links?: Array<[string, string]>, fresh?: string}} o
 *   hl : domaines mis en avant (les autres pâlissent) ; grow : les pétales poussent à l'affichage ;
 *   ghost : contour de la taille complète (oui par défaut) ; core : le cœur (oui par défaut) ;
 *   links : liens entre deux pétales (fleur en construction, Comprendre) ; fresh : classe de la pièce qui vient d'arriver.
 */
export function fleurSVG(petals, o = {}) {
  const n = petals.length || 1, R0 = 30, MAX = 118, W = Math.min(34, 260 / n);
  const labels = o.labels !== false;
  const hl = o.hl && o.hl.length ? new Set(o.hl) : null;
  const vb = labels ? '-270 -205 540 410' : '-160 -160 320 320';
  const step = 360 / n;
  const body = petals.map((p, i) => {
    const ang = i * step; // 0 = en haut
    const len = p.score === null || p.score === undefined ? 0 : 16 + (Math.max(0, Math.min(4, p.score)) / 4) * (MAX - 16);
    const dim = hl && !hl.has(p.id) ? ' dim' : '';
    const ghost = o.ghost === false ? '' : `<path class="fl-ghost" d="${petalPath(R0, MAX, W)}"/>`;
    const fill = len ? `<path class="fl-p lv-${p.lvl}" d="${petalPath(R0, len, W * (0.55 + 0.45 * len / MAX))}" style="--i:${i}"/>` : '';
    let label = '';
    if (labels) {
      const rad = ((ang - 90) * Math.PI) / 180, LR = R0 + MAX + 16;
      const x = Math.cos(rad) * LR, y = Math.sin(rad) * LR;
      const anchor = Math.abs(x) < 20 ? 'middle' : x > 0 ? 'start' : 'end';
      const dy = Math.abs(x) < 20 ? (y < 0 ? -4 : 14) : 5;
      label = `<text class="fl-l${dim}" x="${r1(x)}" y="${r1(y + dy)}" text-anchor="${anchor}">${escFl(p.label || FLEUR_NOMS[p.id] || p.id)}${p.note ? `<tspan class="fl-note" x="${r1(x)}" dy="15">${escFl(p.note)}</tspan>` : ''}</text>`;
    }
    return `<g class="fl-petal${dim}" data-id="${escFl(p.id)}"><g transform="rotate(${r1(ang)})">${ghost}${fill}</g>${label}</g>`;
  }).join('');
  const center = o.core === false ? '' : `<circle class="fl-c" r="${R0 - 2}"/>${o.center ? `<text class="fl-ct" y="5" text-anchor="middle">${escFl(o.center)}</text>` : ''}`;
  // Liens : une courbe d'un pétale à l'autre, qui passe près du cœur (« un pétale en fait bouger d'autres »).
  const at = (id) => {
    const i = petals.findIndex((p) => p.id === id);
    if (i < 0) return null;
    const p = petals[i], len = p.score === null || p.score === undefined ? 30 : 16 + (Math.max(0, Math.min(4, p.score)) / 4) * (MAX - 16);
    const rad = ((i * step - 90) * Math.PI) / 180, r = R0 + len * 0.62;
    return [r1(Math.cos(rad) * r), r1(Math.sin(rad) * r)];
  };
  const links = (o.links || []).map(([a, b]) => [at(a), at(b)]).filter(([a, b]) => a && b)
    .map(([a, b]) => `<path class="fl-link" d="M${a[0]} ${a[1]} Q${r1((a[0] + b[0]) * 0.18)} ${r1((a[1] + b[1]) * 0.18)} ${b[0]} ${b[1]}"/><circle class="fl-knot" cx="${a[0]}" cy="${a[1]}" r="4"/><circle class="fl-knot" cx="${b[0]}" cy="${b[1]}" r="4"/>`).join('');
  return `<svg class="fleur${o.grow ? ' grow' : ''}${o.fresh ? ` fresh-${o.fresh}` : ''}${o.cls ? ` ${o.cls}` : ''}" viewBox="${vb}" role="img" aria-label="${escFl(o.title || 'Fleur des domaines')}">${body}${links ? `<g class="fl-links">${links}</g>` : ''}${center}</svg>`;
}

/** Pétales à partir des résumés du moteur (engine.summaries). */
export const petalsOf = (sums) => sums.map((d) => ({ id: d.id, score: d.skipped ? null : d.score, lvl: d.skipped ? 'na' : d.status.lvl }));

/** Niveau d'un score, avec les seuils du questionnaire (pour les exemples écrits à la main). */
export function lvlOf(t, s) {
  if (s === null || s === undefined) return 'na';
  return s <= t.red ? 3 : s <= t.orange ? 2 : s <= t.ok ? 1 : 0;
}

/** Légende courte, sous chaque fleur. */
export const FLEUR_LEGENDE = '<ul class="fl-legend"><li><i class="lv-0"></i>vous porte</li><li><i class="lv-1"></i>acceptable</li><li><i class="lv-2"></i>zone orange</li><li><i class="lv-3"></i>priorité rouge</li></ul>';
