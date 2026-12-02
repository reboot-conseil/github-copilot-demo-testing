# Gate 2 · Un test qui passe ne suffit pas

| n° | Critère | Vérifié par |
|---|---|---|
| 1 | Le test passe, ou échoue sur un écart déjà identifié. | exécution |
| 2 | On casse volontairement la règle : le test doit échouer. | testeur |
| 3 | L'attendu n'a pas été modifié par l'agent. | testeur (git diff) |
| 4 | Le healer n'a touché qu'aux sélecteurs. | testeur (git diff) |

Casser la règle : dans une branche locale, passer les frais express de 9,90 € à 9,99 €
dans api-demo/server.js, relancer. Si le test reste vert, il ne teste rien.
