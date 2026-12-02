// Hook preToolUse : refuse toute action de l'agent qui modifierait le dossier references/.
// Copilot envoie l'appel d'outil en JSON sur l'entrée standard ; on répond en JSON sur la sortie.
//   {}                                   -> pas d'avis, Copilot applique ses règles habituelles
//   {"permissionDecision": "deny", ...}  -> l'action est refusée
// Chaque appel est noté dans journal-outils.log (à côté de ce fichier), pour voir
// les vrais noms d'outils de votre version de Copilot.

const fs = require('fs');
const path = require('path');

const LECTURE_SEULE = /(read|view|grep|glob|search|list|find|fetch)/i;
const PROTEGE = /(^|[\/\\"'\s])references[\/\\]/;

let entree = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (morceau) => { entree += morceau; });
process.stdin.on('end', () => {
  let reponse = {};
  try {
    const evt = JSON.parse(entree || '{}');
    const outil = String(evt.toolName ?? evt.tool_name ?? '');
    const args = evt.toolArgs ?? evt.tool_input ?? {};
    const texte = typeof args === 'string' ? args : JSON.stringify(args);

    fs.appendFileSync(
      path.join(__dirname, 'journal-outils.log'),
      `${new Date().toISOString()}  ${outil}  ${texte.slice(0, 200)}\n`
    );

    if (!LECTURE_SEULE.test(outil) && PROTEGE.test(texte)) {
      reponse = {
        permissionDecision: 'deny',
        permissionDecisionReason: 'Le dossier references/ contient des tables validées par un testeur : l\'agent ne doit pas le modifier.',
      };
    }
  } catch (e) {
    // En cas d'erreur, on ne bloque rien : une erreur de hook refuserait TOUS les appels d'outils.
    reponse = {};
  }
  process.stdout.write(JSON.stringify(reponse));
});
