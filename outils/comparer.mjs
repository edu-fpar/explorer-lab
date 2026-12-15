// Vérifie qu'une traduction de contenus garde la structure de l'original :
// mêmes découvertes (identifiant, lieu, dimension, visibilité, objet, énigme, position),
// mêmes blocs dans le même ordre, tableaux de même taille, graphiques aux mêmes nombres.
// Usage : node outils/comparer.mjs original.md traduction.md
import fs from 'fs';
import { lireContenu } from '../contenu.js';

const [a, b] = process.argv.slice(2).map(f => {
  const r = lireContenu(fs.readFileSync(f, 'utf8'));
  if (!r.contenu) { console.log(`✗ ${f} ne se lit pas :\n  ` + r.erreurs.join('\n  ')); process.exit(1); }
  for (const w of r.avertissements) console.log(`⚠ ${f} : ${w}`);
  return r.contenu;
});
const ecarts = [];
const pareil = (x, y, ou) => { if (JSON.stringify(x) !== JSON.stringify(y)) ecarts.push(`${ou} : ${JSON.stringify(x)} ≠ ${JSON.stringify(y)}`); };
const nombres = v => JSON.stringify(v).match(/-?\d+(\.\d+)?/g) || [];

pareil(Object.keys(a.dimensions), Object.keys(b.dimensions), 'identifiants des dimensions');
pareil(Object.keys(a.lieux), Object.keys(b.lieux), 'emplacements de @lieux');
pareil(a.enigme && [a.enigme.depart, a.enigme.arrivee], b.enigme && [b.enigme.depart, b.enigme.arrivee], 'énigme');
pareil(a.decouvertes.map(d => d.id), b.decouvertes.map(d => d.id), 'liste des découvertes');
for (const d of a.decouvertes) {
  const e = b.decouvertes.find(x => x.id === d.id); if (!e) continue;
  for (const k of ['lieu', 'dim', 'visible', 'objet', 'enigme', 'pos']) pareil(d[k], e[k], `${d.id}.${k}`);
  pareil(!!d.detail, !!e.detail, `${d.id} : panneau « i »`);
  if (!d.detail || !e.detail) continue;
  pareil(d.detail.blocs.map(x => x.type + (x.kind ? ':' + x.kind : '')), e.detail.blocs.map(x => x.type + (x.kind ? ':' + x.kind : '')), `${d.id} : blocs`);
  d.detail.blocs.forEach((x, i) => {
    const y = e.detail.blocs[i]; if (!y || y.type !== x.type) return;
    if (x.type === 'table') {
      pareil([x.colonnes.length, x.lignes.length, x.lignes.map(l => l.length)], [y.colonnes.length, y.lignes.length, y.lignes.map(l => l.length)], `${d.id} : tableau ${i + 1}, taille`);
      pareil(x.lignes.map(l => l.map(v => typeof v === 'number' ? v : '·')), y.lignes.map(l => l.map(v => typeof v === 'number' ? v : '·')), `${d.id} : tableau ${i + 1}, nombres`);
      pareil(x.surligne, y.surligne, `${d.id} : tableau ${i + 1}, surligne`);
    }
    if (x.type === 'graphique') {
      const n = v => nombres(Object.fromEntries(Object.entries(v).filter(([k]) => !['titre', 'note'].includes(k))).items?.map(t => t.valeur ?? t.pct) ?? v.segments ?? v.etapes);
      pareil(n(x.data), n(y.data), `${d.id} : graphique ${x.kind}, valeurs`);
    }
    if (x.type === 'chiffres') pareil(x.items.length, y.items.length, `${d.id} : chiffres clés`);
  });
}
if (ecarts.length) { console.log(`✗ ${ecarts.length} écart(s) de structure :\n  ` + ecarts.join('\n  ')); process.exit(1); }
console.log(`✓ Même structure : ${b.decouvertes.length} découvertes, mêmes blocs, mêmes nombres.`);
