# Intégration Toyota (Sécurité, qualité, Kaizen)

**État : en bonne voie.** La discipline d'ingénierie (CI, dépendances, couverture, commits) est en place.
Il ne reste que les éléments qui dépendent de l'organisateur ou des réglages GitHub/SonarCloud (voir ci-dessous).

## En attente de l'organisateur
- [ ] Modèle officiel `workflow_call` (les trois lignes exactes)
- [ ] Empreinte d'identité

Les insérer **sans aucune modification**, à l'emplacement indiqué par l'organisateur, dès réception.

## GitHub
- [x] Dépôt créé, branche `main` poussée (`github.com/medleminabede-cmyk/humanity`) — à confirmer **public**
- [x] CI (`.github/workflows/ci.yml`) : `npm ci`, `typecheck`, `test:coverage`, `build`, `audit`, upload du rapport LCOV
- [x] `package-lock.json` committé → `npm ci` reproductible en CI
- [x] Dependabot configuré (`.github/dependabot.yml` : `npm` + `github-actions`, hebdomadaire)
- [ ] Ajouter `SONAR_TOKEN` dans Settings → Secrets and variables → Actions (jamais dans le code)
- [ ] Protéger `main` : pull request obligatoire, contrôles `quality` et Quality Gate requis
- [ ] Activer Dependabot **alerts** et **Secret scanning** (Settings → Code security — distinct du fichier `dependabot.yml`)

## SonarCloud
- [ ] Importer le dépôt, puis renseigner `sonar-project.properties` (`sonar.projectKey` et `sonar.organization` sont encore des valeurs à remplacer)
- [ ] Vérifier la méthode d'analyse attendue (le modèle officiel peut lancer lui-même l'analyse)
- [ ] La couverture n'apparaît que si l'analyse tourne en CI, après `npm run test:coverage`
- [ ] Vérifier que le Quality Gate est vert sur une vraie analyse

## Qualité — état mesuré localement (4 décembre 2026)
| Mesure | Résultat |
|---|---|
| Commits | 46 (minimum requis : 20) |
| `npm run typecheck` | ✅ aucune erreur |
| `npm run test` | ✅ 25 / 25 tests |
| Couverture (`npm run test:coverage`) | 88,9 % lignes / 85,7 % branches / 89,6 % fonctions |
| `npm run build` | ✅ sans erreur |
| `npm run audit` (`--audit-level=high`) | ✅ 0 vulnérabilité (7 corrigées le 4/12, dont 2 critiques, via mise à niveau de Vitest 3 → 5.1.2) |

## Kaizen
Pour chaque amélioration : une branche, un test, un commit descriptif, une pull request.
Aucun commit vide.
