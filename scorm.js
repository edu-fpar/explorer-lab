// Explorer-lab : export d'une carte à explorer en paquet SCORM (.zip), pour Moodle ou un autre LMS.
// Même principe que Capital Lab : le zip est écrit ici, sans dépendance. Le paquet contient la carte
// (sa page devient index.html), le moteur d'exploration, Three.js (vendor/three), les réglages
// choisis par le formateur (scorm-data.js) et le dialogue avec la plateforme (scorm-runtime.js).
// Chargé à la demande : import('./scorm.js').then(m => m.ouvrirExportScorm('exploration-neon.html')).

const t = (s, v) => window.EL ? window.EL.t(s, v) : (v ? s.replace(/\{(\w+)\}/g, (m, k) => v[k]) : s);
const SITE_PUBLIC = 'https://labs.fxparlant.net/explorer-lab/';
const CARTES = {
  'exploration-diorama.html': 'Diorama',
  'exploration-neon.html': 'Ville néon',
  'exploration-sepia.html': 'Maquette sépia',
};
const FICHIERS = [
  'commun.css', 'exploration.css', 'mobile.css', 'exploration.js', 'decouvertes.js', 'contenu.js', 'graphiques.js', 'partage.js', 'scorm-runtime.js',
  'i18n.js', 'i18n-en.js', 'i18n-es.js', 'contenus/humanitaire-en.md', 'contenus/humanitaire-es.md',
  'vendor/three/LICENSE', 'vendor/three/VERSION.txt', 'vendor/three/build/three.module.js',
  ...['controls/MapControls.js', 'controls/OrbitControls.js', 'renderers/CSS2DRenderer.js',
    'postprocessing/EffectComposer.js', 'postprocessing/Pass.js', 'postprocessing/MaskPass.js', 'postprocessing/ShaderPass.js',
    'postprocessing/RenderPass.js', 'postprocessing/OutputPass.js', 'postprocessing/UnrealBloomPass.js',
    'shaders/CopyShader.js', 'shaders/OutputShader.js', 'shaders/LuminosityHighPassShader.js'].map(f => 'vendor/three/examples/jsm/' + f),
];

import { lireContenu } from './contenu.js';
import { CONTENU } from './decouvertes.js';
// contenus du prof chargés dans ce navigateur (contenus-prof.js), sinon null
function contenuPerso() {
  try { const c = JSON.parse(localStorage.getItem('explorer-lab-contenu') || 'null'); const r = c && lireContenu(c.md); return r && r.contenu ? { md: c.md, contenu: r.contenu } : null; } catch (e) { return null; }
}

// ---------- zip ----------
const CRC = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
  return t;
})();
const crc32 = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
async function deflate(b) {
  if (!window.CompressionStream) return null;
  try { return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()); } catch (e) { return null; }
}
export async function zip(fichiers) {
  const enc = new TextEncoder(), parts = [], central = [];
  const d = new Date(), time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
  const date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  let offset = 0;
  for (const f of fichiers) {
    const name = enc.encode(f.name), raw = typeof f.data === 'string' ? enc.encode(f.data) : f.data;
    const crc = crc32(raw), z = await deflate(raw), useZ = z && z.length < raw.length, body = useZ ? z : raw;
    const head = (sig, extra) => {
      const h = new DataView(new ArrayBuffer(extra ? 46 : 30)); let p = 0;
      const u32 = v => { h.setUint32(p, v, true); p += 4; }, u16 = v => { h.setUint16(p, v, true); p += 2; };
      u32(sig); if (extra) u16(20); u16(20); u16(0x0800); u16(useZ ? 8 : 0); u16(time); u16(date);
      u32(crc); u32(body.length); u32(raw.length); u16(name.length); u16(0);
      if (extra) { u16(0); u16(0); u16(0); u32(0); u32(offset); }
      return new Uint8Array(h.buffer);
    };
    const local = head(0x04034b50, false);
    parts.push(local, name, body);
    central.push(head(0x02014b50, true), name);
    offset += local.length + name.length + body.length;
  }
  const cdSize = central.reduce((s, b) => s + b.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, fichiers.length, true); end.setUint16(10, fichiers.length, true);
  end.setUint32(12, cdSize, true); end.setUint32(16, offset, true);
  return new Blob(parts.concat(central, [new Uint8Array(end.buffer)]), { type: 'application/zip' });
}

// ---------- manifeste ----------
const xml = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'carte';
function manifeste(titre, version, fichiers) {
  const id = 'explorer-lab-' + slug(titre) + '-' + Date.now().toString(36), t = xml(titre);
  const liste = fichiers.map(f => `      <file href="${xml(f)}"/>`).join('\n');
  const org = `  <organizations default="ORG">
    <organization identifier="ORG">
      <title>${t}</title>
      <item identifier="ITEM" identifierref="RES">
        <title>${t}</title>
      </item>
    </organization>
  </organizations>`;
  if (version === '2004') return `<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="${id}" version="1"
  xmlns="http://www.imsglobal.org/xsd/imscp_v1p1"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_v1p3"
  xmlns:adlseq="http://www.adlnet.org/xsd/adlseq_v1p3"
  xmlns:adlnav="http://www.adlnet.org/xsd/adlnav_v1p3"
  xmlns:imsss="http://www.imsglobal.org/xsd/imsss"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.imsglobal.org/xsd/imscp_v1p1 imscp_v1p1.xsd http://www.adlnet.org/xsd/adlcp_v1p3 adlcp_v1p3.xsd http://www.adlnet.org/xsd/adlseq_v1p3 adlseq_v1p3.xsd http://www.adlnet.org/xsd/adlnav_v1p3 adlnav_v1p3.xsd http://www.imsglobal.org/xsd/imsss imsss_v1p0.xsd">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>2004 4th Edition</schemaversion>
  </metadata>
${org}
  <resources>
    <resource identifier="RES" type="webcontent" adlcp:scormType="sco" href="index.html">
${liste}
    </resource>
  </resources>
</manifest>
`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="${id}" version="1.0"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
${org}
  <resources>
    <resource identifier="RES" type="webcontent" adlcp:scormtype="sco" href="index.html">
${liste}
    </resource>
  </resources>
</manifest>
`;
}

// ---------- paquet ----------
// lit un fichier à côté de la page, sinon sur le site publié (page ouverte en file://)
async function lire(chemin, binaire) {
  for (const base of ['', SITE_PUBLIC]) {
    try {
      const r = await fetch(base + chemin, { cache: 'no-cache' });
      if (r.ok) return binaire ? new Uint8Array(await r.arrayBuffer()) : await r.text();
    } catch (e) { /* base suivante */ }
  }
  throw new Error(t('Fichier introuvable : {f}', { f: chemin }));
}

/** o : { page, titre, version ('1.2' | '2004'), fin ('toutes' | 'enigme' | 'moitie'), note (bool) } → Blob du paquet */
export async function paquetScorm(o) {
  let html = await lire(o.page);
  html = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${xml(o.titre)}</title>`)
    .replace(/\s*<a href="humanitaire\.html">[^<]*<\/a>/, '')
    .replace(/\s*<a class="lien-scorm"[^>]*>[^<]*<\/a>/, '')
    .replace(/\s*<a class="lien-contenus"[^>]*>[^<]*<\/a>/, '')
    // réglages en tout premier (la langue du paquet est lue par i18n.js), dialogue avec la plateforme avant le moteur
    .replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<script src="scorm-data.js"></script>')
    .replace('<script type="importmap">', '<script src="scorm-runtime.js"></script>\n<script type="importmap">');
  const reglages = { carte: o.page, titre: o.titre, scorm: o.version === '2004' ? '2004' : '1.2', fin: o.fin, note: !!o.note, lang: (window.EL && window.EL.lang) || 'fr' };
  const perso = contenuPerso();
  if (perso) reglages.contenu = perso.md;
  const fichiers = [{ name: 'index.html', data: html }];
  for (const f of FICHIERS) fichiers.push({ name: f, data: await lire(f, true) });
  fichiers.push({ name: 'scorm-data.js', data: '/* Réglages choisis à l’export SCORM d’Explorer-lab. */\nwindow.EXPLORER_LAB_SCORM = ' + JSON.stringify(reglages) + ';\n' });
  return zip([{ name: 'imsmanifest.xml', data: manifeste(o.titre, reglages.scorm, fichiers.map(f => f.name)) }].concat(fichiers));
}

// ---------- fenêtre d'export ----------
const STYLE = `
.scorm-fond { position: fixed; inset: 0; z-index: 200000; background: rgba(30, 20, 50, .45); display: flex; align-items: center; justify-content: center; padding: 16px;
  font: 14px/1.45 system-ui, "Segoe UI", sans-serif; color: #2b2340; }
.scorm-boite { background: #fff; border-radius: 16px; padding: 20px 22px; width: min(460px, 100%); box-shadow: 0 16px 48px rgba(30, 20, 50, .3); }
.scorm-boite h2 { margin: 0 0 8px; font-size: 18px; }
.scorm-boite p { margin: 0 0 12px; color: #5a4d73; font-size: 13px; }
.scorm-boite label { display: block; margin: 0 0 10px; font-weight: 600; font-size: 13px; }
.scorm-boite label.case { font-weight: 400; display: flex; gap: 8px; align-items: flex-start; }
.scorm-boite input[type=text], .scorm-boite select { display: block; width: 100%; box-sizing: border-box; margin-top: 4px; padding: 7px 9px; border: 1px solid #d6cde6; border-radius: 8px; font: inherit; font-weight: 400; }
.scorm-boutons { display: flex; gap: 8px; justify-content: flex-end; margin-top: 14px; }
.scorm-boutons button { border: 0; border-radius: 999px; padding: 8px 16px; font: inherit; font-weight: 600; cursor: pointer; background: #efeaf7; color: #2b2340; }
.scorm-boutons button.ok { background: #2b2340; color: #fff; }
.scorm-boutons button:disabled { opacity: .6; cursor: wait; }
.scorm-erreur { color: #b2461a; font-size: 13px; margin-top: 8px; }`;

export function ouvrirExportScorm(page) {
  if (!document.getElementById('scorm-style')) {
    const s = document.createElement('style'); s.id = 'scorm-style'; s.textContent = STYLE; document.head.appendChild(s);
  }
  const perso = contenuPerso(), C = perso ? perso.contenu : CONTENU, n = C.decouvertes.length, E = C.enigme;
  const fond = document.createElement('div');
  fond.className = 'scorm-fond';
  fond.innerHTML = `<div class="scorm-boite" role="dialog" aria-label="${t('Exporter en SCORM')}">
    <h2>📦 ${t('Exporter cette carte en SCORM')}</h2>
    <p>${t('Un fichier .zip à déposer dans Moodle (activité « Paquetage SCORM ») ou dans une autre plateforme. Il contient la carte et ses {n} découvertes{perso} ; la plateforme garde la progression de chaque élève d’une séance à l’autre.', { n, perso: perso ? t(' (vos contenus : « {titre} »)', { titre: xml(C.titre) }) : '' })}</p>
    <label>${t('Titre')}<input type="text" id="sc-titre" value="${xml('Explorer-lab · ' + (perso ? C.titre : t(C.titre)) + ' (' + t(CARTES[page] || 'Carte') + ')')}"></label>
    <label>${t('Version')}<select id="sc-version"><option value="1.2">${t('SCORM 1.2 (recommandé, Moodle)')}</option><option value="2004">${t('SCORM 2004 4ᵉ édition')}</option></select></label>
    <label>${t('Activité terminée quand l’élève a…')}<select id="sc-fin">
      <option value="toutes">${t('trouvé les {n} découvertes', { n })}</option>
      ${E ? `<option value="enigme">${t('résolu l’énigme (les {n} {unite} expliqués)', { n: E.ecart, unite: xml(perso ? E.unite : t(E.unite)) })}</option>` : ''}
      <option value="moitie">${t('trouvé la moitié des découvertes ({n})', { n: Math.ceil(n / 2) })}</option></select></label>
    <label class="case"><input type="checkbox" id="sc-note"> <span>${t('Envoyer une note : la part des découvertes trouvées, sur 100')}</span></label>
    <div class="scorm-erreur" hidden></div>
    <div class="scorm-boutons"><button data-a="annuler">${t('Annuler')}</button><button class="ok" data-a="ok">⬇ ${t('Télécharger le paquet')}</button></div>
  </div>`;
  document.body.appendChild(fond);
  const fermer = () => { fond.remove(); document.removeEventListener('keydown', echap); };
  const echap = e => { if (e.key === 'Escape') fermer(); };
  document.addEventListener('keydown', echap);
  fond.addEventListener('click', e => { if (e.target === fond) fermer(); });
  fond.querySelector('[data-a=annuler]').onclick = fermer;
  const ok = fond.querySelector('[data-a=ok]');
  ok.onclick = async () => {
    const titre = fond.querySelector('#sc-titre').value.trim() || 'Explorer-lab';
    ok.disabled = true; ok.textContent = t('Préparation…');
    try {
      const blob = await paquetScorm({ page, titre, version: fond.querySelector('#sc-version').value,
        fin: fond.querySelector('#sc-fin').value, note: fond.querySelector('#sc-note').checked });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'scorm-' + slug(titre) + '.zip';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      fermer();
    } catch (e) {
      const err = fond.querySelector('.scorm-erreur'); err.hidden = false; err.textContent = e.message;
      ok.disabled = false; ok.textContent = '⬇ ' + t('Télécharger le paquet');
    }
  };
}
