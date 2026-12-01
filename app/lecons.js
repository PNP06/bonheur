// Leçons des racines (retour de David, 1er décembre 2026 : « on apprend rien, on n'est pas accompagné »).
// Sur le modèle de la chrysalide de Papillon (PNP06/Psytest, app/chrysalide-data.js) : chaque étape d'un chapitre
// enseigne d'abord une notion (l'idée reçue, ce qu'il faut savoir, un exemple concret, « pour aller plus loin »), puis
// seulement la fait appliquer à une situation (EXERCICES dans app/formation.js). En cas d'erreur, l'explication
// s'affiche et une autre situation (retry) permet d'appliquer la même notion, comme « Appliquer à un autre exemple »
// dans Papillon. Tout le fond vient de docs/01 à docs/08.
// Chaque leçon : nom (onglet), titre (question du chapitre), recu (idée reçue), key [idée forte, explication HTML],
// exemple (HTML), plus [titre, HTML] ou null, retry [situation, réponses, index de la bonne].

// Enrichissement (retour de David, 1er décembre 2026 : « ça manque de détail, de schéma, de courbe ; il faut expliquer plus
// et citer plus les sources ») : chaque notion a aussi vecu (ce qu'on a sûrement ressenti, pour entrer par le vécu),
// fig (une figure de app/schemas.js), detail [[sous-titre, HTML], …] (comprendre en détail), etudes [[auteurs, année,
// ce qu'ils ont montré, niveau de preuve], …] et essai (un petit exercice à faire sur soi). Niveaux comme docs/references-top-50.md.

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
   ],
   "vecu": "Vous avez sûrement déjà vécu ce décalage : une super soirée, des rires, et pourtant, en rentrant, une petite voix qui dit « ma vie ne va pas là où je voudrais ». Ou l’inverse : une semaine épuisante, et la certitude tranquille d’être à la bonne place. Ce n’est pas contradictoire : vous avez senti deux choses différentes.",
   "fig": "plaisir",
   "detail": [
    [
     "Trois mesures, pas une",
     "Ed Diener a proposé dès 1984 de décrire le « bien-être subjectif » avec trois mesures : ce que l’on <b>juge</b> de sa vie quand on prend du recul, la fréquence des <b>émotions agréables</b>, et la rareté des <b>émotions désagréables</b>. Les trois sont liées, mais pas collées : on peut progresser sur l’une sans que les autres bougent."
    ],
    [
     "Pourquoi c’est utile au quotidien",
     "Si vous cherchez le plaisir alors que c’est votre jugement sur votre vie qui est bas, vous risquez d’empiler les bons moments sans que rien ne change vraiment. À l’inverse, une période dure n’est pas forcément le signe d’une vie qui va mal. Savoir laquelle des trois mesures est en baisse oriente vers le bon levier."
    ]
   ],
   "etudes": [
    [
     "Diener",
     "1984",
     "Définit le bien-être subjectif par trois composantes : satisfaction de vie, émotions agréables, émotions désagréables. C’est encore la base de la plupart des enquêtes.",
     "A-B"
    ],
    [
     "Kahneman et ses collègues",
     "2004",
     "Ont demandé à 909 femmes actives de reconstituer leur journée heure par heure. Le trajet domicile-travail était parmi les moments les moins agréables, les moments avec les proches parmi les meilleurs : le plaisir se mesure moment par moment.",
     "B"
    ],
    [
     "Ryan et Deci",
     "2001",
     "Distinguent la tradition « hédonique » (se sentir bien) et la tradition « eudémonique » (bien fonctionner, se développer). Les deux mesurent des choses réelles et différentes.",
     "A-B"
    ]
   ],
   "essai": "Notez deux chiffres sur 10. D’abord : « Comment je me sens, là, maintenant ? » Ensuite : « Quand je pense à ma vie dans son ensemble, à quel point est-elle celle que je veux ? » S’ils sont différents, vous venez de mesurer vous-même la distinction."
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
    "Ce n’est pas un diagnostic. C’est une raison de regarder ce qui manque, même quand « rien ne va mal ». Le test fait exactement cela, domaine par domaine."
   ],
   "retry": [
    "Nora suit un traitement pour un trouble anxieux, aujourd’hui stabilisé. Elle a des amis proches et un travail qui a du sens. Que dire de sa santé mentale ?",
    [
     "Elle ne peut pas aller bien tant qu’elle a un trouble.",
     "Elle peut être bonne, malgré son trouble.",
     "Son traitement montre qu’elle languit."
    ],
    1
   ],
   "vecu": "Vous connaissez peut-être cette sensation grise : rien ne va vraiment mal, on dort, on travaille, on n’est pas malade… et pourtant les journées se ressemblent, sans élan ni envie. On ne se sent pas le droit de se plaindre. C’est exactement ce que les chercheurs appellent « languir ».",
   "fig": "curseurs",
   "detail": [
    [
     "Deux curseurs, pas un seul",
     "Pendant longtemps, la santé mentale a été pensée comme une ligne : malade d’un côté, en bonne santé de l’autre. Corey Keyes a montré qu’il faut <b>deux axes</b> : la présence ou non d’un trouble, et le niveau de santé mentale positive (émotions agréables, sens, liens, sentiment d’être utile). Les deux sont liés, mais une personne peut être haut sur l’un et bas sur l’autre."
    ],
    [
     "Languir n’est pas anodin",
     "Dans ses enquêtes, les personnes qui languissent sans trouble ont plus de jours d’activité réduite et un risque plus élevé de développer un trouble dans les années qui suivent que celles qui s’épanouissent. Le languissement est donc un signal à prendre au sérieux, même sans diagnostic."
    ]
   ],
   "etudes": [
    [
     "Keyes",
     "2002",
     "Sur 3 032 adultes américains de 25 à 74 ans : environ 17 % « s’épanouissent », environ 12 % « languissent » sans être déprimés. La majorité est entre les deux.",
     "B"
    ],
    [
     "Keyes",
     "2005",
     "Confirme statistiquement que santé mentale positive et troubles sont deux dimensions distinctes, et non les deux bouts d’une même ligne.",
     "B"
    ],
    [
     "Organisation mondiale de la santé",
     "2022",
     "Définit la santé mentale comme un état qui permet de faire face au stress, de réaliser son potentiel, de bien apprendre et travailler, et de contribuer à sa communauté : pas seulement l’absence de trouble.",
     "B"
    ]
   ],
   "essai": "Sur la semaine passée, combien de jours avez-vous ressenti au moins un moment d’intérêt réel, ou le sentiment d’être utile à quelqu’un ? Si la réponse est « presque aucun », même sans rien de grave, c’est une information utile."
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
   ],
   "vecu": "Quand quelqu’un vous demande « ça va ? », vous répondez souvent « oui » sans réfléchir. Mais si on vous demandait « tu dors bien ? », « tu vois tes amis ? », « ton travail a du sens ? », les réponses ne seraient peut-être pas toutes au même niveau. Vous sentez la différence entre une note globale et un vrai bilan.",
   "fig": "tableau",
   "detail": [
    [
     "Pourquoi plusieurs indicateurs",
     "Les dimensions du bien-être ne bougent pas ensemble et ne réagissent pas aux mêmes leviers. Le sommeil peut se dégrader des semaines avant l’humeur. Le sens peut rester haut pendant une période difficile. Une seule note mélange tout et cache ce qui décroche, comme une moyenne de classe qui cache l’élève en difficulté."
    ],
    [
     "Trois besoins de base",
     "La théorie de l’autodétermination (Deci et Ryan) décrit trois besoins psychologiques : l’<b>autonomie</b> (agir en accord avec soi), la <b>compétence</b> (se sentir capable, progresser) et la <b>relation</b> (être lié aux autres). Quand l’un manque durablement, le bien-être baisse, quelle que soit l’humeur du jour."
    ]
   ],
   "etudes": [
    [
     "Ryff",
     "1989",
     "Propose six dimensions du bien-être psychologique : acceptation de soi, relations positives, autonomie, maîtrise de son environnement, but dans la vie, développement personnel.",
     "B"
    ],
    [
     "Seligman",
     "2011",
     "Le modèle PERMA : émotions positives, engagement, relations, sens, accomplissement. Une grille de lecture utile, plus qu’une loi démontrée.",
     "C"
    ],
    [
     "Martela et ses collègues",
     "2023",
     "Dans 27 pays européens, la satisfaction des besoins d’autonomie, de compétence et de relation est liée au bien-être partout, malgré les différences culturelles.",
     "B"
    ]
   ],
   "essai": "Notez de 0 à 10 : humeur, sommeil, relations, activité, sens. Regardez l’écart entre le plus haut et le plus bas. Plus il est grand, plus une note unique vous aurait trompé."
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
   ],
   "vecu": "Vous avez déjà ouvert votre téléphone sans savoir pourquoi, fait défiler, refermé, puis rouvert deux minutes après. L’envie est là, presque physique, mais le plaisir, lui, est faible, parfois même un peu désagréable. Ce tiraillement, vous le sentez : c’est le « vouloir » qui tourne sans l’« aimer ».",
   "fig": "vouloir",
   "detail": [
    [
     "Ce que fait vraiment la dopamine",
     "Les neurones à dopamine s’activent surtout quand une récompense est <b>attendue</b> ou plus grande que prévu. Wolfram Schultz l’a montré chez le singe : au début, ils réagissent au jus de fruit ; une fois que le singe a appris qu’un signal annonce le jus, ils réagissent au signal, et plus au jus. La dopamine sert à prédire et à motiver, pas à savourer."
    ],
    [
     "Pourquoi les applications nous accrochent",
     "Une récompense imprévisible (un message, un « j’aime », une vidéo drôle de temps en temps) entretient l’envie bien mieux qu’une récompense régulière. C’est le principe des machines à sous. L’envie peut alors grandir avec la répétition, même quand le plaisir diminue."
    ]
   ],
   "etudes": [
    [
     "Berridge et Robinson",
     "1998",
     "Des rats privés de dopamine ne cherchent plus le sucre, mais montrent toujours les mêmes mimiques de plaisir quand on leur en met dans la bouche : le plaisir reste, l’envie disparaît.",
     "A pour la récompense"
    ],
    [
     "Schultz, Dayan et Montague",
     "1997",
     "Les neurones à dopamine codent l’écart entre la récompense attendue et la récompense reçue (« erreur de prédiction ») : un signal d’apprentissage.",
     "A pour la récompense"
    ],
    [
     "Robinson et Berridge",
     "1993",
     "Théorie de la « sensibilisation » : la répétition peut augmenter l’envie sans augmenter le plaisir. Elle éclaire les addictions.",
     "B"
    ]
   ],
   "essai": "La prochaine fois que vous avez envie d’ouvrir une application, notez l’envie sur 10. Après dix minutes, notez le plaisir que vous en avez tiré sur 10. Faites-le trois fois : vous verrez votre propre écart entre vouloir et aimer."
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
   ],
   "vecu": "Vous avez peut-être entendu, au détour d’un article ou d’une conversation, « la dépression, c’est un manque de sérotonine ». C’est rassurant, simple, presque mécanique : il suffirait de faire le plein. Puis vous lisez que c’est faux, et vous ne savez plus quoi penser. Ce flottement est normal ; voici de quoi le dissiper.",
   "fig": "serotonine",
   "detail": [
    [
     "Ce que dit la revue de 2022",
     "Joanna Moncrieff et ses collègues ont rassemblé les principales études qui cherchaient un lien direct entre sérotonine et dépression. Elles n’ont pas trouvé de preuve solide qu’un simple manque de sérotonine cause la dépression. Cela remet en cause un slogan, pas la réalité de la dépression ni l’intérêt de la soigner."
    ],
    [
     "Ce que cela ne dit pas",
     "Une grande méta-analyse (Cipriani et ses collègues, 2018 : 522 essais, plus de 116 000 personnes) montre que les antidépresseurs étudiés sont, en moyenne, plus efficaces qu’un placebo dans la dépression de l’adulte, avec des effets modestes. Un traitement peut aider sans que la cause soit « un réservoir vide ». La dépression mêle sommeil, stress durable, isolement, histoire de vie, gènes, santé physique et façons de penser."
    ]
   ],
   "etudes": [
    [
     "Moncrieff et ses collègues",
     "2022",
     "Revue de revues : pas de preuve solide d’un lien simple « dépression = manque de sérotonine ».",
     "A"
    ],
    [
     "Cipriani et ses collègues",
     "2018",
     "522 essais, 21 antidépresseurs : tous plus efficaces qu’un placebo en moyenne dans la dépression de l’adulte, avec des différences entre molécules.",
     "A"
    ],
    [
     "Bartz et ses collègues",
     "2011",
     "Les effets de l’ocytocine dépendent fortement de la personne et du contexte : pas une « hormone de l’amour » universelle.",
     "B-C"
    ]
   ],
   "essai": "Si vous prenez un traitement, notez une question à poser à votre médecin plutôt que de décider seul à partir d’un article. C’est le réflexe qui protège : s’informer, puis en parler."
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
   ],
   "vecu": "Vous avez peut-être suivi un stage, une retraite ou un programme « qui change la vie ». En rentrant, vous vous sentiez différent, plein d’énergie. Trois semaines plus tard, les vieilles habitudes étaient revenues. Ce n’était pas un manque de volonté : c’est comme ça que le cerveau apprend.",
   "fig": "plasticite",
   "detail": [
    [
     "Le cerveau change toute la vie",
     "Les connexions entre neurones se renforcent quand elles sont utilisées souvent, et s’affaiblissent quand elles ne le sont plus. C’est la <b>neuroplasticité</b>. Elle explique qu’on puisse apprendre à tout âge, mais aussi que ce qui n’est pas répété s’efface."
    ],
    [
     "Lentement, et dans les deux sens",
     "Le changement suit la répétition : quelques minutes chaque jour valent mieux qu’une grande dose d’un coup. Et la plasticité joue aussi contre nous : le stress chronique, le manque de sommeil ou l’isolement modifient eux aussi le cerveau, dans le mauvais sens. Il n’y a pas non plus de « centre du bonheur » à stimuler : le bien-être engage des réseaux répartis."
    ]
   ],
   "etudes": [
    [
     "Draganski et ses collègues",
     "2004",
     "Après trois mois d’apprentissage du jonglage, une zone du cerveau liée à la perception du mouvement s’épaissit. Trois mois après l’arrêt, elle a en partie régressé.",
     "B"
    ],
    [
     "Maguire et ses collègues",
     "2000",
     "Les chauffeurs de taxi londoniens, qui mémorisent des milliers de rues, ont une partie de l’hippocampe plus développée, d’autant plus qu’ils exercent depuis longtemps.",
     "B-C"
    ],
    [
     "King",
     "2019",
     "Revue des études d’imagerie sur le bien-être : des associations avec plusieurs réseaux, pas de « centre du bonheur », et beaucoup de prudence sur les causes.",
     "C-D"
    ]
   ],
   "essai": "Choisissez un geste minuscule (une marche de 5 minutes, trois respirations lentes avant le café) et faites-le chaque jour pendant deux semaines, au même moment. C’est la répétition qui compte, pas la taille."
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
   ],
   "vecu": "Repensez à la dernière fois où vous avez reçu une mauvaise nouvelle. À qui avez-vous pensé en premier ? Ce nom-là, et la sensation de soulagement quand cette personne a répondu, en disent plus sur votre protection que le nombre de vos contacts.",
   "fig": "liens",
   "detail": [
    [
     "Pourquoi les liens arrivent en tête",
     "Une relation proche agit sur beaucoup de choses à la fois : elle apaise le stress (le corps se calme plus vite en présence d’un proche), aide concrètement (un prêt, un trajet, un repas), pousse à prendre soin de sa santé, et donne une place et un sens. Aucun autre facteur ne touche autant de domaines en même temps."
    ],
    [
     "La solitude n’est pas l’isolement",
     "On peut vivre entouré et se sentir seul, ou vivre seul et se sentir très lié. Ce qui pèse, c’est l’écart entre les liens qu’on a et ceux dont on a besoin. La solitude rend aussi plus méfiant et plus attentif aux signes de rejet, ce qui pousse au retrait : un cercle vicieux qui s’entretient."
    ]
   ],
   "etudes": [
    [
     "Holt-Lunstad, Smith et Layton",
     "2010",
     "148 études, plus de 300 000 personnes : des liens sociaux solides augmentent d’environ 50 % les chances de survie pendant la période étudiée. Un effet comparable à celui du tabac, dans l’autre sens.",
     "A-B"
    ],
    [
     "Waldinger et Schulz",
     "2023",
     "L’étude de Harvard sur le développement adulte suit des hommes depuis 1938, puis leurs familles. La satisfaction dans les relations à 50 ans prédisait mieux la santé à 80 ans que le taux de cholestérol.",
     "B"
    ],
    [
     "Diener et Seligman",
     "2002",
     "Parmi 222 étudiants, les 10 % les plus heureux avaient tous des relations proches solides. Les relations semblent nécessaires, sans être suffisantes.",
     "B"
    ]
   ],
   "essai": "Écrivez le nom des personnes que vous pourriez appeler à 2 h du matin. S’il y en a moins de deux, ou si vous ne leur avez pas parlé depuis un mois, écrivez-leur un message aujourd’hui, même court."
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
   ],
   "vecu": "Vous avez peut-être connu des fins de mois où chaque dépense imprévue serre le ventre : une facture, un pneu crevé, un dentiste. Ce poids ne se voit pas, mais il occupe l’esprit en permanence. Et vous avez peut-être aussi connu une augmentation dont, six mois plus tard, vous ne sentiez plus rien. Les deux expériences disent la même chose.",
   "fig": "argent",
   "detail": [
    [
     "Pourquoi l’effet diminue",
     "Le bien-être suit à peu près le <b>logarithme</b> du revenu : chaque doublement apporte un gain comparable. Passer de 1 000 à 2 000 € compte à peu près autant que passer de 5 000 à 10 000 €. Autrement dit, un même billet de 100 € pèse beaucoup quand on en a peu, et presque rien quand on en a beaucoup."
    ],
    [
     "Ce que l’argent achète vraiment",
     "Au-delà des besoins, l’argent compte surtout par ce qu’il permet : du <b>temps</b> (moins de trajet, des tâches déléguées), de la <b>marge de choix</b>, des expériences partagées, et la possibilité de donner. Les études montrent qu’acheter du temps ou dépenser pour les autres rend plus heureux qu’acheter un objet de plus."
    ]
   ],
   "etudes": [
    [
     "Kahneman et Deaton",
     "2010",
     "Sur 450 000 réponses aux États-Unis : le jugement sur sa vie monte avec le revenu ; les émotions du quotidien semblaient plafonner vers 75 000 $ par an.",
     "B"
    ],
    [
     "Killingsworth, Kahneman et Mellers",
     "2023",
     "Collaboration entre chercheurs en désaccord : chez la plupart des gens, le bien-être continue de monter avec le revenu ; il ne plafonne que chez les personnes les moins heureuses, pour qui d’autres soucis dominent.",
     "B"
    ],
    [
     "Dunn, Aknin et Norton",
     "2008",
     "Des participants recevant 5 ou 20 $ à dépenser dans la journée étaient plus heureux le soir s’ils l’avaient dépensé pour quelqu’un d’autre que pour eux-mêmes.",
     "B"
    ]
   ],
   "essai": "Regardez vos trois plus grosses dépenses non obligatoires du mois. Pour chacune : vous a-t-elle acheté du temps, un moment avec quelqu’un, ou un objet auquel vous ne pensez déjà plus ?"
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
   ],
   "vecu": "Après une mauvaise nuit, vous l’avez sûrement senti : tout agace plus vite, un mail banal paraît agressif, on n’a pas envie de voir du monde, et le moindre problème semble insurmontable. Ce n’est pas votre caractère qui a changé pendant la nuit. C’est votre cerveau, privé de sommeil, qui réagit plus fort.",
   "fig": "sommeil",
   "detail": [
    [
     "Pourquoi le sommeil agit si vite",
     "Pendant le sommeil, le cerveau « trie » les émotions de la journée. Privé de sommeil, il réagit plus fort aux contrariétés et se calme moins bien : une étude d’imagerie a mesuré une réaction de l’amygdale, une zone qui détecte les menaces, environ 60 % plus forte après une nuit blanche. D’où l’irritabilité, l’anxiété et le pessimisme du lendemain."
    ],
    [
     "Comment lire une « taille d’effet »",
     "Les chercheurs comparent les groupes avec une mesure standard, la taille d’effet. Par convention, 0,2 est un petit effet (perceptible en moyenne, pas toujours dans une vie), 0,5 un effet moyen (visible), 0,8 un grand effet. L’amélioration du sommeil atteint 0,63 sur les symptômes dépressifs : c’est beaucoup pour un levier aussi accessible."
    ]
   ],
   "etudes": [
    [
     "Scott et ses collègues",
     "2021",
     "65 essais randomisés, 8 608 personnes : améliorer le sommeil réduit la dépression, l’anxiété et le stress. Plus le sommeil s’améliore, plus l’effet est grand.",
     "A"
    ],
    [
     "Yoo et ses collègues",
     "2007",
     "Après une nuit blanche, l’amygdale réagit environ 60 % plus fort à des images désagréables, et elle est moins bien « freinée » par le cortex préfrontal.",
     "B"
    ],
    [
     "Qaseem et ses collègues (American College of Physicians)",
     "2016",
     "Recommandent la thérapie cognitive et comportementale de l’insomnie comme traitement de première intention, avant les somnifères.",
     "A"
    ]
   ],
   "essai": "Pendant une semaine, levez-vous à la même heure tous les jours, week-end compris, à 30 minutes près. Notez chaque matin votre énergie sur 10. C’est le geste le mieux soutenu pour stabiliser le sommeil."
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
   ],
   "vecu": "Souvenez-vous d’un achat ou d’un événement que vous avez attendu longtemps : un téléphone, un appartement, un poste. Les premiers jours, vous le sentiez à chaque fois, un petit frisson. Et puis, un matin, vous ne l’avez plus remarqué. Il était devenu le décor. Vous venez de revivre l’adaptation hédonique.",
   "fig": "adaptation",
   "detail": [
    [
     "Un niveau de base, et des écarts",
     "Chacun a un niveau de bien-être habituel, en partie lié au tempérament. Les événements le font monter ou descendre, puis, avec le temps, on tend à revenir vers lui : on « s’habitue ». C’est ce que montre la courbe. Ce mécanisme protège dans les épreuves (on se relève souvent mieux qu’on ne le croit) mais il use aussi les bonnes nouvelles."
    ],
    [
     "Pas pour tout, pas pour tous",
     "L’adaptation est rapide pour les biens et les gains matériels, plus lente et parfois incomplète pour le chômage, le deuil, le handicap ou un bruit permanent. Le niveau de base lui-même n’est pas figé : il peut bouger durablement, dans un sens ou dans l’autre. C’est ce qui rend les choix de vie importants."
    ],
    [
     "L’erreur de prévision",
     "On imagine l’avenir à partir de l’événement, pas du quotidien qui suivra. On voit la remise des clés, pas les trajets du lundi. Les psychologues parlent de <b>prévision affective</b> : on surestime l’intensité et surtout la durée de ce qu’on ressentira."
    ]
   ],
   "etudes": [
    [
     "Brickman, Coates et Janoff-Bulman",
     "1978",
     "22 gagnants de la loterie n’étaient pas plus heureux que des voisins sans gain, et prenaient moins de plaisir aux petites choses. Des personnes paralysées après un accident l’étaient moins, mais bien moins qu’on ne l’imagine.",
     "C"
    ],
    [
     "Luhmann et ses collègues",
     "2012",
     "Méta-analyse de 313 échantillons : retour fréquent vers le niveau de base après un mariage ou une naissance, retour lent ou incomplet après un chômage ou un veuvage.",
     "B"
    ],
    [
     "Gilbert et ses collègues",
     "1998",
     "Des enseignants-chercheurs prévoyaient d’être malheureux des années s’ils n’obtenaient pas leur titularisation. Ceux qui l’ont ratée n’étaient pas plus malheureux que les autres quelques années après.",
     "B"
    ],
    [
     "Stutzer et Frey",
     "2008",
     "Les personnes qui ont un long trajet domicile-travail sont moins satisfaites de leur vie, sans que le salaire ou le logement ne compensent : on ne s’habitue pas à ce qui revient chaque jour.",
     "B-C"
    ]
   ],
   "essai": "Pensez à un achat récent qui vous avait réjoui. Sur 10, combien de plaisir le premier jour ? Et aujourd’hui ? Puis pensez à une chose qui revient chaque jour (un trajet, un bruit, une tâche) : vous y êtes-vous habitué autant ?"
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
   ],
   "vecu": "Vous rentrez d’une journée correcte, vous ouvrez un réseau social, et dix minutes plus tard votre vie vous paraît plus petite. Rien n’a changé chez vous. Vous l’avez sûrement senti, ce léger pincement, cette impression d’être en retard sur les autres. C’est la comparaison qui a travaillé.",
   "fig": "comparaison",
   "detail": [
    [
     "On juge en comparant",
     "Leon Festinger l’a décrit dès 1954 : pour savoir où l’on en est, on se compare aux autres. Comparer vers le bas rassure ; comparer vers le haut motive parfois, mais rend souvent insatisfait. Le problème moderne, c’est l’échelle : on se compare à des centaines de personnes, et seulement à leurs meilleurs moments."
    ],
    [
     "Le relatif compte autant que l’absolu",
     "Dans une étude célèbre, environ la moitié des personnes interrogées préféraient gagner 50 000 $ quand les autres gagnent 25 000 $, plutôt que 100 000 $ quand les autres gagnent 200 000 $. Avoir moins, mais plus que les voisins : la comparaison peut rendre irrationnel."
    ]
   ],
   "etudes": [
    [
     "Solnick et Hemenway",
     "1998",
     "Environ la moitié des participants préféraient un revenu plus faible mais supérieur à celui des autres.",
     "C"
    ],
    [
     "Verduyn et ses collègues",
     "2015",
     "Utiliser Facebook passivement (faire défiler sans interagir) baissait l’humeur au fil de la journée ; l’usage actif, non. L’envie expliquait en partie l’effet.",
     "B-C"
    ],
    [
     "Hunt et ses collègues",
     "2018",
     "143 étudiants : limiter les réseaux sociaux à 10 minutes par application et par jour pendant trois semaines a réduit le sentiment de solitude et les symptômes dépressifs.",
     "B-C"
    ]
   ],
   "essai": "Ce soir, après avoir fait défiler un réseau social, notez votre humeur sur 10, puis comparez avec un soir où vous ne l’avez pas ouvert. Une seule comparaison ne prouve rien ; cinq commencent à vous dire quelque chose."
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
   ],
   "vecu": "Quand quelque chose rate, vous vous êtes peut-être surpris à le rejouer en boucle : « si j’avais pris la route plus tôt », « si j’avais vérifié ». Cette rumination donne l’impression de reprendre la main. En réalité, elle épuise, parce qu’elle s’acharne sur ce qui ne dépendait pas de vous.",
   "fig": "controle",
   "detail": [
    [
     "Une illusion qui a deux faces",
     "Ellen Langer l’a montré en 1975 : on se sent plus de prise sur le hasard dès qu’on fait un choix, qu’on s’entraîne ou qu’on connaît bien la situation. D’un côté, cela pousse à se reprocher ce qu’on ne pouvait pas empêcher. De l’autre, cela rassure à tort face à certains risques."
    ],
    [
     "Mais le vrai contrôle fait du bien",
     "Attention à ne pas tout jeter : avoir une prise <b>réelle</b> sur sa vie est un puissant facteur de bien-être. Dans une maison de retraite, des résidents à qui l’on confiait des choix (s’occuper d’une plante, choisir le soir du film) étaient plus actifs et plus heureux que les autres. Le but est de mettre son énergie là où elle a de l’effet."
    ]
   ],
   "etudes": [
    [
     "Langer",
     "1975",
     "Ceux qui avaient choisi leur billet de loterie demandaient en moyenne 8,67 $ pour le revendre, contre 1,96 $ pour ceux à qui on l’avait attribué : choisir donnait l’illusion d’augmenter ses chances.",
     "C"
    ],
    [
     "Langer et Rodin",
     "1976",
     "Des résidents de maison de retraite à qui l’on donnait des choix et une plante à soigner étaient plus actifs et plus heureux que ceux dont on s’occupait de tout.",
     "B-C"
    ],
    [
     "Épictète",
     "vers 125",
     "« Il y a ce qui dépend de nous et ce qui ne dépend pas de nous. » La distinction est reprise aujourd’hui dans les thérapies cognitives et d’acceptation.",
     "Philosophie"
    ]
   ],
   "essai": "Prenez un souci actuel. Écrivez-le au milieu d’une feuille, puis trois colonnes : ce que je contrôle, ce que j’influence, ce que je subis. Choisissez une seule action dans la première colonne pour cette semaine."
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
   ],
   "vecu": "Vous avez peut-être remarqué que les soirées dont vous vous souvenez le mieux n’étaient pas les plus chères. Un repas simple, des amis, une conversation qui dure : ce plaisir-là ne s’use pas. Épicure, il y a 2 300 ans, avait parié exactement là-dessus.",
   "fig": "epicure",
   "detail": [
    [
     "Un malentendu de 2 000 ans",
     "Le mot « épicurien » évoque aujourd’hui la bonne chère et l’excès. Épicure disait presque l’inverse : le plaisir le plus sûr est l’<b>absence de trouble</b> (du corps et de l’esprit), obtenue en satisfaisant d’abord les désirs simples et en se méfiant des désirs sans fin. Il vivait frugalement, dans un jardin, entouré d’amis."
    ],
    [
     "Pourquoi les désirs vains coûtent cher",
     "Un désir de statut ou de richesse n’a pas de point d’arrivée : chaque palier atteint devient la nouvelle normale (adaptation hédonique) et révèle un palier au-dessus (comparaison). Les désirs naturels, eux, se satisfont : on a mangé, on a dormi, on a vu un ami. C’est ce que les études sur le matérialisme retrouvent aujourd’hui."
    ]
   ],
   "etudes": [
    [
     "Épicure, Lettre à Ménécée",
     "vers 300 av. notre ère",
     "Distingue les désirs naturels et nécessaires, naturels non nécessaires, et vains ; place l’amitié au premier rang des biens.",
     "Philosophie"
    ],
    [
     "Dittmar et ses collègues",
     "2014",
     "Méta-analyse de 259 échantillons : plus les valeurs matérialistes sont fortes, plus le bien-être est faible, de façon modeste mais constante.",
     "A-B"
    ],
    [
     "Van Boven et Gilovich",
     "2003",
     "Les achats d’expériences (un voyage, un concert) rendent plus heureux après coup que les achats d’objets de même prix : on les partage, on s’y compare moins, on les raconte.",
     "B"
    ]
   ],
   "essai": "Classez vos dernières envies dans les trois étages de la pyramide. Pour un désir « vain », demandez-vous : qu’est-ce que j’attends vraiment de lui ? Souvent, la réponse est un désir naturel (être reconnu, être en lien) qui peut être satisfait autrement."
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
   ],
   "vecu": "Pensez à une contrariété récente : un message sec, un rendez-vous annulé. Vous avez sûrement senti l’émotion monter avant même d’avoir réfléchi. Puis, en y repensant, une autre lecture est apparue (« il était peut-être débordé »), et l’émotion a changé. Ce passage d’une lecture à l’autre, les stoïciens en avaient fait un exercice.",
   "fig": "stoiciens",
   "detail": [
    [
     "Ce qui est utile chez les stoïciens",
     "Épictète, Sénèque et Marc Aurèle proposent de séparer le <b>fait</b> du <b>jugement</b> qu’on porte sur lui, et de concentrer son effort sur ce qui dépend de soi. Les thérapies cognitives du XXe siècle (Aaron Beck, Albert Ellis) ont repris cette idée : changer l’interprétation change l’émotion. Leur efficacité est bien établie dans l’anxiété et la dépression."
    ],
    [
     "Ce qui est risqué",
     "La caricature stoïcienne (« ne rien ressentir ») est l’inverse de ce qui aide. Réprimer une émotion la laisse active dans le corps et abîme les relations, parce que les autres sentent qu’on se ferme. Les émotions ont une fonction : la tristesse signale une perte, la colère une injustice. On peut les accueillir, puis choisir quoi faire."
    ]
   ],
   "etudes": [
    [
     "Gross et John",
     "2003",
     "Réinterpréter une situation est associé à plus d’émotions agréables et de meilleures relations ; réprimer ses émotions, à moins de bien-être et à des relations plus distantes.",
     "B"
    ],
    [
     "Hofmann et ses collègues",
     "2012",
     "Revue de 269 méta-analyses : les thérapies cognitives et comportementales sont efficaces dans de nombreux troubles, en particulier les troubles anxieux.",
     "A"
    ],
    [
     "Goyal et ses collègues",
     "2014",
     "47 essais : la méditation de pleine conscience réduit modérément l’anxiété, la dépression et la douleur. Pas pour tout le monde, ni dans toutes les conditions.",
     "A-B"
    ]
   ],
   "essai": "Prenez une contrariété du jour. Écrivez : le fait (ce qu’une caméra aurait filmé), puis votre interprétation, puis une autre interprétation possible. Notez si l’émotion change d’intensité."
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
   ],
   "vecu": "Vous avez peut-être vécu une période épuisante mais qui avait du sens : un proche à soutenir, un projet qui vous tenait à cœur, un bébé. La fatigue était là, mais quelque chose tenait. Et vous avez peut-être aussi senti le moment où ce sens ne suffisait plus, parce que le corps lâchait.",
   "fig": "sens",
   "detail": [
    [
     "Ce que le sens apporte",
     "Viktor Frankl, psychiatre déporté, a observé que ceux qui gardaient une raison de vivre (un proche à retrouver, une œuvre à finir) résistaient mieux. Les études actuelles confirment que le <b>but dans la vie</b> est lié à une meilleure santé, plus de persévérance et une vie plus longue. Le sens transforme un effort subi en effort choisi."
    ],
    [
     "Ce qu’il ne fait pas",
     "Le sens ne remplace ni le sommeil, ni les liens, ni la sécurité. Il peut même devenir un piège : « c’est important, donc je n’ai pas le droit de m’arrêter ». Beaucoup d’épuisements professionnels touchent des personnes très engagées. Un sens durable a besoin de récupération."
    ]
   ],
   "etudes": [
    [
     "Frankl",
     "1946",
     "Découvrir un sens à sa vie : le sens comme ressource face à l’adversité, à partir de son expérience des camps.",
     "Témoignage"
    ],
    [
     "Hill et Turiano",
     "2014",
     "Sur 6 163 adultes suivis 14 ans, ceux qui déclaraient un but dans la vie avaient un risque de décès plus faible, quel que soit leur âge.",
     "B"
    ],
    [
     "Czekierda et ses collègues",
     "2017",
     "Méta-analyse : le sens de la vie est associé à une meilleure santé physique, de façon modeste.",
     "B"
    ]
   ],
   "essai": "Complétez la phrase : « Cette semaine, ce que je fais compte parce que… » Puis vérifiez : est-ce que les quatre piliers (sommeil, liens, santé, sécurité) tiennent ? Si l’un manque, c’est lui qu’il faut renforcer d’abord."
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
   ],
   "vecu": "Vous avez peut-être un petit souci qui revient chaque jour : un voisin bruyant, un mail redouté, une dette qui traîne. Pris un jour à la fois, ce n’est « rien ». Mais vous sentez peut-être qu’il ne vous lâche jamais vraiment, qu’il est là au réveil et au coucher. C’est cette présence continue qui use.",
   "fig": "exposition",
   "detail": [
    [
     "Pourquoi la durée compte",
     "Face à un stress, le corps se mobilise (cœur, hormones, vigilance), puis récupère. Un choc bref laisse le temps de récupérer. Un stress faible mais permanent, non : le corps reste en alerte basse, jour après jour. Bruce McEwen a appelé ce coût cumulé la <b>charge allostatique</b>. Elle se voit dans le sommeil, l’immunité, la tension, l’humeur."
    ],
    [
     "Penser en gestionnaire de risques",
     "Le chapitre propose une formule simple : <b>risque = exposition × vulnérabilité × durée</b>. On peut agir sur chacun des trois : réduire l’exposition (couper une source), réduire la vulnérabilité (mieux dormir, être soutenu), ou réduire la durée (traiter le problème plutôt que le supporter)."
    ]
   ],
   "etudes": [
    [
     "McEwen",
     "1998",
     "Décrit la charge allostatique : le prix que paie le corps à force de s’adapter à un stress répété ou prolongé.",
     "B"
    ],
    [
     "Cohen et ses collègues",
     "1998",
     "Exposées volontairement à un virus du rhume, les personnes qui vivaient un stress durable (plus d’un mois) tombaient plus souvent malades ; un stress bref n’avait pas cet effet.",
     "B"
    ],
    [
     "Richardson, Elliott et Roberts",
     "2013",
     "Méta-analyse : les dettes sont nettement associées à la dépression et aux autres troubles psychiques.",
     "B"
    ]
   ],
   "essai": "Listez trois petites expositions qui reviennent chaque semaine (une source d’inquiétude, de comparaison ou de conflit). Pour la plus fréquente, choisissez un geste qui en réduit la durée : un appel, une limite, un rendez-vous."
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
   ],
   "vecu": "Vous l’avez peut-être déjà vécu : une semaine où tout s’enchaîne mal. On dort moins, on s’énerve plus, on annule le sport, on voit moins les amis, et le stress grimpe encore. On a l’impression de glisser. L’inverse existe aussi : une bonne nuit, une marche, et la journée suivante paraît plus légère.",
   "fig": "boucles",
   "detail": [
    [
     "Les boucles se renforcent",
     "Chaque domaine de la vie en influence d’autres, qui en retour l’influencent. Un mauvais sommeil rend plus irritable ; l’irritabilité crée des tensions ; les tensions empêchent de dormir. Ces <b>boucles</b> expliquent qu’un problème isolé puisse finir par toucher toute la vie, et qu’un petit changement puisse avoir de grands effets."
    ],
    [
     "Agir avant d’avoir envie",
     "Quand le moral est bas, on attend souvent l’envie pour agir. Les thérapies d’<b>activation comportementale</b> font l’inverse : on programme une petite activité agréable ou utile, et l’humeur suit. Elles sont aussi efficaces que des thérapies plus complexes contre la dépression. Le maillon facile se casse par l’action, pas par la réflexion."
    ]
   ],
   "etudes": [
    [
     "Ekers et ses collègues",
     "2014",
     "Méta-analyse de 26 essais : l’activation comportementale réduit la dépression aussi bien que les thérapies cognitives.",
     "A"
    ],
    [
     "Kredlow et ses collègues",
     "2015",
     "L’activité physique régulière améliore la qualité du sommeil, avec des effets faibles à moyens : un maillon qui entraîne le suivant.",
     "A-B"
    ],
    [
     "Gordon et Chen",
     "2014",
     "Après une mauvaise nuit, les couples se disputent plus et règlent moins bien leurs conflits.",
     "B-C"
    ]
   ],
   "essai": "Dessinez votre propre boucle en quatre ou cinq maillons (ce qui entraîne quoi). Entourez celui que vous pourriez changer demain matin en moins de 15 minutes."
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
   ],
   "vecu": "Vous avez peut-être déjà senti que « ça ne va pas », sans savoir dire quoi. C’est flou, diffus, et ce flou décourage d’agir. Pourtant, en regardant de près, deux ou trois signaux sont souvent là : on dort mal et on s’isole, ou on stresse et on n’a plus de marge. Ensemble, ils parlent clairement.",
   "fig": "signaux",
   "detail": [
    [
     "Deux voyants valent mieux qu’un",
     "Un signal isolé peut avoir mille causes. Deux signaux qui s’allument ensemble réduisent les possibilités, comme un médecin qui croise les symptômes. Humeur basse et sommeil bas : on commence par le sommeil, qui entraîne souvent l’humeur. Humeur basse et relations basses : le risque est l’isolement, on commence par un contact."
    ],
    [
     "Les signaux précoces",
     "Certains signes apparaissent avant que la satisfaction de vie ne baisse : irritabilité, envie d’éviter les gens, procrastination, réveils nocturnes, achats compulsifs, cynisme. Les repérer tôt permet d’agir quand le levier est encore petit. Si plusieurs signaux durent plus de deux semaines, ou s’il y a des idées noires, il faut en parler à un professionnel."
    ]
   ],
   "etudes": [
    [
     "Cacioppo et Hawkley",
     "2009",
     "La solitude rend plus attentif aux signes de rejet, ce qui pousse au retrait et entretient la solitude : d’où l’intérêt d’agir par un contact planifié plutôt que d’attendre l’envie.",
     "B"
    ],
    [
     "Scott et ses collègues",
     "2021",
     "Le sommeil est l’un des rares leviers dont l’effet sur l’humeur est démontré par des essais : quand les deux voyants sont allumés, c’est par lui qu’on commence.",
     "A"
    ],
    [
     "Karasek",
     "1979",
     "Le stress au travail est le plus nocif quand la demande est forte et la marge de décision faible : négocier de la marge agit sur le stress.",
     "B"
    ]
   ],
   "essai": "Regardez votre dernière semaine et cochez les signaux allumés : humeur, sommeil, relations, sens, stress, autonomie, finances. Si deux le sont, lisez la ligne correspondante dans la table : c’est votre premier levier."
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
   ],
   "vecu": "Vous connaissez sûrement l’élan du lundi ou du 1er janvier : cette fois, on change tout. Sport, régime, coucher tôt, méditation. Et vous connaissez peut-être aussi le jeudi suivant, où tout s’effondre d’un coup, avec la petite voix qui dit « tu vois, tu n’y arrives jamais ». Ce n’était pas la volonté qui manquait, mais la taille du plan.",
   "fig": "habitude",
   "detail": [
    [
     "Pourquoi peu d’actions",
     "Chaque nouvelle habitude demande de l’attention et de l’effort tant qu’elle n’est pas automatique. En lancer cinq à la fois, c’est multiplier les occasions de rater, et un échec en entraîne souvent d’autres. Une à trois actions, bien choisies, laissent le temps à chacune de devenir automatique."
    ],
    [
     "Le « si… alors… »",
     "Une action tient mieux quand elle est accrochée à un moment précis : « <b>si</b> je finis mon café du matin, <b>alors</b> je marche 10 minutes ». Les psychologues parlent d’<b>intention de mise en œuvre</b>. Elle évite d’avoir à décider chaque jour, et c’est la décision qui coûte."
    ]
   ],
   "etudes": [
    [
     "Lally et ses collègues",
     "2010",
     "96 personnes : une habitude devenait automatique en 66 jours en médiane (de 18 à 254 selon les personnes et les gestes). Rater un jour ne changeait pas la courbe.",
     "B"
    ],
    [
     "Gollwitzer et Sheeran",
     "2006",
     "Méta-analyse de 94 études : formuler un « si… alors… » augmente nettement les chances de passer à l’action.",
     "A-B"
    ],
    [
     "Singh et ses collègues",
     "2023",
     "Revue de 97 revues : l’activité physique, même modérée comme la marche, réduit la dépression, l’anxiété et la détresse.",
     "A"
    ]
   ],
   "essai": "Écrivez une seule phrase « si… alors… » pour demain, avec un moment qui existe déjà dans votre journée (le café, le déjeuner, le retour du travail) et un geste de moins de 10 minutes."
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
   ],
   "vecu": "Vous avez peut-être déjà acheté un complément, une application ou un programme parce qu’il promettait beaucoup, avec des mots savants et des témoignages enthousiastes. Et vous avez peut-être senti, après quelques semaines, que rien n’avait vraiment changé. Ce n’est pas vous : la promesse ne reposait sur rien de solide.",
   "fig": "preuve",
   "detail": [
    [
     "Pourquoi un essai vaut mieux qu’un témoignage",
     "Un témoignage dit qu’une personne va mieux, pas pourquoi. Peut-être allait-elle mieux de toute façon, ou faisait-elle autre chose en même temps. Une étude d’observation montre un lien (« les gens qui font X vont mieux ») sans dire qui entraîne quoi. Un <b>essai randomisé</b> tire au sort qui fait X : si ce groupe va mieux, c’est bien X qui a agi. Une <b>méta-analyse</b> rassemble tous les essais."
    ],
    [
     "Le piège de la corrélation",
     "Les personnes qui font du bénévolat sont plus heureuses. Mais les personnes heureuses font aussi plus de bénévolat. Sans essai, impossible de savoir dans quel sens va l’effet. C’est pour cela que le guide signale le niveau de preuve de chaque action : A, B ou C."
    ]
   ],
   "etudes": [
    [
     "Scott et ses collègues",
     "2021",
     "Exemple de niveau A : 65 essais randomisés réunis sur le sommeil et la santé mentale.",
     "A"
    ],
    [
     "Bolier et ses collègues",
     "2013",
     "39 essais d’interventions de psychologie positive (gratitude, forces…) : des effets réels mais petits, plus faibles dans les essais les plus rigoureux.",
     "A-B"
    ],
    [
     "Wilkie et ses collègues",
     "2026",
     "Méta-analyse « en réseau » : elle compare dans une même analyse pleine conscience, compassion, exercice et yoga pour le bien-être mental, au lieu de les juger chacun séparément.",
     "A"
    ]
   ],
   "essai": "Pensez à un conseil bien-être que vous suivez ou que vous avez lu récemment. Sur quoi repose-t-il : un témoignage, une étude d’observation, ou des essais ? Si vous ne savez pas, c’est déjà une réponse."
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
   ],
   "vecu": "Vous avez peut-être déjà tenu une bonne résolution qui, peu à peu, est devenue un poids : la course qui vole une heure de sommeil, le carnet qu’on remplit par devoir, la culpabilité quand on rate un jour. Vous sentiez que quelque chose clochait, sans oser lâcher, de peur de « manquer de volonté ».",
   "fig": "arret",
   "detail": [
    [
     "Une action a un coût",
     "Toute action prend du temps, de l’énergie, de l’attention. Tant que le bénéfice dépasse le coût, elle vaut la peine. Mais le coût peut grimper sans qu’on le voie : fatigue, culpabilité, tensions. Les <b>règles d’arrêt</b> servent à le repérer : sommeil dégradé, conflits en hausse, obligation rigide, culpabilité plus forte que le changement observé."
    ],
    [
     "La rigidité se retourne contre soi",
     "Même une bonne habitude peut devenir nocive quand elle devient obsession. Des médecins du sommeil ont décrit des patients dont l’insomnie s’aggravait à force de vouloir obtenir le score parfait sur leur montre connectée. Et se juger durement après un écart pousse plutôt à abandonner qu’à reprendre."
    ]
   ],
   "etudes": [
    [
     "Baron et ses collègues",
     "2017",
     "Décrivent l’« orthosomnie » : la quête d’un sommeil parfait mesuré par un objet connecté finit par aggraver l’insomnie.",
     "C"
    ],
    [
     "Breines et Chen",
     "2012",
     "Après un échec, les personnes encouragées à être bienveillantes envers elles-mêmes faisaient plus d’efforts pour s’améliorer que celles encouragées à se juger.",
     "B-C"
    ],
    [
     "Polivy et Herman",
     "1985",
     "L’effet « tant pis » : après un écart à une règle stricte, on a tendance à tout abandonner. Une règle souple résiste mieux.",
     "C"
    ]
   ],
   "essai": "Pour une action que vous suivez en ce moment, notez sur 10 ce qu’elle vous apporte et ce qu’elle vous coûte. Si le coût dépasse le bénéfice depuis deux semaines, réduisez la dose de moitié plutôt que d’arrêter net."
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
    "Le classement vaut en moyenne. La bonne variable pour vous dépend de votre situation : c’est ce que le test aide à repérer."
   ],
   "retry": [
    "Clara ressasse chaque critique pendant des jours et s’emporte vite. Quelle variable travailler ?",
    [
     "La sécurité financière.",
     "La régulation émotionnelle.",
     "Le lieu de vie et le logement."
    ],
    1
   ],
   "vecu": "Quand on regarde tout ce qui pourrait aller mieux (le travail, la santé, l’argent, le couple, le sport…), vous l’avez peut-être senti : c’est trop. La liste décourage avant même de commencer. Ce classement sert à cela : savoir ce qui pèse le plus, pour ne pas tout porter à la fois.",
   "fig": "dix",
   "detail": [
    [
     "Comment le classement est fait",
     "Les dix variables sont classées selon cinq critères : l’<b>étendue</b> de leur effet (combien de domaines elles touchent), leur <b>stabilité</b> dans le temps, leurs <b>interactions</b> avec les autres, la <b>prise</b> qu’on a sur elles, et le <b>niveau de preuve</b>. Les relations arrivent en tête parce qu’elles touchent presque tout ; le sommeil, parce qu’il agit vite et sur beaucoup."
    ],
    [
     "La régulation émotionnelle, la variable méconnue",
     "Savoir nommer ce qu’on ressent, distinguer un fait de son interprétation, supporter un inconfort sans le fuir, demander de l’aide, réparer après une dispute : ce sont des compétences, qui s’apprennent. Quand elles manquent, la rumination, l’évitement et les conflits s’installent et abîment les autres variables."
    ]
   ],
   "etudes": [
    [
     "Aldao, Nolen-Hoeksema et Schweizer",
     "2010",
     "114 études : la rumination, l’évitement et la répression sont liés à plus de troubles anxieux et dépressifs ; la réinterprétation et la résolution de problèmes, à moins.",
     "A-B"
    ],
    [
     "VanderWeele",
     "2017",
     "Propose de mesurer l’« épanouissement » avec plusieurs domaines à la fois : bonheur, santé, sens, caractère, relations, sécurité matérielle.",
     "B"
    ],
    [
     "Anglim et ses collègues",
     "2020",
     "Méta-analyse : la personnalité, surtout la stabilité émotionnelle et l’extraversion, est fortement liée au bien-être. Elle n’explique pas tout : c’est pour cela que le classement vise ce sur quoi on a prise.",
     "A-B"
    ]
   ],
   "essai": "Parmi les dix variables, entourez les deux où vous vous sentez le plus solide, et la seule où un petit progrès changerait le plus de choses pour vous. Gardez cette dernière en tête pour le questionnaire."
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
   ],
   "vecu": "Vous avez peut-être déjà remarqué qu’une bonne période arrive rarement seule : on dort mieux, on a plus d’énergie pour sortir, on voit plus ses amis, on est plus patient. Et qu’une mauvaise s’étend aussi. Vous sentez que tout est lié, sans voir exactement comment.",
   "fig": "interactions",
   "detail": [
    [
     "Des effets en chaîne",
     "Les variables ne sont pas des cases séparées. Le sommeil agit sur la régulation des émotions, qui agit sur les relations, qui agissent sur le stress, qui agit sur le sommeil. L’activité physique améliore le sommeil et l’humeur. L’argent donne de l’autonomie et réduit le stress. Améliorer une variable « carrefour » fait bouger tout le réseau."
    ],
    [
     "Choisir le carrefour",
     "Si l’on ne peut agir que sur une chose, on choisit celle qui a le plus de flèches sortantes et qui est accessible maintenant. Pour un profil « fatigue, irritabilité, peu d’énergie », c’est souvent le sommeil : il agit en quelques jours ou semaines, et soulage aussi les relations."
    ]
   ],
   "etudes": [
    [
     "Yoo et ses collègues",
     "2007",
     "Le manque de sommeil rend le cerveau émotionnel plus réactif : la flèche sommeil → régulation émotionnelle.",
     "B"
    ],
    [
     "Gordon et Chen",
     "2014",
     "Moins de sommeil, plus de conflits de couple le lendemain : la flèche sommeil → relations.",
     "B-C"
    ],
    [
     "Kredlow et ses collègues",
     "2015",
     "L’exercice améliore le sommeil : la flèche activité physique → sommeil.",
     "A-B"
    ]
   ],
   "essai": "Pour la variable qui vous pèse le plus, demandez-vous : qu’est-ce qui la nourrit, en amont ? Souvent, le vrai levier est une flèche plus haut."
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
   ],
   "vecu": "Vous avez peut-être déjà vécu une vie « où rien ne manque » sur le papier, et pourtant ce sentiment de vide, de « à quoi bon ». Ou au contraire une vie compliquée, mais habitée. Ce qui manque n’est pas le même pour tout le monde, et vous le sentez souvent avant de pouvoir le nommer.",
   "fig": "profil",
   "detail": [
    [
     "Un levier par profil",
     "Le chapitre propose une table : à chaque profil, sa variable prioritaire. Isolement : des relations fiables. Sédentarité et humeur basse : l’activité physique. Stress matériel : la sécurité financière. Travail subi : l’autonomie. Vide subjectif : le sens et la contribution. Ce n’est pas une ordonnance, mais un point de départ probable."
    ],
    [
     "Le vide et la contribution",
     "Quand « tout va bien » mais que rien n’a de goût, le levier est souvent ce qui relie à plus grand que soi : aider, transmettre, créer, prendre soin. Les études montrent qu’aider les autres rend plus heureux dans des pays très différents, riches comme pauvres. Le sens se construit en faisant, rarement en y pensant seul."
    ]
   ],
   "etudes": [
    [
     "Aknin et ses collègues",
     "2013",
     "Dans 136 pays, dépenser pour les autres est associé à plus de bonheur ; des expériences le confirment au Canada, en Ouganda et en Afrique du Sud.",
     "B"
    ],
    [
     "Hill et Turiano",
     "2014",
     "Avoir un but dans la vie protège la santé à tout âge : un argument pour travailler le sens quand il manque.",
     "B"
    ],
    [
     "Martela et ses collègues",
     "2023",
     "Autonomie, compétence et relation comptent dans les 27 pays européens étudiés : le travail subi pèse parce qu’il prive d’autonomie.",
     "B"
    ]
   ],
   "essai": "Lisez les cinq profils et choisissez celui qui vous ressemble le plus aujourd’hui. Notez la variable correspondante : le questionnaire vous dira si votre intuition est juste."
  }
 ]
};
