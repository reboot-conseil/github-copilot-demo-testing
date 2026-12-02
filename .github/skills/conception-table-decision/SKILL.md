---
name: conception-table-decision
description: Rédige le brouillon de table de décision d'une user story à partir de ses critères d'acceptation et des réponses du PO, chaque règle avec sa source, puis lance le script de vérification de la Gate 1.
---

# Brouillon de table de décision

## Entrée
- La user story et ses critères d'acceptation.
- Les réponses du PO aux questions de conception-challenger-us.

## Sortie (format imposé)
Un fichier conception/<nom-de-la-us>.table.md contenant un seul tableau Markdown :

| Règle | <une colonne par condition> | <le résultat> | Source |

- Une ligne par règle : R1, R2, R3…
- « indifférent » quand une condition ne compte pas pour la règle.
- Source : « Critère n » (critère d'acceptation) ou « PO (question n) ». Rien d'autre.
- Pas de texte autour du tableau, sauf un titre.

## Vérification
Après avoir écrit le fichier, lance dans le terminal :

    node .github/skills/conception-table-decision/verifier-table.js conception/<nom-de-la-us>.table.md

Corrige la table tant que le script échoue, SAUF si la correction demande d'inventer une règle :
dans ce cas, n'invente rien, ajoute la question manquante pour le PO et arrête-toi.

## Interdits
- Ne jamais déduire une règle du code.
- Ne jamais écrire une source qui ne vient pas de la user story ou du PO.
