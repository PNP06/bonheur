// Pédagogie de la page « Comprendre », sur le modèle de la chrysalide de Papillon (PNP06/Psytest, app/prerequis.js
// et app/exercices.js) : des objectifs par chapitre, l'idée reçue de départ, ce que le chapitre ne change pas,
// un exercice « À toi de jouer » avec l'explication tout de suite, une question « Et toi ? » reliée au test,
// puis un test final. Tout le fond vient des chapitres docs/01 à docs/08 : ces textes ne font que l'accompagner.
// Rien n'est noté ni enregistré : l'état des exercices ne vit que dans la page.

import { LECONS } from './lecons.js';
import { schemaHTML, wireSchemas } from './schemas.js';

const escF = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lettre = (j) => String.fromCharCode(65 + j);

/** Ce que la lecture complète doit permettre (affiché sur la page d'entrée). */
export const OBJECTIF_GENERAL = 'À la fin des racines, tu sauras dire ce qui pèse vraiment sur le bonheur durable, repérer les illusions qui font faire de mauvais choix, et choisir par où commencer, sans chercher à tout changer à la fois.';

/** Les quatre temps de la lecture : un bandeau au premier chapitre de chaque temps. */
export const TEMPS = {
  definir: 'Premier temps · De quoi parle-t-on ?',
  determinants: 'Deuxième temps · Ce qui pèse vraiment',
  philosophies: 'Troisième temps · Ce que d’autres avaient vu',
  systeme: 'Quatrième temps · Passer à l’action',
};

/**
 * Accompagnement de chaque chapitre.
 * objectifs : ce que tu sauras faire ; arrive : l'idée de départ ; rassure : ce que le chapitre ne change pas ;
 * question : « Et toi ? » (dernier écran de l'exercice) ; domaines : parties du test liées au chapitre.
 */
export const ACCOMP = {
  definir: {
    objectifs: ['Distinguer plaisir, satisfaction de vie, bien-être et sens.', 'Expliquer pourquoi le bonheur se suit avec plusieurs indicateurs, et non avec une seule note.'],
    arrive: '« Être heureux, c’est se sentir bien. » C’est la définition la plus courante, et elle n’en couvre qu’une partie. Ce chapitre montre de quoi le bonheur est fait quand on le mesure sérieusement.',
    rassure: 'Les moments agréables comptent : <b>ils font partie du bien-être</b>. Ils ne suffisent simplement pas à le résumer.',
    question: 'En ce moment, qu’est-ce qui va plutôt bien : ton humeur, ton jugement sur ta vie, ou le sentiment d’avancer ? Les trois peuvent aller dans des directions différentes.',
    domaines: ['sens', 'relations'],
  },
  neuroscience: {
    objectifs: ['Dire ce que fait vraiment la dopamine : vouloir n’est pas aimer.', 'Expliquer pourquoi il n’existe ni centre ni molécule du bonheur.'],
    arrive: '« Le bonheur, c’est la dopamine. » Ou la sérotonine. L’idée d’une molécule à augmenter est séduisante, et elle est fausse. Ce chapitre montre ce que la neuroscience permet de dire, et ce qu’elle ne permet pas encore de dire.',
    rassure: 'Ce que tu fais change bien ton cerveau : <b>sommeil, exercice, apprentissage, thérapie</b> modifient les circuits. Mais lentement, par la répétition, et non par un raccourci chimique.',
    question: 'Quelle stimulation recherches-tu souvent sans qu’elle te laisse vraiment satisfait ensuite ?',
    domaines: ['numerique', 'sommeil'],
  },
  determinants: {
    objectifs: ['Classer les grands déterminants : ce qui pèse beaucoup, modérément, peu.', 'Dire jusqu’où l’argent compte, et pourquoi la qualité d’une relation compte plus que son statut.'],
    arrive: '« Avec plus d’argent, un meilleur poste ou quelqu’un dans ma vie, je serais heureux. » Ce chapitre classe les facteurs selon leur poids réel. Les plus importants sont rarement les plus spectaculaires.',
    rassure: 'Tu n’as pas à tout améliorer en même temps. La personnalité et les circonstances pèsent, mais <b>sommeil, relations et activité physique</b> restent des leviers sur lesquels on a prise.',
    question: 'Parmi les déterminants de « très forte importance », lequel est le plus fragile chez toi en ce moment ?',
    domaines: ['relations', 'sante', 'finances'],
  },
  illusions: {
    objectifs: ['Reconnaître l’adaptation hédonique et le biais de projection dans ses propres choix.', 'Évaluer une décision sur une semaine ordinaire, et non sur son meilleur moment.'],
    arrive: '« Quand j’aurai cette maison, ce poste, cette personne, ce sera bon. » On imagine le futur à partir de ce qu’on ressent aujourd’hui. Ce chapitre décrit les erreurs de prédiction qui font faire de mauvais arbitrages.',
    rassure: 'Ces illusions sont <b>humaines</b> : tout le monde y est sujet. Les repérer ne demande pas de renoncer à ses projets, seulement de les évaluer autrement.',
    question: 'Pense à une décision que tu envisages. À quoi ressemblerait une semaine ordinaire, une fois la nouveauté passée ?',
    domaines: ['numerique', 'finances', 'travail'],
  },
  philosophies: {
    objectifs: ['Dire ce que les données actuelles confirment chez Aristote, Épicure, les stoïciens, le bouddhisme ou Frankl.', 'Repérer leurs limites : aucun auteur ne fournit seul un modèle suffisant.'],
    arrive: '« Les anciens avaient déjà tout compris. » Ou à l’inverse : « La philosophie, ce sont des opinions. » Ce chapitre confronte huit traditions aux données actuelles, sans en faire des scientifiques.',
    rassure: 'Une sagesse peut rester utile <b>même quand la science ne la confirme pas entièrement</b>. Le chapitre sépare ce qui est confirmé, ce qui est limité, et ce qu’on peut en faire.',
    question: 'Quelle idée d’un de ces auteurs te parle le plus ? Et quelle limite le chapitre lui trouve-t-il ?',
    domaines: ['sens', 'autonomie'],
  },
  systeme: {
    objectifs: ['Lire son bien-être comme un tableau de bord : expositions, protections, signaux précoces.', 'Repérer une boucle qui dégrade plusieurs domaines à la fois, et l’endroit où la casser.'],
    arrive: '« Je vais tout changer d’un coup. » Ou : « Tant que rien de grave n’arrive, ça va. » Ce chapitre propose de piloter son bien-être comme on gère des risques : surveiller tôt, corriger le rouge d’abord.',
    rassure: 'Il ne s’agit pas de <b>maximiser chaque indicateur</b>. L’objectif est d’éviter les états rouges qui durent et de protéger ce qui tient déjà.',
    question: 'Quel signal apparaît chez toi quand les choses commencent à se dégrader : irritabilité, retrait, réveils nocturnes, procrastination ?',
    domaines: ['sante', 'travail'],
  },
  'plan-action': {
    objectifs: ['Choisir une à trois actions à fort effet et faible effort, et savoir quand en ajouter une.', 'Faire tenir une action en l’accrochant à un moment de ta journée.', 'Savoir quand revoir une action qui coûte plus qu’elle n’apporte, et comment.'],
    arrive: '« Cette fois, je m’y mets vraiment : sport tous les jours, méditation, moins d’écrans, nouveau régime. » Ce chapitre explique pourquoi le meilleur plan n’est pas le plus ambitieux, et dans quel ordre avancer.',
    rassure: 'Une action qui ne prend pas <b>n’est pas un échec personnel</b>. Les règles de prudence du chapitre disent justement quand la revoir.',
    question: 'Quelle action du niveau 1 pourrais-tu essayer dès cette semaine, à une dose qui reste facile ?',
    domaines: ['activite', 'sommeil', 'relations'],
  },
  variables: {
    objectifs: ['Nommer les dix variables qui comptent sur plusieurs décennies, et leur ordre.', 'Choisir la variable prioritaire selon son profil, en tenant compte de leurs interactions.'],
    arrive: '« Il faudrait que je règle tout. » Ce dernier chapitre ramène l’ensemble à dix variables, et montre qu’en améliorer une, bien choisie, en fait bouger plusieurs.',
    rassure: 'Le classement est une <b>moyenne</b>. La bonne variable pour toi dépend de ta situation : c’est ce que le test aide à repérer.',
    question: 'Si tu ne devais améliorer qu’une variable ce mois-ci, laquelle casserait le plus de boucles négatives chez toi ?',
    domaines: ['relations', 'sommeil', 'autonomie'],
  },
  decider: {
    objectifs: ['Corriger deux erreurs de prévision : imaginer une semaine ordinaire, interroger quelqu’un qui vit l’option.', 'Choisir une option assez bonne à partir de critères écrits, au lieu de chercher la meilleure.', 'Rendre un changement réversible, puis s’engager et faire le point.'],
    arrive: '« Je sais ce qui me rendra heureux ; il faut juste trouver la meilleure option. » Ce chapitre bonus montre pourquoi on prévoit mal son bonheur futur, et comment décider quand même, avec ce que les racines t’ont appris.',
    rassure: 'Ce chapitre ne dit pas <b>quoi</b> décider. Il donne une méthode pour que la décision serve ce qui compte au quotidien. Les décisions médicales, juridiques ou financières lourdes demandent aussi l’avis d’un professionnel.',
    question: 'Quelle décision repousses-tu en ce moment ? Quel serait ton premier critère, venu des racines ?',
    domaines: ['autonomie', 'travail'],
  },
};

// Exercices de fin de chapitre. Chaque situation : [texte, [réponses], index de la réponse la plus juste, explication].
// Comme dans Papillon (2.0.19), la bonne réponse n'est ni la plus longue ni toujours à la même place :
// tests/formation.test.mjs le vérifie.
export const EXERCICES = {
  definir: {
    titre: 'Trois façons d’aller bien',
    intro: 'Trois notions pour savoir de quoi l’on parle quand on dit « être heureux ». Chacune est expliquée, puis appliquée à une personne.',
    sits: [
      ['Inès vient de passer une soirée très drôle avec des amis. Le lendemain, elle se dit pourtant que sa vie ne ressemble pas du tout à ce qu’elle voulait. Que montre cette situation ?', ['Que sa soirée n’était pas vraiment agréable.', 'Que plaisir et satisfaction de vie sont distincts.', 'Qu’elle souffre probablement d’une forme de dépression.'], 1, 'Le plaisir est une expérience immédiate ; la satisfaction de vie est un jugement global sur sa vie. Les deux sont liés mais ne se remplacent pas : on peut avoir l’un sans l’autre.'],
      ['Marc n’a aucun trouble psychique. Mais depuis des mois, il a peu d’énergie, peu d’envies, et se sent loin de ses proches. Avec les deux curseurs, comment décrire sa situation ?', ['Il va bien, puisqu’il n’a aucun trouble psychique.', 'Il manque surtout de volonté pour se remotiver.', 'Pas de trouble, mais il « languit ».'], 2, 'Les deux curseurs sont séparés : pas de trouble, mais peu d’énergie, de sens et de lien. Keyes distingue la maladie mentale et la santé mentale positive. L’absence de trouble ne garantit pas un bon fonctionnement : faible énergie, faible sens, faible lien. Ce n’est pas un diagnostic, c’est une raison de regarder ce qui manque.'],
      ['Pour suivre son bien-être, Sophie se donne chaque soir une note d’humeur sur 10, et rien d’autre. Qu’est-ce qui lui échappe ?', ['Le sommeil, les relations, l’autonomie, le sens…', 'Rien d’important : l’humeur résume bien le reste.', 'Seulement les jours où elle oublie de noter.'], 0, 'Le bonheur mesuré scientifiquement a plusieurs dimensions. Le chapitre propose de suivre plusieurs indicateurs en parallèle : humeur, mais aussi satisfaction de vie, relations, sommeil, activité, autonomie, compétence, sens et stress matériel.'],
    ],
    fin: 'Plaisir, satisfaction, fonctionnement, sens : <b>des choses différentes</b>, qui peuvent aller dans des directions opposées. C’est pour cela que le test regarde douze domaines et non une seule note.',
  },
  neuroscience: {
    titre: 'Les raccourcis de Karim',
    intro: 'Karim lit beaucoup de vulgarisation sur le cerveau et en tire des conclusions pour sa vie. Où est l’erreur ?',
    sits: [
      ['Karim se dit : « Je passe des heures sur mon téléphone parce que ça me donne de la dopamine, donc ça me rend heureux. »', ['Juste : la dopamine est bien la molécule du plaisir.', 'Faux : vouloir quelque chose n’est pas l’aimer.', 'Juste, tant qu’il ne dépasse pas deux heures.'], 1, 'La dopamine sert surtout à apprendre, anticiper et vouloir. On peut fortement vouloir une stimulation sans qu’elle augmente la satisfaction : c’est la différence entre « wanting » et « liking ».'],
      ['Il a lu que la théorie « dépression = manque de sérotonine » a été remise en cause. Il en conclut que les antidépresseurs ne peuvent pas marcher.', ['Logique : sans manque à corriger, le traitement est inutile.', 'Il faut au contraire chercher à augmenter sa sérotonine.', 'La théorie simple est fragile, pas forcément le traitement.'], 2, 'La revue de Moncrieff et al. ne soutient pas la formule « dépression = manque de sérotonine ». Cela ne veut pas dire que les traitements sont inactifs : leur mécanisme ne se réduit pas à corriger un déficit simple. Un traitement se discute avec son médecin.'],
      ['Karim veut « reprogrammer son cerveau » en trois jours avec une méthode de méditation intensive.', ['Le cerveau change, mais lentement, par la répétition.', 'Impossible : le cerveau adulte ne change plus.', 'Possible, à condition que la méthode soit assez intensive.'], 0, 'La neuroplasticité est réelle, mais les changements stables demandent répétition, contexte et temps. Les études sur la méditation montrent des changements possibles, avec beaucoup de prudence sur la méthode.'],
    ],
    fin: 'Trois raccourcis : <b>la dopamine comme molécule du bonheur</b>, <b>la sérotonine comme simple manque</b>, <b>le cerveau qu’on reprogramme vite</b>. La neuroscience soutient plutôt une approche par le corps, le stress, les relations et l’environnement.',
  },
  determinants: {
    titre: 'Ce qui aiderait Camille',
    intro: 'Camille cherche ce qui l’aiderait le plus. Pour chaque idée, que dit le classement du chapitre ?',
    sits: [
      ['Camille a 300 contacts sur les réseaux, mais personne à qui parler franchement. Elle se dit bien entourée.', ['Oui : plus de contacts, c’est plus de soutien.', 'Non : quelques liens fiables comptent plus.', 'Oui, à condition qu’elle réponde aux messages.'], 1, 'Le nombre de contacts importe moins que quelques relations fiables, régulières et émotionnellement sûres. La solitude peut se cacher derrière des échanges numériques.'],
      ['Elle gagne correctement sa vie, sans dettes ni inquiétude pour le loyer. Elle pense qu’une forte augmentation changerait tout.', ['Probablement moins qu’elle ne l’imagine.', 'Oui : le bonheur suit toujours le revenu.', 'Non : l’argent ne compte jamais pour le bonheur.'], 0, 'L’argent réduit fortement le malheur tant qu’il réduit l’insécurité. Au-delà, le bien-être peut encore augmenter, mais plus faiblement, et l’argent pèse alors moins que les relations, la santé, le sommeil et un travail soutenable.'],
      ['Elle dort six heures par nuit, mal, depuis des mois, et veut commencer par un exercice de gratitude. Qu’est-ce qui est le mieux soutenu ?', ['La gratitude d’abord : elle est validée par des essais.', 'Peu importe l’ordre, tout se vaut à peu près.', 'Le sommeil : c’est l’un des leviers les plus solides.'], 2, 'Améliorer le sommeil améliore la santé mentale (méta-analyse de 65 essais randomisés). La gratitude a un effet moyen modeste : utile, mais elle ne compense pas une insomnie, une dette ou un conflit qui dure.'],
    ],
    fin: 'Les facteurs les plus lourds sont <b>peu spectaculaires</b> : relations fiables, sommeil, santé, activité physique, autonomie. L’argent compte surtout <b>jusqu’à la sécurité</b>, et la qualité d’un lien compte plus que leur nombre.',
  },
  illusions: {
    titre: 'Les décisions de Hugo',
    intro: 'Hugo prend plusieurs décisions. Quelle illusion est à l’œuvre ?',
    sits: [
      ['Hugo accepte un poste mieux payé, à 1 h 30 de trajet. « Avec ce salaire, je serai plus heureux. »', ['Le biais de projection et l’oubli du coût quotidien.', 'La comparaison sociale avec ses anciens collègues.', 'Aucune : un meilleur salaire rend forcément plus heureux.'], 0, 'L’effet du salaire s’atténue en partie avec le temps ; le trajet, lui, revient chaque jour. Le chapitre conseille de juger un choix par son effet sur les routines quotidiennes, pas par son attrait de départ.'],
      ['Chaque soir, il fait défiler les vacances de ses amis et trouve sa vie terne, alors qu’elle n’a pas changé.', ['L’adaptation hédonique.', 'L’illusion de contrôle.', 'La comparaison sociale.'], 2, 'Se comparer vers le haut transforme une situation correcte en insatisfaction. Contre-mesures : réduire l’exposition, revenir à des repères absolus, privilégier des relations qui ne sont pas une compétition.'],
      ['Un projet échoue malgré ses efforts. Hugo se le reproche : « J’aurais dû tout prévoir. »', ['L’illusion du succès.', 'L’illusion de contrôle.', 'Le biais de projection.'], 1, 'On surestime souvent son influence sur des événements en partie aléatoires. Distinguer ce qu’on contrôle, ce qu’on influence et ce qu’on subit évite de transformer l’incertitude en culpabilité.'],
    ],
    fin: 'Ces illusions ont un point commun : elles font <b>surestimer les changements visibles</b> et <b>sous-estimer ce qui revient chaque jour</b>. La bonne question : « À quoi ressemblera une semaine ordinaire ? »',
  },
  philosophies: {
    titre: 'Qui l’avait vu ?',
    intro: 'Trois intuitions anciennes, confrontées aux données actuelles.',
    sits: [
      ['Épicure conseillait de modérer ses désirs et de cultiver l’amitié. Qu’en disent les données actuelles ?', ['Cela concorde avec l’adaptation et l’amitié.', 'C’est contredit : mieux vaut viser toujours plus haut.', 'On ne sait rien : aucune étude ne porte là-dessus.'], 0, 'Les limites du matérialisme, l’adaptation hédonique et le poids des relations fiables vont dans le sens d’Épicure. Sa limite : éviter la douleur ne suffit pas à produire engagement et sens.'],
      ['Les stoïciens distinguent ce qui dépend de nous et ce qui n’en dépend pas. Quel risque le chapitre signale-t-il ?', ['Aucun : c’est confirmé sans réserve.', 'Que cela pousse à dépendre davantage des autres.', 'Que cela tourne à la suppression des émotions.'], 2, 'Cette distinction est proche de la régulation cognitive et de l’acceptation. Mais un contrôle émotionnel rigide peut devenir évitement ou suppression, et il ne remplace ni le corps, ni le sommeil, ni le lien.'],
      ['Pour Viktor Frankl, le sens aide à traverser la souffrance. Que garder de cette idée ?', ['Le sens ne joue aucun rôle mesurable sur le bien-être.', 'Le sens remplace les soins en cas de dépression.', 'Il soutient l’effort, sans annuler la douleur.'], 2, 'Les données sur le but et le sens soutiennent une protection partielle. Mais le sens n’annule ni la douleur, ni l’isolement, ni la précarité, ni un trouble mental : il ne remplace pas les conditions de base.'],
    ],
    fin: 'Chaque tradition apporte une pièce : <b>activité et relations</b> (Aristote), <b>sobriété des désirs</b> (Épicure), <b>contrôle et influence</b> (stoïciens), <b>attention</b> (bouddhisme), <b>sens</b> (Frankl). Aucune ne suffit seule.',
  },
  systeme: {
    titre: 'La boucle de Nadia',
    intro: 'Nadia traverse une période chargée. Comment la lire avec le modèle du chapitre ?',
    sits: [
      ['Nadia a depuis un an une petite dette qui ne bouge pas. Rien de dramatique, mais elle y pense souvent. Comment la classer ?', ['Négligeable : le montant est faible.', 'Une exposition chronique qui use.', 'Un indicateur retardé de son bonheur.'], 1, 'Risque = intensité × durée × vulnérabilité. Un souci peu intense mais permanent maintient une vigilance élevée, et peut peser plus qu’un stress fort mais bref.'],
      ['Stress au travail, puis nuits plus courtes, puis irritabilité, puis moins de sport et moins de sorties. Par où commencer ?', ['Là où la boucle est la plus facile à casser.', 'Par sa satisfaction de vie, qui résume tout le reste.', 'Par tout à la fois, pour aller plus vite.'], 0, 'C’est la boucle négative du chapitre : stress, sommeil réduit, irritabilité, moins d’activité, retrait, moins de soutien, plus de stress. Une heure de réveil stable ou une marche peut lancer la boucle inverse.'],
      ['Nadia est très stressée au travail, et sent qu’elle ne décide de rien : horaires, priorités, tout lui est imposé. D’après le tableau des signaux, quel levier en premier ?', ['Négocier une marge : une plage horaire, une priorité.', 'Prendre un complément alimentaire contre le stress.', 'Travailler davantage pour reprendre le contrôle.'], 0, 'Stress haut et autonomie basse : le levier probable est une marge négociée. Même petite, une part de choix réduit le stress subi.'],
    ],
    fin: 'Trois réflexes : <b>une exposition petite mais chronique compte</b>, <b>casser une boucle vaut mieux que tout changer</b>, et <b>deux signaux ensemble désignent souvent le premier levier</b>.',
  },
  'plan-action': {
    titre: 'Le plan de Paul',
    intro: 'Paul veut changer de vie dès lundi. Que lui conseille le chapitre ?',
    sits: [
      ['Paul prévoit dix nouvelles habitudes dès la première semaine.', ['Bonne idée : plus d’actions, c’est plus d’effets.', 'Mieux vaut attendre d’être vraiment motivé pour commencer.', 'Une à trois actions, à effet large et faible coût.'], 2, 'Le chapitre retient les actions qui agissent sur plusieurs domaines, ont un niveau de preuve suffisant, coûtent peu et tiennent dans la durée. Semaine 1 : heure de réveil, marche, notifications, un contact, noter sommeil et humeur.'],
      ['Paul veut marcher « dès qu’il aura un moment ». En dix jours, il a marché une fois. Que lui conseiller ?', ['Attendre d’être vraiment motivé.', 'L’accrocher à un moment fixe : « si je sors du déjeuner, alors je marche ».', 'Marcher deux heures le dimanche pour rattraper.'], 1, 'Une action tient quand elle est accrochée à un moment qui existe déjà (« si… alors… ») et rendue facile. La motivation varie ; le moment fixe, non.'],
      ['Paul s’est inscrit à un cours de théâtre le mardi soir. Depuis un mois, sa compagne garde seule les enfants ce soir-là, ils se disputent, et il y va à reculons.', ['Il doit tenir : la discipline finit par payer.', 'Il faut revoir l’action : elle coûte plus qu’elle n’apporte.', 'Il devrait prendre un deuxième cours pour progresser plus vite.'], 1, 'Règles d’arrêt : une action est à revoir si elle augmente les conflits, devient une obligation rigide ou coûte plus qu’elle n’apporte. Revoir ne veut pas dire abandonner : changer de soir, alléger, en parler.'],
    ],
    fin: 'Le meilleur plan <b>réduit vite une ou deux expositions rouges</b>, puis installe des habitudes protectrices <b>à un coût soutenable</b>. Le reste peut attendre.',
  },
  variables: {
    titre: 'Une seule variable',
    intro: 'D’après le tableau « Si une seule variable doit être améliorée », quelle priorité pour chaque personne ?',
    sits: [
      ['Romain rumine beaucoup et se dispute souvent avec ses proches.', ['La régulation émotionnelle.', 'La sécurité financière.', 'La compétence.'], 0, 'Rumination et conflits : la régulation émotionnelle diminue les boucles négatives. Elle conditionne aussi le couple, le travail et la santé mentale.'],
      ['Inès a déménagé il y a six mois. Elle n’a plus d’amis proches sur place, stresse pour un rien et a le moral bas. Quelle variable carrefour viser d’abord ?', ['La compétence au travail.', 'La sécurité financière.', 'Des relations fiables.'], 2, 'Isolement, stress, moral bas : les relations fiables ont des flèches vers le stress et l’humeur. Un ou deux liens retrouvés font bouger les deux.'],
      ['Vincent a un bon salaire et des amis, mais se sent vide et sans direction.', ['L’activité physique.', 'Le sens et la contribution.', 'L’environnement attentionnel.'], 1, 'Vide subjectif : le sens organise les efforts et les rend supportables. À surveiller : sans récupération, le sens peut aussi servir à justifier le surmenage.'],
    ],
    fin: 'Les dix variables <b>forment un système</b>. Le meilleur choix est celui qui en améliore plusieurs à la fois ou <b>casse une boucle négative</b>. C’est ce que ton plan, à la fin du test, aide à faire.',
  },
  decider: {
    titre: 'Décider sans se tromper de cible',
    intro: 'Trois notions pour prendre une grande décision avec ce que les racines t’ont appris. Chacune est expliquée, puis appliquée à une personne.',
    sits: [
      ['Hugo hésite entre deux postes. Le poste B paie 400 € de plus par mois, mais impose 1 h 30 de trajet par jour au lieu de 20 minutes. Que lui conseille ce chapitre ?', ['Prendre le B : l’argent compte, il s’habituera au trajet.', 'Écrire une semaine ordinaire dans chaque poste.', 'Suivre son premier élan, qui est souvent le bon.'], 1, 'Le salaire attire l’attention ; le trajet revient chaque jour, et l’on s’y habitue mal (Stutzer et Frey, 2008). Une semaine ordinaire écrite heure par heure remet le trajet, les soirées et le sport dans la balance. Ensuite, demander à quelqu’un qui occupe un poste semblable.'],
      ['Léa a visité quinze appartements en trois semaines. Elle en garde trois en tête et, dès qu’elle penche pour l’un, elle pense à ce qu’avait l’autre. Que faire ?', ['En visiter d’autres, jusqu’à trouver le parfait.', 'Laisser une amie choisir à sa place.', 'Fixer ses critères, prendre le premier qui va.'], 2, 'Comparer encore nourrit le regret : chaque option écartée laisse un « et si ? ». Des critères écrits (trajet, calme, budget) transforment une comparaison sans fin en une simple vérification. Le premier appartement qui les remplit est le bon.'],
      ['Sami hésite depuis deux ans à quitter un travail qui l’use et lui gâche le sommeil. Il a peur de perdre son ancienneté. Que lui propose ce chapitre ?', ['Rendre le changement réversible, puis s’engager.', 'Rester : dans le doute, mieux vaut ne rien changer.', 'Démissionner demain, sans rien préparer.'], 0, 'La peur de perdre pousse à rester, et à long terme on regrette surtout ce qu’on n’a pas osé. Un congé ou une période d’essai rend le changement réversible et diminue le risque. Une fois décidé, il s’engage trois mois sans revenir sur la question, puis fait le point sur son sommeil, son énergie et ses finances.'],
    ],
    fin: 'Une méthode en quatre temps pour une grande décision : <b>1. écrire trois à cinq critères</b> venus des racines (sommeil, liens, autonomie, trajet, sécurité) ; <b>2. imaginer une semaine ordinaire</b> de chaque option ; <b>3. interroger quelqu’un qui la vit</b> ; <b>4. retenir la première option assez bonne</b>, la rendre réversible si possible, puis s’engager et faire le point dans trois mois, comme une action du chapitre 7.',
  },
};

// Test final : une question par idée forte, différente des exercices. On peut réessayer ; rien n'est enregistré.
// Chaque question : [texte, [réponses], index de la bonne réponse, explication, chapitre].
export const QUIZ = [
  ['Le bien-être subjectif, au sens de Diener, combine :', ['la satisfaction de vie et les affects, positifs et négatifs.', 'le plaisir, la richesse et la réussite professionnelle.', 'l’humeur du jour et l’absence de tout diagnostic.'], 0, 'Satisfaction de vie, affects positifs fréquents, affects négatifs limités : trois dimensions liées, mais qui ne se remplacent pas.', 'Chapitre 1'],
  ['Selon la théorie de l’autodétermination, quels sont les trois besoins psychologiques fondamentaux ?', ['Plaisir, sécurité, reconnaissance.', 'Autonomie, compétence, relation.', 'Argent, statut, liberté.'], 1, 'Autonomie, compétence et relation sont chacune associées au bien-être, dans de nombreux pays (27 pays et 48 550 personnes dans l’étude européenne citée).', 'Chapitre 1'],
  ['La dopamine est surtout liée au fait de :', ['vouloir et apprendre.', 'être satisfait de sa vie.', 'ressentir un plaisir intense.'], 0, 'La dopamine sert à anticiper, apprendre et vouloir. Le plaisir ressenti passe plutôt par d’autres systèmes, et la satisfaction de vie par bien plus qu’une molécule.', 'Chapitre 2'],
  ['Parmi ces leviers, lequel a l’effet le mieux démontré sur la santé mentale ?', ['Le revenu au-delà de la sécurité.', 'Le nombre d’amis en ligne.', 'Le sommeil.'], 2, 'Une méta-analyse de 65 essais randomisés montre qu’améliorer le sommeil améliore la santé mentale, dont la dépression, l’anxiété et le stress.', 'Chapitre 3'],
  ['Au-delà de la sécurité matérielle, que devient l’effet de l’argent sur le bien-être ?', ['Il disparaît complètement, sans exception.', 'Il reste aussi fort qu’en bas de l’échelle.', 'Il continue parfois, plus faiblement.'], 2, 'Les rendements diminuent sans toujours devenir nuls. L’argent est surtout un excellent réducteur de malheur jusqu’à la sécurité et l’autonomie matérielle.', 'Chapitre 3'],
  ['L’adaptation hédonique, c’est :', ['revenir en partie à son niveau habituel après un changement.', 'pouvoir s’habituer à tout, sans aucune limite ni exception.', 'le fait d’aimer chaque année davantage ce que l’on possède déjà.'], 0, 'L’adaptation est réelle mais ni totale ni uniforme : mariage, chômage, veuvage ou handicap ne suivent pas les mêmes courbes (Luhmann et al.).', 'Chapitre 4'],
  ['Avant une grande décision, quelle question protège le mieux du biais de projection ?', ['« Qu’est-ce que je ressens là, maintenant, en y pensant ? »', '« À quoi ressemblera une semaine ordinaire ? »', '« Qu’en penseront les autres, une fois que ce sera fait ? »'], 1, 'On prédit son futur à partir de son état présent. Imaginer une semaine ordinaire, interroger des personnes déjà dans la situation et faire des essais limités corrigent ce biais.', 'Chapitre 4'],
  ['Qu’est-ce que les données actuelles confirment chez plusieurs philosophes ?', ['Que l’accumulation de plaisirs fait une vie heureuse.', 'Que les relations fiables sont centrales.', 'Que la souffrance rend toujours plus fort.'], 1, 'L’amitié et les relations fiables, la méfiance envers l’escalade du désir et le rôle du sens reviennent chez plusieurs traditions, et les données vont dans leur sens.', 'Chapitre 5'],
  ['Dans le modèle de gestion des risques, un risque dépend :', ['de son intensité, de sa durée et de ta vulnérabilité.', 'surtout de la chance.', 'de la gravité du dernier événement vécu, seulement.'], 0, 'Risque = intensité × durée × vulnérabilité. C’est pourquoi un petit souci qui dure peut peser plus qu’un choc bref.', 'Chapitre 6'],
  ['Depuis trois semaines, une nouvelle habitude crée des tensions chez toi et te fait culpabiliser les jours où tu la rates. Que dit le plan d’action ?', ['Tenir bon : c’est le prix à payer pour changer.', 'La revoir : elle coûte plus qu’elle n’apporte.', 'En ajouter une autre pour compenser.'], 1, 'Une action se révise si elle augmente les conflits, devient une obligation rigide ou produit plus de culpabilité que de changement observable. Réviser, c’est souvent alléger ou déplacer, pas abandonner.', 'Chapitre 7'],
  ['D’après le classement des dix variables, laquelle est la plus transversale ?', ['Les relations proches fiables.', 'La richesse au-delà de la sécurité.', 'Le statut social.'], 0, 'Les relations proches fiables arrivent en tête : soutien, santé, régulation émotionnelle, appartenance et sens.', 'Chapitre 8'],
  ['À quoi sert le test de ce site ?', ['À poser un diagnostic sur ton bonheur.', 'À repérer 1 à 3 domaines où agir d’abord.', 'À te comparer à la moyenne de la population.'], 1, 'C’est une aide à l’orientation, ni un diagnostic ni une échelle validée. Il t’aide à choisir quoi tester pendant 7 jours.', 'Le test'],
];

/** Phrase « Ce chapitre éclaire la partie … » (liens vers le test), ou '' si aucun domaine. */
export function liensQuestionnaire(id, domains = []) {
  const links = (ACCOMP[id]?.domaines || []).map((d) => domains.find((x) => x.id === d)).filter(Boolean);
  return links.length ? `Ce chapitre éclaire ${links.length > 1 ? 'les pétales' : 'le pétale'} ${links.map((d, i) => `${i ? (i === links.length - 1 ? ' et ' : ', ') : ''}<a href="#questionnaire/${domains.indexOf(d) + 1}">${escF(d.title)}</a>`).join('')} : tu les retrouveras dans le test.` : '';
}

/** Rappel des racines à l'ouverture de chaque partie du test : [chapitre, phrase]. */
export const RAPPELS = {
  sommeil: ['determinants', 'Le sommeil fait partie des leviers les mieux démontrés sur la santé mentale.'],
  relations: ['variables', 'Des relations proches fiables : la variable la plus transversale du classement.'],
  activite: ['plan-action', 'Une activité facile à répéter vaut mieux qu’une séance héroïque.'],
  sante: ['systeme', 'Une petite gêne qui dure peut peser plus qu’un choc bref.'],
  autonomie: ['definir', 'Autonomie, compétence, relation : les trois besoins fondamentaux de la théorie de l’autodétermination.'],
  competence: ['definir', 'Progresser dans quelque chose est l’un des trois besoins fondamentaux.'],
  sens: ['definir', 'Le sens est une dimension du bonheur à part entière, distincte du plaisir.'],
  finances: ['determinants', 'L’argent compte surtout jusqu’à la sécurité : il réduit d’abord le malheur.'],
  numerique: ['neuroscience', 'Vouloir n’est pas aimer : une stimulation recherchée ne rend pas forcément satisfait.'],
  travail: ['illusions', 'La réussite n’aide que si son coût sur le sommeil, la santé et les liens reste soutenable.'],
  couple: ['illusions', 'Un lien compte par sa qualité ordinaire, plus que par son statut.'],
  environnement: ['plan-action', 'Le plan d’action commence par ce qui rapporte beaucoup pour peu d’effort.'],
};

/** Noms courts des notions, pour les onglets et le plan de la page (comme les étapes nommées de la chrysalide). */
export const SIT_NOMS = Object.fromEntries(Object.entries(LECONS).map(([id, l]) => [id, l.map((x) => x.nom)]));
const sitNom = (id, i) => SIT_NOMS[id]?.[i] || `Situation ${i + 1}`;

/** Étapes d'un chapitre : point de départ, une notion par écran (enseignée puis appliquée), synthèse (comme les chapitres de la chrysalide). */
export const cxSteps = (id) => (EXERCICES[id] ? ['Point de départ', ...EXERCICES[id].sits.map((_, i) => `${i + 1} · ${sitNom(id, i)}`), 'Synthèse'] : []);

/** Point d'étape entre le deuxième et le troisième temps (synthèse du chapitre 4), comme dans la chrysalide. */
export const MI_CHEMIN = `<aside class="pre-mi" aria-label="Point d’étape"><p class="pre-label">Point d’étape · 4 chapitres sur 8</p>
  <p>Tu as déposé quatre évidences : qu’être heureux se résume à se sentir bien, qu’une molécule fait le bonheur, que l’argent ou un grand changement suffiraient, et que l’on prédit bien ce qui nous rendra heureux. Les quatre chapitres suivants passent <b>à la pratique</b> : ce que les sagesses avaient vu, comment piloter, par quoi commencer. C’est un bon endroit pour faire une pause.</p></aside>`;

/**
 * Le chapitre pas à pas, sur le modèle des chapitres de la chrysalide de Papillon : un écran à la fois, des onglets
 * pour circuler, l'explication tout de suite après chaque réponse. Comme dans la chrysalide, une situation est réussie
 * quand on a trouvé la réponse la plus juste (on peut réessayer), et la suivante s'ouvre alors. La synthèse ajoute une
 * pièce à la fleur et dit où la retrouver dans le rapport. Le texte complet reste disponible en dessous (version longue).
 * @param {string} id chapitre
 * @param {{key?: string, piece?: {n: number, total: number, nom: string, idee: string, rapport: string, svg: string},
 *   links?: string, next?: [string, string], done?: boolean}} x key : « À retenir » (HTML) ; piece : la pièce de la
 *   fleur ; links : parties du test (HTML) ; next : [adresse, libellé] du chapitre suivant ; done : déjà terminé.
 */
export function exerciceHTML(id, x = {}) {
  const ex = EXERCICES[id], a = ACCOMP[id];
  if (!ex || !a) return '';
  const n = ex.sits.length, steps = cxSteps(id), last = steps.length - 1;
  const go = (k, label, cls = 'btn primary') => `<button type="button" class="${cls}" data-cx-go="${k}">${label}</button>`;
  const pc = x.piece;
  return `<section class="cx${x.done ? ' is-done' : ''}" data-cx="${id}" aria-label="Le chapitre pas à pas">
    <div class="cx-top"><p class="cx-count" role="status"><b data-cx-ok>0</b> notion acquise sur ${n}</p><i class="cx-bar" aria-hidden="true"><b></b></i></div>
    <ol class="cx-tabs">${steps.map((s, k) => `<li><button type="button" data-cx-go="${k}"${k ? '' : ' aria-current="step"'}${k > 1 && !x.done ? ' disabled' : ''}>${escF(s)}</button></li>`).join('')}</ol>
    <div class="cx-panel" data-cx-step="0">
      <p class="cx-k">Point de départ</p>
      <h2 class="cx-h" tabindex="-1">${escF(ex.titre)}</h2>
      <div class="cx-arrive"><p class="pre-label">Tu arrives peut-être avec</p><p>${escF(a.arrive)}</p></div>
      <div class="cx-obj"><p class="pre-label">À la fin de ce chapitre, tu sauras</p><ul>${a.objectifs.map((o) => `<li>${escF(o)}</li>`).join('')}</ul></div>
      ${pc ? `<p class="cx-piece-next"><span aria-hidden="true">✿</span> Ce chapitre ajoute une pièce à ta fleur : <b>${escF(pc.nom.toLowerCase())}</b>. Tu la verras à la synthèse.</p>` : ''}
      <p class="cx-lead">${escF(ex.intro)}</p>
      <div class="cx-nav">${go(1, 'Première notion →')}</div>
    </div>
    ${ex.sits.map((s, i) => { const l = LECONS[id]?.[i]; return `<div class="cx-panel cx-sit" data-cx-step="${i + 1}" data-sit="${i}" hidden>
      <p class="cx-k">Notion ${i + 1} sur ${n} · ${escF(sitNom(id, i))}</p>
      ${l ? `<h2 class="cx-h" tabindex="-1">${escF(l.titre)}</h2>
      <p class="cx-recu"><span class="pre-label">On entend souvent</span>${escF(l.recu)}</p>
      ${l.vecu ? `<p class="cx-vecu"><span class="pre-label">Tu l’as sûrement senti</span>${l.vecu}</p>` : ''}
      <div class="pre-key cx-learn"><p class="pre-label">Ce qu’il faut savoir</p><p><b>${escF(l.key[0])}</b></p><p>${l.key[1]}</p></div>
      ${l.fig ? schemaHTML(l.fig) : ''}
      ${l.detail ? `<div class="cx-detail"><p class="pre-label">Comprendre en détail</p>${l.detail.map(([h, t]) => `<h3>${escF(h)}</h3><p>${t}</p>`).join('')}</div>` : ''}
      <div class="cx-ex"><p class="pre-label">Un exemple</p><p>${l.exemple}</p></div>
      ${l.etudes ? `<div class="cx-etudes"><p class="pre-label">Ce que montrent les études</p><ul>${l.etudes.map(([qui, an, quoi, niv]) => `<li class="cx-etude"><cite>${escF(qui)}, ${escF(an)}</cite><span class="cx-niv" title="Niveau de preuve : voir l’introduction des racines">${/^[A-D]/.test(niv) ? 'Preuve ' : ''}${escF(niv)}</span><p>${quoi}</p></li>`).join('')}</ul></div>` : ''}
      ${l.essai ? `<div class="cx-essai"><p class="pre-label">Essaie maintenant · 2 minutes</p><p>${l.essai}</p></div>` : ''}
      ${l.plus ? `<details class="cx-plus"><summary>Pour aller plus loin : ${escF(l.plus[0])}</summary><p>${l.plus[1]}</p></details>` : ''}` : ''}
      <div class="cx-apply"><p class="pre-label">À toi · applique cette notion</p>
        <p class="cx-case"${l ? '' : ' tabindex="-1"'}>${escF(s[0])}</p>
        <div class="pre-exo-ans" role="group" aria-label="Réponses de la notion ${i + 1}">${s[1].map((t, j) => `<button type="button" data-ans="${j}" aria-pressed="false"><b>${lettre(j)}</b><span>${escF(t)}</span></button>`).join('')}</div>
        <p class="pre-exo-fb" role="status" hidden></p>
        <div class="cx-retry-box" hidden></div>
      </div>
      <div class="cx-nav">${go(i, '← Précédent', 'btn ghost')}${go(i + 2, i + 1 < n ? 'Notion suivante →' : 'Voir la synthèse →', 'btn primary cx-next')}</div>
      <p class="cx-hint muted small">Lis la notion, puis applique-la. Une erreur n’est pas grave : l’explication s’affiche, et un autre exemple te permet de t’entraîner.</p>
    </div>`; }).join('')}
    <div class="cx-panel cx-syn" data-cx-step="${last}" hidden>
      <p class="cx-k">Synthèse · <span data-cx-sum>chapitre terminé</span></p>
      <h2 class="cx-h" tabindex="-1">Ce qu’il faut retenir</h2>
      ${x.key ? `<div class="pre-key"><p class="pre-label">À retenir</p>${x.key}</div>` : ''}
      <p class="cx-fin"><span class="pre-label">Ce qui a changé</span>${ex.fin}</p>
      ${pc ? `<aside class="pre-hook cx-hook" aria-label="Ta fleur"><div class="pre-hook-art">${pc.svg}</div><p><span class="pre-label">Ta fleur · pièce ${pc.n} sur ${pc.total} · ${escF(pc.nom)}</span>${escF(pc.idee)}${pc.n === pc.total ? ' <b>La fleur est complète : tu sais la lire.</b>' : ''}<span class="pre-hook-rap">${escF(pc.rapport)}</span>${x.links ? `<span class="pre-hook-rap">${x.links}</span>` : ''}</p></aside>` : ''}
      <div class="cx-rassure"><p class="pre-label">Ce que cela ne remet pas en cause</p><p>${a.rassure}</p></div>
      <details class="cx-vous"><summary>Et toi ?</summary><p>${escF(a.question)}</p><p class="muted small">Rien à écrire, rien n’est enregistré.</p></details>
      ${id === 'illusions' ? MI_CHEMIN : ''}
      <p class="pre-pause">Tu peux t’arrêter ici : ta progression reste dans ce navigateur. Pour changer d’appareil, « Enregistrer ma progression » télécharge un petit fichier.</p>
      <div class="cx-nav">${go(last - 1, '← Précédent', 'btn ghost')}${x.next ? `<a class="btn primary" href="${x.next[0]}">${escF(x.next[1])} →</a>` : ''}</div>
    </div>
  </section>`;
}
/** Le test final, une question à la fois. */
export function quizHTML() {
  const n = QUIZ.length;
  return `<section class="pre-quiz" id="ch-quiz" data-quiz aria-labelledby="ch-quiz-t">
    <h2 id="ch-quiz-t" data-sub="Le test final">Le test final : qu’en as-tu retenu ?</h2>
    <p class="pre-quiz-lead">${n} questions sur les idées fortes des huit chapitres. Si tu te trompes, l’explication s’affiche et tu peux réessayer. <b>Rien n’est noté</b> : c’est pour toi. Le terminer te donne ton diplôme, qui ouvre le test.</p>
    <div class="pre-quiz-box">
      <div class="pre-quiz-top"><p class="pre-quiz-count" aria-live="polite"><b data-quiz-ok>0</b> sur ${n}</p><i class="pre-quiz-bar" aria-hidden="true"><b style="width:0%"></b></i></div>
      <div class="pre-quiz-qs">
        ${QUIZ.map((q, i) => `<div class="pre-quiz-item" data-q="${i}"${i ? ' hidden' : ''}>
          <p class="pre-quiz-q"><span class="pre-label">Question ${i + 1} sur ${n} · ${escF(q[4])}</span>${escF(q[0])}</p>
          <div class="pre-exo-ans" role="group" aria-label="Réponses de la question ${i + 1}">${q[1].map((a, j) => `<button type="button" data-qa="${j}"><b>${lettre(j)}</b><span>${escF(a)}</span></button>`).join('')}</div>
          <p class="pre-exo-fb" aria-live="polite" hidden></p>
          <button type="button" class="btn primary pre-quiz-next" hidden>${i + 1 < n ? 'Question suivante' : 'Voir mon résultat'}</button>
        </div>`).join('')}
        <div class="pre-quiz-end" hidden tabindex="-1">
          <p class="pre-label">Test terminé</p>
          <p><b>Tu as parcouru l’essentiel du guide.</b> <span data-quiz-score></span></p>
          <p>Tu as de quoi répondre au test, et de quoi lire ta fleur comme une piste à tester, pas comme un verdict.</p>
          <div class="actions"><a class="btn primary" href="#ch-diplome" data-anchor="ch-diplome">Voir mon diplôme ↓</a><button type="button" class="btn pre-quiz-again">Recommencer le test</button></div>
        </div>
      </div>
    </div>
  </section>`;
}

/**
 * Branche les chapitres pas à pas et le test final présents dans `root` (l'état des situations ne vit que pendant la
 * visite ; « chapitre terminé » et « test final terminé » sont gardés par app/parcours.js, via les rappels).
 * Chaque réponse et chaque étape sont confiées à cb.keep (gardées dans le navigateur) ; cb.saved les rend au retour,
 * et on les rejoue sans bouger la page : on retrouve le chapitre et le test final où on les avait laissés.
 * @param {{onStep?: (k: number, total: number) => void, onDone?: (id: string) => void, onQuiz?: (premier: number) => void,
 *   saved?: (id: string) => ({ev: Array<Array<string|number>>, step?: number} | null), keep?: (id: string, x: {ev: Array<Array<string|number>>, step: number}) => void,
 *   quizSaved?: () => ({ev: Array<Array<string|number>>} | null), quizKeep?: (x: {ev: Array<Array<string|number>>} | null) => void}} cb
 */
export function wireFormation(root = document, cb = {}) {
  wireSchemas(root);
  root.querySelectorAll('.cx').forEach((box) => {
    const ex = EXERCICES[box.dataset.cx];
    if (!ex || box.dataset.wired) return;
    box.dataset.wired = '1';
    const n = ex.sits.length, ok = new Set(), first = new Set(), tried = new Set();
    const already = box.classList.contains('is-done');
    const panels = [...box.querySelectorAll('.cx-panel')], tabs = [...box.querySelectorAll('.cx-tabs button')];
    // Comme dans la chrysalide : on ne va à une étape que si les situations d'avant sont réussies (ou le chapitre déjà fini).
    const canGo = (k) => already || k <= 1 || Array.from({ length: k - 1 }, (_, i) => i).every((i) => ok.has(i));
    let cur = 0, replay = false;
    const ev = [];
    const keep = () => { if (!replay) cb.keep?.(box.dataset.cx, { ev: ev.slice(), step: cur }); };
    const focusOn = (el) => { if (!replay) el?.focus({ preventScroll: true }); };
    const count = () => {
      box.querySelector('[data-cx-ok]').textContent = String(ok.size);
      box.querySelector('.cx-count').lastChild.textContent = ` notion${ok.size > 1 ? 's' : ''} acquise${ok.size > 1 ? 's' : ''} sur ${n}`;
      box.querySelector('.cx-bar b').style.width = `${Math.round((100 * ok.size) / n)}%`;
      const sum = box.querySelector('[data-cx-sum]');
      if (sum) sum.textContent = first.size === n ? `${n} notions appliquées du premier coup` : `chapitre terminé · ${first.size} sur ${n} du premier coup`;
      tabs.forEach((t, k) => {
        t.classList.toggle('done', ok.has(k - 1) || (k === panels.length - 1 && (ok.size === n || already)));
        t.disabled = !canGo(k);
      });
      panels.forEach((p) => { const nx = p.querySelector('.cx-next'); if (nx) { const i = Number(p.dataset.sit); nx.disabled = !ok.has(i) && !already; nx.classList.toggle('ready', ok.has(i) || already); } });
    };
    const show = (k, focus = true) => {
      if (!canGo(k)) return;
      cur = k;
      keep();
      panels.forEach((p, i) => { p.hidden = i !== k; });
      tabs.forEach((t, i) => { if (i === k) t.setAttribute('aria-current', 'step'); else t.removeAttribute('aria-current'); });
      if (focus && !replay) {
        const top = box.getBoundingClientRect().top;
        if (top < 0 || top > window.innerHeight * 0.5) box.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        panels[k].querySelector('.cx-h, .cx-case')?.focus({ preventScroll: true });
      }
      if (k === panels.length - 1) cb.onDone?.(box.dataset.cx);
      cb.onStep?.(k, panels.length);
      box.dispatchEvent(new CustomEvent('cxstep', { detail: k }));
    };
    box.addEventListener('click', (e) => { const b = e.target.closest('[data-cx-go]'); if (b && box.contains(b) && !b.disabled) show(Number(b.dataset.cxGo)); });
    box.querySelectorAll('.cx-sit').forEach((li) => {
      const i = Number(li.dataset.sit);
      const [, , good, why] = ex.sits[i];
      const retry = LECONS[box.dataset.cx]?.[i]?.retry;
      const fb = li.querySelector('.pre-exo-fb'), rb = li.querySelector('.cx-retry-box');
      const acquire = () => {
        ok.add(i);
        if (!tried.has(i)) first.add(i);
        count();
        focusOn(li.querySelector('.cx-next'));
      };
      // Comme dans Papillon : une réponse par question ; après une erreur, l'explication puis un autre exemple.
      const renderRetry = () => {
        ev.push(['o', i]); keep();
        const [q, choices, g] = retry;
        rb.hidden = false;
        rb.innerHTML = `<p class="pre-label">Un autre exemple</p><p class="cx-case" tabindex="-1">${escF(q)}</p>
          <div class="pre-exo-ans" role="group" aria-label="Réponses de l’autre exemple">${choices.map((t, j) => `<button type="button" data-rans="${j}" aria-pressed="false"><b>${lettre(j)}</b><span>${escF(t)}</span></button>`).join('')}</div>
          <p class="pre-exo-fb" role="status" hidden></p>`;
        const rfb = rb.querySelector('.pre-exo-fb');
        rb.querySelectorAll('button[data-rans]').forEach((b) => b.addEventListener('click', () => {
          if (ok.has(i)) return;
          ev.push(['r', i, Number(b.dataset.rans)]);
          const right = Number(b.dataset.rans) === g;
          b.setAttribute('aria-pressed', 'true');
          rb.querySelectorAll('button[data-rans]').forEach((x) => { x.disabled = true; });
          b.classList.add(right ? 'is-good' : 'is-bad');
          rfb.hidden = false;
          if (right) { rfb.innerHTML = '<b>Exact.</b> Tu as appliqué la notion à un autre exemple : elle est acquise.'; acquire(); keep(); return; }
          keep();
          rfb.innerHTML = '<b>Pas encore.</b> Relis « Ce qu’il faut savoir » plus haut, puis réessaie. <button type="button" class="btn small cx-again">Réessayer</button>';
          rfb.querySelector('.cx-again').addEventListener('click', () => { renderRetry(); rb.querySelector('button[data-rans]')?.focus(); });
        }));
        focusOn(rb.querySelector('.cx-case'));
      };
      li.querySelectorAll('button[data-ans]').forEach((b) => b.addEventListener('click', () => {
        if (ok.has(i) || tried.has(i)) return;
        const j = Number(b.dataset.ans);
        ev.push(['a', i, j]);
        b.setAttribute('aria-pressed', 'true');
        li.querySelectorAll('button[data-ans]').forEach((x) => { x.disabled = true; });
        fb.hidden = false;
        if (j === good) {
          b.classList.add('is-good');
          fb.innerHTML = `<b>Exact.</b> ${escF(why)}`;
          acquire();
        } else {
          tried.add(i);
          b.classList.add('is-bad');
          li.querySelector(`button[data-ans="${good}"]`)?.classList.add('is-good');
          fb.innerHTML = `<b>Pas tout à fait.</b> La réponse la plus juste est en vert. ${escF(why)}${retry ? ' <button type="button" class="btn small cx-other">Appliquer à un autre exemple</button>' : ''}`;
          fb.querySelector('.cx-other')?.addEventListener('click', (e) => { e.currentTarget.disabled = true; renderRetry(); });
          if (!retry) acquire();
        }
        keep();
      }));
    });
    box.cxShow = show;
    count();
    // Retour sur un chapitre commencé : on rejoue les réponses gardées, puis on rouvre l'étape où l'on était.
    const saved = cb.saved?.(box.dataset.cx);
    if (saved?.ev?.length || saved?.step) {
      replay = true;
      try {
        saved.ev.forEach(([t, i, j]) => {
          const li = box.querySelector(`.cx-sit[data-sit="${i}"]`);
          if (!li) return;
          if (t === 'a') li.querySelector(`button[data-ans="${j}"]`)?.click();
          else if (t === 'o') (li.querySelector('.cx-again') || li.querySelector('.cx-other'))?.click();
          else if (t === 'r') li.querySelector(`button[data-rans="${j}"]`)?.click();
        });
        let k = Math.min(Math.max(saved.step || 0, 0), panels.length - 1);
        while (k > 0 && !canGo(k)) k -= 1;
        if (k) show(k, false);
      } finally { replay = false; }
      box.dataset.resumed = '1';
    }
  });
  wireQuiz(root, cb);
}

function wireQuiz(root, cb) {
  const onQuiz = cb.onQuiz;
  const box = root.querySelector('[data-quiz]');
  if (!box || box.dataset.wired) return;
  box.dataset.wired = '1';
  const n = QUIZ.length;
  let ok = 0, first = 0;
  const count = box.querySelector('[data-quiz-ok]');
  const bar = box.querySelector('.pre-quiz-bar b');
  const items = [...box.querySelectorAll('.pre-quiz-item')];
  const end = box.querySelector('.pre-quiz-end');
  const tries = new Map();
  let replay = false;
  const ev = [];
  const keep = () => { if (!replay) cb.quizKeep?.({ ev: ev.slice() }); };
  const progress = () => { count.textContent = ok; bar.style.width = `${Math.round((ok / n) * 100)}%`; };
  items.forEach((it) => {
    const i = Number(it.dataset.q);
    const [, , good, why] = QUIZ[i];
    const fb = it.querySelector('.pre-exo-fb');
    const next = it.querySelector('.pre-quiz-next');
    it.querySelectorAll('button[data-qa]').forEach((b) => b.addEventListener('click', () => {
      if (it.dataset.done) return;
      const j = Number(b.dataset.qa);
      ev.push(['a', i, j]);
      tries.set(i, (tries.get(i) || 0) + 1);
      if (j === good) {
        it.dataset.done = '1';
        b.classList.add('is-good');
        it.querySelectorAll('button[data-qa]').forEach((x) => { x.disabled = true; });
        if (tries.get(i) === 1) first += 1;
        ok += 1;
        progress();
        fb.innerHTML = `<b>Oui.</b> ${escF(why)}`;
        next.hidden = false;
        if (!replay) next.focus({ preventScroll: true });
      } else {
        b.classList.add('is-bad');
        b.disabled = true;
        fb.innerHTML = `<b>Pas tout à fait.</b> ${escF(why)} Essaie une autre réponse.`;
      }
      fb.hidden = false;
      keep();
    }));
    next.addEventListener('click', () => {
      it.hidden = true;
      ev.push(['n', i]); keep();
      if (i + 1 < n) { items[i + 1].hidden = false; if (!replay) items[i + 1].querySelector('button[data-qa]')?.focus({ preventScroll: true }); return; }
      box.querySelector('[data-quiz-score]').textContent = `${first} bonne${first > 1 ? 's' : ''} réponse${first > 1 ? 's' : ''} sur ${n} du premier coup.`;
      end.hidden = false;
      onQuiz?.(first);
      if (!replay) end.focus({ preventScroll: true });
    });
  });
  box.querySelector('.pre-quiz-again').addEventListener('click', () => {
    ok = 0; first = 0; tries.clear(); ev.length = 0; cb.quizKeep?.(null);
    items.forEach((it, k) => {
      delete it.dataset.done;
      it.hidden = k > 0;
      it.querySelectorAll('button[data-qa]').forEach((x) => { x.disabled = false; x.classList.remove('is-good', 'is-bad'); });
      it.querySelector('.pre-exo-fb').hidden = true;
      it.querySelector('.pre-quiz-next').hidden = true;
    });
    end.hidden = true;
    progress();
    items[0].querySelector('button[data-qa]')?.focus({ preventScroll: true });
  });
  progress();
  // Retour sur le test final commencé : on rejoue les réponses gardées.
  const saved = cb.quizSaved?.();
  if (saved?.ev?.length) {
    replay = true;
    try {
      saved.ev.forEach(([t, i, j]) => {
        const it = items[i];
        if (!it || it.hidden) return;
        if (t === 'a') it.querySelector(`button[data-qa="${j}"]:not(:disabled)`)?.click();
        else if (t === 'n' && !it.querySelector('.pre-quiz-next').hidden) it.querySelector('.pre-quiz-next').click();
      });
    } finally { replay = false; }
    box.dataset.resumed = '1';
  }
}
