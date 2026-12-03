# Sécurité

Application statique : pas de serveur, de compte, de clé d'API ni de donnée personnelle.

| Risque | Mesure |
|---|---|
| XSS | React échappe le texte ; aucun `dangerouslySetInnerHTML` |
| URL malveillante | Routes validées par liste blanche et expression régulière |
| Saisie | Recherche limitée à 80 caractères, jamais interprétée comme code ou expression régulière |
| `localStorage` altéré ou indisponible | Lecture protégée, seules les salles connues sont conservées |
| Ressources externes | Aucune. CSP injectée dans le build de production |
| Dépendances | `react` et `react-dom` à l'exécution ; `npm audit` en CI et Dependabot |

Limites : la CSP est une balise `meta` (pas de `frame-ancestors`, qui exige un en-tête HTTP).
La progression du passeport est modifiable par le visiteur : elle n'a aucune valeur de preuve.

## Leaderboard Supabase

Ce service ajoute un serveur et une donnée publique (pseudonyme et score).
RLS activée ; lecture et insertion seules ; contraintes en base ; clés secrètes refusées par l'application.

Limites : les scores sont calculés dans le navigateur, donc falsifiables. Aucune limitation de débit
ni modération : n'importe qui peut ajouter des entrées. Supprimer les abus depuis le tableau de bord.
Ne pas présenter ce classement comme fiable.
