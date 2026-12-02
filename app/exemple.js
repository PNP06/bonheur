// Camille, 41 ans : l'exemple fictif du site (comme Julie pour Papillon). Ses réponses sont inventées ; son rapport
// (#exemple) est calculé par le même moteur que le tien. Sert à l'accueil (histoire en six temps), au rapport exemple,
// et à la fleur qui se construit au fil des racines (une pièce par chapitre, comme le papillon de la chrysalide).

import { fleurSVG, lvlOf } from './fleur.js';

/** Moyenne inventée de Camille par domaine (multiples de 0,2 : cinq réponses entières par domaine). */
export const CAMILLE = {
  sommeil: 1.2, relations: 3.6, activite: 2.0, sante: 2.8, autonomie: 3.0, competence: 3.4,
  sens: 3.8, finances: 2.6, numerique: 1.6, travail: 2.2, couple: 3.0, environnement: 3.2,
};

/** Réponses de Camille au format du moteur : cinq réponses entières par domaine, dont la moyenne vaut CAMILLE. */
export function camilleState(cfg) {
  const answers = {}, skipped = {};
  for (const d of cfg.domains) {
    const n = d.questions.length, total = Math.round((CAMILLE[d.id] ?? 2) * n);
    const base = Math.floor(total / n), extra = total - base * n;
    answers[d.id] = d.questions.map((_, i) => base + (i < extra ? 1 : 0));
    skipped[d.id] = false;
  }
  return { answers, skipped };
}

/** L'histoire de Camille, en six temps (accueil). hl : pétales mis en avant ; show : 'none', 'all' ou 'plan'. */
export const HISTOIRE = [
  { k: 'Le raccourci', t: '« Je suis fatiguée de tout. »', p: 'Il me faudrait des vacances, un autre travail, une autre vie. Quand tout pèse, on cherche une seule cause, et un seul grand changement pour la régler.', show: 'none' },
  { k: 'Douter de l’évidence', t: 'Le bonheur ne tient pas à un grand changement.', p: 'Avant de répondre, je découvre ce que la recherche sait : les leviers les plus solides sont peu spectaculaires, et on s’habitue vite aux grands changements.', show: 'none' },
  { k: 'Tout regarder ensemble', t: 'Douze domaines, une seule fleur.', p: 'Le test passe en revue sommeil, relations, corps, santé, travail, argent, écrans… Chaque pétale montre ce que vaut un domaine pour moi, en ce moment.', show: 'all' },
  { k: 'Voir ce qui pèse', t: 'Trois pétales courts.', p: 'Mon sommeil, mes écrans, mon activité physique. Ce n’était pas « tout » : c’était surtout là, et ces trois-là s’entretiennent.', show: 'all', hl: ['sommeil', 'numerique', 'activite'] },
  { k: 'Voir ce qui tient', t: 'Et des pétales longs.', p: 'Mes relations et le sens de ce que je fais me portent déjà. Ils ne sont pas à optimiser : ils sont à protéger pendant que je corrige le reste.', show: 'all', hl: ['relations', 'sens', 'competence'] },
  { k: 'Un plan, pas un verdict', t: 'Quatre actions pour la semaine.', p: 'Une heure de réveil stable, la lumière du matin, moins de notifications, une marche courte. Je teste sept jours, puis je repasse le test dans un mois.', show: 'plan', hl: ['sommeil', 'numerique', 'activite'] },
];

/** Plan de Camille (repris tel que le calcule le moteur, pour l'accueil). */
export const CAMILLE_PLAN = [
  ['Sommeil', 'Fixer pendant 7 jours une heure de réveil stable, à 30 minutes près.'],
  ['Sommeil', 'Sortir à la lumière naturelle dans l’heure qui suit le réveil, même 10 minutes.'],
  ['Numérique', 'Désactiver les notifications non essentielles pendant 7 jours.'],
  ['Activité physique', 'Marcher 10 à 20 minutes dehors sur 4 jours cette semaine.'],
];

/**
 * La fleur se construit au fil des racines : chaque chapitre ajoute une pièce, et dit où on la retrouve dans le
 * rapport (comme le papillon de la chrysalide, qui gagne une pièce par chapitre). Dans l'ordre des chapitres.
 * nom : la pièce ; idee : comment la fleur tient compte de l'idée du chapitre ; rapport : où la retrouver.
 */
export const PIECES = [
  { ch: 'definir', nom: 'Douze pétales', idee: 'Le bonheur ne tient pas dans une seule note. La fleur a donc douze pétales, un par domaine de ta vie, côte à côte.', rapport: 'Dans ton rapport : la fleur en haut de la première page, et la liste « Tous les pétales ».' },
  { ch: 'neuroscience', nom: 'Le cœur', idee: 'Aucune molécule ni zone du cerveau ne résume le bonheur. Au cœur de la fleur, il n’y a pas un chiffre : il y a toi, et ce que tu fais de tes journées.', rapport: 'Dans ton rapport : ton prénom au cœur de la fleur, si tu le donnes.' },
  { ch: 'determinants', nom: 'La longueur', idee: 'Le chapitre a montré que les grands déterminants (liens, argent, sommeil, santé…) se mesurent : on peut dire s’ils vont bien ou mal chez toi. Chaque pétale a donc une longueur, de 0 à 4, calculée à partir de tes réponses : plus il est long, mieux ce domaine se porte. Un pétale court signale un déterminant qui te manque en ce moment.', rapport: 'Dans ton rapport : le chiffre sous chaque nom, et la barre de chaque pétale.' },
  { ch: 'illusions', nom: 'Le contour', idee: 'On se compare vite aux autres, ou à ses meilleurs jours. Le contour pâle montre la taille complète du pétale : ta fleur ne se compare qu’à elle-même, sur une semaine ordinaire.', rapport: 'Dans ton rapport : aucune moyenne, aucun classement, seulement ta fleur de ces dernières semaines.' },
  { ch: 'philosophies', nom: 'Ce qui te porte', idee: 'Les sagesses anciennes le disaient déjà : ce qui tient se protège. Les pétales longs passent au vert : ils te portent, et ne sont pas à optimiser.', rapport: 'Dans ton rapport : la colonne « Ce qui te porte » et la section du même nom.' },
  { ch: 'systeme', nom: 'Les couleurs', idee: 'On pilote son bien-être comme des risques : on corrige le rouge d’abord. Chaque pétale prend la couleur de sa zone : protecteur, acceptable, orange, rouge.', rapport: 'Dans ton rapport : la légende des couleurs, et « À travailler d’abord ».' },
  { ch: 'plan-action', nom: 'Le plan', idee: 'Un bon plan tient en une à trois actions. Trois pétales au plus restent en avant : c’est par eux que l’on commence.', rapport: 'Dans ton rapport : « Par quoi commencer » et le plan sur sept jours.' },
  { ch: 'variables', nom: 'Les liens', idee: 'Une variable bien choisie en fait bouger plusieurs. Les pétales en avant sont reliés : en améliorer un aide souvent les autres.', rapport: 'Dans ton rapport : les priorités se lisent ensemble, comme un tout.' },
];

/**
 * La fleur de Camille au stade n de sa construction (1 à 8), pour les synthèses des racines.
 * @param {number} n nombre de pièces en place
 * @param {object} cfg configuration du test (domaines et seuils)
 * @param {{labels?: boolean}} o labels : noms des domaines autour (oui par défaut)
 */
export function fleurEtape(n, cfg, o = {}) {
  const t = cfg.thresholds, prio = ['sommeil', 'numerique', 'activite'];
  const petals = cfg.domains.map((d) => {
    const s = CAMILLE[d.id] ?? 2, lvl = lvlOf(t, s);
    return { id: d.id, score: n >= 3 ? s : 2.6, lvl: n >= 6 ? lvl : n >= 5 && lvl === 0 ? 0 : 'n' };
  });
  const p = PIECES[Math.max(0, Math.min(PIECES.length, n) - 1)];
  return fleurSVG(petals, {
    core: n >= 2, center: n >= 2 ? 'Toi' : '', ghost: n >= 4,
    hl: n >= 7 ? prio : null, links: n >= 8 ? [['sommeil', 'numerique'], ['numerique', 'activite'], ['activite', 'sommeil']] : null,
    fresh: String(n), cls: 'fl-mini fl-build', labels: o.labels !== false,
    title: `La fleur en construction : ${n} pièce${n > 1 ? 's' : ''} sur ${PIECES.length}, la dernière étant « ${p.nom} »`,
  });
}
