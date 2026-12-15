// Met à jour la skill après une modification du format ou du contenu intégré :
//   copie contenu.js dans skill/…/scripts et réécrit exemples/humanitaire-fr.md à partir de decouvertes.js.
// Usage : node outils/skill.mjs
import fs from 'fs';
import { CONTENU } from '../decouvertes.js';
import { ecrireContenu, lireContenu } from '../contenu.js';

const S = new URL('../skill/explorer-lab-contenus/', import.meta.url);
fs.copyFileSync(new URL('../contenu.js', import.meta.url), new URL('scripts/contenu.js', S));
const lieux = { siege: 'Siège de l’asso', campus: 'Campus', commerces: 'Commerces & pharmacie', mairie: 'Mairie', plateforme: 'Plateforme de dons',
  tri: 'Local de tri (asso)', transport: 'Transporteur', port: 'Port de départ', douane: 'Douane', ecole: 'École partenaire', familles: 'Familles', fournisseur: 'Marché local' };
const md = ecrireContenu(CONTENU, { lieux });
const r = lireContenu(md);
if (!r.contenu) { console.error(r.erreurs); process.exit(1); }
fs.writeFileSync(new URL('exemples/humanitaire-fr.md', S), md);
console.log(`Skill à jour : contenu.js copié, exemple de ${r.contenu.decouvertes.length} découvertes.`);
