# Table de décision · Frais de livraison · version à corriger

Exemple de brouillon qui doit échouer à la Gate 1 : une règle manque, deux se chevauchent, une source vient du code.

| Règle | Montant du panier | Livraison | Client | Frais | Source |
|---|---|---|---|---|---|
| R1 | moins de 50 € | standard | non Premium | 4,90 € | PO (question 2) |
| R3 | 50 € ou plus | standard | indifférent | 0 € | lu dans le code |
| R4 | indifférent | express | indifférent | 9,90 € | Critère 2 |
| R5 | indifférent | express | Premium | 4,95 € | Critère 3 · PO (question 4) |
