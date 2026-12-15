// Explorer-lab : contenus d'une carte au format markdown (lecture, écriture, contrôles).
// Le format est décrit dans skill/explorer-lab-contenus/references/format.md.
// Ce module n'utilise ni le DOM ni Three.js : la skill s'en sert aussi pour vérifier un fichier (node).

// Les 12 emplacements de bâtiment, communs aux trois cartes (le prof les renomme).
export const EMPLACEMENTS = {
  siege: 'bureau en ville (le siège, la direction)',
  campus: 'grand bâtiment à colonnes (campus, école, université)',
  commerces: 'rangée de boutiques (commerces, pharmacie)',
  mairie: 'bâtiment officiel à dôme (mairie, administration)',
  plateforme: 'petit lieu d’accueil du public (plateforme, guichet, stand)',
  tri: 'entrepôt (local de tri, stock, atelier)',
  transport: 'camion et quai (transporteur, livraison)',
  port: 'port avec grue et bateau (départ, expédition)',
  douane: 'poste-frontière (douane, contrôle)',
  ecole: 'école de l’autre côté de l’eau (bénéficiaire, partenaire)',
  familles: 'maisons (familles, habitants, usagers)',
  fournisseur: 'marché couvert (fournisseur local, achat sur place)',
};
// Petits objets 3D qui signalent une découverte cachée (exploration.js).
export const OBJETS = ['cartons', 'registre', 'planchette', 'reserve', 'ecran', 'affiche', 'calendrier', 'liste', 'prix',
  'bac', 'remorque', 'conteneur', 'enveloppe', 'cartonOuvert', 'appareil', 'telephone'];
export const VISIBLE = ['loin', 'moyen', 'pres'];
export const GRAPHIQUES = ['barresH', 'barres100', 'empile', 'evolution', 'cascade', 'cascadeH'];
// couleurs des graphiques : par nom dans le fichier, remplacées par la palette de chaque carte
const COULEURS = { s1: '#5b6fd0', s2: '#e66a3c', s3: '#d9ac2e', neutre: '#ddd6e8' };
const NOM_COULEUR = Object.fromEntries(Object.entries(COULEURS).map(([k, v]) => [v, k]));

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const enligne = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, '$1<i>$2</i>');
const versMd = html => html.replace(/<b>(.*?)<\/b>/g, '**$1**').replace(/<i>(.*?)<\/i>/g, '*$1*').replace(/&lt;/g, '<').replace(/&amp;/g, '&');
const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const CHAMP = /^([a-z_]+)\s*:\s*(.*)$/;
const NOMBRE = /^-?\d+(?:[.,]\d+)?$/;
const nombre = s => Number(String(s).replace(/\s/g, '').replace(',', '.'));

/** md → { contenu, erreurs: [texte], avertissements: [texte] } ; contenu est null s'il y a des erreurs. */
export function lireContenu(md) {
  const erreurs = [], avert = [];
  const lignes = String(md).replace(/\r\n?/g, '\n').split('\n');
  let i = 0;
  // ---------- en-tête ----------
  const tete = {};
  if (lignes[0] && lignes[0].trim() === '---') {
    for (i = 1; i < lignes.length && lignes[i].trim() !== '---'; i++) {
      const m = lignes[i].match(CHAMP); if (m) tete[m[1]] = m[2].trim();
    }
    i++;
  }
  if (tete.format && tete.format !== 'explorer-lab') erreurs.push(`En-tête : « format: ${tete.format} » au lieu de « format: explorer-lab ».`);
  // ---------- découpage en sections « ## » ----------
  const sections = [], consigne = [];
  for (; i < lignes.length; i++) {
    const m = lignes[i].match(/^##\s+(.+?)\s*$/);
    if (m && !/^###/.test(lignes[i])) sections.push({ titre: m[1], ligne: i + 1, corps: [] });
    else (sections.length ? sections[sections.length - 1].corps : consigne).push(lignes[i]);
  }
  const contenu = {
    titre: tete.titre || 'Carte à explorer', langue: tete.langue || 'fr', auteur: tete.auteur || '',
    question: tete.question || '', consigne: paragraphes(consigne).map(p => `<p>${enligne(p)}</p>`).join(''),
    dimensions: {}, enigme: null, lieux: {}, decouvertes: [], chaine: [],
  };
  for (const s of sections) {
    const ou = `Section « ${s.titre} » (ligne ${s.ligne})`;
    if (s.titre === '@dimensions') {
      for (const l of s.corps) {
        const m = l.match(/^\s*[-*]\s*(.+)$/); if (!m) continue;
        const [id, icone, nom] = m[1].split(/\s*[·|]\s*/);
        if (!id || !icone || !nom) { erreurs.push(`${ou} : « ${l.trim()} » doit avoir la forme « - identifiant · icône · Nom ».`); continue; }
        contenu.dimensions[slug(id)] = { icone, nom };
      }
    } else if (s.titre === '@enigme') {
      const c = champs(s.corps);
      const depart = nombre(c.depart), arrivee = nombre(c.arrivee);
      if (!(depart > arrivee)) { erreurs.push(`${ou} : il faut « depart: » et « arrivee: », avec un départ plus grand que l’arrivée.`); continue; }
      contenu.enigme = {
        depart, arrivee, ecart: depart - arrivee, unite: c.unite || 'unités',
        libelle_depart: c.libelle_depart || 'au départ', libelle_arrivee: c.libelle_arrivee || 'à l’arrivée',
        court_depart: c.court_depart || 'Départ', court_arrivee: c.court_arrivee || 'Arrivée',
        titre_cascade: c.titre_cascade || `De ${depart} à ${arrivee} ${c.unite || ''}`.trim(),
      };
    } else if (s.titre === '@lieux') {
      const c = champs(s.corps);
      for (const [k, v] of Object.entries(c)) {
        if (!EMPLACEMENTS[k]) erreurs.push(`${ou} : « ${k} » n’est pas un emplacement de la carte (${Object.keys(EMPLACEMENTS).join(', ')}).`);
        else contenu.lieux[k] = v;
      }
    } else if (s.titre.startsWith('@')) {
      avert.push(`${ou} : section spéciale inconnue, ignorée.`);
    } else {
      const d = lireDecouverte(s, ou, erreurs);
      if (d) contenu.decouvertes.push(d);
    }
  }
  // ---------- contrôles d'ensemble ----------
  if (!Object.keys(contenu.dimensions).length) erreurs.push('Section « ## @dimensions » manquante : elle dit ce que compte le compteur (au moins une ligne « - identifiant · icône · Nom »).');
  if (!contenu.decouvertes.length) erreurs.push('Aucune découverte : chaque découverte est une section « ## identifiant ».');
  const vus = new Set(), parLieu = {};
  for (const d of contenu.decouvertes) {
    if (vus.has(d.id)) erreurs.push(`Découverte « ${d.id} » : identifiant en double.`); vus.add(d.id);
    if (Object.keys(contenu.dimensions).length && !contenu.dimensions[d.dim]) erreurs.push(`Découverte « ${d.id} » : dimension « ${d.dim} » absente de @dimensions.`);
    parLieu[d.lieu] = (parLieu[d.lieu] || 0) + 1;
    if (d.enigme) contenu.chaine.push({ id: d.id, label: d.ecart || d.id });
  }
  for (const [l, n] of Object.entries(parLieu)) if (n > 5) avert.push(`Lieu « ${l} » : ${n} découvertes, la carte sera chargée à cet endroit (5 au plus conseillé).`);
  if (contenu.enigme) {
    const somme = contenu.decouvertes.reduce((a, d) => a + (d.enigme || 0), 0);
    if (somme !== contenu.enigme.ecart) avert.push(`Énigme : les découvertes expliquent ${somme} ${contenu.enigme.unite} sur ${contenu.enigme.ecart} (${contenu.enigme.depart} − ${contenu.enigme.arrivee}). L’énigme ne pourra pas être complètement résolue.`);
    if (!contenu.chaine.length) avert.push('Énigme : aucune découverte n’a de champ « enigme: », la jauge restera vide.');
  } else if (contenu.decouvertes.some(d => d.enigme)) avert.push('Des découvertes ont un champ « enigme: » mais il n’y a pas de section « ## @enigme » : ces nombres sont ignorés.');
  return { contenu: erreurs.length ? null : contenu, erreurs, avertissements: avert };
}

function champs(corps) {
  const c = {};
  for (const l of corps) { const m = l.match(CHAMP); if (m) c[m[1]] = m[2].trim(); }
  return c;
}
function paragraphes(corps) {
  const out = []; let cur = [];
  for (const l of corps) { if (l.trim()) cur.push(l.trim()); else if (cur.length) { out.push(cur.join(' ')); cur = []; } }
  if (cur.length) out.push(cur.join(' '));
  return out;
}

function lireDecouverte(s, ou, erreurs) {
  const id = slug(s.titre);
  const L = s.corps; let k = 0;
  while (k < L.length && !L[k].trim()) k++;
  const c = {};
  for (; k < L.length; k++) { const m = L[k].match(CHAMP); if (!m) break; c[m[1]] = m[2].trim(); }
  const d = { id, lieu: c.lieu, dim: slug(c.dimension || c.dim || ''), nuance: c.nuance || '', visible: c.visible || 'moyen' };
  const err0 = erreurs.length;
  if (!EMPLACEMENTS[d.lieu]) erreurs.push(`${ou} : « lieu: ${c.lieu || ''} » doit être un emplacement de la carte (${Object.keys(EMPLACEMENTS).join(', ')}).`);
  if (!d.dim) erreurs.push(`${ou} : champ « dimension: » manquant.`);
  if (!VISIBLE.includes(d.visible)) erreurs.push(`${ou} : « visible: ${d.visible} » doit valoir loin, moyen ou pres.`);
  if (c.objet) { if (OBJETS.includes(c.objet)) d.objet = c.objet; else erreurs.push(`${ou} : objet « ${c.objet} » inconnu (${OBJETS.join(', ')}).`); }
  if (c.position) {
    const p = c.position.split(/[,;]\s*|\s+/).filter(Boolean).map(Number);
    if (p.length === 3 && p.every(n => !isNaN(n))) d.pos = p; else erreurs.push(`${ou} : « position: » attend trois nombres (x, hauteur, z).`);
  }
  if (c.enigme) { const n = nombre(c.enigme); if (n > 0) d.enigme = n; else erreurs.push(`${ou} : « enigme: » attend un nombre positif.`); }
  if (c.ecart) d.ecart = c.ecart;
  // texte de la bulle : jusqu'au premier « ### »
  const bulle = [];
  for (; k < L.length && !/^###\s/.test(L[k]); k++) bulle.push(L[k]);
  d.texte = paragraphes(bulle).join(' ');
  if (!d.texte) erreurs.push(`${ou} : le texte de la bulle manque (un paragraphe sous les champs).`);
  // panneau « i » : « ### Titre » puis des blocs
  if (k < L.length) {
    d.detail = { titre: L[k].replace(/^###\s+/, '').trim(), blocs: [] };
    lireBlocs(L.slice(k + 1), d.detail.blocs, ou, erreurs);
  }
  return erreurs.length > err0 ? null : d;
}

function lireBlocs(L, blocs, ou, erreurs) {
  let titre = null, para = [];
  const finPara = () => { if (para.length) { blocs.push({ type: 'texte', html: enligne(para.join(' ')) }); para = []; } };
  for (let k = 0; k < L.length; k++) {
    const l = L[k], t = l.trim();
    if (!t) { finPara(); continue; }
    if (/^####\s/.test(t)) { finPara(); titre = t.replace(/^####\s+/, ''); continue; }
    if (t === '[[enigme]]') { finPara(); blocs.push({ type: 'enigme' }); continue; }
    if (t.startsWith('```')) {
      finPara();
      const [genre, ...reste] = t.slice(3).trim().split(/\s+/);
      const corps = [];
      for (k++; k < L.length && !L[k].trim().startsWith('```'); k++) corps.push(L[k]);
      if (genre === 'graphique') {
        const kind = reste[0];
        if (!GRAPHIQUES.includes(kind)) { erreurs.push(`${ou} : graphique « ${kind || ''} » inconnu (${GRAPHIQUES.join(', ')}).`); continue; }
        try {
          const data = JSON.parse(corps.join('\n'), (cle, v) => cle === 'couleur' && COULEURS[v] ? COULEURS[v] : v);
          blocs.push({ type: 'graphique', kind, data });
        } catch (e) { erreurs.push(`${ou} : les données du graphique « ${kind} » ne sont pas du JSON valide (${e.message}).`); }
      } else {
        const b = { type: 'formule', code: corps.join('\n') };
        const tf = reste.join(' ') || titre; if (tf) b.titre = tf;
        blocs.push(b);
      }
      titre = null; continue;
    }
    if (t.startsWith('|')) {
      finPara();
      const rangs = [];
      for (; k < L.length && L[k].trim().startsWith('|'); k++) rangs.push(L[k].trim());
      k--;
      const cell = r => r.replace(/^\|/, '').replace(/\|$/, '').split('|').map(x => x.trim());
      const corps = rangs.filter(r => !/^\|[\s:|-]+\|?$/.test(r)).map(cell);
      const b = { type: 'table', titre: titre || '', colonnes: corps[0], lignes: corps.slice(1).map(r => r.map(v => NOMBRE.test(v) ? nombre(v) : v.replace(/^`(.*)`$/, '$1'))) };
      const m = (L[k + 1] || '').trim().match(/^surligne\s*:\s*(.+)$/);
      if (m) { b.surligne = m[1].split(/[,\s]+/).filter(Boolean).map(n => Number(n) - 1); k++; }
      blocs.push(b); titre = null; continue;
    }
    if (/^[-*]\s+\*\*/.test(t)) {
      finPara();
      const items = [];
      for (; k < L.length && /^[-*]\s+\*\*/.test(L[k].trim()); k++) {
        const m = L[k].trim().match(/^[-*]\s+\*\*(.+?)\*\*\s*(.*)$/); items.push([m[1], m[2]]);
      }
      k--; blocs.push({ type: 'chiffres', items }); continue;
    }
    para.push(t);
  }
  finPara();
}

/** contenu → md (sert à produire l'exemple de la skill à partir du contenu intégré). */
export function ecrireContenu(c, { lieux = {} } = {}) {
  const o = ['---', 'format: explorer-lab', `titre: ${c.titre}`, `langue: ${c.langue || 'fr'}`];
  if (c.auteur) o.push(`auteur: ${c.auteur}`);
  if (c.question) o.push(`question: ${c.question}`);
  o.push('---', '');
  if (c.consigne) o.push(versMd(c.consigne.replace(/<\/p><p>/g, '\n\n').replace(/<\/?p>/g, '')), '');
  o.push('## @dimensions', ...Object.entries(c.dimensions).map(([k, v]) => `- ${k} · ${v.icone} · ${v.nom}`), '');
  if (c.enigme) {
    const e = c.enigme;
    o.push('## @enigme', `depart: ${e.depart}`, `arrivee: ${e.arrivee}`, `unite: ${e.unite}`, `libelle_depart: ${e.libelle_depart}`,
      `libelle_arrivee: ${e.libelle_arrivee}`, `court_depart: ${e.court_depart}`, `court_arrivee: ${e.court_arrivee}`, `titre_cascade: ${e.titre_cascade}`, '');
  }
  const noms = { ...lieux, ...c.lieux };
  if (Object.keys(noms).length) o.push('## @lieux', ...Object.entries(noms).map(([k, v]) => `${k}: ${v}`), '');
  for (const d of c.decouvertes) {
    o.push(`## ${d.id}`, `lieu: ${d.lieu}`, `dimension: ${d.dim}`);
    if (d.nuance) o.push(`nuance: ${d.nuance}`);
    o.push(`visible: ${d.visible}`);
    if (d.objet) o.push(`objet: ${d.objet}`);
    if (d.enigme) { o.push(`enigme: ${d.enigme}`); const p = (c.chaine || []).find(x => x.id === d.id); if (p) o.push(`ecart: ${p.label}`); }
    if (d.pos) o.push(`position: ${d.pos.join(', ')}`);
    o.push('', d.texte, '');
    if (d.detail) {
      o.push(`### ${d.detail.titre}`, '');
      for (const b of d.detail.blocs) {
        if (b.type === 'texte') o.push(versMd(b.html), '');
        else if (b.type === 'enigme') o.push('[[enigme]]', '');
        else if (b.type === 'chiffres') o.push(...b.items.map(([v, l]) => `- **${v}** ${l}`), '');
        else if (b.type === 'formule') o.push('```formule' + (b.titre ? ' ' + b.titre : ''), b.code, '```', '');
        else if (b.type === 'graphique') {
          const json = JSON.stringify(b.data, (cle, v) => cle === 'couleur' && NOM_COULEUR[v] ? NOM_COULEUR[v] : v, 1).replace(/\n\s*/g, ' ');
          o.push('```graphique ' + b.kind, json, '```', '');
        } else if (b.type === 'table') {
          if (b.titre) o.push(`#### ${b.titre}`);
          const cel = v => typeof v === 'number' ? String(v) : (NOMBRE.test(v) ? '`' + v + '`' : v);
          o.push(`| ${b.colonnes.join(' | ')} |`, `|${b.colonnes.map(() => '---').join('|')}|`, ...b.lignes.map(r => `| ${r.map(cel).join(' | ')} |`));
          if (b.surligne && b.surligne.length) o.push(`surligne: ${b.surligne.map(n => n + 1).join(', ')}`);
          o.push('');
        }
      }
    }
  }
  return o.join('\n');
}
