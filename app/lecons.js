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
   "vecu": "Tu as sûrement déjà vécu ce décalage : une super soirée, des rires, et pourtant, en rentrant, une petite voix qui dit « ma vie ne va pas là où je voudrais ». Ou l’inverse : une semaine épuisante, et la certitude tranquille d’être à la bonne place. Ce n’est pas contradictoire : tu as senti deux choses différentes.",
   "fig": "plaisir",
   "detail": [
    [
     "Trois mesures, pas une",
     "Ed Diener a proposé dès 1984 de décrire le « bien-être subjectif » avec trois mesures : ce que l’on <b>juge</b> de sa vie quand on prend du recul, la fréquence des <b>émotions agréables</b>, et la rareté des <b>émotions désagréables</b>. Les trois sont liées, mais pas collées : on peut progresser sur l’une sans que les autres bougent."
    ],
    [
     "Pourquoi c’est utile au quotidien",
     "Si tu cherches le plaisir alors que c’est ton jugement sur ta vie qui est bas, tu risques d’empiler les bons moments sans que rien ne change vraiment. À l’inverse, une période dure n’est pas forcément le signe d’une vie qui va mal. Savoir laquelle des trois mesures est en baisse oriente vers le bon levier."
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
   "essai": "Note deux chiffres sur 10. D’abord : « Comment je me sens, là, maintenant ? » Ensuite : « Quand je pense à ma vie dans son ensemble, à quel point est-elle celle que je veux ? » S’ils sont différents, tu viens de mesurer toi-même la distinction."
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
   "vecu": "Tu connais peut-être cette sensation grise : rien ne va vraiment mal, on dort, on travaille, on n’est pas malade… et pourtant les journées se ressemblent, sans élan ni envie. On ne se sent pas le droit de se plaindre. C’est exactement ce que les chercheurs appellent « languir ».",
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
   "essai": "Sur la semaine passée, combien de jours as-tu ressenti au moins un moment d’intérêt réel, ou le sentiment d’être utile à quelqu’un ? Si la réponse est « presque aucun », même sans rien de grave, c’est une information utile."
  },
  {
   "nom": "Plusieurs indicateurs",
   "titre": "Peut-on résumer son bonheur en une seule note ?",
   "recu": "« Il suffit de noter son humeur. »",
   "key": [
    "Le bonheur a plusieurs dimensions, qui ne bougent pas ensemble.",
    "Le guide en retient cinq, chacune répondant à une question différente : les <b>émotions</b> (comment je me sens, jour après jour ?), le <b>jugement</b> (suis-je satisfait de ma vie ?), le <b>fonctionnement</b> (est-ce que j’avance, je choisis, je suis relié aux autres ?), le <b>sens</b> (ce que je fais compte-t-il ?) et la <b>souffrance</b> (y a-t-il quelque chose qui fait mal, comme une anxiété ou une douleur ?). On peut être haut sur l’une et bas sur une autre : c’est pour cela qu’on les regarde séparément."
   ],
   "exemple": "Comme un tableau de bord : la vitesse ne dit rien du niveau d’huile. Une bonne humeur peut cacher un sommeil qui se dégrade ; une humeur moyenne peut accompagner une vie qui avance. D’où une dizaine d’indicateurs suivis en parallèle : humeur, satisfaction, relations, sommeil, activité, autonomie, progrès, sens, stress matériel.",
   "plus": [
    "Les autres modèles",
    "PERMA (Seligman) : émotions positives, engagement, relations, sens, accomplissement. Ryff : six dimensions, dont l’acceptation de soi. VanderWeele : le « flourishing », qui inclut santé et stabilité matérielle. Ce sont des grilles utiles, pas des lois."
   ],
   "retry": [
    "Une amie te dit : « Je suis satisfaite de ma vie, donc tout va bien. » Pourtant, elle fait des crises d’angoisse depuis des semaines. Que lui répondre ?",
    [
     "Elle a raison : la satisfaction résume tout le reste.",
     "L’angoisse n’a aucun lien avec le bien-être.",
     "La satisfaction ne dit pas tout : la souffrance se regarde à part."
    ],
    2
   ],
   "vecu": "Quand quelqu’un te demande « ça va ? », tu réponds souvent « oui » sans réfléchir. Mais si on te demandait « tu dors bien ? », « tu vois tes amis ? », « ton travail a du sens ? », les réponses ne seraient peut-être pas toutes au même niveau. Tu sens la différence entre une note globale et un vrai bilan.",
   "fig": "tableau",
   "detail": [
    [
     "Pourquoi ces cinq-là",
     "Ce ne sont pas cinq idées choisies au hasard : chacune vient d’une grande tradition de recherche, qui la mesure avec ses propres questionnaires. Les <b>émotions</b> et le <b>jugement</b> forment le « bien-être subjectif » d’Ed Diener ; ils ne se confondent pas, puisqu’on peut passer une bonne soirée en jugeant sa vie ratée (notion 1). Le <b>fonctionnement</b> vient de Carol Ryff, d’Edward Deci et de Richard Ryan : bien vivre, c’est aussi agir avec autonomie, compétence et lien. Le <b>sens</b> se mesure à part (Michael Steger), car il peut rester haut pendant une période dure. La <b>souffrance</b> est le second curseur de Keyes (notion 2) : son absence ne suffit pas, sa présence change tout. Ce qui les réunit : chacune répond à une question distincte, se mesure, et prédit des choses que les autres ne prédisent pas (la santé, la façon de traverser une crise, le risque de rechute)."
    ],
    [
     "Pourquoi pas plus, ni moins",
     "Les autres modèles (PERMA de Seligman, les six dimensions de Ryff, le « flourishing » de VanderWeele) se rangent presque entièrement dans ces cinq cases. Avec moins de cinq, on perdrait quelque chose d’important : sans le sens, on oublie les vies dures mais habitées ; sans la souffrance, on oublie qu’on peut être satisfait de sa vie et anxieux à la fois."
    ],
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
     "Diener et ses collègues",
     "1999",
     "Trente ans de recherche : émotions agréables, émotions désagréables et satisfaction de vie sont liées, mais distinctes. Elles ne réagissent pas aux mêmes événements.",
     "B"
    ],
    [
     "Ryff",
     "1989",
     "Propose six dimensions du bien-être psychologique : acceptation de soi, relations positives, autonomie, maîtrise de son environnement, but dans la vie, développement personnel.",
     "B"
    ],
    [
     "Steger et ses collègues",
     "2006",
     "Le sens de la vie se mesure par un questionnaire court et fiable, et se distingue des émotions du moment.",
     "B"
    ],
    [
     "Martela et ses collègues",
     "2023",
     "Dans 27 pays européens, la satisfaction des besoins d’autonomie, de compétence et de relation est liée au bien-être partout, malgré les différences culturelles.",
     "B"
    ]
   ],
   "essai": "Note de 0 à 10 les cinq curseurs pour ta semaine : tes émotions (plutôt agréables ?), ton jugement sur ta vie, ton fonctionnement (tu avances, tu choisis, tu es entouré ?), le sens, et l’absence de souffrance (10 = rien ne fait mal). Regarde l’écart entre le plus haut et le plus bas. Plus il est grand, plus une note unique t’aurait trompé."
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
   "exemple": "Tu rouvres une application de vidéos courtes « juste une minute ». L’envie est forte. Vingt minutes plus tard, tu n’es ni plus détendu ni plus satisfait. C’est la signature du « vouloir » sans « aimer ».",
   "plus": [
    "Ce qu’on peut en faire",
    "Pour une activité, note séparément le plaisir sur le moment, la satisfaction une heure après, et ce qu’elle coûte en sommeil ou en temps avec les autres. Celles qui donnent plus d’envie que de satisfaction sont les premières à réduire."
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
   "vecu": "Tu as déjà ouvert ton téléphone sans savoir pourquoi, fait défiler, refermé, puis rouvert deux minutes après. L’envie est là, presque physique, mais le plaisir, lui, est faible, parfois même un peu désagréable. Ce tiraillement, tu le sens : c’est le « vouloir » qui tourne sans l’« aimer ».",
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
   "essai": "La prochaine fois que tu as envie d’ouvrir une application, note l’envie sur 10. Après dix minutes, note le plaisir que tu en as tiré sur 10. Faites-le trois fois : tu verras ton propre écart entre vouloir et aimer."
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
   "vecu": "Tu as peut-être entendu, au détour d’un article ou d’une conversation, « la dépression, c’est un manque de sérotonine ». C’est rassurant, simple, presque mécanique : il suffirait de faire le plein. Puis tu lis que c’est faux, et tu ne sais plus quoi penser. Ce flottement est normal ; voici de quoi le dissiper.",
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
   "essai": "Si tu prends un traitement, note une question à poser à ton médecin plutôt que de décider seul à partir d’un article. C’est le réflexe qui protège : s’informer, puis en parler."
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
   "vecu": "Tu as peut-être suivi un stage, une retraite ou un programme « qui change la vie ». En rentrant, tu te sentais différent, plein d’énergie. Trois semaines plus tard, les vieilles habitudes étaient revenues. Ce n’était pas un manque de volonté : c’est comme ça que le cerveau apprend.",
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
   "essai": "Choisis un geste minuscule (une marche de 5 minutes, trois respirations lentes avant le café) et faites-le chaque jour pendant deux semaines, au même moment. C’est la répétition qui compte, pas la taille."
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
   "vecu": "Repense à la dernière fois où tu as reçu une mauvaise nouvelle. À qui as-tu pensé en premier ? Ce nom-là, et la sensation de soulagement quand cette personne a répondu, en disent plus sur ta protection que le nombre de tes contacts.",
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
   "essai": "Écris le nom des personnes que tu pourrais appeler à 2 h du matin. S’il y en a moins de deux, ou si tu ne leur as pas parlé depuis un mois, écris-leur un message aujourd’hui, même court."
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
   "vecu": "Tu as peut-être connu des fins de mois où chaque dépense imprévue serre le ventre : une facture, un pneu crevé, un dentiste. Ce poids ne se voit pas, mais il occupe l’esprit en permanence. Et tu as peut-être aussi connu une augmentation dont, six mois plus tard, tu ne sentais plus rien. Les deux expériences disent la même chose.",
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
   "essai": "Regarde tes trois plus grosses dépenses non obligatoires du mois. Pour chacune : t’a-t-elle acheté du temps, un moment avec quelqu’un, ou un objet auquel tu ne penses déjà plus ?"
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
   "vecu": "Après une mauvaise nuit, tu l’as sûrement senti : tout agace plus vite, un mail banal paraît agressif, on n’a pas envie de voir du monde, et le moindre problème semble insurmontable. Ce n’est pas ton caractère qui a changé pendant la nuit. C’est ton cerveau, privé de sommeil, qui réagit plus fort.",
   "fig": "sommeil",
   "detail": [
    [
     "Pourquoi le sommeil agit si vite",
     "Pendant le sommeil, le cerveau « trie » les émotions de la journée. Privé de sommeil, il réagit plus fort aux contrariétés et se calme moins bien : une étude d’imagerie a mesuré une réaction de l’amygdale, une zone qui détecte les menaces, environ 60 % plus forte après une nuit blanche. D’où l’irritabilité, l’anxiété et le pessimisme du lendemain."
    ],
    [
     "Comment lire le graphique",
     "Les chercheurs comparent les personnes qui ont amélioré leur sommeil à celles qui n’ont rien changé. Le graphique traduit le résultat en une question simple : sur 100 personnes qui ont mieux dormi, combien vont mieux que la moyenne de celles qui n’ont rien changé ? Sans aucun effet, la réponse serait 50 : une chance sur deux, comme à pile ou face. Pour les symptômes dépressifs, c’est 74 sur 100. Autrement dit : oui, ça s’améliore, et nettement, pour un levier aussi accessible."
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
   "essai": "Pendant une semaine, te lèves-tu à la même heure tous les jours, week-end compris, à 30 minutes près. Note chaque matin ton énergie sur 10. C’est le geste le mieux soutenu pour stabiliser le sommeil."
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
   "vecu": "Souviens-toi d’un achat ou d’un événement que tu as attendu longtemps : un téléphone, un appartement, un poste. Les premiers jours, tu le sentais à chaque fois, un petit frisson. Et puis, un matin, tu ne l’as plus remarqué. Il était devenu le décor. Tu viens de revivre l’adaptation hédonique.",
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
   "essai": "Pense à un achat récent qui t’avait réjoui. Sur 10, combien de plaisir le premier jour ? Et aujourd’hui ? Puis pense à une chose qui revient chaque jour (un trajet, un bruit, une tâche) : t’y es-tu habitué autant ?"
  },
  {
   "nom": "Se comparer",
   "titre": "Pourquoi une vie correcte peut-elle sembler terne ?",
   "recu": "« Les autres ont l’air tellement plus heureux. »",
   "key": [
    "Se comparer vers le haut transforme une situation correcte en insatisfaction.",
    "On juge sa vie par rapport aux autres, surtout à ceux qui semblent mieux lotis. Les réseaux sociaux montrent les meilleurs moments des autres, jamais leurs mardis ordinaires. Ce qui aide : réduire l’exposition, revenir à des repères absolus (sommeil, santé, relations), garder des relations qui ne sont pas une compétition."
   ],
   "exemple": "Ta semaine a été correcte : du travail, un dîner entre amis, une nuit courte. En dix minutes de défilement, tu vois trois voyages, une promotion et un mariage. Rien n’a changé dans ta vie, mais ton jugement sur elle a baissé.",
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
   "vecu": "Tu rentres d’une journée correcte, tu ouvres un réseau social, et dix minutes plus tard ta vie te paraît plus petite. Rien n’a changé chez toi. Tu l’as sûrement senti, ce léger pincement, cette impression d’être en retard sur les autres. C’est la comparaison qui a travaillé.",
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
   "essai": "Ce soir, après avoir fait défiler un réseau social, note ton humeur sur 10, puis compare avec un soir où tu ne l’as pas ouvert. Une seule comparaison ne prouve rien ; cinq commencent à te dire quelque chose."
  },
  {
   "nom": "Contrôle",
   "titre": "Peut-on tout prévoir ?",
   "recu": "« Si ça a raté, c’est que je n’ai pas assez prévu. »",
   "key": [
    "On surestime son influence sur ce qui dépend en partie du hasard.",
    "C’est l’<b>illusion de contrôle</b> (Langer, 1975). Elle pousse à se reprocher ce qu’on ne pouvait pas empêcher, et à se rassurer à tort face à certains risques. L’antidote : séparer ce que je <b>contrôle</b>, ce que j’<b>influence</b> et ce que je <b>subis</b>, puis agir sur le levier réel."
   ],
   "exemple": "Tu organises un pique-nique. Tu contrôles le lieu et l’heure. Tu influences qui vient. Tu subis la météo. S’il pleut, ce n’est pas un échec de préparation : c’est la part que personne ne contrôlait.",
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
   "vecu": "Quand quelque chose rate, tu t’es peut-être surpris à le rejouer en boucle : « si j’avais pris la route plus tôt », « si j’avais vérifié ». Cette rumination donne l’impression de reprendre la main. En réalité, elle épuise, parce qu’elle s’acharne sur ce qui ne dépendait pas de toi.",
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
   "essai": "Prends un souci actuel. Écris-le au milieu d’une feuille, puis trois colonnes : ce que je contrôle, ce que j’influence, ce que je subis. Choisis une seule action dans la première colonne pour cette semaine."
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
   "vecu": "Tu as peut-être remarqué que les soirées dont tu te souviens le mieux n’étaient pas les plus chères. Un repas simple, des amis, une conversation qui dure : ce plaisir-là ne s’use pas. Épicure, il y a 2 300 ans, avait parié exactement là-dessus.",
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
   "essai": "Classe tes dernières envies dans les trois étages de la pyramide. Pour un désir « vain », demande-toi : qu’est-ce que j’attends vraiment de lui ? Souvent, la réponse est un désir naturel (être reconnu, être en lien) qui peut être satisfait autrement."
  },
  {
   "nom": "Les stoïciens",
   "titre": "Que garder des stoïciens ?",
   "recu": "« Il suffit de ne pas se laisser atteindre. »",
   "key": [
    "Trois réflexes à garder, une caricature à laisser.",
    "<b>À garder.</b> 1. Séparer le <b>fait</b> de ce que tu en penses : c’est souvent l’interprétation qui fait le plus mal. 2. Trier ce qui <b>dépend de toi</b> (tes jugements, tes actions) de ce qui n’en dépend pas, et mettre ton énergie dans la première colonne. 3. <b>Accepter</b> ce qui reste hors de portée, au lieu de le ressasser. <b>À laisser.</b> L’idée de ne rien ressentir : étouffer une émotion ne la fait pas disparaître, et certaines situations (violence, dette, isolement) demandent de changer les choses, pas seulement son regard."
   ],
   "exemple": "Les trois réflexes, appliqués à une réunion annulée par ton chef. 1. Le fait : « la réunion est annulée » ; l’interprétation : « il ne me respecte pas ». Une autre lecture est possible : « il est débordé ». 2. Ce qui dépend de toi : proposer une nouvelle date, préparer ton dossier. Ce qui n’en dépend pas : son agenda. 3. Accepter l’incertitude qui reste : tu ne sauras peut-être jamais pourquoi. Et si l’agacement est là, il a le droit d’être là : il passera d’autant mieux que tu ne le combats pas.",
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
   "vecu": "Pense à une contrariété récente : un message sec, un rendez-vous annulé. Tu as sûrement senti l’émotion monter avant même d’avoir réfléchi. Puis, en y repensant, une autre lecture est apparue (« il était peut-être débordé »), et l’émotion a changé. Ce passage d’une lecture à l’autre, les stoïciens en avaient fait un exercice.",
   "fig": "stoiciens",
   "detail": [
    [
     "Réflexe 1 : le fait et l’interprétation",
     "Épictète l’écrit vers l’an 125 : ce ne sont pas les choses qui nous troublent, mais les jugements que nous portons sur elles. Les thérapies cognitives du XXe siècle (Aaron Beck, Albert Ellis) ont repris cette idée : changer l’interprétation change l’émotion. Leur efficacité est bien établie dans l’anxiété et la dépression. Le geste : décrire ce qu’une caméra aurait filmé, puis chercher une deuxième lecture."
    ],
    [
     "Réflexe 2 : ce qui dépend de toi",
     "Le Manuel d’Épictète commence par ce tri. Il protège de deux pièges : s’épuiser sur ce qu’on ne peut pas changer, et négliger ce qu’on peut changer. Exemple d’un entretien d’embauche : ce qui dépend de toi, c’est préparer, dormir, arriver à l’heure ; ce qui n’en dépend pas, ce sont les autres candidats et l’humeur du recruteur. Le chapitre 4 en tire les trois cercles : contrôle, influence, subi."
    ],
    [
     "Réflexe 3 : accepter, sans se résigner",
     "Accepter, c’est cesser de lutter contre ce qui est déjà là (la pluie, le passé, une émotion) pour garder ses forces pour ce qui peut changer. Ce n’est pas se résigner : on accepte la tristesse d’une rupture, on n’accepte pas d’être maltraité. Les thérapies d’acceptation et d’engagement reposent sur cette nuance."
    ],
    [
     "Ce qu’il faut laisser",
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
     "A-Tjak et ses collègues",
     "2015",
     "39 essais randomisés : la thérapie d’acceptation et d’engagement réduit l’anxiété, la dépression et d’autres difficultés, avec des effets comparables aux traitements établis.",
     "A-B"
    ]
   ],
   "essai": "Prends une contrariété du jour. Écris : le fait (ce qu’une caméra aurait filmé), puis ton interprétation, puis une autre interprétation possible. Note si l’émotion change d’intensité."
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
   "vecu": "Tu as peut-être vécu une période épuisante mais qui avait du sens : un proche à soutenir, un projet qui te tenait à cœur, un bébé. La fatigue était là, mais quelque chose tenait. Et tu as peut-être aussi senti le moment où ce sens ne suffisait plus, parce que le corps lâchait.",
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
   "essai": "Complète la phrase : « Cette semaine, ce que je fais compte parce que… » Puis vérifie : est-ce que les quatre piliers (sommeil, liens, santé, sécurité) tiennent ? Si l’un manque, c’est lui qu’il faut renforcer d’abord."
  }
 ],
 "systeme": [
  {
   "nom": "Exposition chronique",
   "titre": "Pourquoi un petit souci permanent peut-il peser lourd ?",
   "recu": "« Tant que rien de grave n’arrive, ça va. »",
   "key": [
    "Risque = intensité × durée × vulnérabilité.",
    "Le chapitre propose de piloter son bien-être comme on gère des risques, avec trois questions : <b>à quel point</b> ça pèse (l’intensité), <b>combien de temps</b> ça dure (la durée), et <b>à quel point tu es fragilisé</b> en ce moment (la vulnérabilité : fatigue, isolement, aucune marge). Un souci faible mais permanent (une dette, un conflit qui revient, de la comparaison chaque soir) peut donc peser plus qu’un choc fort mais bref : sa petite intensité est multipliée par une très longue durée."
   ],
   "exemple": "C’est comme le bruit pour l’oreille : un coup de tonnerre ne rend pas sourd, mais un bruit moyen huit heures par jour, pendant des années, abîme l’audition. De même, une dispute violente mais unique, réglée le lendemain, laisse peu de traces. Une tension sourde avec un collègue, tous les jours pendant un an, use le sommeil, l’humeur et l’envie de sortir.",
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
   "vecu": "Tu as peut-être un petit souci qui revient chaque jour : un voisin bruyant, un mail redouté, une dette qui traîne. Pris un jour à la fois, ce n’est « rien ». Mais tu sens peut-être qu’il ne te lâche jamais vraiment, qu’il est là au réveil et au coucher. C’est cette présence continue qui use.",
   "fig": "exposition",
   "detail": [
    [
     "Pourquoi la durée compte",
     "Face à un stress, le corps se mobilise (cœur, hormones, vigilance), puis récupère. Un choc bref laisse le temps de récupérer. Un stress faible mais permanent, non : le corps reste en alerte basse, jour après jour. Bruce McEwen a appelé ce coût cumulé la <b>charge allostatique</b>. Elle se voit dans le sommeil, l’immunité, la tension, l’humeur."
    ],
    [
     "Les trois facteurs, un par un",
     "<b>L’intensité</b> : la force du souci à un moment donné (une dispute violente est intense ; une remarque sèche l’est peu). <b>La durée</b> : depuis combien de temps il est là, et combien de temps il occupe chaque jour, y compris quand tu y repenses. <b>La vulnérabilité</b> : ce qui te rend plus ou moins solide face à lui (un sommeil correct, quelqu’un à qui en parler, une marge d’argent ou de temps). Le même souci pèse beaucoup plus sur quelqu’un d’épuisé et seul. Comme c’est une multiplication, réduire un seul des trois fait baisser tout le risque."
    ],
    [
     "Pourquoi on le sous-estime",
     "Deux pièges. D’abord, on s’habitue : au bout de quelques semaines, on ne « remarque » plus le souci, mais le corps, lui, continue de payer. Ensuite, la mémoire néglige la durée : Barbara Fredrickson et Daniel Kahneman ont montré que, pour juger un épisode passé, on retient surtout son moment le plus fort et sa fin, presque pas sa longueur. On se souvient donc de la grosse dispute, et on oublie l’année de petites tensions."
    ],
    [
     "Ce que ça change en pratique",
     "Traiter en priorité les petits soucis <b>chroniques</b>, même s’ils paraissent moins graves qu’un problème spectaculaire. Un levier par facteur : baisser l’intensité (poser une limite, couper une source), raccourcir la durée (régler le problème au lieu de le supporter : un appel, un rendez-vous, un échéancier), réduire la vulnérabilité (dormir, en parler, se garder une marge). Souvent, le geste qui raccourcit la durée est le plus simple et le plus rentable."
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
     "Fredrickson et Kahneman",
     "1993",
     "Pour juger après coup des films désagréables, les participants retenaient surtout le moment le plus pénible et la fin ; la durée comptait à peine. C’est la « négligence de la durée ».",
     "B"
    ],
    [
     "Richardson, Elliott et Roberts",
     "2013",
     "Méta-analyse : les dettes sont nettement associées à la dépression et aux autres troubles psychiques.",
     "B"
    ]
   ],
   "essai": "Liste trois petites expositions qui reviennent chaque semaine (une source d’inquiétude, de comparaison ou de conflit). Pour la plus fréquente, choisis un geste qui en réduit la durée : un appel, une limite, un rendez-vous."
  },
  {
   "nom": "Les boucles",
   "titre": "Pourquoi tout se dégrade-t-il en même temps ?",
   "recu": "« Il faut tout régler d’un coup. »",
   "key": [
    "Les domaines forment des boucles. En casser une vaut mieux que tout changer.",
    "Chaque domaine en entraîne d’autres, qui reviennent sur le premier : c’est une boucle. Elle peut partir du travail, de la solitude, de l’argent ou d’une tâche repoussée. Elle se casse au <b>maillon le plus facile</b>, pas forcément au plus grave. Et la même boucle peut ensuite tourner dans le bon sens."
   ],
   "exemple": "Quatre boucles fréquentes, à voir dans le schéma. <b>Le stress</b> : stress au travail, nuits courtes, irritabilité, moins de sport et d’amis, moins de soutien, plus de stress. <b>La solitude</b> : on se sent seul, on devient méfiant, on décline les invitations, on voit moins de monde, on se sent plus seul. <b>L’argent</b> : une dette inquiète, on n’ouvre plus les courriers, les frais s’ajoutent, la dette grossit. <b>La tâche repoussée</b> : on repousse, on culpabilise, on se concentre moins, la tâche grossit, on repousse encore. Dans chacune, un maillon se casse en un quart d’heure : se lever à heure fixe, accepter une invitation, ouvrir le courrier et appeler, travailler dix minutes sur la tâche.",
   "plus": [
    "Les signaux précoces",
    "Irritabilité, évitement, procrastination, réveils nocturnes, achats compulsifs, cynisme : ils apparaissent avant que la satisfaction de vie baisse. Les repérer tôt permet d’agir avant le rouge."
   ],
   "retry": [
    "Karim a une dette. L’inquiétude le pousse à ne plus ouvrir son courrier, et les frais de retard s’accumulent. Par où commencer ?",
    [
     "Attendre une augmentation pour tout régler d’un coup.",
     "Ouvrir le courrier et appeler son créancier ou un conseiller budget.",
     "Se changer les idées pour moins y penser."
    ],
    1
   ],
   "vecu": "Tu l’as peut-être déjà vécu : une semaine où tout s’enchaîne mal. On dort moins, on s’énerve plus, on annule le sport, on voit moins les amis, et le stress grimpe encore. On a l’impression de glisser. L’inverse existe aussi : une bonne nuit, une marche, et la journée suivante paraît plus légère.",
   "fig": "boucles",
   "detail": [
    [
     "Les boucles se renforcent",
     "Chaque domaine de la vie en influence d’autres, qui en retour l’influencent. Se sentir seul rend plus attentif aux signes de rejet : un message sans réponse paraît hostile, on sort moins, et l’on se sent encore plus seul. Ces <b>boucles</b> expliquent qu’un problème isolé puisse finir par toucher toute la vie, et qu’un petit changement puisse avoir de grands effets."
    ],
    [
     "Trouver le maillon facile",
     "Pour chaque maillon, deux questions : puis-je agir dessus cette semaine ? en moins de quinze minutes ? Le maillon facile n’est presque jamais la cause de départ : on ne change pas de travail ni de ville en une semaine. C’est un geste : ouvrir un courrier, envoyer un message, se lever à heure fixe, s’asseoir dix minutes devant la tâche redoutée."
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
     "Cacioppo et Hawkley",
     "2009",
     "La solitude rend plus attentif aux menaces sociales et fait interpréter les autres plus négativement, ce qui pousse au retrait et entretient la solitude.",
     "B"
    ],
    [
     "Steel",
     "2007",
     "Méta-analyse sur la procrastination : plus une tâche est désagréable ou redoutée, plus on la repousse, et le retard nourrit à son tour le stress.",
     "B-C"
    ]
   ],
   "essai": "Dessine ta propre boucle en quatre ou cinq maillons (ce qui entraîne quoi). Entoure celui que tu pourrais changer demain matin en moins de 15 minutes."
  },
  {
   "nom": "Lire les signaux",
   "titre": "Comment choisir le premier levier ?",
   "recu": "« Je ne sais pas par où commencer. »",
   "key": [
    "Deux signaux ensemble désignent souvent le premier levier.",
    "Le chapitre donne une table de lecture. Humeur basse et sommeil bas : le <b>sommeil</b>. Humeur basse et relations basses : risque d’isolement, un <b>contact planifié</b>. Satisfaction basse et sens bas : clarifier ses <b>valeurs</b>. Stress haut et autonomie basse : négocier une <b>marge</b>. Finances dans le rouge : <b>budget</b> et conseil."
   ],
   "exemple": "Ta semaine montre « humeur 4 sur 10 » et « 2 nuits correctes sur 7 » : commence par le sommeil. Heure de lever fixe, moins d’excitants le soir, et un avis médical si l’insomnie dure.",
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
   "vecu": "Tu as peut-être déjà senti que « ça ne va pas », sans savoir dire quoi. C’est flou, diffus, et ce flou décourage d’agir. Pourtant, en regardant de près, deux ou trois signaux sont souvent là : on dort mal et on s’isole, ou on stresse et on n’a plus de marge. Ensemble, ils parlent clairement.",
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
   "essai": "Regarde ta dernière semaine et coche les signaux allumés : humeur, sommeil, relations, sens, stress, autonomie, finances. Si deux le sont, lis la ligne correspondante dans la table : c’est ton premier levier."
  }
 ],
 "plan-action": [
  {
   "nom": "Peu d’actions",
   "titre": "Combien d’actions lancer pour commencer ?",
   "recu": "« Lundi, je change tout. »",
   "key": [
    "Commence par une à trois actions. Ajoute la suivante seulement quand la première tient.",
    "Pourquoi si peu ? Parce que chaque nouvelle habitude demande de l’attention tant qu’elle n’est pas automatique, et qu’un plan trop gros s’effondre d’un bloc. Pour choisir, trois questions : 1. agit-elle sur <b>plusieurs domaines</b> à la fois ? 2. prend-elle <b>moins de 15 minutes</b> ? 3. peux-tu la faire <b>même un mauvais jour</b> ? Les actions du <b>niveau 1</b> passent les trois filtres : marcher 10 à 20 minutes dehors, se lever à heure fixe, écrire à une personne fiable, couper les notifications inutiles."
   ],
   "exemple": "Paul veut tout changer. Il passe sa liste aux trois questions. « Courir une heure chaque matin » : trop long, impossible un mauvais jour. « Méditer 30 minutes » : pareil. « Marcher 15 minutes après le déjeuner » : trois oui. « Écrire à un ami chaque dimanche » : trois oui. Il garde ces deux-là pour les premières semaines, et met le reste sur une liste « plus tard ».",
   "plus": [
    "Et si je rate ?",
    "Rater un jour ne casse pas une habitude (notion suivante). Rater toute une semaine est un signal : l’action est trop grosse ou mal placée. On la réduit, sans culpabiliser."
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
   "vecu": "Tu connais sûrement l’élan du lundi ou du 1er janvier : cette fois, on change tout. Sport, régime, coucher tôt, méditation. Et tu connais peut-être aussi le jeudi suivant, où tout s’effondre d’un coup, avec la petite voix qui dit « tu vois, tu n’y arrives jamais ». Ce n’était pas la volonté qui manquait, mais la taille du plan.",
   "fig": "choisir",
   "detail": [
    [
     "Pourquoi peu d’actions",
     "Chaque nouvelle habitude demande de l’attention et de l’effort tant qu’elle n’est pas automatique. En lancer cinq à la fois, c’est multiplier les occasions de rater, et un échec en entraîne souvent d’autres. Une à trois actions, bien choisies, laissent le temps à chacune de devenir automatique."
    ],
    [
     "Le pas à pas des premières semaines",
     "<b>Semaine 1</b> : une ou deux actions, à petite dose, à un moment fixe. <b>Semaines 2 à 4</b> : on garde la même dose, sans rien ajouter ; un jour manqué ne compte pas. <b>Quand ajouter la suivante ?</b> Quand la première se fait presque sans y penser, au moins quatre jours sur sept, depuis deux semaines. Alors seulement, on prend l’action suivante sur la liste « plus tard ». En trois mois, on a installé trois ou quatre habitudes qui tiennent, au lieu de dix qui ont tenu une semaine."
    ],
    [
     "Les trois niveaux",
     "Le chapitre range les actions en trois niveaux. <b>Niveau 1</b> : effet maximal, effort minimal (la liste ci-dessus). <b>Niveau 2</b> : habitudes structurantes, une fois le niveau 1 en place (150 minutes d’activité par semaine, trois à cinq relations proches entretenues). <b>Niveau 3</b> : changements plus lourds (thérapie, changement de travail), quand les bases tiennent ou quand la situation l’exige."
    ]
   ],
   "etudes": [
    [
     "Lally et ses collègues",
     "2010",
     "96 personnes : une habitude devenait automatique en 66 jours en médiane, de 18 à 254 selon les personnes. Les gestes simples (boire un verre d’eau) s’installaient plus vite que les gestes lourds (50 abdominaux).",
     "B"
    ],
    [
     "Singh et ses collègues",
     "2023",
     "Revue de 97 revues : l’activité physique, même modérée comme la marche, réduit la dépression, l’anxiété et la détresse.",
     "A"
    ],
    [
     "Holt-Lunstad et ses collègues",
     "2010",
     "148 études, plus de 300 000 personnes : des relations solides augmentent d’environ 50 % les chances de survie sur la période étudiée. Écrire à une personne fiable n’est pas un détail.",
     "B"
    ]
   ],
   "essai": "Écris en liste ce que tu aimerais changer. Passe chaque idée aux trois questions : plusieurs domaines ? moins de 15 minutes ? faisable un mauvais jour ? Garde au plus deux actions qui ont trois oui, et mets les autres sur une liste « plus tard »."
  },
  {
   "nom": "Faire tenir",
   "titre": "Comment faire tenir une action ?",
   "recu": "« Il suffit d’être motivé. »",
   "key": [
    "Une action tient quand elle est accrochée à un moment précis, et facile à faire.",
    "La motivation monte et descend ; une habitude, elle, se déclenche toute seule quand elle est liée à un <b>moment qui existe déjà</b> dans ta journée. Trois outils : la phrase « <b>si… alors…</b> » (si je sors du déjeuner, alors je marche 10 minutes) ; rendre l’action <b>facile</b> et visible (les chaussures près de la porte) ; et <b>reprendre</b> au moment suivant après un oubli, sans chercher à rattraper."
   ],
   "exemple": "Sofia veut marcher « quand elle aura le temps ». En dix jours, elle a marché une fois. Elle écrit : « Si je pose mon plateau à la cantine, alors je fais le tour du parc. » Elle laisse ses baskets sous son bureau. Trois semaines plus tard, elle marche quatre midis sur cinq, sans y penser. Le jour où elle a oublié, elle a simplement repris le lendemain.",
   "plus": [
    "Suivre sans se surveiller",
    "Cocher une case chaque jour aide à voir la régularité. Mais si le suivi devient une source de culpabilité, il coûte plus qu’il n’apporte : c’est l’objet de la notion suivante."
   ],
   "retry": [
    "Léa a manqué son yoga deux jours de suite pendant un voyage. Elle se dit : « C’est fichu, je n’y arrive jamais. » Que lui dire ?",
    [
     "Reprendre au prochain moment prévu, à la même dose.",
     "Doubler les séances la semaine prochaine pour rattraper.",
     "Arrêter : elle n’est visiblement pas faite pour le yoga."
    ],
    0
   ],
   "vecu": "Tu as sûrement déjà eu une belle résolution, portée par l’envie, qui a fondu en deux semaines. Pas parce que tu n’y tenais plus, mais parce qu’il fallait chaque jour décider quand, où, comment. Un soir de fatigue, la décision n’a pas été prise, puis un autre. Ce qui a manqué, ce n’est pas la volonté : c’est un moment fixe où l’action se déclenche toute seule.",
   "fig": "habitude",
   "detail": [
    [
     "Pourquoi la motivation ne suffit pas",
     "Une grande partie de nos gestes quotidiens se répètent presque chaque jour, au même endroit, au même moment, sans décision consciente. C’est cette mécanique qu’on utilise : à force d’être répétée au même moment, une action finit par être déclenchée par ce moment lui-même. La motivation sert à démarrer ; le moment fixe sert à continuer."
    ],
    [
     "Le « si… alors… »",
     "Une action tient mieux quand elle est accrochée à un moment précis : « <b>si</b> je finis mon café du matin, <b>alors</b> je marche 10 minutes ». Les psychologues parlent d’<b>intention de mise en œuvre</b>. Elle évite d’avoir à décider chaque jour, et c’est la décision qui coûte."
    ],
    [
     "Rendre facile, et reprendre",
     "Chaque petite friction compte : chercher ses affaires, choisir l’heure, se demander « aujourd’hui ou demain ? ». On les retire à l’avance (affaires prêtes, heure fixée). Et après un oubli, la règle est simple : reprendre au prochain moment prévu, à la même dose, sans « rattraper » en doublant. Dans l’étude de Lally, un jour manqué ne changeait pas la courbe ; c’est l’abandon qui la casse."
    ]
   ],
   "etudes": [
    [
     "Gollwitzer et Sheeran",
     "2006",
     "Méta-analyse de 94 études : formuler un « si… alors… » augmente nettement les chances de passer à l’action.",
     "A-B"
    ],
    [
     "Wood, Quinn et Kashy",
     "2002",
     "Des carnets remplis heure par heure : environ 43 % des comportements quotidiens se répétaient presque chaque jour dans le même contexte, souvent en pensant à autre chose.",
     "B"
    ],
    [
     "Lally et ses collègues",
     "2010",
     "Rater un jour ne changeait pas la courbe de l’automatisme : c’est la répétition au même moment qui installe l’habitude.",
     "B"
    ]
   ],
   "essai": "Écris une seule phrase « si… alors… » pour demain, avec un moment qui existe déjà dans ta journée (le café, le déjeuner, le retour du travail) et un geste de moins de 10 minutes. Prépare ce qu’il faut ce soir."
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
   "vecu": "Tu as peut-être déjà tenu une bonne résolution qui, peu à peu, est devenue un poids : la course qui vole une heure de sommeil, le carnet qu’on remplit par devoir, la culpabilité quand on rate un jour. Tu sentais que quelque chose clochait, sans oser lâcher, de peur de « manquer de volonté ».",
   "fig": "arret",
   "detail": [
    [
     "Difficile ou nocif ?",
     "Les débuts sont souvent inconfortables : se lever plus tôt, marcher sous la pluie. Ce n’est pas une raison d’arrêter. Le signal, c’est un coût qui <b>dure plus de deux semaines</b>, ou qui touche ce qui te protège : le sommeil, les relations, la santé. Inconfortable mais en progrès : on continue. Coûteux et sans progrès : on révise."
    ],
    [
     "La revue du dimanche",
     "Une fois par semaine, cinq minutes, trois questions par action : l’ai-je faite (combien de jours) ? que m’apporte-t-elle (note sur 10) ? que me coûte-t-elle (note sur 10) ? Puis une seule décision : <b>garder</b> tel quel, <b>alléger</b> (la moitié de la dose), <b>déplacer</b> (un autre moment), ou <b>remplacer</b> par une autre action du même domaine. Arrêter net est rarement la bonne réponse : alléger garde l’habitude vivante."
    ],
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
   "essai": "Pour une action que tu suis en ce moment, note sur 10 ce qu’elle t’apporte et ce qu’elle te coûte. Si le coût dépasse le bénéfice depuis deux semaines, réduis la dose de moitié plutôt que d’arrêter net."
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
    "Le classement vaut en moyenne. La bonne variable pour toi dépend de ta situation : c’est ce que le test aide à repérer."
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
   "vecu": "Quand on regarde tout ce qui pourrait aller mieux (le travail, la santé, l’argent, le couple, le sport…), tu l’as peut-être senti : c’est trop. La liste décourage avant même de commencer. Ce classement sert à cela : savoir ce qui pèse le plus, pour ne pas tout porter à la fois.",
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
   "essai": "Parmi les dix variables, entoure les deux où tu te sens le plus solide, et la seule où un petit progrès changerait le plus de choses pour toi. Garde cette dernière en tête pour le questionnaire."
  },
  {
   "nom": "Les interactions",
   "titre": "Comment les variables s’entraînent-elles ?",
   "recu": "« Chaque problème a sa solution à part. »",
   "key": [
    "Améliorer une variable bien choisie en fait bouger plusieurs.",
    "Les variables forment un réseau : chacune en influence d’autres. Le sommeil agit sur la régulation des émotions, qui agit sur les relations. L’activité physique améliore le sommeil et l’humeur. Des relations fiables amortissent le stress. L’argent donne de l’autonomie, qui allège le stress. Le sens donne l’élan de bouger. Une variable « carrefour », d’où partent beaucoup de flèches, fait bouger tout le réseau."
   ],
   "exemple": "Le carrefour n’est pas le même pour tous. Pour Inès, qui vient de déménager et ne connaît personne, c’est la relation : retrouver un ou deux liens fiables fait baisser son stress, remonte son humeur et l’aide à mieux dormir. Pour Yanis, qui ne sort plus depuis le télétravail, c’est l’activité physique : elle améliore son sommeil, puis son humeur. Pour Marc, qui dort cinq heures par nuit, c’est le sommeil.",
   "plus": [
    "Les flèches vont souvent dans les deux sens",
    "Mieux dormir rend plus patient, et des relations apaisées aident à mieux dormir. Ce sont ces allers-retours qui créent les boucles du chapitre 6, dans un sens comme dans l’autre."
   ],
   "retry": [
    "Yanis télétravaille et ne sort presque plus. Il dort mal, a peu d’énergie et le moral en berne. Quelle variable a le plus de flèches vers ses difficultés ?",
    [
     "Le sens.",
     "L’activité physique, qui agit sur le sommeil et l’humeur.",
     "La sécurité financière."
    ],
    1
   ],
   "vecu": "Tu as peut-être déjà remarqué qu’une bonne période arrive rarement seule : on dort mieux, on a plus d’énergie pour sortir, on voit plus ses amis, on est plus patient. Et qu’une mauvaise s’étend aussi. Tu sens que tout est lié, sans voir exactement comment.",
   "fig": "interactions",
   "detail": [
    [
     "Des effets en chaîne",
     "Les variables ne sont pas des cases séparées. Le sommeil agit sur la régulation des émotions, qui agit sur les relations, qui agissent sur le stress, qui agit sur le sommeil. L’activité physique améliore le sommeil et l’humeur. L’argent donne de l’autonomie et réduit le stress. Améliorer une variable « carrefour » fait bouger tout le réseau."
    ],
    [
     "Effets directs et effets par ricochet",
     "Dans le schéma, une variable agit d’abord <b>directement</b> (flèches pleines), puis <b>par ricochet</b> sur les suivantes (flèches pointillées). L’activité physique, par exemple, agit directement sur le sommeil et l’humeur ; puis, par le sommeil, sur la régulation des émotions, et de là sur les relations. C’est pour cela qu’un petit changement bien placé finit par se voir dans plusieurs domaines, avec quelques semaines de décalage."
    ],
    [
     "Choisir le carrefour",
     "Si l’on ne peut agir que sur une chose, on choisit celle qui a des flèches vers ce qui te pèse le plus, et sur laquelle tu peux agir maintenant. Fatigue et irritabilité : souvent le sommeil. Solitude et stress : les relations. Humeur basse et immobilité : l’activité physique. Stress d’argent : la sécurité financière. La notion suivante en fait une méthode."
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
     "Kredlow et ses collègues",
     "2015",
     "L’exercice améliore le sommeil : la flèche activité physique → sommeil.",
     "A-B"
    ],
    [
     "Cohen et Wills",
     "1985",
     "Le soutien des proches « amortit » l’effet du stress sur la santé : la flèche relations → stress.",
     "B"
    ]
   ],
   "essai": "Pour la variable qui te pèse le plus, demande-toi : qu’est-ce qui la nourrit, en amont ? Souvent, le vrai levier est une flèche plus haut."
  },
  {
   "nom": "Une seule variable",
   "titre": "Si tu ne devais améliorer qu’une variable, laquelle ?",
   "recu": "« Le secret du bonheur est le même pour tout le monde. »",
   "key": [
    "La bonne variable dépend de ta situation. Trois questions suffisent pour la trouver.",
    "1. <b>Qu’est-ce qui te pèse le plus</b> en ce moment ? (le domaine le plus bas, ou deux signaux ensemble, comme au chapitre 6). 2. <b>Quelle variable est en amont</b>, avec des flèches vers ce qui pèse ? (la notion précédente). 3. <b>Sur laquelle peux-tu agir cette semaine</b> ? La table du chapitre donne le point de départ le plus probable : isolement, les <b>relations fiables</b> ; sédentarité et humeur basse, l’<b>activité physique</b> ; stress matériel, la <b>sécurité financière</b> ; travail subi, l’<b>autonomie</b> ; rumination et conflits, la <b>régulation émotionnelle</b> ; vide, « à quoi bon », le <b>sens et la contribution</b>."
   ],
   "exemple": "Deux personnes, deux réponses. Vincent a un bon salaire et des amis, mais se sent vide. Ce qui pèse : le « à quoi bon ». En amont : le sens. Cette semaine : il propose deux heures par mois à l’aide aux devoirs de son quartier. Léa, elle, est épuisée et inquiète : ses dettes l’empêchent de dormir. Ce qui pèse : l’angoisse. En amont : l’argent. Cette semaine : un rendez-vous avec un conseiller budget, souvent gratuit. Pour elle, le sport attendra.",
   "plus": [
    "Une variable, pas une vie entière",
    "Choisir une variable ne veut pas dire négliger les autres : c’est décider où mettre ton énergie ce mois-ci. Dans quelques semaines, une autre deviendra peut-être la plus rentable."
   ],
   "retry": [
    "Sarah a un travail stable et une vie sociale, mais se demande « à quoi bon ». Quelle piste ?",
    [
     "Le sens et la contribution.",
     "Prendre un deuxième emploi.",
     "Plus de temps libre devant les écrans."
    ],
    0
   ],
   "vecu": "Tu as peut-être déjà vécu une vie « où rien ne manque » sur le papier, et pourtant ce sentiment de vide, de « à quoi bon ». Ou au contraire une vie compliquée, mais habitée. Ce qui manque n’est pas le même pour tout le monde, et tu le sens souvent avant de pouvoir le nommer.",
   "fig": "profil",
   "detail": [
    [
     "Un levier par profil",
     "Le chapitre propose une table : à chaque profil, sa variable prioritaire, et le schéma ci-dessus ajoute un premier geste. Ce n’est pas une ordonnance, mais le point de départ le plus probable. Il se vérifie au bout de deux à quatre semaines : si ce qui pesait s’allège, c’était le bon levier."
    ],
    [
     "Et si plusieurs profils te ressemblent ?",
     "C’est fréquent. Commence par le plus <b>urgent</b> (ce qui menace ta santé, ta sécurité ou ton logement), puis par celui qui est <b>en amont</b> des autres : une dette qui empêche de dormir passe avant le sommeil lui-même. Le test fait ce tri pour toi à partir de tes réponses, et te propose une à trois priorités."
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
   "essai": "Réponds aux trois questions pour toi : qu’est-ce qui pèse le plus ? quelle variable est en amont ? quel geste est possible cette semaine ? Écris ce geste. Le test te dira ensuite si ton intuition était juste."
  }
 ],
 "decider": [
  {
   "nom": "Prévoir",
   "titre": "Sais-tu ce qui te rendra heureux ?",
   "recu": "« Je sais ce qui me rendra heureux : il suffit d’y penser sérieusement. »",
   "vecu": "Tu as peut-être attendu un changement avec impatience (un poste, un appartement, une voiture) et constaté, quelques mois plus tard, que ta vie ressemblait beaucoup à avant. Ou redouté un événement qui, finalement, a pesé moins longtemps que prévu.",
   "key": [
    "On prévoit mal l’intensité et la durée de l’effet d’un changement.",
    "On se fixe sur <b>ce qui change</b> (le salaire, la vue, le titre) et l’on oublie <b>tout ce qui fait une journée</b> : le trajet, les horaires, les gens, le sommeil. Deux parades sont étayées : imaginer <b>une semaine ordinaire</b> de chaque option, et <b>demander à quelqu’un qui la vit déjà</b>."
   ],
   "exemple": "Hugo hésite entre deux postes. Le poste B paie 400 € de plus par mois. Quand il écrit une semaine ordinaire, il voit le reste : 1 h 30 de trajet par jour au lieu de 20 minutes, des réunions tardives deux soirs par semaine, donc moins de sport et des dîners avec ses enfants qui sautent. Il appelle une ancienne collègue qui occupe un poste semblable : « Le salaire, on l’oublie au bout de trois mois. Le trajet, jamais. »",
   "plus": [
    "Et l’intuition ?",
    "L’intuition est fiable là où l’on a souvent décidé avec un retour rapide, comme dans un métier pratiqué depuis des années. Pour un changement de vie, rare et dont on voit l’effet tard, elle s’appuie surtout sur l’image du moment fort. La semaine ordinaire lui donne de meilleures données."
   ],
   "retry": [
    "Clara rêve de s’installer à la campagne : un jardin, du calme, le grand air. Que lui conseiller avant de décider ?",
    [
     "Visiter la maison un beau dimanche de juin.",
     "Faire la liste des avantages du jardin et du calme.",
     "Interroger un voisin, imaginer un mardi d’hiver."
    ],
    2
   ],
   "fig": "semaine",
   "detail": [
    [
     "Le biais d’impact",
     "On devine bien si un événement sera agréable ou pénible, mais on surestime <b>de combien</b>, et surtout <b>combien de temps</b>. L’adaptation (chapitre 4) fait son travail, et on l’oublie au moment de prévoir. Timothy Wilson et Daniel Gilbert appellent cette erreur le biais d’impact."
    ],
    [
     "L’illusion de focalisation",
     "Ce à quoi l’on pense au moment de choisir paraît plus important qu’il ne le sera dans la vie de tous les jours. Des étudiants du Midwest imaginaient ceux de Californie plus heureux, à cause du soleil ; les deux groupes étaient en fait aussi satisfaits de leur vie (Schkade et Kahneman, 1998)."
    ],
    [
     "Pourquoi la semaine ordinaire marche",
     "Décrire une semaine heure par heure oblige à remettre dans le tableau ce que l’attention avait laissé de côté. Ce qui revient chaque jour, comme un long trajet ou des horaires décalés, pèse plus qu’il n’y paraît : c’est une exposition chronique, comme au chapitre 6. Penser à tout ce que l’on fera d’autre ce jour-là rend les prévisions plus justes (Wilson et ses collègues, 2000)."
    ],
    [
     "Le témoin bat l’imagination",
     "Dans une expérience de Daniel Gilbert, l’avis d’une inconnue qui venait de vivre la situation prédisait mieux le plaisir des participantes que la description détaillée de l’option. Presque toutes pensaient pourtant l’inverse. Quelqu’un qui vit l’option voit la semaine ordinaire ; toi, tu vois la vitrine."
    ]
   ],
   "etudes": [
    [
     "Wilson et Gilbert",
     "2005",
     "Synthèse : on surestime l’intensité et la durée de l’effet émotionnel des événements futurs (biais d’impact).",
     "B"
    ],
    [
     "Schkade et Kahneman",
     "1998",
     "Étudiants du Midwest et de Californie : satisfaction de vie semblable, mais tous imaginent les Californiens plus heureux, à cause du climat.",
     "B"
    ],
    [
     "Gilbert et ses collègues",
     "2009",
     "L’avis d’une personne qui vient de vivre la situation prédit mieux le plaisir futur que la description de l’option.",
     "B"
    ],
    [
     "Stutzer et Frey",
     "2008",
     "Les longs trajets domicile-travail vont avec une satisfaction de vie plus basse, que le salaire ne compense pas.",
     "B"
    ]
   ],
   "essai": "Pense à un changement que tu envisages, même petit. Écris en trois lignes un mardi ordinaire dans cette nouvelle situation : à quelle heure tu pars, avec qui tu passes la journée, ce que tu fais le soir. Qu’est-ce qui apparaît, que tu n’avais pas en tête ?"
  },
  {
   "nom": "Assez bien",
   "titre": "Faut-il chercher la meilleure option ?",
   "recu": "« Il faut comparer toutes les options pour être sûr de trouver la meilleure. »",
   "vecu": "Tu as peut-être passé une soirée à comparer des avis pour un achat banal, puis douté de ton choix le lendemain. Plus il y avait d’options, plus il était difficile de s’arrêter, et moins tu étais content du résultat.",
   "key": [
    "Choisir une option « assez bonne » rend souvent plus satisfait que chercher la meilleure.",
    "Les personnes qui veulent toujours <b>le meilleur</b> obtiennent parfois un meilleur résultat, mais en sont <b>moins satisfaites</b> et ont plus de regrets. La parade : <b>écrire ses critères avant</b> de regarder les options, se fixer une limite, et <b>retenir la première</b> qui les remplit."
   ],
   "exemple": "Léa cherche un appartement depuis trois semaines. Elle en a visité quinze, en garde trois en tête et n’arrive pas à trancher : chaque fois qu’elle penche pour l’un, elle pense à ce qu’avait l’autre. Elle écrit quatre critères : moins de 30 minutes du travail, une chambre calme, moins de 900 € par mois, un parc à côté pour courir. Un seul des trois les remplit tous. Elle signe, et arrête de regarder les annonces.",
   "plus": [
    "Quand vaut-il la peine de chercher plus ?",
    "Quand la décision est lourde et difficile à défaire (un achat immobilier, un traitement médical), comparer davantage est raisonnable. Même là, fixer les critères et le nombre d’options à examiner avant de commencer évite de tourner en rond."
   ],
   "retry": [
    "Malik doit choisir une salle de sport. Il a déjà comparé douze salles sur trois sites d’avis, et hésite encore. Que lui propose ce chapitre ?",
    [
     "Trois critères, puis la première salle qui va.",
     "Visiter les douze salles pour comparer sur place.",
     "Attendre une promotion pour trancher."
    ],
    0
   ],
   "fig": "assez",
   "detail": [
    [
     "Maximiser ou se contenter du suffisant",
     "Chercher le meilleur oblige à tout comparer, et chaque option écartée laisse un « et si ? ». Se contenter du suffisant n’est pas viser bas : c’est fixer la barre <b>avant</b>, puis s’arrêter quand elle est atteinte. L’économiste Herbert Simon avait déjà décrit ces deux façons de choisir."
    ],
    [
     "Mieux payés, moins contents",
     "Chez de jeunes diplômés, ceux qui cherchaient le meilleur emploi possible ont obtenu des salaires de départ plus élevés d’environ 20 %, mais étaient moins satisfaits de leur emploi et plus anxieux pendant la recherche (Iyengar, Wells et Schwartz, 2006). Ces résultats sont des corrélations : c’est surtout la difficulté à trancher et le regret qui pèsent, pas le fait d’avoir des exigences."
    ],
    [
     "Trop de choix : un effet réel, mais pas toujours",
     "L’expérience des confitures (24 parfums attirent plus de monde, 6 font davantage acheter) est célèbre. Une méta-analyse de 50 expériences trouve pourtant un effet moyen proche de zéro. Trop de choix gêne surtout quand les options sont difficiles à comparer et qu’on n’a pas de critères clairs. D’où l’intérêt de les écrire."
    ],
    [
     "Des critères venus des racines",
     "Les meilleurs critères sont ceux qui pèsent chaque jour : sommeil, relations, autonomie, trajet, sécurité financière. Trois à cinq suffisent. Au-delà, on recommence à tout comparer."
    ]
   ],
   "etudes": [
    [
     "Schwartz et ses collègues",
     "2002",
     "Les « maximiseurs » rapportent moins de satisfaction de vie et d’optimisme, et plus de regrets, que ceux qui se contentent du suffisant.",
     "B-C"
    ],
    [
     "Iyengar, Wells et Schwartz",
     "2006",
     "Jeunes diplômés : les maximiseurs gagnent environ 20 % de plus, mais sont moins satisfaits de leur emploi.",
     "B-C"
    ],
    [
     "Scheibehenne et ses collègues",
     "2010",
     "Méta-analyse de 50 expériences : la surcharge de choix n’apparaît que dans certaines conditions ; l’effet moyen est proche de zéro.",
     "B"
    ]
   ],
   "essai": "Pense à un choix que tu repousses : un achat, un séjour, une formation. Écris trois critères indispensables et une date limite. La première option qui les remplit avant la date sera la bonne."
  },
  {
   "nom": "Oser changer",
   "titre": "Dans le doute, faut-il ne rien changer ?",
   "recu": "« Dans le doute, mieux vaut ne rien changer. »",
   "vecu": "Tu as peut-être hésité longtemps avant un changement puis, une fois fait, pensé « j’aurais dû le faire plus tôt ». Ou tu repenses encore, des années après, à une occasion que tu n’as pas saisie.",
   "key": [
    "La peur de perdre pousse à garder le statu quo, même quand changer rendrait plus heureux.",
    "Une perte pèse environ <b>deux fois plus</b> qu’un gain de même taille. Pourtant, des personnes indécises qui ont changé après un pile ou face étaient, six mois plus tard, <b>plus heureuses en moyenne</b>. La parade : rendre le changement <b>réversible avant</b> de décider, puis <b>s’engager</b> une fois décidé, avec une date pour faire le point."
   ],
   "exemple": "Sami hésite depuis deux ans à quitter un travail qui l’use : il dort mal, et le dimanche soir est lourd. Mais il a peur de perdre son ancienneté. Il demande un congé de six mois pour essayer une formation, ce qui rend le changement réversible. Il se donne trois mois sans revenir sur la question, puis fait le point avec trois critères : son sommeil, son énergie le soir, ses finances.",
   "plus": [
    "Et si le changement est une erreur ?",
    "Une erreur est rarement définitive, surtout si le changement a été préparé pour être réversible. Le point à trois mois sert à cela : si les critères (sommeil, liens, énergie) se dégradent nettement, on corrige, comme pour une action du plan qui coûte plus qu’elle n’apporte (chapitre 7)."
   ],
   "retry": [
    "Nora a accepté un poste avec six mois d’essai. Deux semaines plus tard, elle consulte encore chaque soir les offres d’emploi « au cas où ». Que lui dire ?",
    [
     "Continuer : garder toutes les portes ouvertes est plus sûr.",
     "Fixer une date de bilan, ne plus comparer d’ici là.",
     "Démissionner tout de suite, puisqu’elle doute."
    ],
    1
   ],
   "fig": "regret",
   "detail": [
    [
     "L’aversion à la perte",
     "Ce que l’on quitte se voit comme une perte certaine ; ce que l’on gagnerait, comme un gain incertain. Daniel Kahneman et Amos Tversky ont estimé qu’une perte pèse environ deux fois plus qu’un gain de même taille. Le chiffre varie selon les situations et reste discuté, mais le penchant pour le statu quo est bien établi."
    ],
    [
     "Le pile ou face de Levitt",
     "L’économiste Steven Levitt a proposé à des milliers de personnes indécises de tirer leur décision à pile ou face. Celles à qui la pièce disait « change » ont plus souvent changé et, pour les décisions importantes comme quitter un emploi, celles qui ont changé se disaient plus heureuses six mois plus tard. L’échantillon est volontaire : c’est un indice, pas une loi. Il suggère que <b>les indécis restent trop souvent sur place</b>."
    ],
    [
     "Les regrets changent avec le temps",
     "À court terme, on regrette surtout ce qu’on a fait : « je n’aurais pas dû ». Avec les années, ce sont les occasions manquées qui reviennent : « si j’avais osé ». Thomas Gilovich et Victoria Medvec l’ont observé en interrogeant des personnes sur leurs regrets."
    ],
    [
     "Pouvoir revenir, puis s’engager",
     "Une porte de sortie rassure et rend le changement moins risqué : période d’essai, congé, location avant achat. Mais une fois le choix fait, la garder ouverte coûte : Daniel Gilbert et Jane Ebert ont montré qu’on est <b>moins satisfait</b> d’un choix que l’on peut encore défaire, parce qu’on continue de comparer. Donc : réversible pour décider, engagé pour vivre le choix."
    ]
   ],
   "etudes": [
    [
     "Kahneman et Tversky",
     "1979, 1992",
     "Une perte pèse environ deux fois plus qu’un gain de même taille (aversion à la perte), d’où le penchant pour le statu quo.",
     "A-B"
    ],
    [
     "Levitt",
     "2021",
     "Des indécis tirent à pile ou face un grand changement. Pour une décision importante, ceux qui changent sont en moyenne plus heureux six mois plus tard.",
     "B-C"
    ],
    [
     "Gilovich et Medvec",
     "1995",
     "À court terme, on regrette ce qu’on a fait ; à long terme, ce qu’on n’a pas fait.",
     "B"
    ],
    [
     "Gilbert et Ebert",
     "2002",
     "Un choix que l’on peut encore défaire satisfait moins qu’un choix définitif.",
     "B"
    ]
   ],
   "essai": "Pense à une décision que tu repousses. Écris ce que tu perdrais en changeant, puis ce que tu perdrais, dans cinq ans, en ne changeant pas. Cherche ensuite un moyen d’essayer sans tout risquer : un essai, un congé, une première étape."
  }
 ]
};
