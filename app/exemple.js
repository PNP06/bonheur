// Camille, 41 ans : l'exemple fictif du site (comme Julie pour Papillon). Ses réponses sont inventées ; son rapport
// (#exemple) est calculé par le même moteur que le vôtre. Sert à l'accueil (histoire en six temps) et au rapport exemple.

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
  { k: 'Tout regarder ensemble', t: 'Douze domaines, une seule fleur.', p: 'Le questionnaire passe en revue sommeil, relations, corps, santé, travail, argent, écrans… Chaque pétale montre ce que vaut un domaine pour moi, en ce moment.', show: 'all' },
  { k: 'Voir ce qui pèse', t: 'Trois pétales courts.', p: 'Mon sommeil, mes écrans, mon activité physique. Ce n’était pas « tout » : c’était surtout là, et ces trois-là s’entretiennent.', show: 'all', hl: ['sommeil', 'numerique', 'activite'] },
  { k: 'Voir ce qui tient', t: 'Et des pétales longs.', p: 'Mes relations et le sens de ce que je fais me portent déjà. Ils ne sont pas à optimiser : ils sont à protéger pendant que je corrige le reste.', show: 'all', hl: ['relations', 'sens', 'competence'] },
  { k: 'Un plan, pas un verdict', t: 'Quatre actions pour la semaine.', p: 'Une heure de réveil stable, la lumière du matin, moins de notifications, une marche courte. Je teste sept jours, puis je repasse le questionnaire dans un mois.', show: 'plan', hl: ['sommeil', 'numerique', 'activite'] },
];

/** Plan de Camille (repris tel que le calcule le moteur, pour l'accueil). */
export const CAMILLE_PLAN = [
  ['Sommeil', 'Fixer pendant 7 jours une heure de réveil stable, à 30 minutes près.'],
  ['Sommeil', 'Sortir à la lumière naturelle dans l’heure qui suit le réveil, même 10 minutes.'],
  ['Numérique', 'Désactiver les notifications non essentielles pendant 7 jours.'],
  ['Activité physique', 'Marcher 10 à 20 minutes dehors sur 4 jours cette semaine.'],
];
