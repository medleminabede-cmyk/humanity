# HUMANITY 2046 – The Museum of Human Achievements

> Discover yesterday's achievements, explore today's innovations, imagine tomorrow's world.

Musée numérique pour La Nuit de l'Info 2026 : six salles, collection avec recherche et filtres,
frise 2006–2046, visite guidée, passeport et quiz. Les scénarios futurs sont toujours signalés comme fictifs.

## Démarrage

Node.js 20.19 ou plus récent.

```bash
npm install
npm run dev            # développement
npm run test           # tests unitaires
npm run test:coverage  # couverture + coverage/lcov.info
npm run build          # production dans dist/
npm run preview        # tester le build (CSP active)
```

Après le premier `npm install`, **committer `package-lock.json`**.

## Fichiers importants

| Chemin | Rôle |
|---|---|
| `index.html` | Structure commune et navigation |
| `src/js/main.js`, `app.js` | Démarrage, affichage des pages, états d'erreur |
| `src/js/navigation.js` | Routage par `#`, validation |
| `src/js/dom.js` | Création sûre des éléments |
| `src/js/home.js`, `museum.js` | Accueil et salles |
| `src/js/collections.js`, `search.js` | Collection, fiche détaillée, recherche, filtres, tri |
| `src/js/timeline.js`, `guided-tour.js` | Frise et visite guidée |
| `src/js/passport.js`, `storage.js` | Tampons et stockage local |
| `src/js/quiz.js` | Quiz |
| `src/data/` | Salles, inventions, questions |
| `src/tests/` | Tests (un petit faux DOM évite une dépendance) |
| `public/images/` | Illustrations SVG originales |
| `docs/TOYOTA.md` | Étapes restantes pour le défi Toyota |

Les images sont dans `public/` (et non `src/assets/`) pour garder des adresses stables.

## Ajouter une invention

Ajouter un objet dans `src/data/inventions.js` et une image `public/images/<id>.svg`.
Un événement non réalisé doit avoir `status: "fictional"`.

## État de la vérification (3 décembre 2026)

Réalisé sans accès au registre npm :
- 35 tests réussis avec le lanceur de Node et un substitut temporaire de l'API Vitest ;
- pages parcourues dans Chromium (1280 px et 360 px), fichiers source servis directement.

**Pas encore exécutés :** `npm install`, Vite (dev et build), Vitest, rapport LCOV de Vitest,
`npm audit`, GitHub Actions, SonarCloud, pipeline Toyota.
