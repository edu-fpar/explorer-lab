// Explorer-lab : le prof charge ses propres contenus (fichier markdown, voir contenu.js).
// Chargé à la demande par le lien « ✎ Contenus » du cartouche de chaque carte.
import { lireContenu } from './contenu.js';

export const CLE_CONTENU = 'explorer-lab-contenu';
const t = (s, v) => window.EL ? window.EL.t(s, v) : (v ? s.replace(/\{(\w+)\}/g, (m, k) => v[k]) : s);
export const SITE = 'https://labs.fxparlant.net/explorer-lab/';
export const SKILL = SITE + 'skill/explorer-lab-contenus/SKILL.md';
const CARTES = { 'exploration-diorama.html': 'Diorama', 'exploration-neon.html': 'Ville néon', 'exploration-sepia.html': 'Maquette sépia' };
export const prompt = page => t('Lis {skill} et les fichiers qu’il cite, prends mes contenus ci-joints et crée un fichier de contenus pour la carte « {carte} » d’Explorer-lab.', { skill: SKILL, carte: t(CARTES[page] || 'Diorama') });

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const lire = () => { try { return JSON.parse(localStorage.getItem(CLE_CONTENU) || 'null'); } catch (e) { return null; } };

/** Lien partagé « carte.html?src=adresse du .md » : charge le fichier, le garde, recharge la page si besoin. */
export async function suivreSrc() {
  const src = new URLSearchParams(location.search).get('src');
  if (!src) return;
  const actuel = lire();
  try {
    const r = await fetch(src, { cache: 'no-cache' }); if (!r.ok) throw new Error(r.status);
    const md = await r.text();
    if (!lireContenu(md).contenu) { console.warn('Le fichier de contenus partagé ne se lit pas :', src); return; }
    if (!actuel || actuel.md !== md) { localStorage.setItem(CLE_CONTENU, JSON.stringify({ md, src })); location.reload(); }
  } catch (e) { console.warn('Fichier de contenus introuvable :', src, e); }
}

const STYLE = `
.contenus-fond { position: fixed; inset: 0; z-index: 200000; background: rgba(30, 20, 50, .45); display: flex; align-items: center; justify-content: center; padding: 16px;
  font: 14px/1.45 system-ui, "Segoe UI", sans-serif; color: #2b2340; }
.contenus-boite { background: #fff; border-radius: 16px; padding: 20px 22px; width: min(620px, 100%); max-height: calc(100vh - 32px); overflow: auto; box-shadow: 0 16px 48px rgba(30, 20, 50, .3); }
.contenus-boite h2 { margin: 0 0 6px; font-size: 18px; } .contenus-boite h3 { margin: 16px 0 6px; font-size: 14px; }
.contenus-boite p { margin: 0 0 8px; color: #5a4d73; font-size: 13px; }
.contenus-prompt { display: flex; gap: 8px; align-items: flex-start; background: #f5f1fb; border-radius: 10px; padding: 10px 12px; font-size: 13px; }
.contenus-prompt span { flex: 1; }
.contenus-boite textarea { width: 100%; box-sizing: border-box; height: 150px; font: 12px/1.4 Consolas, monospace; border: 1px solid #d6cde6; border-radius: 8px; padding: 8px; }
.contenus-boite input[type=url] { width: 100%; box-sizing: border-box; padding: 7px 9px; border: 1px solid #d6cde6; border-radius: 8px; font: inherit; }
.contenus-ligne { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-top: 8px; }
.contenus-boite button, .contenus-boite label.bouton { border: 0; border-radius: 999px; padding: 7px 14px; font: inherit; font-weight: 600; cursor: pointer; background: #efeaf7; color: #2b2340; }
.contenus-boite button.ok { background: #2b2340; color: #fff; }
.contenus-msg { margin-top: 10px; font-size: 13px; } .contenus-msg ul { margin: 4px 0 0; padding-left: 18px; }
.contenus-msg .err { color: #b2461a; } .contenus-msg .av { color: #8a6a10; }
.contenus-actuel { background: #eef7ee; border-radius: 10px; padding: 8px 12px; font-size: 13px; margin: 8px 0; }`;

export function ouvrirContenus(page) {
  if (!document.getElementById('contenus-style')) {
    const s = document.createElement('style'); s.id = 'contenus-style'; s.textContent = STYLE; document.head.appendChild(s);
  }
  const actuel = lire(), r0 = actuel && lireContenu(actuel.md);
  const lien = actuel && actuel.src ? `${location.origin}${location.pathname}?src=${encodeURIComponent(actuel.src)}` : '';
  const fond = document.createElement('div');
  fond.className = 'contenus-fond';
  fond.innerHTML = `<div class="contenus-boite" role="dialog" aria-label="${t('Vos contenus')}">
    <h2>✎ ${t('Vos propres contenus')}</h2>
    <p>${t('Lieux, textes des bulles, explications du bouton « i », ce que compte le compteur : tout tient dans un fichier texte. Demandez-le à une IA (ChatGPT, Claude, Gemini…) avec ce message, en joignant votre cours ou vos notes :')}</p>
    <div class="contenus-prompt"><span>${esc(prompt(page))}</span><button data-a="copier">${t('Copier')}</button></div>
    ${r0 && r0.contenu ? `<div class="contenus-actuel">${t('Contenus chargés :')} <b>${esc(r0.contenu.titre)}</b> (${t('{n} découvertes', { n: r0.contenu.decouvertes.length })})${lien ? `<br>${t('Lien à donner aux élèves :')} <a href="${esc(lien)}">${esc(lien)}</a>` : ''}</div>` : ''}
    <h3>${t('Charger le fichier obtenu')}</h3>
    <textarea placeholder="${t('Collez ici le fichier (il commence par --- puis format: explorer-lab)')}"></textarea>
    <div class="contenus-ligne"><label class="bouton">📄 ${t('Choisir un fichier .md')}<input type="file" accept=".md,.txt,text/markdown,text/plain" hidden></label></div>
    <h3>${t('… ou une adresse web')}</h3>
    <p>${t('Un fichier publié en ligne (GitHub, site de l’école…) : le lien à donner aux élèves chargera ces contenus.')}</p>
    <input type="url" placeholder="https://…/mes-contenus.md">
    <div class="contenus-msg"></div>
    <div class="contenus-ligne" style="justify-content:flex-end">
      ${actuel ? `<button data-a="origine">${t('Revenir aux contenus d’origine')}</button>` : ''}
      <button data-a="fermer">${t('Fermer')}</button><button class="ok" data-a="charger">${t('Charger sur la carte')}</button></div>
  </div>`;
  document.body.appendChild(fond);
  const $ = q => fond.querySelector(q), msg = $('.contenus-msg');
  const fermer = () => { fond.remove(); document.removeEventListener('keydown', echap); };
  const echap = e => { if (e.key === 'Escape') fermer(); };
  document.addEventListener('keydown', echap);
  fond.addEventListener('click', e => { if (e.target === fond) fermer(); });
  $('[data-a=fermer]').onclick = fermer;
  $('[data-a=copier]').onclick = e => { navigator.clipboard.writeText(prompt(page)); e.target.textContent = t('Copié ✓'); };
  if (actuel) $('[data-a=origine]').onclick = () => { localStorage.removeItem(CLE_CONTENU); location.href = location.pathname; };
  $('input[type=file]').onchange = async e => { const f = e.target.files[0]; if (f) $('textarea').value = await f.text(); };
  $('[data-a=charger]').onclick = async () => {
    let md = $('textarea').value.trim(), src = $('input[type=url]').value.trim();
    msg.innerHTML = '';
    if (!md && src) {
      try { const r = await fetch(src, { cache: 'no-cache' }); if (!r.ok) throw new Error('erreur ' + r.status); md = await r.text(); }
      catch (e) { msg.innerHTML = `<div class="err">${t('Impossible de lire cette adresse ({e}). Le site doit autoriser la lecture depuis une autre page ; sur GitHub, utilisez l’adresse « raw ».', { e: esc(e.message) })}</div>`; return; }
    }
    if (!md) { msg.innerHTML = `<div class="err">${t('Collez le fichier, choisissez-le ou donnez son adresse.')}</div>`; return; }
    const r = lireContenu(md);
    const liste = (cls, titre, l) => l.length ? `<div class="${cls}">${titre}<ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
    if (!r.contenu) { msg.innerHTML = liste('err', t('Le fichier n’a pas été chargé :'), r.erreurs) + liste('av', t('À vérifier aussi :'), r.avertissements); return; }
    localStorage.setItem(CLE_CONTENU, JSON.stringify({ md, src: !$('textarea').value.trim() && src ? src : '' }));
    if (r.avertissements.length) {
      msg.innerHTML = liste('av', t('Chargé ({n} découvertes), avec des points à vérifier :', { n: r.contenu.decouvertes.length }), r.avertissements) +
        `<div class="contenus-ligne"><button class="ok" data-a="voir">${t('Voir la carte')}</button></div>`;
      $('[data-a=voir]').onclick = () => { location.href = location.pathname; };
    } else location.href = location.pathname;
  };
}
