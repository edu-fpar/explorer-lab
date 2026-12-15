// Petits graphiques SVG sans dépendance (couleurs : palette de référence, encres de texte neutres).
// Couleurs reprises du diorama : bleu lavande des toits, corail de la route, moutarde des drapeaux.
const C = { texte: '#2b2340', texte2: '#7a6a98', grille: '#ece7f3', s1: '#5b6fd0', s2: '#e66a3c', inconnu: '#e3deeb' };
const t = s => (globalThis.EL ? globalThis.EL.t(s) : s);
const PC = globalThis.EL && globalThis.EL.lang === 'en' ? '%' : '\u202f%';   // 12 % en français et en espagnol, 12% en anglais
const nb = (n, d = 0) => n.toLocaleString((globalThis.EL && globalThis.EL.locale) || 'fr-FR', { maximumFractionDigits: d, minimumFractionDigits: d });
const signe = (n, d = 1) => (n > 0 ? '+' : n < 0 ? '−' : '') + nb(Math.abs(n), d);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const figure = (titre, svg, apres = '') => `<figure class="g"><figcaption>${esc(titre)}</figcaption>${svg}${apres}</figure>`;
const legende = items => `<div class="g-legende">${items.map(([n, c]) => `<span><i style="background:${c}"></i>${esc(n)}</span>`).join('')}</div>`;

// Barres empilées en % du total de chaque catégorie (« % du total de la colonne » d'un TCD).
// Avec `sansPremier`, le premier segment (ex. « Accepté ») compte dans le total mais n'est pas dessiné :
// l'axe se resserre sur le reste, et le nombre au-dessus de chaque barre est la part dessinée.
export function barres100({ titre, categories, segments, sansPremier, note }) {
  const W = 440, H = 240, m = { l: 40, r: 8, t: 26, b: 28 }, pw = W - m.l - m.r, ph = H - m.t - m.b;
  const pas = pw / categories.length, bw = Math.min(50, pas * .62);
  const dessines = sansPremier ? segments.slice(1) : segments;
  const totaux = categories.map((_, i) => segments.reduce((a, sg) => a + sg.valeurs[i], 0));
  const parts = categories.map((_, i) => dessines.reduce((a, sg) => a + sg.valeurs[i], 0) / totaux[i] * 100);
  const max = sansPremier ? Math.ceil(Math.max(...parts) / 5) * 5 : 100, Y = p => m.t + ph * (1 - p / max);
  let s = '';
  for (const v of [0, max / 2, max]) s += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="${C.grille}"/><text x="${m.l - 6}" y="${Y(v) + 4}" text-anchor="end" class="g-axe">${nb(v, v % 1 ? 1 : 0)}${PC}</text>`;
  categories.forEach((cat, i) => {
    const x = m.l + pas * i + (pas - bw) / 2; let cumul = 0;
    dessines.forEach((sg, k) => {
      const v = sg.valeurs[i]; if (!v) return;
      const p = v / totaux[i] * 100, haut = Y(cumul + p), bas = Y(cumul); cumul += p;
      s += `<rect x="${x}" y="${haut + 1}" width="${bw}" height="${Math.max(bas - haut - 2, .6)}" fill="${sg.couleur}" rx="${k === dessines.length - 1 ? 2 : 0}"><title>${esc(cat)} · ${esc(sg.nom)} : ${nb(v)} ${t('sur')} ${nb(totaux[i])} (${nb(p, 1)}${PC})</title></rect>`;
    });
    const lib = sansPremier ? parts[i] : segments[0].valeurs[i] / totaux[i] * 100;
    s += `<text x="${x + bw / 2}" y="${Y(parts[i]) - 6}" text-anchor="middle" class="g-val">${nb(lib, 1)}${PC}</text>`;
    s += `<text x="${x + bw / 2}" y="${H - m.b + 17}" text-anchor="middle" class="g-cat">${esc(cat)}</text>`;
  });
  const apres = legende(dessines.map(sg => [sg.nom, sg.couleur])) + (note ? `<p class="g-note">${esc(note)}</p>` : '');
  return figure(titre, `<svg viewBox="0 0 ${W} ${H}" role="img">${s}</svg>`, apres);
}

// Barres horizontales simples, une seule série (pas de légende).
// item : { label, valeur, texte? (étiquette affichée), accent? (barre mise en avant) }
export function barresH({ titre, items, lw = 120, note }) {
  const lh = 30, W = 440, H = items.length * lh + 6, max = Math.max(...items.map(i => i.valeur), 1);
  const place = Math.max(...items.map(i => String(i.texte ?? nb(i.valeur)).length)) * 6.6 + 14, pw = W - lw - place;
  let s = '';
  items.forEach((it, i) => {
    const y = 4 + i * lh, w = pw * it.valeur / max, lib = it.texte ?? nb(it.valeur);
    s += `<text x="${lw - 8}" y="${y + 15}" text-anchor="end" class="g-cat">${esc(it.label)}</text>`;
    if (w > 0) s += `<rect x="${lw}" y="${y + 4}" width="${w}" height="16" rx="2" fill="${it.accent ? C.s2 : C.s1}"><title>${esc(it.label)} : ${esc(lib)}</title></rect>`;
    s += `<text x="${lw + w + 6}" y="${y + 16}" class="g-val">${esc(lib)}</text>`;
  });
  return figure(titre, `<svg viewBox="0 0 ${W} ${H}" role="img">${s}</svg>`, note ? `<p class="g-note">${esc(note)}</p>` : '');
}

// Cascade horizontale : une ligne par étape ; totaux depuis zéro, variations flottantes,
// étapes encore inconnues en gris avec « ? ».
export function cascadeH({ titre, etapes, note }) {
  const lh = 28, W = 440, lw = 150, H = etapes.length * lh + 24, pw = W - lw - 50;
  const max = Math.max(...etapes.filter(e => e.total).map(e => e.valeur)), X = v => lw + pw * v / max;
  let s = '', courant = 0;
  for (const v of [0, max / 2, max]) s += `<line x1="${X(v)}" x2="${X(v)}" y1="2" y2="${H - 20}" stroke="${C.grille}"/><text x="${X(v)}" y="${H - 6}" text-anchor="middle" class="g-axe">${nb(v)}</text>`;
  etapes.forEach((e, i) => {
    const y = 4 + i * lh;
    let a, b, couleur, lib;
    if (e.total) { a = 0; b = e.valeur; courant = e.valeur; couleur = C.s1; lib = nb(e.valeur); }
    else { a = courant + e.valeur; b = courant; courant = a; couleur = e.inconnu ? C.inconnu : C.s2; lib = e.inconnu ? '?' : signe(e.valeur, 0); }
    s += `<text x="${lw - 8}" y="${y + 15}" text-anchor="end" class="g-cat"${e.inconnu ? ' fill-opacity=".5"' : ''}>${esc(e.inconnu ? t('À découvrir') : e.label)}</text>`;
    // une étape inconnue garde une largeur fixe : la taille de l'écart ne doit pas se deviner
    const x0 = e.inconnu ? X(b) - 14 : X(a), w = e.inconnu ? 14 : Math.max(X(b) - X(a), 2);
    s += `<rect x="${x0}" y="${y + 4}" width="${w}" height="16" rx="2" fill="${couleur}"><title>${esc(e.inconnu ? t('À découvrir') : e.label)} : ${lib}</title></rect>`;
    s += `<text x="${X(b) + 6}" y="${y + 16}" class="g-val">${lib}</text>`;
  });
  return figure(titre, `<svg viewBox="0 0 ${W} ${H}" role="img">${s}</svg>`, note ? `<p class="g-note">${esc(note)}</p>` : '');
}

// Barres empilées en valeur (ex. postes de coût), une barre par scénario, total au-dessus.
export function empile({ titre, categories, segments, totaux, note }) {
  const W = 440, H = 250, m = { l: 54, r: 10, t: 34, b: 28 }, pw = W - m.l - m.r, ph = H - m.t - m.b;
  const sommes = categories.map((_, i) => segments.reduce((a, sg) => a + sg.valeurs[i], 0));
  const max = Math.max(...sommes) * 1.05, Y = v => m.t + ph * (1 - v / max), pas = pw / categories.length, bw = Math.min(90, pas * .5);
  let s = '';
  for (const v of [0, Math.round(max / 2 / 500) * 500, Math.floor(max / 1000) * 1000]) s += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="${C.grille}"/><text x="${m.l - 6}" y="${Y(v) + 4}" text-anchor="end" class="g-axe">${nb(v)} €</text>`;
  categories.forEach((cat, i) => {
    const x = m.l + pas * i + (pas - bw) / 2; let cumul = 0;
    const visibles = segments.filter(sg => sg.valeurs[i] > 0);
    visibles.forEach((sg, k) => {
      const v = sg.valeurs[i], haut = Y(cumul + v), bas = Y(cumul); cumul += v;
      s += `<rect x="${x}" y="${haut + 1}" width="${bw}" height="${Math.max(bas - haut - 2, .6)}" fill="${sg.couleur}" rx="${k === visibles.length - 1 ? 2 : 0}"><title>${esc(cat)} · ${esc(sg.nom)} : ${nb(v)} €</title></rect>`;
    });
    s += `<text x="${x + bw / 2}" y="${Y(sommes[i]) - 8}" text-anchor="middle" class="g-val">${esc(totaux ? totaux[i] : nb(sommes[i]) + ' €')}</text>`;
    s += `<text x="${x + bw / 2}" y="${H - m.b + 17}" text-anchor="middle" class="g-cat">${esc(cat)}</text>`;
  });
  return figure(titre, `<svg viewBox="0 0 ${W} ${H}" role="img">${s}</svg>`, legende(segments.map(sg => [sg.nom, sg.couleur])) + (note ? `<p class="g-note">${esc(note)}</p>` : ''));
}

// Évolution en % : barres de part et d'autre de zéro.
export function evolution({ titre, items, note }) {
  const lh = 32, W = 440, lw = 110, H = items.length * lh + 26, zone = W - lw - 16, cx = lw + zone * .4;
  const max = Math.max(...items.map(i => Math.abs(i.pct))), ech = Math.min(cx - lw - 44, W - cx - 60) / max;
  let s = `<line x1="${cx}" x2="${cx}" y1="2" y2="${H - 22}" stroke="#999"/><text x="${cx}" y="${H - 6}" text-anchor="middle" class="g-axe">0${PC}</text>`;
  items.forEach((it, i) => {
    const y = 4 + i * lh, w = Math.abs(it.pct) * ech, pos = it.pct >= 0, x = pos ? cx : cx - w;
    s += `<text x="${lw - 8}" y="${y + 16}" text-anchor="end" class="g-cat">${esc(it.label)}</text>`;
    s += `<rect x="${x}" y="${y + 5}" width="${w}" height="16" rx="2" fill="${pos ? C.s1 : C.s2}"><title>${esc(it.label)} : ${signe(it.pct)}${PC}</title></rect>`;
    s += `<text x="${pos ? cx + w + 6 : cx - w - 6}" y="${y + 17}" text-anchor="${pos ? 'start' : 'end'}" class="g-val">${signe(it.pct)}${PC}</text>`;
  });
  const leg = legende([[t('Hausse'), C.s1], [t('Baisse'), C.s2]]) + (note ? `<p class="g-note">${esc(note)}</p>` : '');
  return figure(titre, `<svg viewBox="0 0 ${W} ${H}" role="img">${s}</svg>`, leg);
}

// Cascade : totaux (pleins, depuis zéro) et variations (flottantes).
export function cascade({ titre, etapes }) {
  const W = 440, H = 230, m = { l: 44, r: 10, t: 22, b: 28 }, pw = W - m.l - m.r, ph = H - m.t - m.b;
  const max = Math.max(...etapes.filter(e => e.total).map(e => e.valeur)) * 1.08, Y = v => m.t + ph * (1 - v / max);
  const pas = pw / etapes.length, bw = Math.min(70, pas * .55);
  let s = '', courant = 0, precX = null;
  for (const v of [0, 200, 400]) s += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="${C.grille}"/><text x="${m.l - 6}" y="${Y(v) + 4}" text-anchor="end" class="g-axe">${nb(v)}</text>`;
  etapes.forEach((e, i) => {
    const x = m.l + pas * i + (pas - bw) / 2;
    let haut, bas, couleur, lib;
    if (e.total) { courant = e.valeur; haut = Y(e.valeur); bas = Y(0); couleur = C.s1; lib = nb(e.valeur); }
    else { const fin = courant + e.valeur; haut = Y(Math.max(courant, fin)); bas = Y(Math.min(courant, fin)); couleur = C.s2; lib = signe(e.valeur, 0); courant = fin; }
    if (precX !== null) s += `<line x1="${precX}" x2="${x}" y1="${haut}" y2="${haut}" stroke="#999" stroke-dasharray="3 3"/>`;
    s += `<rect x="${x}" y="${haut}" width="${bw}" height="${Math.max(bas - haut, 2)}" rx="2" fill="${couleur}"><title>${esc(e.label)} : ${lib}</title></rect>`;
    s += `<text x="${x + bw / 2}" y="${haut - 6}" text-anchor="middle" class="g-val">${lib}</text>`;
    s += `<text x="${x + bw / 2}" y="${H - m.b + 17}" text-anchor="middle" class="g-cat">${esc(e.label)}</text>`;
    precX = x + bw;
  });
  return figure(titre, `<svg viewBox="0 0 ${W} ${H}" role="img">${s}</svg>`);
}
