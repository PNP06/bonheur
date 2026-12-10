# Bonheur

Communiquer en français. Lire `README.md` avant de modifier le site.

## Structure à préserver

Le site suit la structure de Psytest (dépôt `PNP06/Psytest`), demandée par David le 12 novembre 2026 :
mêmes pages de lecture (accueil, Comprendre, page de présentation du questionnaire, Méthode), même questionnaire
par parties avec fils d'Ariane latéraux, même rapport imprimable, même charte DD Lab (`app/style.css` et
`app/home.css` sont repris de Psytest), même assemblage en une page par `scripts/bundle.py`.
Depuis le 19 novembre 2026, la référence d’ergonomie est Papillon (papillon.ddlab.fr, même dépôt Psytest) : Comprendre conduit comme sa chrysalide
(`app/formation.js`), questionnaire une question à la fois comme le sien (`app/main.js`).
Bonheur garde son propre contenu : le guide (`docs/*.md`), le questionnaire (`app/data/questionnaire.json`)
et L'Art d'être heureux (`Artheureux/`).

- Le fond du guide reste dans `docs/*.md` : ne pas le recopier dans le code. `app/content.js` ne fait que l'organiser.
- Toute modification du questionnaire (question, seuil, action) se fait dans `app/data/questionnaire.json` et se documente.
- Le site **tutoie** partout (décision de David, 1er décembre 2026) : accueil, Comprendre, test, rapport, diplôme, fenêtres, méthode, `docs/questionnaire-operationnel.md`. Garder le « tu » dans tout nouveau texte. Seules les règles adultes de L’Art d’être heureux (`Artheureux/data/adult.json`, texte du livre) restent au « vous ».
- Le questionnaire est une aide à l'orientation, pas un diagnostic ni une échelle validée : ne pas le présenter autrement.
- Les réponses ne quittent jamais le navigateur (stockage local et fichier de reprise). Ne pas ajouter de service externe ;
  les seules exceptions sont Mermaid, chargé depuis jsDelivr uniquement sur la page Visualisations, et le pied de page
  commun DDlab `https://ddlab.fr/pied.js` (© et mentions légales, partagé par les sites DDlab ; gardé par décision de David
  le 10 décembre 2026, à ne pas retirer lors d’un audit).
- Les noms de premier niveau des modules `app/*.js` doivent rester uniques : `scripts/bundle.py` les concatène dans une seule portée.

## Vérifier

```bash
npm test                      # moteur, fichier de reprise, contenus, génération de la page
python3 scripts/bundle.py     # génère site/
python3 -m http.server 8000 -d site
```

## Publication

Worker Cloudflare `bonheur` (Custom Domain bonheur.ddlab.fr), comme Psytest : Workers Builds relie ce dépôt au Worker
et lance `python3 -X utf8 scripts/bundle.py` puis `npx wrangler deploy` à chaque push sur `main` (voir `wrangler.jsonc`).
Le workflow `.github/workflows/pages.yml` lance aussi les tests et publie une copie sur GitHub Pages (ancienne adresse).
Lire les règles de `PNP06/ddlab/AGENTS.md` avant de toucher au domaine ou au Worker.

Ne jamais publier `Artheureux/original.pdf` ni les fichiers `.docx` de travail (le workflow le vérifie).
