// API de démonstration : frais de livraison (exemple fictif de la formation).
// Aucune dépendance : npm run api, puis http://localhost:<port> (port réglé dans .env)
//
// Le code contient VOLONTAIREMENT deux écarts avec la table de décision,
// pour l'exercice du M4 et les écarts du M6 :
//   1. la livraison standard n'est gratuite qu'au-delà de 50 € (50 € pile est payant) ;
//   2. l'express n'a pas de remise pour les clients Premium.

const http = require('http');
const { lirePort } = require('../port');

const PORT = lirePort(); // fichier .env à la racine, 3000 par défaut

function calculerFrais(montant, livraison, client) {
  if (livraison === 'standard') {
    if (montant > 50) return 0;              // écart 1 : la table dit « à partir de 50 € »
    return client === 'premium' ? 0 : 4.9;
  }
  if (livraison === 'express') {
    return 9.9;                              // écart 2 : la table dit 4,95 € pour les Premium
  }
  return null;
}

const PAGE = `<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Frais de livraison</title></head>
<body>
  <h1>Frais de livraison</h1>
  <form id="formulaire">
    <label>Montant du panier (€) <input id="montant" name="montant" type="number" step="0.01" required></label><br>
    <label>Livraison
      <select id="livraison" name="livraison">
        <option value="standard">Standard</option>
        <option value="express">Express</option>
      </select>
    </label><br>
    <label><input id="premium" name="premium" type="checkbox"> Client Premium</label><br>
    <button type="submit">Calculer</button>
  </form>
  <p id="resultat" role="status"></p>
  <script>
    document.getElementById('formulaire').addEventListener('submit', async (e) => {
      e.preventDefault();
      const q = new URLSearchParams({
        montant: document.getElementById('montant').value,
        livraison: document.getElementById('livraison').value,
        client: document.getElementById('premium').checked ? 'premium' : 'non_premium',
      });
      const r = await fetch('/api/frais?' + q);
      const data = await r.json();
      document.getElementById('resultat').textContent = r.ok
        ? 'Frais : ' + data.frais.toFixed(2).replace('.', ',') + ' €'
        : 'Erreur : ' + data.erreur;
    });
  </script>
</body>
</html>`;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(PAGE);
  }

  if (url.pathname === '/api/frais') {
    const montant = Number(url.searchParams.get('montant'));
    const livraison = url.searchParams.get('livraison');
    const client = url.searchParams.get('client') || 'non_premium';
    const frais = calculerFrais(montant, livraison, client);
    const invalide = !Number.isFinite(montant) || montant < 0 || frais === null
      || !['premium', 'non_premium'].includes(client);
    res.writeHead(invalide ? 400 : 200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify(invalide
      ? { erreur: 'paramètres attendus : montant, livraison (standard|express), client (premium|non_premium)' }
      : { montant, livraison, client, frais }));
  }

  res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({ erreur: 'introuvable' }));
});

server.listen(PORT, () => console.log(`API de démo : http://localhost:${PORT}`));
