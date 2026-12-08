# Revue de couverture · corrigé (exemple fictif)

Table : exemples/table-frais-livraison.md (à placer dans references/).
Scénarios : features/historique.feature.

| Règle | Scénarios qui la couvrent | Statut |
|---|---|---|
| R1 · moins de 50 €, standard, non Premium | Petit panier livré en standard ; Panier moyen livré en standard | En double |
| R2 · moins de 50 €, standard, Premium | aucun | Non couverte |
| R3 · 50 € ou plus, standard | Panier au seuil de gratuité | Contredit la table : le scénario attend 4,90 €, la règle dit 0 € |
| R4 · express, non Premium | Express classique | Couverte |
| R5 · express, Premium | Express pour un client fidèle | Couverte |

Scénario proposé pour R2 :

    Scénario: Petit panier en standard pour un client Premium
      Étant donné que je suis sur la page des frais de livraison
      Quand je saisis un panier de 30 €
      Et je choisis la livraison "Standard"
      Et je coche « Client Premium »
      Et je calcule les frais
      Alors les frais affichés sont "0,00 €"

À retenir pour la formation : le scénario du seuil a été écrit d'après ce que faisait l'application
(4,90 € à 50 € pile), pas d'après la règle. Il passe au vert et protège le bug : c'est la leçon du M4.
