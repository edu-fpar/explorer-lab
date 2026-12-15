// Explorer-lab : l'élève partage une image de sa carte (la vue et son score) sur Instagram ou ailleurs.
// Tout se fait dans son navigateur : l'image n'est envoyée nulle part tant qu'il ne la partage pas lui-même
// (rien ne passe par la plateforme dans un paquet SCORM, rien ne remonte au prof).
// Chargé à la demande par le bouton 📸 du compteur (exploration.js).

export const COMPTE = 'edu.fpar';   // compte Instagram cité sur l'image et dans la légende
const t = (s, v) => window.EL ? window.EL.t(s, v) : (v ? s.replace(/\{(\w+)\}/g, (m, k) => v[k]) : s);
const SITE = 'labs.fxparlant.net/explorer-lab';
const FORMATS = { story: [1080, 1920], post: [1080, 1350] };
// couleurs des bandeaux de l'image, selon l'ambiance de la carte
const HABITS = {
  defaut: { fond: ['#c9b6ee', '#e6c4e6', '#f7d8cf'], bande: '#2b2340', texte: '#ffffff', accent: '#ffcf5c', police: 'system-ui, "Segoe UI", sans-serif' },
  'theme-neon': { fond: ['#120826', '#2a0f45', '#120826'], bande: '#0d0620', texte: '#f3e9ff', accent: '#ff4fc3', police: 'system-ui, "Segoe UI", sans-serif' },
  'theme-sepia': { fond: ['#f4efe4', '#e9e0cf', '#f4efe4'], bande: '#3a2e22', texte: '#f4efe4', accent: '#d9b46a', police: 'Georgia, "Times New Roman", serif' },
};

/** s : { canvas, titre, carte, trouvees, total, dims: [{icone, ok, total}], enigme: {kits, ecart, unite} | null } */
export function ouvrirPartage(s) {
  const habit = HABITS[Object.keys(HABITS).find(k => document.body.classList.contains(k))] || HABITS.defaut;
  const legende = () => t('J’ai exploré « {titre} » sur Explorer-lab ({carte}) : {n}/{total} découvertes', { titre: s.titre, carte: s.carte, n: s.trouvees, total: s.total }) +
    (s.enigme ? t(', {n}/{total} {unite} manquants expliqués', { n: s.enigme.kits, total: s.enigme.ecart, unite: s.enigme.unite }) : '') +
    t('. Avec @{compte} 🗺️', { compte: COMPTE }) + '\n#ExplorerLab #Excel #EduFpar';

  if (!document.getElementById('partage-style')) {
    const st = document.createElement('style'); st.id = 'partage-style';
    st.textContent = `
.partage-fond { position: fixed; inset: 0; z-index: 200000; background: rgba(30, 20, 50, .5); display: flex; align-items: center; justify-content: center; padding: 12px;
  font: 14px/1.45 system-ui, "Segoe UI", sans-serif; color: #2b2340; }
.partage-boite { background: #fff; border-radius: 16px; padding: 16px 18px; width: min(760px, 100%); max-height: calc(100vh - 24px); overflow: auto; display: flex; gap: 18px; box-shadow: 0 16px 48px rgba(30, 20, 50, .3); }
.partage-apercu { flex: none; width: 220px; } .partage-apercu img { width: 100%; border-radius: 10px; display: block; box-shadow: 0 4px 16px rgba(30, 20, 50, .2); }
.partage-droite { flex: 1; min-width: 0; } .partage-droite h2 { margin: 0 0 8px; font-size: 18px; }
.partage-droite p { margin: 0 0 8px; font-size: 13px; color: #5a4d73; } .partage-droite ol { margin: 0 0 10px; padding-left: 18px; font-size: 13px; }
.partage-formats { display: flex; gap: 6px; margin-bottom: 10px; }
.partage-boite button { border: 0; border-radius: 999px; padding: 7px 14px; font: inherit; font-weight: 600; cursor: pointer; background: #efeaf7; color: #2b2340; }
.partage-boite button.ok { background: #2b2340; color: #fff; } .partage-formats button.actif { outline: 2px solid #2b2340; }
.partage-legende { background: #f5f1fb; border-radius: 10px; padding: 8px 10px; font-size: 12.5px; white-space: pre-wrap; margin-bottom: 10px; }
.partage-boutons { display: flex; gap: 8px; flex-wrap: wrap; }
.partage-prive { font-size: 12px !important; margin-top: 10px !important; }
@media (max-width: 600px) { .partage-boite { flex-direction: column; } .partage-apercu { width: 160px; margin: 0 auto; } }`;
    document.head.appendChild(st);
  }

  const fond = document.createElement('div');
  fond.className = 'partage-fond';
  fond.innerHTML = `<div class="partage-boite" role="dialog" aria-label="${t('Partager ma carte')}">
    <div class="partage-apercu"><img alt="${t('Image à partager')}"></div>
    <div class="partage-droite">
      <h2>📸 ${t('Partager ma carte')}</h2>
      <div class="partage-formats"><button data-f="story" class="actif">${t('Story (9:16)')}</button><button data-f="post">${t('Publication (4:5)')}</button></div>
      <ol><li>${t('Partagez l’image ou téléchargez-la.')}</li><li>${t('Dans Instagram, collez la légende ; en story, ajoutez aussi le sticker « Mention » {compte}.', { compte: `<b>@${COMPTE}</b>` })}</li></ol>
      <div class="partage-legende"></div>
      <div class="partage-boutons">
        <button class="ok" data-a="partager" hidden>${t('Partager…')}</button>
        <button data-a="telecharger">⬇ ${t('Télécharger l’image')}</button>
        <button data-a="copier">${t('Copier la légende')}</button>
        <button data-a="fermer">${t('Fermer')}</button>
      </div>
      <p class="partage-prive">${t('L’image est fabriquée sur votre appareil et n’est envoyée nulle part : ni à votre enseignant, ni à la plateforme. Vous seul décidez de la publier.')}</p>
    </div></div>`;
  document.body.appendChild(fond);
  const $ = q => fond.querySelector(q);
  $('.partage-legende').textContent = legende();
  const fermer = () => { fond.remove(); document.removeEventListener('keydown', echap); if (url) URL.revokeObjectURL(url); };
  const echap = e => { if (e.key === 'Escape') fermer(); };
  document.addEventListener('keydown', echap);
  fond.addEventListener('click', e => { if (e.target === fond) fermer(); });
  $('[data-a=fermer]').onclick = fermer;
  $('[data-a=copier]').onclick = e => copier(legende(), e.target);

  let format = 'story', blob = null, url = null;
  const nom = () => `explorer-lab-${format}.png`;
  async function fabriquer() {
    blob = await image(s, habit, FORMATS[format]);
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(blob); $('img').src = url;
    const fichier = new File([blob], nom(), { type: 'image/png' });
    $('[data-a=partager]').hidden = !(navigator.canShare && navigator.canShare({ files: [fichier] }));
  }
  fond.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
    format = b.dataset.f; fond.querySelectorAll('[data-f]').forEach(x => x.classList.toggle('actif', x === b)); fabriquer();
  });
  $('[data-a=telecharger]').onclick = () => { const a = document.createElement('a'); a.href = url; a.download = nom(); document.body.appendChild(a); a.click(); a.remove(); };
  $('[data-a=partager]').onclick = async () => {
    copier(legende());   // Instagram ignore le texte partagé : la légende est dans le presse-papiers
    try { await navigator.share({ files: [new File([blob], nom(), { type: 'image/png' })], text: legende() }); }
    catch (e) { if (e.name !== 'AbortError') $('[data-a=telecharger]').click(); }
  };
  fabriquer();
}

function copier(texte, bouton) {
  const fini = () => { if (bouton) { const t = bouton.textContent; bouton.textContent = t('Copié ✓'); setTimeout(() => { bouton.textContent = t; }, 1500); } };
  if (navigator.clipboard) navigator.clipboard.writeText(texte).then(fini, () => {});
}

// ---------- l'image : bandeau du haut, la vue de la carte, le score, la signature ----------
async function image(s, h, [W, H]) {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const haut = Math.round(H * .13), bas = Math.round(H * (H > 1500 ? .25 : .27)), vue = H - haut - bas;
  // fond de la vue (le diorama a un ciel transparent, dessiné par la page)
  const deg = g.createLinearGradient(0, haut, W, haut + vue);
  h.fond.forEach((col, i) => deg.addColorStop(i / (h.fond.length - 1), col));
  g.fillStyle = deg; g.fillRect(0, haut, W, vue);
  // la vue 3D recadrée (« cover ») et les étiquettes des lieux
  const src = s.canvas, r = Math.max(W / src.width, vue / src.height);
  const sw = W / r, sh = vue / r, sx = (src.width - sw) / 2, sy = (src.height - sh) / 2;
  g.save(); g.beginPath(); g.rect(0, haut, W, vue); g.clip();
  g.drawImage(src, sx, sy, sw, sh, 0, haut, W, vue);
  etiquettes(g, src, { sx, sy, r, y0: haut, W, vue });
  g.restore();
  // bandeaux
  g.fillStyle = h.bande; g.fillRect(0, 0, W, haut); g.fillRect(0, haut + vue, W, bas);
  const P = 64;
  g.textBaseline = 'alphabetic'; g.fillStyle = h.accent;
  g.font = `600 ${Math.round(haut * .2)}px ${h.police}`;
  g.fillText('EXPLORER-LAB · ' + s.carte.toUpperCase(), P, haut * .4);
  g.fillStyle = h.texte; g.font = `700 ${Math.round(haut * .3)}px ${h.police}`;
  g.fillText(ajuster(g, s.titre, W - 2 * P), P, haut * .8);
  // score
  let y = haut + vue + bas * .3;
  g.font = `800 ${Math.round(bas * .24)}px ${h.police}`; g.fillStyle = h.accent;
  const sc = `${s.trouvees} / ${s.total}`; g.fillText(sc, P, y);
  const lsc = g.measureText(sc).width;
  g.font = `600 ${Math.round(bas * .1)}px ${h.police}`; g.fillStyle = h.texte;
  g.fillText(t('découvertes'), P + lsc + 20, y);
  y += bas * .2;
  g.font = `500 ${Math.round(bas * .095)}px ${h.police}`;
  g.fillText(s.dims.map(d => `${d.icone} ${d.ok}/${d.total}`).join('    '), P, y);
  if (s.enigme) {
    y += bas * .17;
    const jl = W - 2 * P, jh = Math.round(bas * .05), part = Math.min(1, s.enigme.kits / s.enigme.ecart);
    g.fillStyle = 'rgba(255,255,255,.18)'; arrondi(g, P, y - jh, jl, jh, jh / 2); g.fill();
    if (part > 0) { g.fillStyle = h.accent; arrondi(g, P, y - jh, Math.max(jh, jl * part), jh, jh / 2); g.fill(); }
    y += bas * .11; g.fillStyle = h.texte; g.font = `500 ${Math.round(bas * .075)}px ${h.police}`;
    g.fillText(t('{n} / {total} {unite} manquants expliqués', { n: s.enigme.kits, total: s.enigme.ecart, unite: s.enigme.unite }), P, y);
  }
  // signature
  g.font = `700 ${Math.round(bas * .085)}px ${h.police}`; g.fillStyle = h.accent; g.textAlign = 'right';
  g.fillText('@' + COMPTE, W - P, haut + vue + bas - bas * .09);
  g.font = `400 ${Math.round(bas * .06)}px ${h.police}`; g.fillStyle = h.texte; g.textAlign = 'left';
  g.fillText(SITE, P, haut + vue + bas - bas * .09);
  return new Promise(res => c.toBlob(res, 'image/png'));
}

// redessine les étiquettes des lieux (éléments HTML posés sur la vue 3D) avec leurs couleurs
function etiquettes(g, src, { sx, sy, r, y0 }) {
  const cadre = src.getBoundingClientRect(), k = src.width / cadre.width;
  for (const el of document.querySelectorAll('.etiquette')) {
    const b = el.getBoundingClientRect();
    if (!b.width || getComputedStyle(el).visibility === 'hidden' || getComputedStyle(el.parentElement || el).display === 'none') continue;
    const cs = getComputedStyle(el);
    // agrandies de moitié autour de leur centre : lisibles sur un téléphone
    const L = 1.5, cx = ((b.left + b.width / 2 - cadre.left) * k - sx) * r, cy = ((b.top + b.height / 2 - cadre.top) * k - sy) * r + y0;
    const w = b.width * k * r * L, hh = b.height * k * r * L, x = cx - w / 2, y = cy - hh / 2;
    g.save();
    g.fillStyle = cs.backgroundColor; arrondi(g, x, y, w, hh, Math.min(hh / 2, parseFloat(cs.borderTopLeftRadius) * k * r * L || 0)); g.fill();
    const bw = parseFloat(cs.borderTopWidth) || 0;
    if (bw) { g.lineWidth = bw * k * r * L; g.strokeStyle = cs.borderTopColor; g.stroke(); }
    g.fillStyle = cs.color; g.textBaseline = 'middle'; g.textAlign = 'center';
    g.font = `${cs.fontWeight} ${parseFloat(cs.fontSize) * k * r * L}px ${cs.fontFamily}`;
    const t = cs.textTransform === 'uppercase' ? el.textContent.toUpperCase() : el.textContent;
    g.fillText(t, x + w / 2, y + hh / 2 + 1);
    g.restore();
  }
}
function arrondi(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
function ajuster(g, t, max) {
  if (g.measureText(t).width <= max) return t;
  while (t.length > 3 && g.measureText(t + '…').width > max) t = t.slice(0, -1);
  return t + '…';
}
