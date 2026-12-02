# Gate 1 · Rien n'entre dans Yest sans validation

| n° | Critère | Vérifié par |
|---|---|---|
| 1 | Chaque règle cite sa source : critère de la US ou réponse du PO. | script |
| 2 | Aucune règle n'a le code pour source. | script |
| 3 | Chaque cas possible donne un seul résultat. | script |
| 4 | Chaque question au PO a une réponse. | testeur |
| 5 | Le testeur relit et valide la table entière. | testeur |

Script (critères 1 à 3) :

    node .github/skills/conception-table-decision/verifier-table.js conception/<nom-de-la-us>.table.md

Si non : retour à l'étape table, avec le motif.
Si oui : le testeur déplace la table validée de conception/ vers references/ (le rôle de Yest dans ce dépôt).
