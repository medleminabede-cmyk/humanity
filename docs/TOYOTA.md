# Intégration Toyota (Sécurité, qualité, Kaizen)

**État : non configurée.** Le pipeline officiel n'a ni été ajouté ni exécuté.

## En attente de l'organisateur
- [ ] Modèle officiel `workflow_call` (les trois lignes exactes)
- [ ] Empreinte d'identité

Les insérer **sans aucune modification**, à l'emplacement indiqué par l'organisateur.

## GitHub
- [ ] Créer un dépôt public et pousser la branche `main`
- [ ] Ajouter `SONAR_TOKEN` dans Settings → Secrets and variables → Actions (jamais dans le code)
- [ ] Protéger `main` : pull request obligatoire, contrôles `quality` et Quality Gate requis
- [ ] Activer Dependabot alerts et Secret scanning

## SonarCloud
- [ ] Importer le dépôt, puis renseigner `sonar-project.properties`
- [ ] Vérifier la méthode d'analyse attendue (le modèle officiel peut lancer lui-même l'analyse)
- [ ] La couverture n'apparaît que si l'analyse tourne en CI, après `npm run test:coverage`
- [ ] Vérifier que le Quality Gate est vert sur une vraie analyse

## Kaizen
Pour chaque amélioration : une branche, un test, un commit descriptif, une pull request.
Aucun commit vide.
