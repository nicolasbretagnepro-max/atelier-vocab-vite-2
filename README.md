# Atelier Vocabulaire - Version Vite

Cette version reprend l'application existante dans un projet Vite + React, avec l'objectif de conserver le comportement actuel tout en supprimant React/Babel chargés depuis CDN.

## Commandes

```bash
npm install
npm run dev
npm test
npm run build
```

## Points conservés

- mêmes clés de stockage local (`atelier_vocab_profile`, `atelier_vocab_progress`, etc.) ;
- même génération d'identifiants de mots ;
- mêmes Gists de vocabulaire et de figures de style ;
- mêmes exports/imports de profil ;
- même logique de révision, XP, streak, mots dus et mots fragiles ;
- même manifeste PWA et mêmes icônes.

## Déploiement GitHub Pages

Le fichier `vite.config.js` utilise `base: './'`, ce qui permet de publier le contenu de `dist/` dans un dépôt GitHub Pages séparé sans dépendre du nom du repository.

Pour déployer :

```bash
npm install
npm run build
```

Publier ensuite le dossier `dist/` via GitHub Pages ou une GitHub Action.

Une GitHub Action prête à l'emploi est fournie dans `.github/workflows/deploy.yml`. Dans le nouveau repository, activer GitHub Pages avec la source `GitHub Actions`.

## Migration progressive

La première étape garde volontairement `src/App.jsx` proche du fichier historique afin de limiter les régressions. Les prochaines extractions naturelles sont :

- `storage/` pour le profil et `localStorage` ;
- `learning/` pour `gradeWord`, `candidates`, `wordStatus` ;
- `data/` pour normalisation, validation et sources Gist ;
- `components/`, `tabs/` et `modals/` pour l'interface.
