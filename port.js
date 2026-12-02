// Lit le port de l'API de démo : variable d'environnement PORT, sinon fichier .env, sinon 3000.
// Utilisé par l'API, par le lanceur Bruno et par la configuration Playwright.
const fs = require('fs');
const path = require('path');

function lirePort() {
  if (process.env.PORT) return Number(process.env.PORT);
  try {
    const texte = fs.readFileSync(path.join(__dirname, '.env'), 'utf8');
    const m = texte.match(/^\s*PORT\s*=\s*(\d+)/m);
    if (m) return Number(m[1]);
  } catch (e) {
    // pas de fichier .env : on garde le port par défaut
  }
  return 3000;
}

module.exports = { lirePort };
