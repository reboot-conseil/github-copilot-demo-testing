# Dépôt d'essai · Formation IA agentique pour les testeurs

Toutes les données de ce dépôt sont fictives (exemple des frais de livraison).
Il sert à dérouler une user story de bout en bout avec l'IA, et à vérifier avant la formation que chaque outil fonctionne sur le poste.

## Contenu

| Chemin | Ce que c'est | Module |
|---|---|---|
| .github/copilot-instructions.md | Instructions du dépôt, lues à chaque requête | M1 |
| .github/skills/conception-challenger-us/ | Skill : questions au PO sur une user story | M2, M5 |
| .github/skills/conception-table-decision/ | Skill : brouillon de table de décision, avec son script de vérification | M4, M5 |
| .github/skills/campagne-tous-les-cas/ | Skill : tous les cas d'une table validée, dans bruno/cas.csv | M6 |
| .github/skills/campagne-trier-ecarts/ | Skill : un ticket par écart de la campagne Bruno | M6 |
| .github/skills/skill-a-plat/, zz-groupe/skill-imbrique/ | Test : Copilot charge-t-il les skills rangés en sous-dossiers ? À supprimer après le test | M2 |
| .github/agents/conception.agent.md | Agent qui enchaîne les deux skills et s'arrête à la Gate 1 | M2, M5 |
| .github/hooks/ | Hook (optionnel) qui interdit à l'agent de modifier references/ | M4 |
| gates/ | Checklists des Gates 1 et 2 | M4, M5, M6 |
| docs/us-frais-livraison.md | La user story fictive | M5 |
| exemples/ | Corrigés : fiche du PO, table correcte, table à corriger, cas.csv | M5, M6 |
| conception/ | Là où l'agent écrit ses brouillons | M5 |
| references/ | Tables validées par un testeur : l'agent n'y touche pas | M5, M6 |
| .env | Port de l'API de démo (3000 par défaut), lu par l'API, Bruno et Playwright | M4, M6 |
| api-demo/server.js | API et page web de démo, avec deux écarts volontaires | M4, M6 |
| bruno/ | Collection Bruno et cas.csv : tous les cas de la table | M6 |
| features/, tests/ | Scénarios Gherkin et test Playwright de référence | M6 |

## Commandes

    npm install                                   # une fois
    npm run api                                   # API de démo sur le port du fichier .env
    npm run gate1 -- exemples/table-a-corriger.md # script de la Gate 1
    npm run bruno                                 # tous les cas de cas.csv (API lancée)
    npm run e2e                                   # tests Playwright
