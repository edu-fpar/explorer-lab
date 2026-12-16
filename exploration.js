// Moteur d'exploration : pastilles cachées selon la distance, bulles minimalistes,
// panneau « i » pour le cran d'après (tableau, formule, graphique), compteurs, carnet.
import { CONTENU } from './decouvertes.js';
import { lireContenu } from './contenu.js';
import * as G from './graphiques.js';

// Une pastille apparaît sous le seuil et ne disparaît qu'au-delà de seuil × MARGE :
// sinon, quand la carte tourne, elle clignote à la limite et ne se laisse pas cliquer.
const MARGE = 1.2;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
// traduction de l'interface (i18n.js) ; sans elle, le français
const t = (s, v) => window.EL ? window.EL.t(s, v) : (v ? s.replace(/\{(\w+)\}/g, (m, k) => v[k]) : s);
const LOCALE = (window.EL && window.EL.locale) || 'fr-FR';
// Couleurs par défaut des graphiques (celles de graphiques.js et decouvertes.js) : une palette de thème les remplace.
const COULEURS = { s1: '#5b6fd0', s2: '#e66a3c', s3: '#d9ac2e', neutre: '#ddd6e8', inconnu: '#e3deeb', grille: '#ece7f3' };

// Options propres à chaque carte :
//   cle      : clé de sauvegarde des découvertes (une par carte)
//   echelle  : la carte est plus grande que le diorama → positions et objets multipliés
//   seuils   : distances caméra (moyen, pres) en unités de la carte
//   theme    : classe ajoutée à <body> pour l'habillage (exploration.css)
//   palette  : couleurs des graphiques, mêmes clés que COULEURS
//   decalages: { idDécouverte: [x, y, z] } pour placer une pastille à la main
// Un lieu peut donner `haut` (hauteur de son bâtiment) : les pastilles sans objet se posent juste au-dessus.
// Les contenus intégrés existent en trois langues : le français est dans decouvertes.js,
// l'anglais et l'espagnol dans contenus/humanitaire-xx.md (même structure, mêmes identifiants : la progression est partagée).
export function installerExploration(options) {
  const relais = { maj() {} };
  const lang = (window.EL && window.EL.lang) || 'fr';
  const charge = lang === 'fr' || contenuPerso() ? Promise.resolve(CONTENU)
    : fetch(`contenus/humanitaire-${lang}.md`).then(r => r.ok ? r.text() : Promise.reject(r.status))
      .then(md => lireContenu(md).contenu || CONTENU).catch(() => CONTENU);
  charge.then(C0 => { relais.maj = installer(options, C0).maj; });
  return relais;
}

function installer({ THREE, camera, CSS2DObject, lieux, bloc, canvas, controls,
  cle = 'explorer-lab-exploration-diorama', echelle = 1, seuils = { moyen: 125, pres: 70 }, theme, palette, decalages = {} }, C0) {
  // contenus : ceux du paquet SCORM, sinon ceux chargés par le prof (contenus-prof.js), sinon ceux intégrés
  const perso = contenuPerso();
  const C = perso ? perso.contenu : C0;
  const { decouvertes: DECOUVERTES, dimensions: DIMENSIONS, enigme: ENIGME, chaine: CHAINE } = C;
  const CLE = perso ? cle + '-' + perso.empreinte : cle, SEUILS = { loin: Infinity, ...seuils };
  for (const l of Object.values(lieux)) renommer(l, t(l.nom));   // noms d'origine traduits…
  for (const [k, nom] of Object.entries(C.lieux || {})) renommer(lieux[k], nom);   // …puis ceux des contenus
  if (theme) document.body.classList.add(theme);
  const peindre = html => palette ? Object.keys(COULEURS).reduce((h, k) => palette[k] ? h.split(COULEURS[k]).join(palette[k]) : h, html) : html;
  // dans un paquet SCORM (scorm-runtime.js), la plateforme garde les découvertes de l'élève
  const hote = window.ExplorerLabHost && window.ExplorerLabHost.connecte() ? window.ExplorerLabHost : null;
  const trouve = new Set((hote ? hote.trouves : JSON.parse(localStorage.getItem(CLE) || '[]')).filter(id => DECOUVERTES.some(d => d.id === id)));
  const kitsExpliques = () => DECOUVERTES.filter(d => trouve.has(d.id)).reduce((a, d) => a + (d.enigme || 0), 0);
  const sauver = () => {
    localStorage.setItem(CLE, JSON.stringify([...trouve]));
    if (hote) hote.maj({ trouves: [...trouve], total: DECOUVERTES.length, kits: kitsExpliques(), manquants: ENIGME ? ENIGME.ecart : 0 });
  };

  // ---------- rotation automatique : en pause pendant qu'on vise ou qu'on lit ----------
  let survol = 0, reprise;
  function pause() { if (!controls) return; clearTimeout(reprise); controls.autoRotate = false; }
  function reprendre() {
    if (!controls) return; clearTimeout(reprise);
    reprise = setTimeout(() => { if (!survol && !items.some(i => i.el.classList.contains('ouverte')) && !panneau.classList.contains('ouvert')) controls.autoRotate = true; }, 6000);
  }

  // ---------- interface ----------
  const page = (window.EXPLORER_LAB_SCORM && window.EXPLORER_LAB_SCORM.carte) || location.pathname.split('/').pop() || 'exploration-diorama.html';
  const lienScorm = document.querySelector('.lien-scorm');
  if (lienScorm) lienScorm.onclick = e => { e.preventDefault(); import('./scorm.js').then(m => m.ouvrirExportScorm(page)); };
  if (new URLSearchParams(location.search).has('src') && !window.EXPLORER_LAB_SCORM) import('./contenus-prof.js').then(m => m.suivreSrc());
  const lienContenus = document.querySelector('.lien-contenus');
  if (lienContenus) {
    if (perso) lienContenus.textContent = '✎ ' + C.titre;
    lienContenus.onclick = e => { e.preventDefault(); import('./contenus-prof.js').then(m => m.ouvrirContenus(page)); };
  }
  const hud = div('hud', document.body);
  const panneau = div('panneau', document.body);
  const intro = div('intro', document.body);
  intro.innerHTML = `<div class="intro-carte">
    ${ENIGME ? `<div class="intro-chiffres"><b>${ENIGME.depart}</b> ${esc(ENIGME.libelle_depart)} · <b>${ENIGME.arrivee}</b> ${esc(ENIGME.libelle_arrivee)}</div>` : ''}
    <h2>${esc(C.question || C.titre)}</h2>
    <p>${t('Explorez la carte et cliquez sur les points lumineux. Certains ne se voient que de près : approchez-vous avec la molette.')}</p>
    ${C.consigne}
    <button>${t('Explorer')}</button></div>`;
  intro.querySelector('button').onclick = () => intro.classList.remove('ouvert');
  if (!trouve.size) intro.classList.add('ouvert');

  function majHud() {
    const parDim = Object.keys(DIMENSIONS).map(k => {
      const tous = DECOUVERTES.filter(d => d.dim === k), ok = tous.filter(d => trouve.has(d.id)).length;
      return `<span class="hud-dim" title="${DIMENSIONS[k].nom}">${DIMENSIONS[k].icone} ${ok}/${tous.length}</span>`;
    }).join('');
    const kits = kitsExpliques();
    hud.innerHTML = `<div class="hud-ligne"><span class="hud-total" title="${t('Découvertes')}">${trouve.size}/${DECOUVERTES.length}</span>${parDim}
        <button data-a="carnet" title="${t('Carnet : tout ce que vous avez trouvé')}">📋</button>
        <button data-a="photo" title="${t('Partager une image de ma carte (Instagram…)')}">📸</button>
        <button data-a="intro" title="${t('Revoir l’énigme')}">?</button><button data-a="raz" title="${t('Tout recommencer')}">↺</button></div>
      ${ENIGME ? `<div class="hud-enigme"><div class="jauge"><i style="width:${kits / ENIGME.ecart * 100}%"></i></div>
        <span>${t('{n} / {total} {unite} manquants expliqués', { n: kits, total: ENIGME.ecart, unite: esc(ENIGME.unite) })}</span></div>` : ''}`;
    hud.querySelector('[data-a=carnet]').onclick = ouvrirCarnet;
    hud.querySelector('[data-a=photo]').onclick = partager;
    hud.querySelector('[data-a=intro]').onclick = () => intro.classList.add('ouvert');
    hud.querySelector('[data-a=raz]').onclick = () => { if (confirm(t('Effacer toutes vos découvertes ?'))) { trouve.clear(); sauver(); localStorage.removeItem(CLE); location.reload(); } };
  }

  // ---------- 📸 : image de la vue et du score, à partager par l'élève (partage.js) ----------
  const NOMS_CARTES = { 'exploration-diorama.html': t('Diorama'), 'exploration-neon.html': t('Ville néon'), 'exploration-sepia.html': t('Maquette sépia') };

  // téléphone (mobile.css) : titre de la carte, aide au doigt sur écran tactile, encart replié sous « ? »
  {
    const h1 = document.querySelector('.cartouche h1');
    if (h1) h1.innerHTML = `<span class="titre-bureau">${h1.innerHTML}</span><span class="titre-mobile">${esc(`${NOMS_CARTES[page] || t('Carte')} · ${C.titre}`)}</span>`;
    if (matchMedia('(pointer: coarse)').matches) intro.querySelector('.intro-carte > p').textContent =
      t('Explorez la carte et touchez les points lumineux. Un doigt : se déplacer · deux doigts : tourner et zoomer. Certains points ne se voient que de près.');
    // sur téléphone, « ? » déplie l'encart sous le compteur ; il se replie au 2e toucher ou après 6 s
    const cartouche = document.querySelector('.cartouche') || document.createElement('div'), telephone = matchMedia('(max-width: 860px), (max-height: 500px)');
    const revoir = document.createElement('button'); revoir.className = 'revoir-enigme'; revoir.textContent = t('Revoir l’énigme');
    cartouche.appendChild(revoir);
    let minuteur;
    const replier = () => { clearTimeout(minuteur); cartouche.classList.remove('deplie'); };
    const relancer = () => { clearTimeout(minuteur); minuteur = setTimeout(replier, 6000); };
    revoir.onclick = () => { replier(); intro.classList.add('ouvert'); };
    cartouche.addEventListener('pointerdown', relancer);
    hud.addEventListener('click', e => {
      if (!telephone.matches || !e.target.closest('[data-a=intro]')) return;
      e.stopPropagation();
      if (cartouche.classList.contains('deplie')) return replier();
      cartouche.style.setProperty('--sous-hud', hud.getBoundingClientRect().bottom + 6 + 'px');
      cartouche.classList.add('deplie'); relancer();
    }, true);
  }
  function partager() {
    items.forEach(i => i.el.classList.remove('ouverte'));
    const dims = Object.keys(DIMENSIONS).map(k => {
      const tous = DECOUVERTES.filter(d => d.dim === k);
      return { icone: DIMENSIONS[k].icone, ok: tous.filter(d => trouve.has(d.id)).length, total: tous.length };
    });
    import('./partage.js').then(m => m.ouvrirPartage({ canvas, titre: C.titre, carte: NOMS_CARTES[page] || t('Carte'), trouvees: trouve.size, total: DECOUVERTES.length, dims,
      enigme: ENIGME ? { kits: kitsExpliques(), ecart: ENIGME.ecart, unite: ENIGME.unite } : null }));
  }

  // ---------- petits objets 3D qui signalent un indice caché ----------
  const panneauBois = col => (g, x, z) => {
    bloc(g, .2, 2.4, .2, '#8a6440', x - .8, 0, z); bloc(g, .2, 2.4, .2, '#8a6440', x + .8, 0, z);
    bloc(g, 2.2, 1.5, .12, col, x, 1.9, z);
    for (let k = 0; k < 3; k++) bloc(g, 1.5 - k * .3, .1, .13, '#ffffff', x - k * .15, 2.95 - k * .35, z + .01);
  };
  const table = (g, x, z) => {
    bloc(g, 2.4, .2, 1.4, '#b9895f', x, 1, z);
    for (const [a, b] of [[-1, -.5], [1, -.5], [-1, .5], [1, .5]]) bloc(g, .15, 1, .15, '#8a6440', x + a, 0, z + b);
  };
  const OBJETS = {
    cartons(g, x, z) {
      bloc(g, 1.3, 1.3, 1.3, '#d9a46a', x, 0, z, .2); bloc(g, 1.3, 1.3, 1.3, '#cf9a5f', x + 1.5, 0, z - .2, -.1); bloc(g, 1.2, 1.2, 1.2, '#d9a46a', x + .7, 1.3, z, .4);
      bloc(g, .9, .35, .06, '#e0606b', x, .7, z + .68, .2);
    },
    registre(g, x, z) { table(g, x, z); bloc(g, .9, .14, .7, '#3f6fb5', x - .3, 1.2, z, .2); bloc(g, .7, .1, .5, '#f4efe4', x + .6, 1.2, z, -.3); },
    planchette(g, x, z) { bloc(g, 1.6, 1.2, 1.6, '#c8a27c', x, 0, z); bloc(g, .9, .08, 1.2, '#f4efe4', x, 1.2, z, .4); bloc(g, .3, .1, .15, '#888899', x, 1.28, z - .5, .4); },
    reserve(g, x, z) {
      bloc(g, 4, 2.8, 3.5, '#e9e2cf', x, 0, z); bloc(g, 4.4, .3, 3.9, '#b07f53', x, 2.8, z);
      bloc(g, 1.4, 2, .1, '#5a4636', x + .6, 0, z + 1.78);
      bloc(g, 1, 1, 1, '#d9a46a', x - .8, 0, z + 2.4); bloc(g, 1, 1, 1, '#cf9a5f', x - .8, 1, z + 2.4, .3);
    },
    ecran(g, x, z) { table(g, x, z); bloc(g, 1.4, 1, .12, '#2b2f45', x, 1.2, z - .3); bloc(g, 1.2, .8, .02, '#7fd3ff', x, 1.3, z - .23); bloc(g, .6, .05, .8, '#f4efe4', x + .8, 1.2, z + .2, .3); },
    affiche: panneauBois('#ffcf5c'),
    calendrier: panneauBois('#9fb7e8'),
    liste: panneauBois('#f4efe4'),
    prix: panneauBois('#8fd16a'),
    bac(g, x, z) {
      bloc(g, 1.8, .9, 1.3, '#3f6fb5', x, 0, z);
      for (let k = 0; k < 5; k++) bloc(g, .12, .7, .12, k === 2 ? '#e0606b' : '#f4efe4', x - .6 + k * .3, .7, z, .2 * k);
      bloc(g, 1.1, .8, 1.1, '#d9a46a', x + 1.8, 0, z + .3, .3);
    },
    remorque(g, x, z) {
      bloc(g, 5, .4, 2.4, '#9aa3b5', x, .6, z); bloc(g, 5, .9, .12, '#c9cfdc', x, 1, z - 1.15); bloc(g, 5, .9, .12, '#c9cfdc', x, 1, z + 1.15);
      for (const a of [-1.6, 1.6]) for (const b of [-1.2, 1.2]) bloc(g, .9, .9, .35, '#3b3b4a', x + a, 0, z + b);
      bloc(g, 1, 1, 1, '#d9a46a', x + 1.6, 1, z);
    },
    conteneur(g, x, z) {
      bloc(g, 5.2, 2.6, 2.4, '#e8676b', x, 0, z);
      for (let k = -2; k <= 2; k++) bloc(g, .12, 2.5, 2.46, '#c9545a', x + k * 1.1, .05, z);
    },
    enveloppe(g, x, z) {
      bloc(g, 1.4, .9, 1, '#8a6440', x, 0, z); bloc(g, 1, .06, .7, '#ffffff', x, .9, z, .3); bloc(g, .25, .07, .25, '#ff8a5c', x, .93, z, .3);
    },
    cartonOuvert(g, x, z) {
      bloc(g, 1.4, 1.1, 1.4, '#d9a46a', x, 0, z);
      bloc(g, 1.4, .08, .7, '#cf9a5f', x, 1.1, z - 1).rotation.x = -.9;
      bloc(g, .5, .3, .3, '#f4efe4', x + 1.3, 0, z + .5, .4); bloc(g, .5, .3, .3, '#e0606b', x + 1.5, .3, z + .4, .1);
    },
    appareil(g, x, z) {
      bloc(g, .15, 1.8, .15, '#3b3b4a', x, 0, z); bloc(g, .9, .6, .55, '#2b2f45', x, 1.8, z); bloc(g, .35, .35, .3, '#c9cfdc', x, 1.92, z + .4);
      for (let k = 0; k < 3; k++) bloc(g, .9, .9, .08, ['#f4b8c8', '#ffd28a', '#9fd98a'][k], x + 2 + k * .3, 0, z + k * .4, .3);
    },
    telephone(g, x, z) { bloc(g, 1.1, 2, .3, '#2b2f45', x, 0, z, .3); bloc(g, .9, 1.6, .04, '#7fd3ff', x + .05, .22, z + .16, .3); },
  };

  // ---------- pastilles ----------
  const auto = placerAuto(DECOUVERTES);
  const items = DECOUVERTES.map(d => {
    const lieu = lieux[d.lieu], g = lieu.g, e = echelle, pos = d.pos || auto.get(d);
    let [x, y, z] = [pos[0] * e, pos[1] * e, pos[2] * e];
    if (!d.objet && lieu.haut != null) y = lieu.haut + 3 * e;
    if (decalages[d.id]) [x, y, z] = decalages[d.id];
    if (d.objet) { const sg = new THREE.Group(); sg.position.set(x, 0, z); sg.scale.setScalar(e); g.add(sg); OBJETS[d.objet](sg, 0, 0); }
    const el = div('pastille-wrap cache');
    el.innerHTML = `<button class="pastille" aria-label="${t('Découverte')}"></button><div class="bulle"></div>`;
    const obj = new CSS2DObject(el); obj.position.set(x, y, z); g.add(obj);
    g.updateMatrixWorld(true);
    const it = { d, el, monde: obj.getWorldPosition(new THREE.Vector3()), vu: false };
    el.querySelector('.pastille').onclick = e => { e.stopPropagation(); ouvrirBulle(it); };
    el.addEventListener('pointerenter', () => { survol++; pause(); });
    el.addEventListener('pointerleave', () => { survol = Math.max(0, survol - 1); reprendre(); });
    el.addEventListener('pointerdown', e => e.stopPropagation());
    return it;
  });

  function rendreBulle(it) {
    const { d } = it, D = DIMENSIONS[d.dim];
    it.el.querySelector('.bulle').innerHTML = `<div class="bulle-dim">${D.icone} ${D.nom}${d.nuance ? ' · ' + esc(d.nuance) : ''}</div>
      <p>${esc(d.texte)}</p>
      <div class="bulle-pied">${d.enigme && ENIGME ? `<span class="bulle-enigme">${t('+{n} {unite} expliqués', { n: d.enigme, unite: esc(ENIGME.unite) })}</span>` : '<span></span>'}
      ${d.detail ? `<button class="info" title="${t('Aller plus loin')}">i</button>` : ''}</div>`;
    if (d.detail) it.el.querySelector('.info').onclick = e => { e.stopPropagation(); ouvrirPanneau(d); };
  }
  function majPastille(it) {
    const ok = trouve.has(it.d.id);
    it.el.classList.toggle('trouve', ok);
    it.el.querySelector('.pastille').textContent = ok ? DIMENSIONS[it.d.dim].icone : '';
  }
  function fermerBulles() { items.forEach(i => i.el.classList.remove('ouverte')); reprendre(); }
  function ouvrirBulle(it) {
    const etait = it.el.classList.contains('ouverte');
    items.forEach(i => i.el.classList.remove('ouverte'));
    if (etait) { reprendre(); return; }
    pause();
    if (!trouve.has(it.d.id)) {
      trouve.add(it.d.id); sauver(); majHud(); majPastille(it);
      it.el.classList.add('nouveau'); setTimeout(() => it.el.classList.remove('nouveau'), 900);
      hud.classList.remove('flash'); void hud.offsetWidth; hud.classList.add('flash');
    }
    rendreBulle(it); it.el.classList.add('ouverte');
    // près d'un bord de l'écran, on décale la bulle pour qu'elle reste entière
    const b = it.el.querySelector('.bulle'); b.style.marginLeft = '0px'; it.el.classList.remove('dessous');
    // si la bulle passe sous le cartouche, le compteur ou le haut de l'écran, on l'ouvre sous la pastille
    const haut = b.getBoundingClientRect();
    const gene = [...document.querySelectorAll('.cartouche, .hud')].map(x => x.getBoundingClientRect())
      .some(c => haut.top < c.bottom && haut.bottom > c.top && haut.left < c.right && haut.right > c.left);
    if (haut.top < 8 || gene) it.el.classList.add('dessous');
    const r = b.getBoundingClientRect(), dx = Math.max(0, 8 - r.left) - Math.max(0, r.right - (innerWidth - 8));
    b.style.marginLeft = dx + 'px';
  }
  canvas.addEventListener('pointerdown', () => items.forEach(i => i.el.classList.remove('ouverte')));

  // ---------- panneau « i » ----------
  function cascadeEnigme() {
    if (!ENIGME || !CHAINE.length) return '';
    const etapes = [{ label: ENIGME.court_depart, valeur: ENIGME.depart, total: true }];
    for (const p of CHAINE) {
      const d = DECOUVERTES.find(x => x.id === p.id);
      etapes.push({ label: p.label, valeur: -d.enigme, inconnu: !trouve.has(d.id) });
    }
    etapes.push({ label: ENIGME.court_arrivee, valeur: ENIGME.arrivee, total: true });
    const n = CHAINE.filter(p => trouve.has(p.id)).length;
    return peindre(G.cascadeH({ titre: `${ENIGME.titre_cascade} (${t('{n} écarts expliqués sur {total}', { n, total: CHAINE.length })})`, etapes,
      note: t('Chaque écart trouvé sur la carte remplace un « À découvrir ».') }));
  }
  function bloc2html(b) {
    if (b.type === 'texte') return `<p>${b.html}</p>`;
    if (b.type === 'enigme') return cascadeEnigme();
    if (b.type === 'chiffres') return `<div class="chiffres">${b.items.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>`;
    if (b.type === 'formule') return `<div class="formule"><div class="formule-titre">${esc(b.titre || t('Dans Excel'))}</div><pre>${esc(b.code)}</pre></div>`;
    if (b.type === 'graphique') return peindre(G[b.kind](b.data));
    if (b.type === 'table') {
      const sl = new Set(b.surligne || []);
      return `<div class="t"><div class="t-titre">${esc(b.titre)}</div><table>
        <thead><tr>${b.colonnes.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
        <tbody>${b.lignes.map((l, i) => `<tr class="${sl.has(i) ? 'surligne' : ''}">${l.map(v => `<td class="${typeof v === 'number' ? 'num' : ''}">${esc(typeof v === 'number' ? v.toLocaleString(LOCALE) : v)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div>`;
    }
    return '';
  }
  function afficher(html) {
    panneau.innerHTML = `<button class="fermer" title="${t('Fermer')}">✕</button>${html}`;
    panneau.querySelector('.fermer').onclick = () => { panneau.classList.remove('ouvert'); reprendre(); };
    panneau.classList.add('ouvert'); panneau.scrollTop = 0; pause();
  }
  function ouvrirPanneau(d) {
    const D = DIMENSIONS[d.dim];
    afficher(`<div class="panneau-dim">${D.icone} ${D.nom}${d.nuance ? ' · ' + esc(d.nuance) : ''} · ${esc(lieux[d.lieu].nom)}</div>
      <h2>${esc(d.detail.titre)}</h2>${d.detail.blocs.map(bloc2html).join('')}`);
  }
  function ouvrirCarnet() {
    const parDim = Object.keys(DIMENSIONS).map(k => {
      const D = DIMENSIONS[k], tous = DECOUVERTES.filter(d => d.dim === k), ok = tous.filter(d => trouve.has(d.id));
      const lignes = ok.map(d => `<li><button data-id="${d.id}"><span class="carnet-lieu">${esc(lieux[d.lieu].nom)}${d.nuance ? ' · ' + esc(d.nuance) : ''}</span>${esc(d.texte)}</button></li>`).join('');
      return `<h3>${D.icone} ${D.nom} <small>${ok.length}/${tous.length}</small></h3>${lignes ? `<ul class="carnet">${lignes}</ul>` : `<p class="vide">${t('Rien encore.')}</p>`}`;
    }).join('');
    afficher(`<div class="panneau-dim">📋 ${t('Carnet d’exploration')}</div><h2>${t('Ce que vous avez trouvé')}</h2>${cascadeEnigme()}${parDim}`);
    panneau.querySelectorAll('.carnet button').forEach(b => b.onclick = () => { const d = DECOUVERTES.find(x => x.id === b.dataset.id); if (d.detail) ouvrirPanneau(d); });
  }
  addEventListener('keydown', e => { if (e.key === 'Escape') { panneau.classList.remove('ouvert'); fermerBulles(); } });

  items.forEach(majPastille); majHud();

  return {
    maj() {
      for (const it of items) {
        const dist = camera.position.distanceTo(it.monde), s = SEUILS[it.d.visible];
        if (trouve.has(it.d.id)) it.vu = true;
        else if (!it.vu && dist < s) it.vu = true;
        else if (it.vu && dist > s * MARGE) it.vu = false;
        it.el.classList.toggle('cache', !it.vu);
        if (!it.vu && it.el.classList.contains('ouverte')) it.el.classList.remove('ouverte');
      }
    },
  };
}

// Contenus du prof : texte markdown gardé par le navigateur (contenus-prof.js) ou embarqué dans le paquet SCORM.
export const CLE_CONTENU = 'explorer-lab-contenu';
function contenuPerso() {
  let md = window.EXPLORER_LAB_SCORM && window.EXPLORER_LAB_SCORM.contenu;
  if (!md) try { md = (JSON.parse(localStorage.getItem(CLE_CONTENU) || 'null') || {}).md; } catch (e) { md = null; }
  if (!md) return null;
  const r = lireContenu(md);
  if (!r.contenu) { console.warn('Contenus du prof illisibles, contenus intégrés utilisés à la place.', r.erreurs); return null; }
  let h = 0; for (let i = 0; i < md.length; i++) h = (h * 31 + md.charCodeAt(i)) | 0;
  return { contenu: r.contenu, empreinte: (h >>> 0).toString(36) };
}
// renomme un lieu : son nom (bulles, carnet) et son étiquette sur la carte
function renommer(lieu, nom) {
  if (!lieu || !nom || nom === lieu.nom) return;
  const ancien = lieu.nom; lieu.nom = nom;
  lieu.g.traverse(o => { if (o.element && o.element.classList.contains('etiquette')) o.element.textContent = o.element.textContent.replace(ancien, nom); });
}
// découvertes sans « position: » : au-dessus du bâtiment, ou au sol autour quand elles ont un objet
function placerAuto(liste) {
  const pos = new Map(), parLieu = {};
  for (const d of liste) if (!d.pos) (parLieu[d.lieu] = parLieu[d.lieu] || []).push(d);
  for (const ds of Object.values(parLieu)) {
    const hautes = ds.filter(d => !d.objet), basses = ds.filter(d => d.objet);
    hautes.forEach((d, k) => pos.set(d, [(k - (hautes.length - 1) / 2) * 3.2, 6, 1.5]));
    basses.forEach((d, k) => { const a = .6 + k * 2 * Math.PI / Math.max(3, basses.length); pos.set(d, [Math.cos(a) * 7.5, 2.6, Math.sin(a) * 7.5]); });
  }
  return pos;
}

function div(cls, parent) { const e = document.createElement('div'); e.className = cls; if (parent) parent.appendChild(e); return e; }
