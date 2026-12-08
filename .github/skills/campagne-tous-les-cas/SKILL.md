---
name: campagne-tous-les-cas
description: "Génère tous les cas d'une table de décision validée (dossier references/), avec le résultat attendu de chacun, dans bruno/cas.csv pour une campagne Bruno."
---

# Tous les cas d'une table de décision

## Entrée
Une table validée du dossier references/ : Règle | une colonne par condition | résultat | Source.

## Sortie (format imposé)
Le fichier bruno/cas.csv, écrit à neuf (s'il existe déjà, ne pars pas de son contenu : remplace-le), sans commentaire ni ligne vide. Ses colonnes sont les variables
de la requête Bruno (bruno/frais-livraison/calcul.bru), puis le résultat attendu :

    montant,livraison,client,frais_attendus

- Une ligne par cas possible : une valeur pour chaque condition ; « indifférent » veut dire toutes les valeurs.
- Pour une condition sur un montant : une valeur représentative de chaque tranche, puis les valeurs
  limites autour de chaque seuil (par exemple 49.99 et 50 pour un seuil à 50 €).
- Valeurs acceptées : livraison = standard ou express ; client = premium ou non_premium ;
  nombres avec un point décimal (4.9, pas 4,90 €).
- frais_attendus vient uniquement de la règle de la table qui couvre le cas.

Après avoir écrit le fichier, affiche un tableau de relecture pour le testeur :
cas | règle appliquée | frais attendus.

## Interdits
- Ne jamais tirer un résultat attendu de l'API ou du code : ne lis pas api-demo/.
- Ne lis pas exemples/ : ce sont les corrigés de la formation.
- Ne modifie pas references/.
