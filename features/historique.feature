# language: fr
# Scénarios écrits avant la table de décision, au fil des sprints (exemple fictif).
# Sert à la revue de couverture (plan B du M7) : ils ne sont rattachés à aucune règle.
Fonctionnalité: Frais de livraison · scénarios historiques

  Scénario: Petit panier livré en standard
    Étant donné que je suis sur la page des frais de livraison
    Quand je saisis un panier de 20 €
    Et je choisis la livraison "Standard"
    Et je calcule les frais
    Alors les frais affichés sont "4,90 €"

  Scénario: Panier moyen livré en standard
    Étant donné que je suis sur la page des frais de livraison
    Quand je saisis un panier de 35 €
    Et je choisis la livraison "Standard"
    Et je calcule les frais
    Alors les frais affichés sont "4,90 €"

  Scénario: Panier au seuil de gratuité
    Étant donné que je suis sur la page des frais de livraison
    Quand je saisis un panier de 50 €
    Et je choisis la livraison "Standard"
    Et je calcule les frais
    Alors les frais affichés sont "4,90 €"

  Scénario: Express pour un client fidèle
    Étant donné que je suis sur la page des frais de livraison
    Quand je saisis un panier de 30 €
    Et je choisis la livraison "Express"
    Et je coche « Client Premium »
    Et je calcule les frais
    Alors les frais affichés sont "4,95 €"

  Scénario: Express classique
    Étant donné que je suis sur la page des frais de livraison
    Quand je saisis un panier de 80 €
    Et je choisis la livraison "Express"
    Et je calcule les frais
    Alors les frais affichés sont "9,90 €"
