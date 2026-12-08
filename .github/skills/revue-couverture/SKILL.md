---
name: revue-couverture
description: "Compare la table de décision validée d'une user story (dossier references/) avec ses scénarios de test existants : quelle règle est couverte par quel scénario, lesquelles ne le sont pas, lesquelles le sont en double, et quels scénarios contredisent la table."
---

# Revue de couverture d'une user story

## Entrée
- La table de décision validée, dans references/.
- Les scénarios de test existants de la user story (fichiers .feature, ou tests copiés depuis Xray).

## Démarche
1. Pour chaque scénario, relève ses valeurs (une par condition de la table) et son résultat attendu.
2. Rattache le scénario à la règle dont il satisfait toutes les conditions. Ne te fie jamais au nom
   du scénario : seules ses valeurs comptent.
3. Compare son résultat attendu à celui de la règle.

## Sortie (format imposé)
Un seul tableau, une ligne par règle de la table :

| Règle | Scénarios qui la couvrent | Statut |

Statut, une seule valeur parmi :
- Couverte : un scénario, avec le bon résultat attendu.
- En double : plusieurs scénarios pour la même règle.
- Non couverte : aucun scénario.
- Contredit la table : un scénario attend un autre résultat que la règle. Indique les deux valeurs.

Sous le tableau, et seulement s'il y en a :
- les scénarios qui ne correspondent à aucune règle ;
- pour chaque règle non couverte, un scénario proposé en Gherkin, dans le style des scénarios existants.

## Interdits
- Ne modifie ni la table de references/, ni les scénarios existants : tu proposes, le testeur décide.
- Ne tire jamais un résultat attendu de l'application ou du code : seule la table fait foi.
- Ne lis pas exemples/ : ce sont les corrigés de la formation.
