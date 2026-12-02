# Bonheur, la méthode Fleur
- Objectif : rendre accessible ce que la science sait aujourd’hui du bonheur, et aider chacun à choisir quoi changer maintenant (questionnaire d’auto-orientation, plan sur 7 jours, L’Art d’être heureux).
- Adresse : https://bonheur.ddlab.fr (public)
- Noms (David, 1er décembre 2026, comme Papillon) : **la méthode Fleur**, en trois étapes : **1 · Les racines** (page Comprendre, `#comprendre`), **2 · Le test** (le questionnaire, `#questionnaire`), **3 · Votre fleur** (le rapport). Les adresses et les noms de code ne changent pas.
- Statut : En ligne
- Hébergement : Worker Cloudflare `bonheur` (déployé par Workers Builds à chaque push sur `main`) ; données : aucune (réponses dans le navigateur)
- Prochaine action : relire la refonte calquée sur Psytest (accueil, Comprendre, questionnaire par parties, plan imprimable).

Ce dépôt contient un rapport scientifique, critique et opérationnel sur le bonheur humain, structuré en fichiers Markdown.

Objectif : conserver l'intégralité du rapport initial, ses sources, ses distinctions méthodologiques et ses conclusions pratiques, puis ajouter des supports d'analyse utilisables : tableaux de bord, infographies proposées, questionnaire d'auto-orientation et matrice d'actions.

## Site web

Le site a la même structure que [Psytest](https://psytest.ddlab.fr) : même charte DD Lab, même navigation, même découpage du code.

| Page | Adresse | Contenu |
|---|---|---|
| Accueil | `#` | Sur le modèle de l’accueil de Papillon : l’accroche (« On te vend le bonheur. La science l’étudie. » : le business du bonheur face à 2 500 ans de réflexion et à la recherche publique, et de vraies actions) et la fleur de Camille, son histoire en six temps, « Une fleur, pas une note », les trois étapes (Comprendre → questionnaire → votre fleur) avec extraits, « Et après ? ». À l’ouverture du site, quelle que soit la page, une fenêtre de bienvenue (comme celle de Papillon) dit les deux temps, que rien n’est envoyé, et propose de reprendre avec son fichier. |
| Comprendre | `#comprendre`, `#comprendre/<chapitre>`, `#comprendre/garder` | Conduit comme une formation (modèle : la chrysalide de Papillon) : une entrée (objectif, parcours en quatre temps, l’essentiel en six idées), puis un chapitre par page (`docs/01` à `docs/08`) conduit **pas à pas** comme les chapitres de la chrysalide : point de départ, une notion à la fois, **enseignée puis appliquée** (`app/lecons.js` : l’idée reçue, « tu l’as sûrement senti » (le vécu), ce qu’il faut savoir, un schéma ou une courbe (`app/schemas.js`, parfois interactif, par exemple la courbe d’adaptation hédonique), « comprendre en détail », un exemple, « ce que montrent les études » (auteurs, année, résultat, niveau de preuve), « essaie maintenant », « pour aller plus loin », puis une situation à résoudre ; en cas d’erreur, l’explication et « Appliquer à un autre exemple », comme dans la chrysalide), synthèse (« À retenir », la pièce que le chapitre ajoute à la fleur et où la retrouver dans le rapport, chapitre suivant). La fleur se construit ainsi en huit pièces, point d’étape après le chapitre 4. Le texte complet reste en « version longue » repliée. Barre de parcours et « Enregistrer ma progression » dans l’en-tête. « Pour finir » : dix actions, six erreurs, puis le test final, qui s’ouvre quand les huit chapitres sont terminés et délivre **le diplôme de Comprendre** : une image PNG à garder, dont la clé (bloc `tEXt`, `app/diplome.js`) **ouvre le questionnaire**, comme le diplôme de la chrysalide de Papillon. La progression reste dans ce navigateur (`app/parcours.js`) et voyage dans le fichier de reprise. |
| Le questionnaire | `#questionnaire` | Fermé tant que le diplôme de Comprendre n’est ni téléchargé ni chargé (décision de David, 1er décembre 2026) ; « Charger mon diplôme ou mon fichier » l’ouvre sur un autre appareil ; les personnes qui avaient déjà des réponses gardent l’accès. Présentation (« Prêt(e) à voir votre fleur ? », repères chiffrés, calcul, conseils), point d’étape à mi-chemin, rappel « Avant de voir votre fleur », puis une partie par domaine (`#questionnaire/1` à `/12`) : écran d’ouverture, **une question à la fois** (réponse au toucher ou au clavier, la suivante arrive d’elle-même, mots clés soulignés, période en pastille), puis un résumé de la partie. Comme sur Papillon (papillon.ddlab.fr). |
| Ta fleur | `#plan` | « Ta fleur en une page » d’abord (la fleur, à travailler, à surveiller, ce qui te porte, par quoi commencer, questions à emporter), puis « Avant de lire » et cinq étapes posées en questions (cette semaine, ce qui pèse, ce qui te porte, tous les pétales, et maintenant ?), chacune reliée au chapitre de Comprendre qui l’éclaire ; réponses en annexe ; imprimable en PDF. |
| Exemple | `#exemple` | Le rapport de Camille, exemple fictif calculé par le même moteur. |
| L’Art d’être heureux | `#art/adulte`, `#art/jeunesse` | Les 50 règles, par ressenti, thème ou au hasard. |
| Méthode et sources | `#methode` | Principes, niveaux de preuve, calcul du questionnaire, documents complémentaires (`#lire/<document>`). |

**Progression jamais perdue** (1er décembre 2026) : tout est gardé dans ce navigateur à chaque geste, sans rien envoyer. Dans les racines, les réponses de chaque notion et l’étape ouverte de chaque chapitre, et les réponses du test final (`bonheur-comprendre-v1`, rejouées au retour) ; dans le test, les réponses (`bonheur-questionnaire-v3`) et la question ouverte (`bonheur-lieu-v1`, dernier endroit des racines, du test ou de la fleur). En revenant sur le site par son adresse, on reprend là où l’on s’était arrêté, avec un court message, sans la fenêtre d’accueil ; celle-ci ne s’ouvre qu’une fois par onglet. Les boutons « Faire une pause » et « Enregistrer ma progression » restent : le fichier de reprise **v2** transporte aussi l’étape ouverte et les réponses intermédiaires des Racines et du quiz final. Les réponses sont associées aux identifiants stables de chaque question, afin d’éviter leur déplacement lors d’une évolution du questionnaire. Les fichiers **v1** sont relus de façon prudente : en cas de changement, seules les correspondances fiables sont rétablies, avec avertissement.

Les anciennes adresses (`#/synthese`, `#/guide`, `#/lire/…`, `#/art-heureux/…`, `#/tableau-de-bord`, `#/sources`) redirigent vers les nouvelles. Les réponses déjà enregistrées dans le navigateur sont conservées (même clé de stockage).

### Journal du questionnaire

- **2026.12.01 (audit technique, PR #11)** : identifiants stables de 60 questions et sauvegardes v2 ; aucune modification des seuils ni du sens des questions. Ajout des tests de transfert et de navigateur. Rapport : [`docs/audits/2026-12-01-tracabilite-correctifs-techniques.md`](docs/audits/2026-12-01-tracabilite-correctifs-techniques.md).

- **2026.12.01 (tutoiement)** : tout le site passe au « tu » (demande de David) ; questions, réponses et actions réécrites au « tu », sens, mots clés, seuils et calcul inchangés (version non changée : les fichiers de reprise se relisent sans avertissement).
- **2026.12.01** : ajout d’un champ `ask` par domaine (« question à emporter »), affiché seulement dans le rapport. Questions, réponses, seuils et calcul inchangés.
- **2026.11.19** : les réponses s’écrivent en mots (« Non, pas du tout », « Plutôt non », « En partie », « Plutôt oui », « Oui, tout à fait ») au lieu de « très défavorable » à « solide » ; codes 0 à 4, questions, seuils et calcul inchangés (les fichiers de reprise se relisent sans avertissement). Ajout de 1 à 3 mots clés par question (champ `keys`), soulignés à l’écran seulement.

### Organisation du code (comme Psytest)

| Dossier ou fichier | Rôle |
|---|---|
| `app/index.html` | Squelette de la page |
| `app/main.js` | Navigation, questionnaire, pause et reprise, rapport, fils d’Ariane |
| `app/home.js`, `comprendre.js`, `presentation.js`, `methode.js`, `art.js` | Une page chacun |
| `app/fleur.js` | La fleur (SVG pur) : un pétale par domaine, longueur = score, couleur = zone |
| `app/exemple.js` | Camille, l’exemple fictif (réponses inventées, histoire de l’accueil) et la fleur en huit pièces de Comprendre |
| `app/diplome.js` | Le diplôme de Comprendre : dessin, clé rangée dans l’image PNG et relue au chargement |
| `app/parcours.js` | Où l’on en est dans Comprendre : chapitres terminés, test final, ouverture du questionnaire |
| `app/formation.js` | Accompagnement de Comprendre : objectifs, idées de départ, exercices, test final (le fond reste dans `docs/`) |
| `app/lecons.js` | Les 24 notions de Comprendre, enseignées avant d’être appliquées : idée reçue, vécu, ce qu’il faut savoir, détail, exemple, études citées, essai, pour aller plus loin, et un autre exemple en cas d’erreur (tiré de `docs/01` à `docs/08` et `docs/references-top-50.md`) |
| `app/schemas.js` | Une figure par notion (SVG pur, couleurs de la charte) : courbes, schémas, certaines interactives ; « Schéma, sans données réelles » quand la figure illustre un mécanisme |
| `app/engine.js` | Calcul des scores, priorités et plan (fonctions pures, testées) |
| `app/resume.js` | Fichier de reprise (.txt) |
| `app/report.js` | Rapport « Votre fleur » (et l’exemple `#exemple`) |
| `app/markdown.js` | Rendu des documents `docs/*.md` |
| `app/content.js`, `app/data/questionnaire.json` | Textes du site et questionnaire |
| `app/style.css`, `app/home.css` | Charte et pages reprises de Psytest ; `app/bonheur.css` pour les compléments |
| `scripts/bundle.py` | Assemble `site/` : une page autonome (polices, contenus et code intégrés) + images et PDF |
| `tests/` | `npm test` (node --test) |

Construire et voir le site en local :

```bash
python3 scripts/bundle.py
python3 -m http.server 8000 -d site
```

Puis ouvrir `http://localhost:8000`. Le fond reste dans `docs/*.md` : modifier un document suffit, la page est régénérée.

En ligne : le Worker Cloudflare `bonheur` ([`wrangler.jsonc`](wrangler.jsonc), [`worker.js`](worker.js)) sert `site/` sous bonheur.ddlab.fr. Workers Builds lance `python3 -X utf8 scripts/bundle.py` puis `npx wrangler deploy` à chaque push sur `main`. Avec Wrangler authentifié sur le compte DD Lab : `python3 -X utf8 scripts/bundle.py && npx wrangler deploy`.

Le workflow GitHub Actions [`pages.yml`](.github/workflows/pages.yml) lance les tests et publie aussi une copie sur GitHub Pages (ancienne adresse pnp06.github.io/bonheur).

## Structure du dépôt

| Fichier | Contenu |
|---|---|
| [`docs/00-index-du-guide.md`](docs/00-index-du-guide.md) | Sommaire général, méthode, mode d'emploi et chemin de lecture. |
| [`docs/00-rapport-complet.md`](docs/00-rapport-complet.md) | Rapport consolidé complet en un seul fichier, pour éviter toute perte de contenu. |
| [`docs/01-definir-le-bonheur.md`](docs/01-definir-le-bonheur.md) | Définitions scientifiques : plaisir, satisfaction, bien-être subjectif, eudémonie, sens, qualité de vie, flourishing et santé mentale. |
| [`docs/02-neuroscience.md`](docs/02-neuroscience.md) | Neuroscience du bien-être : circuits, neurotransmetteurs, erreurs de vulgarisation et niveau de preuve. |
| [`docs/03-determinants-majeurs.md`](docs/03-determinants-majeurs.md) | Déterminants majeurs du bonheur, classement, mécanismes et tableau comparatif. |
| [`docs/04-illusions-humaines.md`](docs/04-illusions-humaines.md) | Adaptation hédonique, biais de projection, comparaison sociale, matérialisme, FoMO, illusion du succès, illusion romantique et illusion de contrôle. |
| [`docs/05-philosophies.md`](docs/05-philosophies.md) | Comparaison entre données scientifiques modernes et philosophies pratiques. |
| [`docs/06-systeme-exploitation.md`](docs/06-systeme-exploitation.md) | Modèle de pilotage du bonheur comparable à un tableau de bord de gestion des risques. |
| [`docs/07-plan-action.md`](docs/07-plan-action.md) | Plan d'action en trois niveaux : effet maximal/effort minimal, habitudes structurantes, optimisation avancée. |
| [`docs/08-dix-variables.md`](docs/08-dix-variables.md) | Les 10 variables à optimiser sur plusieurs décennies et leurs interactions. |
| [`docs/09-synthese-executive.md`](docs/09-synthese-executive.md) | Synthèse exécutive, 20 enseignements, 10 erreurs, 10 actions rentables. |
| [`docs/questionnaire-operationnel.md`](docs/questionnaire-operationnel.md) | Questionnaire pratique pour orienter les actions individuelles à partir des déterminants documentés. |
| [`docs/tableau-de-bord-risques-bonheur.md`](docs/tableau-de-bord-risques-bonheur.md) | Tableau de bord détaillé avec indicateurs, seuils et actions correctives. |
| [`docs/matrice-actions.md`](docs/matrice-actions.md) | Matrice opérationnelle des actions : bénéfices, preuve, difficulté, délai, risques et limites. |
| [`docs/infographies-et-visualisations.md`](docs/infographies-et-visualisations.md) | Propositions d'infographies et diagrammes Mermaid exploitables dans GitHub. |
| [`docs/references-top-50.md`](docs/references-top-50.md) | Bibliographie commentée, top 50 références scientifiques et classement des preuves. |

## Principes méthodologiques

- Priorité aux méta-analyses, revues systématiques, essais randomisés et cohortes longitudinales.
- Séparation explicite entre faits établis, hypothèses plausibles, controverses et mythes populaires.
- Causalité indiquée seulement lorsqu'elle est raisonnablement appuyée par le design des études.
- Orientation vers l'action sans langage motivationnel ni injonction morale.
- Conservation des sources et des limites de preuve.

## Usage recommandé

1. Lire d'abord la [`synthèse exécutive`](docs/09-synthese-executive.md).
2. Passer le questionnaire du site pour repérer 1 à 3 domaines prioritaires.
3. Appliquer une à trois actions concrètes pendant 7 jours, sans transformer le questionnaire en diagnostic.
4. Conserver les domaines protecteurs identifiés dans la synthèse.
5. Réévaluer dans 2 à 4 semaines, puis approfondir avec le [`tableau de bord`](docs/tableau-de-bord-risques-bonheur.md), la [`matrice actions`](docs/matrice-actions.md) ou le [`rapport complet`](docs/00-rapport-complet.md).

## Avertissement

Ce contenu relève de l'information scientifique générale et de l'aide à la décision. Il ne remplace pas une évaluation médicale, psychologique ou psychiatrique en cas de trouble mental, douleur chronique, insomnie sévère, idées suicidaires, addiction, traumatisme, violence relationnelle ou isolement majeur.
