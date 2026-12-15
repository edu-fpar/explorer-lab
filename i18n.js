/* Explorer-lab : langue de l'interface (français, anglais, espagnol).
 * Chargé en premier dans <head>, après les dictionnaires i18n-en.js et i18n-es.js.
 * Langue : ?lang=xx dans l'adresse, sinon le dernier choix, sinon celle du navigateur ; dans un paquet SCORM, celle de l'export.
 * Les textes sont écrits en français dans le code ; EL.t('texte français', { variables }) donne la traduction.
 * Dans les pages : un élément marqué data-t voit son contenu traduit, ainsi que les attributs title, placeholder, aria-label. */
(function () {
  'use strict';
  const LANGUES = ['fr', 'en', 'es'], CLE = 'explorer-lab.lang';
  const DICT = window.EL_DICT || {};
  let lang;
  const param = new URLSearchParams(location.search).get('lang');
  const scorm = window.EXPLORER_LAB_SCORM && window.EXPLORER_LAB_SCORM.lang;
  if (scorm && LANGUES.includes(scorm)) lang = scorm;
  else if (param && LANGUES.includes(param)) { lang = param; try { localStorage.setItem(CLE, lang); } catch (e) { /* */ } }
  else {
    try { lang = localStorage.getItem(CLE); } catch (e) { /* */ }
    if (!LANGUES.includes(lang)) lang = (navigator.language || 'fr').slice(0, 2).toLowerCase();
    if (!LANGUES.includes(lang)) lang = 'fr';
  }
  const d = DICT[lang] || {};
  const norm = s => s.replace(/\s+/g, ' ').trim();
  const remplir = (s, v) => v ? s.replace(/\{(\w+)\}/g, (m, k) => (v[k] != null ? v[k] : m)) : s;
  function t(s, v) { return remplir(lang === 'fr' ? s : (d[s] != null ? d[s] : (d[norm(s)] != null ? d[norm(s)] : s)), v); }

  function appliquer(racine) {
    racine = racine || document;
    if (lang === 'fr') return;
    racine.querySelectorAll('[data-t]').forEach(el => {
      const cle = norm(el.innerHTML).replace(/ data-t=""/g, " data-t").replace(/&amp;/g, "&"); if (d[cle] != null) el.innerHTML = d[cle];
    });
    for (const at of ['title', 'placeholder', 'aria-label']) {
      racine.querySelectorAll(`[${at}]`).forEach(el => { const v = norm(el.getAttribute(at)); if (d[v] != null) el.setAttribute(at, d[v]); });
    }
    if (racine === document && d[norm(document.title)] != null) document.title = d[norm(document.title)];
  }

  /** petit sélecteur « FR · EN · ES » : recharge la page dans la langue choisie */
  function selecteur(parent, avant) {
    if (!document.getElementById('langues-style')) {
      const st = document.createElement('style'); st.id = 'langues-style';
      st.textContent = '.langues{float:right;margin-left:12px;font-size:12px;letter-spacing:.04em;opacity:.85}.langues a{color:inherit;text-decoration:none;border-bottom:1px dotted currentColor}.langues a:hover{opacity:1;border-bottom-style:solid}';
      document.head.appendChild(st);
    }
    const s = document.createElement('span'); s.className = 'langues';
    s.innerHTML = LANGUES.map(l => l === lang ? `<b>${l.toUpperCase()}</b>` : `<a href="#" data-l="${l}" hreflang="${l}">${l.toUpperCase()}</a>`).join(' · ');
    s.querySelectorAll('a').forEach(a => a.onclick = e => {
      e.preventDefault();
      try { localStorage.setItem(CLE, a.dataset.l); } catch (er) { /* */ }
      const u = new URL(location.href); u.searchParams.set('lang', a.dataset.l); location.href = u.toString();
    });
    if (avant) parent.insertBefore(s, parent.firstChild); else parent.appendChild(s);
    return s;
  }

  document.documentElement.lang = lang;
  window.EL = { lang, langues: LANGUES, t, appliquer, selecteur, locale: { fr: 'fr-FR', en: 'en-GB', es: 'es-ES' }[lang] };
  // traduit la page dès que son contenu est là, et place le sélecteur (cartouche des cartes, en-tête des galeries)
  const go = () => {
    appliquer(document);
    if (window.EXPLORER_LAB_SCORM) return;   // pas de changement de langue dans un paquet SCORM
    const cible = document.querySelector('.cartouche') || document.querySelector('header');
    if (cible && !document.body.classList.contains('embed') && !location.hash.includes('vignette')) selecteur(cible, true);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
