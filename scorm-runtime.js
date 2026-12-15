/* Explorer-lab : dialogue avec la plateforme (SCORM 1.2 ou 2004).
 * Chargé uniquement dans un paquet exporté (scorm.js), avant le moteur d'exploration.
 *  - reprise : la liste des découvertes trouvées est gardée par la plateforme (suspend_data) ;
 *  - achèvement : selon le réglage choisi à l'export (toutes les découvertes, l'énigme résolue, la moitié) ;
 *  - note (option) : la part des découvertes trouvées, sur 100.
 * Sans plateforme (paquet ouvert ailleurs), la carte marche normalement, avec la sauvegarde du navigateur. */
(function () {
  'use strict';
  const R = window.EXPLORER_LAB_SCORM || {};
  const v2004 = R.scorm === '2004';

  function chercherAPI(win) {
    const nom = v2004 ? 'API_1484_11' : 'API';
    for (let w = win, n = 0; w && n < 12; n++) {
      try { if (w[nom]) return w[nom]; } catch (e) { /* cadre d'une autre origine */ }
      if (w.parent && w.parent !== w) w = w.parent; else break;
    }
    try { if (win.opener) return chercherAPI(win.opener); } catch (e) { /* */ }
    return null;
  }
  const api = chercherAPI(window);
  const K = v2004
    ? { init: 'Initialize', get: 'GetValue', set: 'SetValue', commit: 'Commit', finish: 'Terminate', status: 'cmi.completion_status', raw: 'cmi.score.raw', min: 'cmi.score.min', max: 'cmi.score.max', exit: 'cmi.exit', time: 'cmi.session_time' }
    : { init: 'LMSInitialize', get: 'LMSGetValue', set: 'LMSSetValue', commit: 'LMSCommit', finish: 'LMSFinish', status: 'cmi.core.lesson_status', raw: 'cmi.core.score.raw', min: 'cmi.core.score.min', max: 'cmi.core.score.max', exit: 'cmi.core.exit', time: 'cmi.core.session_time' };
  const appel = (fn, ...a) => { try { return api ? api[K[fn] || fn](...a) : ''; } catch (e) { return ''; } };
  const lire = k => String(appel('get', k) || '');
  const ecrire = (k, v) => appel('set', k, String(v));

  let actif = false, termine = false, fini = false, trouves = [];
  const t0 = Date.now();

  if (api && String(appel('init', '')) === 'true') {
    actif = true;
    try { const s = JSON.parse(lire('cmi.suspend_data') || '{}'); if (Array.isArray(s.t)) trouves = s.t; } catch (e) { /* données illisibles */ }
    const st = lire(K.status);
    termine = st === 'completed' || st === 'passed';
    if (!termine) ecrire(K.status, 'incomplete');
    appel('commit', '');
  }

  function dureeSession() {
    const s = Math.round((Date.now() - t0) / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, sec = s % 60;
    if (v2004) return `PT${h}H${m}M${sec}S`;
    const p = n => String(n).padStart(2, '0');
    return `${String(h).padStart(4, '0')}:${p(m)}:${p(sec)}`;
  }

  /* interface appelée par exploration.js */
  window.ExplorerLabHost = {
    connecte: () => actif,
    trouves,
    /** info : { trouves: [id…], total, kits, manquants } — à chaque nouvelle découverte */
    maj(info) {
      if (!actif) return;
      const n = info.trouves.length, part = n / info.total;
      ecrire('cmi.suspend_data', JSON.stringify({ t: info.trouves }));
      if (v2004) ecrire('cmi.progress_measure', Math.min(1, part).toFixed(2));
      if (R.note && n) {
        const pct = Math.round(part * 100);
        ecrire(K.min, 0); ecrire(K.max, 100); ecrire(K.raw, pct);
        if (v2004) ecrire('cmi.score.scaled', (pct / 100).toFixed(2));
      }
      const atteint = R.fin === 'enigme' && info.manquants ? info.kits >= info.manquants
        : R.fin === 'moitie' ? n >= Math.ceil(info.total / 2)
        : n >= info.total;
      if (!termine && atteint) { termine = true; ecrire(K.status, 'completed'); }
      appel('commit', '');
    },
  };

  function quitter() {
    if (!actif || fini) return;
    fini = true;
    ecrire(K.time, dureeSession());
    ecrire(K.exit, termine ? (v2004 ? 'normal' : '') : 'suspend');
    appel('commit', '');
    appel('finish', '');
  }
  window.addEventListener('pagehide', quitter);
  window.addEventListener('beforeunload', quitter);
})();
