// Leçons de Comprendre (retour de David, 1er décembre 2026 : « on apprend rien, on n'est pas accompagné »).
// Sur le modèle de la chrysalide de Papillon (PNP06/Psytest, app/chrysalide-data.js) : chaque étape d'un chapitre
// enseigne d'abord une notion (l'idée reçue, ce qu'il faut savoir, un exemple concret, « pour aller plus loin »), puis
// seulement la fait appliquer à une situation (EXERCICES dans app/formation.js). En cas d'erreur, l'explication
// s'affiche et une autre situation (retry) permet d'appliquer la même notion, comme « Appliquer à un autre exemple »
// dans Papillon. Tout le fond vient de docs/01 à docs/08.
// Chaque leçon : nom (onglet), titre (question du chapitre), recu (idée reçue), key [idée forte, explication HTML],
// exemple (HTML), plus [titre, HTML] ou null, retry [situation, réponses, index de la bonne].

export const LECONS = {
 "definir": [
  {
   "nom": "Plaisir et satisfaction",
   "titre": "Se sentir bien et être satisfait de sa vie, est-ce la même chose ?",
   "recu": "« Être heureux, c’est se sentir bien. »",
   "key": [
    "Le plaisir est un moment. La satisfaction de vie est un jugement.",
    "Les chercheurs décrivent le bien-être avec trois mesures liées mais distinctes (Diener) : la <b>satisfaction de vie</b> (« ma vie correspond-elle à ce que j’attends ? »), des <b>émotions agréables</b> fréquentes, et des <b>émotions désagréables</b> limitées. On peut avoir l’une sans l’autre."
   ],
   "exemple": "Une soirée au restaurant laisse un bon souvenir : c’est du plaisir. Se demander, un dimanche soir, si sa vie va dans la bonne direction : c’est la satisfaction de vie. Une personne peut rire souvent et juger sa vie décevante ; une autre peut traverser une période dure et juger sa vie pleine de sens.",
   "plus": [
    "Deux traditions",
    "Ryan et Deci distinguent la tradition <b>hédonique</b> (plaisir, satisfaction, émotions agréables) et la tradition <b>eudémonique</b> (bien fonctionner : autonomie, progrès, sens). Le guide garde les deux."
   ],
   "retry": [
    "Léo juge sa vie réussie, mais il a peu de moments de franche gaieté. Qu’est-ce que cela montre ?",
    [
     "Que satisfaction et émotions agréables peuvent diverger.",
     "Que sa satisfaction est forcément une illusion qu’il se raconte.",
     "Qu’il ne pourra jamais être heureux, faute de gaieté."
    ],
    0
   ]
  },
  {
   "nom": "Deux curseurs",
   "titre": "Ne pas être malade, est-ce aller bien ?",
   "recu": "« Je n’ai pas de dépression, donc je vais bien. »",
   "key": [
    "L’absence de trouble ne garantit pas la santé mentale.",
    "Le sociologue Corey Keyes décrit <b>deux curseurs séparés</b>. Le premier : y a-t-il un trouble psychique ? Le second : la santé mentale positive, c’est-à-dire l’énergie, le sens, les liens, le sentiment d’avancer. Sans trouble, on peut « languir » : peu d’élan, peu de sens, peu de lien. À l’inverse, une personne avec un trouble stabilisé peut avoir une vie riche."
   ],
   "exemple": "L’OMS va dans le même sens : la santé mentale, c’est aussi pouvoir faire face au stress, apprendre, travailler et contribuer à sa communauté. Un bilan médical normal ne dit donc pas tout de la façon dont on va.",
   "plus": [
    "Pourquoi c’est utile",
    "Ce n’est pas un diagnostic. C’est une raison de regarder ce qui manque, même quand « rien ne va mal ». Le questionnaire fait exactement cela, domaine par domaine."
   ],
   "retry": [
    "Nora suit un traitement pour un trouble anxieux, aujourd’hui stabilisé. Elle a des amis proches et un travail qui a du sens. Que dire de sa santé mentale ?",
    [
     "Elle ne peut pas aller bien tant qu’elle a un trouble.",
     "Elle peut être bonne, malgré son trouble.",
     "Son traitement montre qu’elle languit."
    ],
    1
   ]
  },
  {
   "nom": "Plusieurs indicateurs",
   "titre": "Peut-on résumer son bonheur en une seule note ?",
   "recu": "« Il suffit de noter son humeur. »",
   "key": [
    "Le bonheur a plusieurs dimensions, qui ne bougent pas ensemble.",
    "Le guide en retient cinq : les <b>émotions</b>, le <b>jugement</b> sur sa vie, le <b>fonctionnement</b> (agir avec autonomie, compétence et lien), le <b>sens</b>, et la présence ou non d’une <b>souffrance</b>. La théorie de l’autodétermination ajoute trois besoins de base, présents dans de nombreux pays : autonomie, compétence, relation."
   ],
   "exemple": "Comme un tableau de bord : la vitesse ne dit rien du niveau d’huile. Une bonne humeur peut cacher un sommeil qui se dégrade ; une humeur moyenne peut accompagner une vie qui avance. D’où une dizaine d’indicateurs suivis en parallèle : humeur, satisfaction, relations, sommeil, activité, autonomie, progrès, sens, stress matériel.",
   "plus": [
    "Les autres modèles",
    "PERMA (Seligman) : émotions positives, engagement, relations, sens, accomplissement. Ryff : six dimensions, dont l’acceptation de soi. VanderWeele : le « flourishing », qui inclut santé et stabilité matérielle. Ce sont des grilles utiles, pas des lois."
   ],
   "retry": [
    "Un ami vous dit : « Mon humeur est bonne, donc tout va bien. » Pourtant, il dort mal depuis des semaines. Que lui répondre ?",
    [
     "Il a raison : une bonne humeur résume tout le reste.",
     "Le sommeil n’a aucun lien démontré avec le bien-être.",
     "L’humeur ne dit pas tout : le sommeil compte aussi."
    ],
    2
   ]
  }
 ],
 "neuroscience": [
  {
   "nom": "Vouloir et aimer",
   "titre": "Que fait vraiment la dopamine ?",
   "recu": "« La dopamine, c’est l’hormone du bonheur. »",
   "key": [
    "La dopamine sert à vouloir et à apprendre, plus qu’à aimer.",
    "Elle signale qu’une récompense est attendue, pousse à la chercher, et aide à apprendre ce qui y mène. Les chercheurs distinguent <b>vouloir</b> (wanting) et <b>aimer</b> (liking) : on peut vouloir très fort une chose sans l’apprécier davantage. Le plaisir ressenti passe plutôt par d’autres systèmes, comme les opioïdes produits par le cerveau."
   ],
   "exemple": "Vous rouvrez une application de vidéos courtes « juste une minute ». L’envie est forte. Vingt minutes plus tard, vous n’êtes ni plus détendu ni plus satisfait. C’est la signature du « vouloir » sans « aimer ».",
   "plus": [
    "Ce qu’on peut en faire",
    "Pour une activité, notez séparément le plaisir sur le moment, la satisfaction une heure après, et ce qu’elle coûte en sommeil ou en temps avec les autres. Celles qui donnent plus d’envie que de satisfaction sont les premières à réduire."
   ],
   "retry": [
    "Sami a toujours envie de vérifier ses messages, mais dit que cela ne lui fait plus vraiment plaisir. Qu’est-ce qui l’explique ?",
    [
     "Il manque de dopamine, il faudrait en augmenter le niveau.",
     "L’envie peut rester forte quand le plaisir baisse.",
     "C’est le signe qu’il est heureux, puisqu’il y revient."
    ],
    1
   ]
  },
  {
   "nom": "Sérotonine",
   "titre": "La dépression, est-ce un manque de sérotonine ?",
   "recu": "« Déprimé, c’est manquer de sérotonine. »",
   "key": [
    "La sérotonine module beaucoup de choses. Ce n’est pas une jauge du bonheur.",
    "Elle intervient dans l’humeur, l’impulsivité, la souplesse de pensée, la réaction à ce qui est désagréable. Une grande revue (Moncrieff et al., 2022) ne soutient pas l’idée simple « dépression = manque de sérotonine ». Mais attention à la conclusion inverse : cela ne dit pas que les traitements sont inutiles. Leur mode d’action est simplement plus complexe que « remplir un réservoir »."
   ],
   "exemple": "Le paracétamol fait baisser la fièvre. Personne n’en conclut que la fièvre venait d’un manque de paracétamol. De même, savoir comment agit un traitement ne dit pas, à lui seul, d’où vient le trouble.",
   "plus": [
    "Et l’ocytocine ?",
    "Même prudence pour « l’hormone de l’amour » : l’ocytocine joue sur l’attachement et la confiance, mais ses effets dépendent beaucoup du contexte. Elle peut aussi renforcer la préférence pour son propre groupe."
   ],
   "retry": [
    "Une amie lit qu’une théorie sur le cerveau a été remise en cause. Elle veut arrêter seule son traitement. Que lui dire ?",
    [
     "Elle a raison : si la théorie tombe, le traitement ne sert plus à rien, elle peut l’arrêter dès demain.",
     "Elle devrait doubler la dose pour compenser.",
     "Une théorie peut tomber sans que le traitement soit inefficace : on en parle d’abord à son médecin."
    ],
    2
   ]
  },
  {
   "nom": "Changer son cerveau",
   "titre": "Peut-on reprogrammer son cerveau ?",
   "recu": "« Trois jours suffisent pour reprogrammer son cerveau. »",
   "key": [
    "Le cerveau change toute la vie, mais lentement, par la répétition.",
    "C’est la <b>neuroplasticité</b> : l’apprentissage, l’exercice, le sommeil, une thérapie ou la méditation modifient les circuits. Le stress chronique aussi, dans l’autre sens. Les changements utiles au bien-être demandent de la répétition, un contexte qui les soutient, et du temps. Il n’existe pas non plus de « centre du bonheur » : le bien-être engage des réseaux répartis dans tout le cerveau."
   ],
   "exemple": "Apprendre une langue : quelques jours d’immersion donnent un élan, mais c’est la pratique régulière pendant des mois qui installe le changement. Une marche de 15 minutes chaque jour pendant deux mois change plus de choses qu’un stage intensif d’un week-end.",
   "plus": [
    "Ce que l’imagerie permet de dire",
    "Beaucoup d’études d’imagerie montrent des associations entre bien-être et certains réseaux. Elles ne suffisent pas à en tirer des recettes individuelles. La neuroscience soutient surtout une approche par le corps, le stress, les relations et l’environnement."
   ],
   "retry": [
    "Une publicité promet « un nouveau cerveau en 7 jours » grâce à un programme intensif. Qu’en retenir ?",
    [
     "Un changement durable demande des semaines de répétition.",
     "C’est sérieux, à condition que le programme soit assez intensif.",
     "C’est impossible : le cerveau adulte ne change plus du tout."
    ],
    0
   ]
  }
 ],
 "determinants": [
  {
   "nom": "Qualité des liens",
   "titre": "Dans les relations, qu’est-ce qui compte : le nombre ou la qualité ?",
   "recu": "« J’ai plein de contacts, je suis bien entouré. »",
   "key": [
    "Quelques liens fiables protègent plus que beaucoup de contacts.",
    "Les relations proches arrivent en tête des déterminants du bonheur. Ce qui protège, c’est une relation <b>disponible, fiable, sûre et réciproque</b> : quelqu’un à qui parler franchement, qui sera là dans les moments difficiles. La solitude, elle, pèse lourd sur la santé, et elle peut se cacher derrière beaucoup d’échanges en ligne."
   ],
   "exemple": "Deux personnes : l’une a 500 abonnés et personne à appeler un soir de mauvaise nouvelle ; l’autre a trois amis proches qu’elle voit chaque mois. La seconde est mieux protégée. Repère du guide : deux à trois contacts par semaine où il y a un vrai échange.",
   "plus": [
    "Et le couple ?",
    "Le mariage n’est pas un levier en soi : c’est la qualité de la relation qui compte. Une relation soutenante protège ; une relation très conflictuelle est un facteur de risque."
   ],
   "retry": [
    "Yann voit peu de monde, mais il a deux amis fidèles qu’il appelle chaque semaine. Que dit le chapitre ?",
    [
     "Il est isolé : deux amis, c’est beaucoup trop peu pour être protégé.",
     "Il doit d’abord multiplier ses contacts, en ligne comme ailleurs.",
     "Il a une vraie protection : des liens fiables et réguliers."
    ],
    2
   ]
  },
  {
   "nom": "L’argent",
   "titre": "Jusqu’où l’argent rend-il plus heureux ?",
   "recu": "« Avec plus d’argent, tout irait mieux. » Ou : « L’argent ne compte pas. »",
   "key": [
    "L’argent réduit fortement le malheur jusqu’à la sécurité. Au-delà, son effet s’affaiblit.",
    "Quand il manque, l’argent pèse lourd : dette, logement, soins, peur de l’imprévu. En gagner davantage réduit alors fortement le stress. Une fois la sécurité atteinte, le bien-être peut encore augmenter avec le revenu, mais <b>beaucoup plus lentement</b>, et l’argent compte alors moins que les relations, la santé, le sommeil et un travail soutenable."
   ],
   "exemple": "Passer de 1 200 € à 1 800 € par mois peut changer le quotidien : payer le loyer sans angoisse, réparer la voiture. Passer de 6 000 € à 6 600 € change beaucoup moins de choses, d’autant qu’on s’y habitue vite et qu’on se compare à d’autres.",
   "plus": [
    "Ce que disent les études",
    "Des travaux récents (Killingsworth, Kahneman et Mellers, 2023) montrent que le bien-être continue souvent d’augmenter avec le revenu, mais de plus en plus lentement. Les rendements diminuent sans toujours devenir nuls."
   ],
   "retry": [
    "Malik a des dettes et redoute chaque fin de mois. Pour lui, gagner un peu plus :",
    [
     "pourrait réduire nettement son stress.",
     "ne changerait rien : l’argent ne fait pas le bonheur.",
     "n’aurait d’effet que sur ses loisirs."
    ],
    0
   ]
  },
  {
   "nom": "Le sommeil",
   "titre": "Quand on dort mal, par quoi commencer ?",
   "recu": "« Je vais d’abord penser positif. »",
   "key": [
    "Le sommeil est l’un des leviers les mieux démontrés.",
    "Une méta-analyse de 65 essais randomisés (8 608 personnes) montre qu’améliorer le sommeil améliore la santé mentale : moins de dépression, d’anxiété et de stress. Les exercices de gratitude ont un effet réel mais <b>modeste</b> : utiles en complément, ils ne compensent pas une insomnie, une dette ou un conflit qui dure."
   ],
   "exemple": "Quand on dort six heures, mal, depuis des mois, on est plus irritable, on réagit plus fort aux contrariétés, on a moins envie de bouger ou de voir du monde. Stabiliser l’heure du réveil agit sur tout cela à la fois ; un carnet de gratitude agit surtout sur l’attention.",
   "plus": [
    "Les facteurs les plus lourds",
    "Le chapitre classe en « très forte importance » : relations proches, solitude, santé, sommeil, activité physique, autonomie-compétence-relation, emploi, sécurité financière, personnalité, sens. Ils sont rarement spectaculaires."
   ],
   "retry": [
    "Thomas est épuisé, dort mal, et pense commencer par un programme de développement personnel. Que lui suggérer en premier ?",
    [
     "Le programme, à condition d’être vraiment motivé.",
     "S’occuper d’abord de son sommeil.",
     "Rien : la fatigue finira bien par passer seule."
    ],
    1
   ]
  }
 ],
 "illusions": [
  {
   "nom": "S’habituer",
   "titre": "Pourquoi les grands changements rendent-ils moins heureux que prévu ?",
   "recu": "« Avec ce poste, je serai enfin heureux. »",
   "key": [
    "On s’habitue aux gains, et on prédit mal ce que l’on ressentira.",
    "C’est l’<b>adaptation hédonique</b> : après un changement, on revient en partie à son niveau habituel. Le <b>biais de projection</b> s’y ajoute : on imagine le futur à partir de ce qu’on ressent aujourd’hui, en oubliant le quotidien. On surestime donc l’effet d’un salaire ou d’une maison, et on sous-estime ce qui revient chaque jour, comme un long trajet."
   ],
   "exemple": "Une nouvelle voiture réjouit les premières semaines, puis devient « la voiture ». Un trajet de 1 h 30, lui, revient deux fois par jour, cinq jours par semaine. La question qui protège, avant de décider : « À quoi ressemblera une semaine ordinaire ? »",
   "plus": [
    "L’adaptation n’est pas totale",
    "La méta-analyse de Luhmann montre que les événements n’ont pas tous la même courbe : chômage, veuvage ou handicap laissent souvent une trace plus durable que les gains."
   ],
   "retry": [
    "Inès hésite à acheter une maison plus grande, loin de ses amis. Quelle question l’aide le plus ?",
    [
     "« À quoi ressemblera une semaine ordinaire là-bas ? »",
     "« Que ressentirai-je le jour de la remise des clés ? »",
     "« Qu’en penseront mes collègues ? »"
    ],
    0
   ]
  },
  {
   "nom": "Se comparer",
   "titre": "Pourquoi une vie correcte peut-elle sembler terne ?",
   "recu": "« Les autres ont l’air tellement plus heureux. »",
   "key": [
    "Se comparer vers le haut transforme une situation correcte en insatisfaction.",
    "On juge sa vie par rapport aux autres, surtout à ceux qui semblent mieux lotis. Les réseaux sociaux montrent les meilleurs moments des autres, jamais leurs mardis ordinaires. Ce qui aide : réduire l’exposition, revenir à des repères absolus (sommeil, santé, relations), garder des relations qui ne sont pas une compétition."
   ],
   "exemple": "Votre semaine a été correcte : du travail, un dîner entre amis, une nuit courte. En dix minutes de défilement, vous voyez trois voyages, une promotion et un mariage. Rien n’a changé dans votre vie, mais votre jugement sur elle a baissé.",
   "plus": [
    "La peur de manquer",
    "Cousine de la comparaison, la peur de manquer (FoMO) pousse à vérifier sans cesse. Elle est associée à une satisfaction plus faible. Couper les notifications et prévoir de vraies sorties aident."
   ],
   "retry": [
    "Après une soirée sur Instagram, Lina trouve son appartement trop petit, alors qu’elle l’aimait la veille. Quel mécanisme ?",
    [
     "L’illusion de contrôle.",
     "La comparaison sociale.",
     "L’adaptation hédonique."
    ],
    1
   ]
  },
  {
   "nom": "Contrôle",
   "titre": "Peut-on tout prévoir ?",
   "recu": "« Si ça a raté, c’est que je n’ai pas assez prévu. »",
   "key": [
    "On surestime son influence sur ce qui dépend en partie du hasard.",
    "C’est l’<b>illusion de contrôle</b> (Langer, 1975). Elle pousse à se reprocher ce qu’on ne pouvait pas empêcher, et à se rassurer à tort face à certains risques. L’antidote : séparer ce que je <b>contrôle</b>, ce que j’<b>influence</b> et ce que je <b>subis</b>, puis agir sur le levier réel."
   ],
   "exemple": "Vous organisez un pique-nique. Vous contrôlez le lieu et l’heure. Vous influencez qui vient. Vous subissez la météo. S’il pleut, ce n’est pas un échec de préparation : c’est la part que personne ne contrôlait.",
   "plus": [
    "Les autres illusions du chapitre",
    "L’illusion du succès (croire que la réussite rendra heureux quel qu’en soit le coût), l’illusion romantique (croire qu’un partenaire résoudra tout), le matérialisme. Toutes surestiment un changement visible et sous-estiment le quotidien."
   ],
   "retry": [
    "Le vol de Marie est annulé par une grève. Elle se dit : « J’aurais dû choisir une autre date. » Que lui répondre ?",
    [
     "Elle a raison : en cherchant bien, tout était prévisible.",
     "Elle devrait désormais éviter de voyager, pour ne plus subir cela.",
     "La grève ne dépendait pas d’elle : elle peut agir sur la suite."
    ],
    2
   ]
  }
 ],
 "philosophies": [
  {
   "nom": "Épicure",
   "titre": "Que proposait vraiment Épicure ?",
   "recu": "« Épicure, c’est profiter de tous les plaisirs. »",
   "key": [
    "Pour Épicure, le bonheur vient de désirs modérés et d’amitiés fiables.",
    "Il distinguait les désirs <b>naturels et nécessaires</b> (dormir, manger, être en sécurité, avoir des amis), les désirs <b>naturels mais non nécessaires</b> (le confort, les mets fins), et les désirs <b>vains</b> (le statut, une reconnaissance sans fin). Les données actuelles vont dans son sens : on s’habitue vite aux biens, le matérialisme est associé à un bien-être plus faible, l’amitié protège."
   ],
   "exemple": "Plutôt qu’un dîner gastronomique par mois payé à crédit, un repas simple chaque semaine avec des amis proches : moins de dépense, moins d’habituation, plus de lien.",
   "plus": [
    "Sa limite",
    "Viser seulement l’absence de trouble peut rendre la vie trop défensive. Les modèles actuels ajoutent l’engagement, la compétence et le sens."
   ],
   "retry": [
    "Une personne réduit ses achats impulsifs et consacre ce budget à des moments avec ses proches. Que dirait le chapitre ?",
    [
     "C’est contredit : seul le confort matériel compte vraiment.",
     "C’est cohérent avec Épicure et avec les données.",
     "Aucune donnée ne permet de dire quoi que ce soit là-dessus."
    ],
    1
   ]
  },
  {
   "nom": "Les stoïciens",
   "titre": "Que garder des stoïciens ?",
   "recu": "« Il suffit de ne pas se laisser atteindre. »",
   "key": [
    "Distinguer ce qui dépend de nous est utile. Étouffer ses émotions ne l’est pas.",
    "Sénèque et Marc Aurèle séparent ce qui dépend de nous (nos jugements, nos actions) de ce qui n’en dépend pas. Les thérapies cognitives confirment que l’interprétation change l’émotion. Mais une maîtrise rigide peut tourner à l’évitement ou à la <b>suppression des émotions</b>, qui ont pourtant une fonction. Et certaines situations demandent de changer l’environnement, pas seulement son regard : violence, dette, insomnie, isolement."
   ],
   "exemple": "La méthode en cinq temps : 1. le fait (« mon chef a annulé la réunion ») ; 2. l’interprétation (« il ne me respecte pas ») ; 3. ce que je contrôle, influence ou subis ; 4. agir sur le levier réel (proposer une nouvelle date) ; 5. accepter l’incertitude qui reste.",
   "plus": [
    "Le bouddhisme, voisin",
    "Attention, impermanence, compassion : la recherche sur la pleine conscience montre moins de rumination chez certaines personnes. La méditation n’est cependant pas bénéfique pour tous, dans toutes les conditions."
   ],
   "retry": [
    "Après une rupture, Hugo se dit qu’un vrai stoïcien ne ressentirait rien, et cache sa tristesse à tous. Que dit le chapitre ?",
    [
     "Il applique parfaitement le stoïcisme, c’est exactement ce qu’il faut faire.",
     "Sa tristesse prouve qu’il a échoué à rester maître de lui-même.",
     "Nier ce qu’il ressent est un risque : mieux vaut agir sur ce qui dépend de lui."
    ],
    2
   ]
  },
  {
   "nom": "Le sens",
   "titre": "Le sens suffit-il pour traverser les épreuves ?",
   "recu": "« Avec un but, on peut tout supporter. »",
   "key": [
    "Le sens soutient l’effort, sans annuler la douleur.",
    "Viktor Frankl, psychiatre rescapé des camps, a décrit comment un sens peut aider à traverser l’adversité. Les études sur le but dans la vie confirment une <b>protection partielle</b> : plus de persévérance, un meilleur bien-être. Mais le sens ne neutralise ni un trouble, ni la précarité, ni le manque de sommeil : il ne remplace pas les conditions de base."
   ],
   "exemple": "Une infirmière tient, pendant une période très chargée, grâce au sens de son métier. Le sens l’aide à supporter l’effort. Mais s’il sert à justifier des mois sans sommeil ni repos, il devient un piège : le sens aussi a besoin de récupération.",
   "plus": [
    "Aristote, Schopenhauer, Nietzsche",
    "Aristote : la vie bonne est une activité qui développe ses capacités, avec d’autres. Schopenhauer : désir, satisfaction brève, ennui. Nietzsche : autonomie et création de valeurs. Chacun apporte une pièce ; aucun ne suffit seul."
   ],
   "retry": [
    "Un ami très engagé dans une association dit : « Ce projet a du sens, donc pas besoin de dormir ni de voir mes proches. » Que lui dire ?",
    [
     "Le sens aide à tenir, mais ne remplace ni le sommeil ni les liens.",
     "Il a raison : quand on a un sens, le reste devient secondaire et peut attendre.",
     "Le sens n’a aucun effet mesurable sur la façon dont on tient."
    ],
    0
   ]
  }
 ],
 "systeme": [
  {
   "nom": "Exposition chronique",
   "titre": "Pourquoi un petit souci permanent peut-il peser lourd ?",
   "recu": "« Tant que rien de grave n’arrive, ça va. »",
   "key": [
    "Risque = exposition × vulnérabilité × durée.",
    "Le chapitre propose de piloter son bien-être comme on gère des risques. Une exposition <b>faible mais chronique</b> (une dette, un conflit qui revient, de la comparaison chaque soir) peut peser plus qu’un choc intense mais bref, parce qu’elle entretient une vigilance permanente. Dans l’autre sens, une protection ne compte que si elle est disponible et fiable."
   ],
   "exemple": "Une dispute violente mais unique, réglée le lendemain, laisse peu de traces. Une tension sourde avec un collègue, tous les jours pendant un an, use le sommeil, l’humeur et l’envie de sortir.",
   "plus": [
    "Le tableau de bord",
    "Le guide sépare les expositions (solitude, dette, conflit, manque de sommeil), les protections (relations, santé, routines, sens), les signaux précoces (irritabilité, retrait, réveils nocturnes) et les indicateurs retardés (satisfaction de vie, santé)."
   ],
   "retry": [
    "Depuis six mois, Paul lit chaque soir au lit, pendant une demi-heure, des actualités qui l’inquiètent. « Rien de grave », dit-il. Comment le classer ?",
    [
     "Négligeable, puisque cela ne dure qu’une demi-heure.",
     "Une protection, puisqu’il s’informe sur le monde chaque soir.",
     "Une exposition chronique, qui compte par sa durée."
    ],
    2
   ]
  },
  {
   "nom": "Les boucles",
   "titre": "Pourquoi tout se dégrade-t-il en même temps ?",
   "recu": "« Il faut tout régler d’un coup. »",
   "key": [
    "Les domaines forment des boucles. En casser une vaut mieux que tout changer.",
    "Boucle négative fréquente : stress au travail, puis sommeil réduit, irritabilité, moins de sport, retrait, moins de soutien, et plus de stress. Elle se casse au <b>maillon le plus facile</b>. La boucle inverse existe : réveil stable, plus d’énergie, une marche, un meilleur sommeil, une meilleure humeur, des relations plus faciles, moins de stress."
   ],
   "exemple": "Vous ne pouvez pas changer de travail cette semaine. Mais vous pouvez fixer l’heure du réveil et marcher 15 minutes le matin. Deux maillons faciles, qui relancent la boucle positive.",
   "plus": [
    "Les signaux précoces",
    "Irritabilité, évitement, procrastination, réveils nocturnes, achats compulsifs, cynisme : ils apparaissent avant que la satisfaction de vie baisse. Les repérer tôt permet d’agir avant le rouge."
   ],
   "retry": [
    "Malo dort mal, ce qui le rend irritable, ce qui crée des disputes avec sa compagne, qui l’empêchent de dormir. Par où commencer ?",
    [
     "Par un maillon facile, comme le rythme de sommeil.",
     "Par une grande discussion de couple sur leur avenir commun.",
     "Attendre que tout s’arrange de lui-même, en même temps."
    ],
    0
   ]
  },
  {
   "nom": "Lire les signaux",
   "titre": "Comment choisir le premier levier ?",
   "recu": "« Je ne sais pas par où commencer. »",
   "key": [
    "Deux signaux ensemble désignent souvent le premier levier.",
    "Le chapitre donne une table de lecture. Humeur basse et sommeil bas : le <b>sommeil</b>. Humeur basse et relations basses : risque d’isolement, un <b>contact planifié</b>. Satisfaction basse et sens bas : clarifier ses <b>valeurs</b>. Stress haut et autonomie basse : négocier une <b>marge</b>. Finances dans le rouge : <b>budget</b> et conseil."
   ],
   "exemple": "Votre semaine montre « humeur 4 sur 10 » et « 2 nuits correctes sur 7 » : commencez par le sommeil. Heure de lever fixe, moins d’excitants le soir, et un avis médical si l’insomnie dure.",
   "plus": [
    "Ne pas tout maximiser",
    "Le but n’est pas d’avoir tout au vert. C’est d’éviter les états rouges qui durent, et d’agir d’abord sur ce qui dégrade plusieurs domaines à la fois."
   ],
   "retry": [
    "Léa se sent seule et a le moral bas depuis son déménagement. Quel levier en premier ?",
    [
     "Demander une augmentation de salaire à son employeur.",
     "Un contact planifié ou une activité sociale simple.",
     "Changer de téléphone pour rester connectée plus souvent."
    ],
    1
   ]
  }
 ],
 "plan-action": [
  {
   "nom": "Peu d’actions",
   "titre": "Combien d’actions lancer pour commencer ?",
   "recu": "« Lundi, je change tout. »",
   "key": [
    "Une à trois actions, à effet large et faible coût.",
    "Le chapitre retient les actions qui agissent sur plusieurs domaines, ont un niveau de preuve suffisant, coûtent peu et tiennent dans la durée. Le <b>niveau 1</b>, effet maximal pour effort minimal : marcher 10 à 20 minutes dehors, une heure de réveil régulière, contacter une personne fiable, couper les notifications inutiles."
   ],
   "exemple": "Une semaine 1 type : choisir une heure de réveil réaliste ; marcher dehors 10 minutes, 4 jours ; couper les notifications des réseaux ; écrire à une personne fiable ; noter son sommeil et son humeur. C’est tout.",
   "plus": [
    "Les trois niveaux",
    "Niveau 1 : effet maximal, effort minimal. Niveau 2 : habitudes structurantes (150 minutes d’activité par semaine, 3 à 5 relations proches entretenues). Niveau 3 : optimisation avancée (thérapie, changement de travail), une fois les bases stables."
   ],
   "retry": [
    "Emma veut commencer la salle de sport, le yoga, un cours d’anglais et un régime la même semaine. Que lui conseiller ?",
    [
     "Choisir une ou deux actions simples.",
     "Tout commencer tant qu’elle est motivée.",
     "Attendre janvier pour commencer."
    ],
    0
   ]
  },
  {
   "nom": "Niveau de preuve",
   "titre": "Comment reconnaître une action bien soutenue ?",
   "recu": "« Le plus sophistiqué est le plus efficace. »",
   "key": [
    "Les bases bien prouvées passent avant l’optimisation.",
    "Chaque action du guide porte un niveau de preuve : <b>A</b> (solide, plusieurs essais contrôlés), <b>B</b> (bon), <b>C</b> (plus fragile, surtout observationnel). Une heure de réveil régulière est en A ; couper les notifications en C. L’optimisation avancée (capteurs, protocoles pointus) vient après, quand les bases tiennent."
   ],
   "exemple": "Pour mieux dormir : se lever à la même heure, même le week-end (preuve A), prendre la lumière du matin, éviter la caféine l’après-midi. Un capteur peut aider à observer, mais il ne remplace pas un rythme stable.",
   "plus": [
    "Un niveau C n’est pas inutile",
    "C’est une piste plausible, à tester avec prudence, en regardant si elle aide vraiment."
   ],
   "retry": [
    "Pour son humeur, Sofia hésite entre une marche de 15 minutes chaque matin et un complément alimentaire à la mode. Que dit le chapitre ?",
    [
     "Le complément, plus récent et plus facile à prendre.",
     "La marche, mieux soutenue et peu coûteuse.",
     "Les deux se valent forcément, c’est une affaire de goût."
    ],
    1
   ]
  },
  {
   "nom": "Règles d’arrêt",
   "titre": "Quand faut-il revoir une action ?",
   "recu": "« Si je lâche, c’est que je manque de volonté. »",
   "key": [
    "Une action qui coûte plus qu’elle n’apporte se révise.",
    "Les règles d’arrêt du chapitre : revoir une action si elle <b>dégrade durablement le sommeil</b>, augmente les conflits, devient une <b>obligation rigide</b>, produit plus de <b>culpabilité</b> que de changement observable, aggrave la douleur ou la fatigue, ou prend la place de facteurs plus importants."
   ],
   "exemple": "Réduire la dose n’est pas abandonner. Passer de « courir 45 minutes à 6 h » à « marcher 20 minutes à midi » garde l’essentiel du bénéfice et retire le coût sur le sommeil.",
   "plus": [
    "Ce n’est pas un échec",
    "Une action qui ne prend pas est une information, pas une faute. On ajuste la dose, l’heure, ou on change d’action."
   ],
   "retry": [
    "Depuis qu’elle tient un carnet de gratitude, Julie culpabilise les soirs où elle oublie. Que faire ?",
    [
     "Continuer coûte que coûte : c’est le prix du changement.",
     "Ajouter un second carnet pour rattraper les oublis.",
     "Alléger ou changer cette action."
    ],
    2
   ]
  }
 ],
 "variables": [
  {
   "nom": "Les dix variables",
   "titre": "Quelles variables comptent sur plusieurs décennies ?",
   "recu": "« Il faudrait tout régler. »",
   "key": [
    "Dix variables, classées par leur effet sur l’ensemble.",
    "1. Relations proches fiables. 2. Sommeil. 3. Santé suivie. 4. Activité physique. 5. Autonomie. 6. Compétence. 7. Sens. 8. Sécurité financière. 9. <b>Régulation émotionnelle</b>. 10. Environnement attentionnel peu toxique. Elles sont classées selon leur effet large, leur stabilité, leurs liens avec les autres domaines, et la prise qu’on a sur elles."
   ],
   "exemple": "La régulation émotionnelle, c’est savoir nommer ce qu’on ressent, distinguer le fait de son interprétation, supporter un inconfort, demander de l’aide, réparer après un conflit. Quand elle manque, la rumination et les disputes s’entretiennent l’une l’autre.",
   "plus": [
    "Un classement moyen",
    "Le classement vaut en moyenne. La bonne variable pour vous dépend de votre situation : c’est ce que le questionnaire aide à repérer."
   ],
   "retry": [
    "Clara ressasse chaque critique pendant des jours et s’emporte vite. Quelle variable travailler ?",
    [
     "La sécurité financière.",
     "La régulation émotionnelle.",
     "Le lieu de vie et le logement."
    ],
    1
   ]
  },
  {
   "nom": "Les interactions",
   "titre": "Comment les variables s’entraînent-elles ?",
   "recu": "« Chaque problème a sa solution à part. »",
   "key": [
    "Améliorer une variable bien choisie en fait bouger plusieurs.",
    "Sommeil, puis régulation émotionnelle, puis relations. Activité physique, puis sommeil, puis humeur. Argent, puis autonomie, puis stress. Sens, puis effort, puis compétence. Un mauvais sommeil rend plus réactif ; la réactivité crée des conflits ; les conflits dégradent le sommeil."
   ],
   "exemple": "Profil « fatigue, irritabilité, faible énergie » : le sommeil a l’effet transversal le plus rapide, en quelques jours ou semaines, et il soulage aussi les relations.",
   "plus": null,
   "retry": [
    "Marc est irritable avec ses enfants depuis qu’il dort cinq heures par nuit. Par quelle variable commencer ?",
    [
     "Le sens.",
     "La compétence.",
     "Le sommeil."
    ],
    2
   ]
  },
  {
   "nom": "Une seule variable",
   "titre": "Si l’on ne devait améliorer qu’une variable ?",
   "recu": "« Je ne manque de rien, pourtant ça ne va pas. »",
   "key": [
    "La bonne variable dépend du profil.",
    "La table du chapitre : isolement, les <b>relations fiables</b> ; sédentarité et humeur basse, l’<b>activité physique</b> ; stress matériel, la <b>sécurité financière</b> ; travail subi, l’<b>autonomie</b> ; vide subjectif, le <b>sens et la contribution</b>."
   ],
   "exemple": "Le sens organise les efforts dans le temps et les rend supportables : relations, transmission, travail utile, création, soin, engagement. Il ne remplace ni le sommeil ni les liens, et sans récupération il peut servir à justifier le surmenage.",
   "plus": null,
   "retry": [
    "Sarah a un travail stable et une vie sociale, mais se demande « à quoi bon ». Quelle piste ?",
    [
     "Le sens et la contribution.",
     "Prendre un deuxième emploi.",
     "Plus de temps libre devant les écrans."
    ],
    0
   ]
  }
 ]
};
