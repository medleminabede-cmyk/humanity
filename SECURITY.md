# Sécurité

Application statique : pas de serveur, de compte, de clé d'API ni de donnée personnelle.

| Risque | Mesure |
|---|---|
| XSS | Aucun `innerHTML` ; tout le texte passe par des nœuds texte (`src/js/dom.js`) |
| URL malveillante | Routes validées par liste blanche et expression régulière |
| Saisie | Recherche limitée à 80 caractères, jamais interprétée comme code ou expression régulière |
| `localStorage` altéré ou indisponible | Lecture protégée, seules les salles connues sont conservées |
| Ressources externes | Aucune. CSP injectée dans le build de production |
| Dépendances | Trois outils de développement ; `npm audit` en CI et Dependabot |

Limites : la CSP est une balise `meta` (pas de `frame-ancestors`, qui exige un en-tête HTTP).
La progression du passeport est modifiable par le visiteur : elle n'a aucune valeur de preuve.
