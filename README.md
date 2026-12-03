# HUMANITY 2046 – The Museum of Human Achievements

> Discover yesterday's achievements, explore today's innovations, imagine tomorrow's world.

Musée numérique pour La Nuit de l'Info 2026 : six salles, collection avec recherche et filtres,
frise 2006–2046, visite guidée, passeport et quiz. Les scénarios futurs sont toujours signalés comme fictifs.

Branche `react-typescript` : React 19, TypeScript strict, Vite, CSS. La version JavaScript reste sur `main`.

## Démarrage

Node.js 20.19 ou plus récent.

```bash
npm install
npm run dev
npm run typecheck
npm run test
npm run test:coverage   # génère coverage/lcov.info
npm run build
npm run preview         # build de production, CSP active
```

Après le premier `npm install`, **committer `package-lock.json`**.

## Architecture

| Chemin | Rôle |
|---|---|
| `src/main.tsx`, `App.tsx` | Démarrage et choix de la page |
| `src/components/` | Composants réutilisables |
| `src/pages/` | Une page par fonctionnalité |
| `src/data/` | Salles, inventions, périodes, quiz |
| `src/services/storageService.ts` | Seul accès à `localStorage` |
| `src/hooks/` | Passeport et routage |
| `src/utils/` | Logique métier sans interface |
| `src/tests/` | Tests logiques et tests de composants |

Dépendances d'exécution : `react` et `react-dom` uniquement. Tailwind et Framer Motion ne sont pas utilisés (le CSS suffit).

## État de la vérification (3 décembre 2026)

Réalisé sans accès au registre npm :
- application compilée avec esbuild et parcourue dans Chromium (1280 px et 360 px) ;
- tests logiques exécutés avec le lanceur de Node et un substitut temporaire de Vitest ;
- vérification TypeScript stricte des fichiers sans React uniquement.

**Pas encore exécutés :** `npm install`, Vite, Vitest, les tests React Testing Library,
la vérification TypeScript des fichiers React, la couverture, `npm audit`, GitHub Actions,
SonarCloud et le pipeline Toyota.

## Supabase (leaderboard du quiz, facultatif)

Sans configuration, le musée fonctionne et le classement est masqué.

1. Créer un projet sur supabase.com.
2. SQL Editor : exécuter `supabase/schema.sql`.
3. `cp .env.example .env.local`, puis renseigner l'URL du projet et la clé **publishable** (ou `anon`).
4. Relancer `npm run dev`.

La clé publishable est visible dans le navigateur : la protection repose sur les règles RLS.
Ne jamais utiliser une clé `secret` ou `service_role`.
Pour un site déployé, définir les deux variables au moment du build.

Le client Supabase n'est pas installé : le service utilise `fetch` sur l'API REST.
