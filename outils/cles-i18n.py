# Liste les textes français à traduire (pages et scripts) et signale ceux qui manquent dans i18n-en.js / i18n-es.js.
# Usage : python outils/cles-i18n.py   (SORTIE=fichier.json pour garder la liste complète)
import re, glob, json, html, os
norm = lambda s: re.sub(r'\s+', ' ', s).strip()
cles = {}
def ajoute(c, ou):
    c = norm(c)
    if c and re.search(r'[A-Za-zÀ-ÿ]', c): cles.setdefault(c, ou)
for p in sorted(glob.glob('*.html')):
    s = open(p, encoding='utf-8').read()
    for m in re.finditer(r'<(\w+)\b[^>]*\bdata-t\b[^>]*>(.*?)</\1>', s, re.S): ajoute(m.group(2), p)
    for m in re.finditer(r'\b(?:title|placeholder|aria-label)="([^"$]+)"', s): ajoute(m.group(1), p)
    m = re.search(r'<title>(.*?)</title>', s); ajoute(m.group(1), p)
    for m in re.finditer(r"\bnom: '([^']+)'", s): ajoute(m.group(1), p)
    for m in re.finditer(r"\blieu\(\d+, '([^']+)'", s): ajoute(m.group(1), p)
    for m in re.finditer(r"EL\.t\('([^']+)'\)", s): ajoute(m.group(1), p)
for p in sorted(glob.glob('*.js')):
    if p.startswith('i18n') or p.startswith('vendor'): continue
    s = open(p, encoding='utf-8').read()
    for m in re.finditer(r"\bt\('((?:[^'\\]|\\.)+)'", s): ajoute(m.group(1).replace("\\'", "'"), p)
lu = {}
for l in ['en', 'es']:
    f = f'i18n-{l}.js'
    lu[l] = json.loads(re.search(r'= (\{.*\});', open(f, encoding='utf-8').read(), re.S).group(1)) if os.path.exists(f) else {}
manque = {l: [c for c in cles if c not in lu[l]] for l in lu}
if os.environ.get('SORTIE'): json.dump({'cles': cles, 'manque_en': manque['en'], 'manque_es': manque['es']}, open(os.environ['SORTIE'], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for c in sorted(set(manque['en'] + manque['es'])): print('  à ajouter dans outils/traductions.json :', c[:100])
print(len(cles), 'textes ;', {l: len(v) for l, v in manque.items()}, 'à traduire')
