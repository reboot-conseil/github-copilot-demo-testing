# language: fr
Fonctionnalité: Frais de livraison
  Le client voit ses frais de livraison avant de payer.

  Scénario: Panier de 30 € en livraison standard, client non Premium
    Étant donné que je suis sur la page des frais de livraison
    Quand je saisis un panier de 30 €
    Et je choisis la livraison "Standard"
    Et je calcule les frais
    Alors les frais affichés sont "4,90 €"

  Scénario: Panier de 30 € en livraison express, client non Premium
    Étant donné que je suis sur la page des frais de livraison
    Quand je saisis un panier de 30 €
    Et je choisis la livraison "Express"
    Et je calcule les frais
    Alors les frais affichés sont "9,90 €"

  Scénario: Panier de 50 € pile en livraison standard, client non Premium
    Étant donné que je suis sur la page des frais de livraison
    Quand je saisis un panier de 50 €
    Et je choisis la livraison "Standard"
    Et je calcule les frais
    Alors les frais affichés sont "0,00 €"
