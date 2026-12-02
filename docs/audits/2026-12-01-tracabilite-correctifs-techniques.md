# Bonheur — Traçabilité de l'audit et des correctifs techniques

**Date :** 1er décembre 2026  
**Dépôt :** [PNP06/bonheur](https://github.com/PNP06/bonheur)  
**Référence auditée :** main, commit `3ba56eb8444362137ba723891383dcb2a6c506fc`  
**Branche :** `fix/audit-fiabilite-2026-12-01`  
**Revue :** [pull request #11](https://github.com/PNP06/bonheur/pull/11) — **brouillon, sans fusion ni mise en production**.

## 1. Objet et méthode

Supprimer les incohérences identifiées dans l'audit technique du questionnaire, de la fleur, de la sauvegarde, du diplôme et du Worker, sans modifier les réponses, les seuils métier (sauf application uniforme du seuil déjà existant), le fond scientifique ni le parcours pédagogique. Les changements sont isolés sur une branche dédiée.

L'audit initial du 1er décembre constatait **35 tests unitaires réussis**, mais une couverture insuffisante des migrations et transitions d'état. Une réussite de CI ne démontre pas à elle seule l'absence de défauts ; le contrôle des scénarios réels doit la compléter.

## 2. Matrice de traçabilité

| ID | Priorité | Anomalie | Correction | Fichiers | Vérification |
|---|---|---|---|---|---|
| BNH-01 | P1 | Un domaine avec 1 ou 2 réponses pouvait produire un pétale coloré alors qu'il était exclu des priorités. | `summaries()` distingue `rawScore` et `score` éligible ; score nul sous `minAnswers` et couleur neutre. | `app/engine.js` | Test de score partiel. |
| BNH-02 | P1 | Une sauvegarde ancienne pouvait réaffecter les réponses à de mauvais domaines après réordonnancement. | Sauvegarde v2 avec ID stable pour chaque domaine/question et écran identifié par ID. | `app/data/questionnaire.json`, `app/resume.js` | Permutation des domaines/questions. |
| BNH-03 | P1 | Le fichier de reprise n'emportait pas les réponses d'un chapitre ou du quiz final en cours. | Ajout des événements et étapes dans le fichier v2, import validé sans effacement de l'état local. | `app/parcours.js`, `app/resume.js`, `app/main.js` | Aller-retour de fichier. |
| BNH-04 | P2 | Un questionnaire complet avec « Couple » ignoré ne revenait pas automatiquement au rapport. | Condition d'achèvement fondée sur `progress.done` et non sur les seules réponses explicites. | `app/main.js` | Test « facultatif ignoré ». |
| BNH-05 | P2 | Le diplôme conservait l'ancien score après amélioration au test final. | Renouvellement de la clé affichée en conservant la date initiale. | `app/parcours.js` | Test de deuxième tentative. |
| BNH-06 | P2 | PNG altéré : lecture insuffisamment bornée, exceptions d'import non gérées. | Vérification des limites PNG, CRC des métadonnées, limite 10 Mo et capture des erreurs asynchrones. | `app/diplome.js`, `app/main.js` | CRC et longueur corrompus. |
| BNH-07 | P2 | Le changement de formulation pouvait produire une compatibilité trompeuse des fichiers v1. | Lecture v1 directe si empreinte concordante ; sinon rapprochement par domaine et texte exact de question, avertissement ou refus. | `app/resume.js` | Formats v1/v2, reformulation. |
| BNH-08 | P3 | Une image/PDF absent pouvait rediriger silencieusement vers l'accueil. | Le Worker délègue à `ASSETS.fetch()` et laisse remonter le statut HTTP. | `worker.js` | 404 et POST interdit. |
| BNH-09 | P3 | Un reliquat de vouvoiement existait dans le rapport. | « Refais le test » au lieu de « Refaites le test ». | `app/report.js` | Relecture. |
| BNH-10 | Qualité | La CI ne reproduisait pas le fonctionnement d'un navigateur. | Workflow PR distinct sans publication, tests Chromium sur écrans mobile/ordinateur, reprise de question et import de progression. | `.github/workflows/verify.yml`, `tests/browser.smoke.mjs`, `tests
