// Lance la campagne Bruno sur tous les cas de cas.csv, avec le port lu dans .env.
// C'est la commande de la slide, plus --env-var pour l'adresse de l'API.
const { spawnSync } = require('child_process');
const path = require('path');
const { lirePort } = require('../port');

const baseUrl = `http://localhost:${lirePort()}`;
const args = [
  'run', 'frais-livraison',
  '--env', 'recette',
  '--env-var', `baseUrl=${baseUrl}`,
  '--csv-file-path', 'cas.csv',
  '--reporter-html', 'resultats.html',
  '--reporter-json', 'resultats.json',
];

console.log(`bru ${args.join(' ')}\n`);
const bru = require.resolve('@usebruno/cli/bin/bru.js');
const r = spawnSync(process.execPath, [bru, ...args], { cwd: __dirname, stdio: 'inherit' });
process.exit(r.status ?? 1);
