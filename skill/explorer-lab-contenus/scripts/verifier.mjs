#!/usr/bin/env node
// Explorer-lab : vérifie un fichier de contenus avec le lecteur de l'appli (contenu.js, copié à côté).
// Usage : node verifier.mjs mon-fichier.md [autre.md …]   — code de sortie 1 si un fichier ne se lit pas.
import fs from 'fs';
import { lireContenu } from './contenu.js';

const fichiers = process.argv.slice(2);
if (!fichiers.length) { console.log('Usage : node verifier.mjs mon-fichier.md'); process.exit(1); }
let ko = 0;
for (const f of fichiers) {
  const { contenu, erreurs, avertissements } = lireContenu(fs.readFileSync(f, 'utf8'));
  console.log(`\n${f}`);
  for (const e of erreurs) console.log('  ✗ ' + e);
  for (const a of avertissements) console.log('  ⚠ ' + a);
  if (contenu) {
    const parDim = Object.entries(contenu.dimensions).map(([k, d]) => `${d.icone} ${contenu.decouvertes.filter(x => x.dim === k).length}`).join(' · ');
    const lieux = new Set(contenu.decouvertes.map(d => d.lieu)).size;
    console.log(`  ✓ Le fichier se lit : ${contenu.decouvertes.length} découvertes (${parDim}) sur ${lieux} lieux` +
      (contenu.enigme ? `, énigme de ${contenu.enigme.ecart} ${contenu.enigme.unite}.` : ', sans énigme.'));
  } else ko++;
}
process.exit(ko ? 1 : 0);
