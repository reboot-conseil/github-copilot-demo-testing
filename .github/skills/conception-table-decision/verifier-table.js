#!/usr/bin/env node
// Vérifie une table de décision avant la Gate 1 (critères 1, 2 et 3).
// Usage : node .github/skills/conception-table-decision/verifier-table.js <fichier.md>
//
// Format attendu : un tableau Markdown dont
//   - la première colonne est « Règle »,
//   - les colonnes suivantes sont les conditions,
//   - l'avant-dernière colonne est le résultat,
//   - la dernière colonne est « Source ».
// Dans une condition, « indifférent » (ou « - », « * ») veut dire : toute valeur.
//
// Code de sortie : 0 si la table passe, 1 si elle échoue, 2 si le fichier est illisible.

const fs = require('fs');

const JOKERS = new Set(['indifférent', 'indifferent', '-', '*', '']);
const SOURCE_VALIDE = /(crit[èe]re\s*\d+|PO\s*\(question\s*\d+\))/i;
const SOURCE_INTERDITE = /\b(code|impl[ée]mentation|programme)\b/i;

function lireTable(texte) {
  const lignes = texte.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.startsWith('|'));
  const cellules = (l) => l.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
  const sansSeparateur = lignes.filter((l) => !/^\|[\s:|-]+\|$/.test(l));
  if (sansSeparateur.length < 2) return null;
  const entete = cellules(sansSeparateur[0]);
  const regles = sansSeparateur.slice(1).map(cellules);
  return { entete, regles };
}

function main() {
  const fichier = process.argv[2];
  if (!fichier) {
    console.error('Usage : node verifier-table.js <fichier.md>');
    process.exit(2);
  }
  let texte;
  try {
    texte = fs.readFileSync(fichier, 'utf8');
  } catch (e) {
    console.error(`Fichier illisible : ${fichier}`);
    process.exit(2);
  }

  const table = lireTable(texte);
  if (!table) {
    console.error('Aucun tableau Markdown trouvé dans le fichier.');
    process.exit(2);
  }
  const { entete, regles } = table;
  const n = entete.length;
  if (n < 4 || !/^r[èe]gle$/i.test(entete[0]) || !/^source$/i.test(entete[n - 1])) {
    console.error('Format : la première colonne doit être « Règle » et la dernière « Source », avec au moins une condition et un résultat.');
    process.exit(2);
  }

  const conditions = entete.slice(1, n - 2);
  const erreurs = [];

  // Critère 1 : chaque règle cite sa source (critère de la US ou réponse du PO).
  // Critère 2 : aucune règle n'a le code pour source.
  for (const r of regles) {
    const nom = r[0] || '(sans nom)';
    const source = r[n - 1] || '';
    if (r.length !== n) erreurs.push(`${nom} : ${r.length} colonnes au lieu de ${n}.`);
    if (!SOURCE_VALIDE.test(source)) erreurs.push(`${nom} : source absente ou invalide (« ${source} »). Attendu : « Critère n » ou « PO (question n) ».`);
    if (SOURCE_INTERDITE.test(source)) erreurs.push(`${nom} : la source cite le code (« ${source} »).`);
  }

  // Critère 3 : chaque cas possible donne un seul résultat.
  const domaines = conditions.map((_, i) => {
    const valeurs = new Set();
    for (const r of regles) {
      const v = (r[i + 1] || '').trim();
      if (!JOKERS.has(v.toLowerCase())) valeurs.add(v);
    }
    return [...valeurs];
  });

  let cas = [[]];
  for (const d of domaines) cas = cas.flatMap((c) => d.map((v) => [...c, v]));

  const correspond = (r, c) => c.every((v, i) => {
    const cellule = (r[i + 1] || '').trim();
    return JOKERS.has(cellule.toLowerCase()) || cellule === v;
  });

  for (const c of cas) {
    const touchees = regles.filter((r) => correspond(r, c));
    const libelle = c.map((v, i) => `${conditions[i]} = ${v}`).join(', ');
    if (touchees.length === 0) erreurs.push(`Cas non couvert : ${libelle}.`);
    if (touchees.length > 1) {
      const resultats = new Set(touchees.map((r) => r[n - 2]));
      const detail = resultats.size > 1 ? 'avec des résultats différents' : 'avec le même résultat';
      erreurs.push(`Cas couvert par ${touchees.map((r) => r[0]).join(' et ')} (${detail}) : ${libelle}.`);
    }
  }

  console.log(`${regles.length} règles, ${conditions.length} conditions, ${cas.length} cas possibles.`);
  if (erreurs.length) {
    console.log(`\nGate 1 : ÉCHEC (${erreurs.length} problème${erreurs.length > 1 ? 's' : ''})`);
    for (const e of erreurs) console.log(`  - ${e}`);
    process.exit(1);
  }
  console.log('\nGate 1 : critères 1, 2 et 3 OK. Reste au testeur : critères 4 et 5.');
}

main();
