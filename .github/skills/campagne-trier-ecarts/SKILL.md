---
name: campagne-trier-ecarts
description: "Trie les cas en échec d'une campagne Bruno (bruno/resultats.json) : bug du code ou règle à revoir avec le PO, et rédige un ticket par écart."
---

# Trier les écarts d'une campagne

## Entrée
- bruno/resultats.json, écrit par npm run bruno.
- La table validée du dossier references/.

## Démarche
1. Garde les cas en échec (testResults dont le status n'est pas « pass »).
2. Regroupe-les par règle de la table : un écart = une règle que l'application ne respecte pas.
3. Pour chaque écart, relis la règle et sa source :
   - source claire (critère d'acceptation ou réponse du PO) : bug du code ;
   - table ou source ambiguë : règle à revoir avec le PO.

## Sortie (format imposé)
Un ticket par écart, et rien d'autre :

- Titre
- Type : bug du code ou règle à revoir
- Règle et source (ex. R3 · Critère 1)
- Reproduction : une ligne de bruno/cas.csv
- Attendu / Obtenu
- Autres cas touchés

## Interdits
- Ne jamais proposer de modifier un résultat attendu pour faire passer un cas.
- Ne modifie ni bruno/cas.csv, ni references/.
