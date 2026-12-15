# Génère i18n-en.js et i18n-es.js à partir de outils/traductions.json ({ "texte français": { "en": …, "es": … } }).
# Usage : python outils/dict-source.py   (puis python outils/cles-i18n.py liste les textes de l'interface qui n'ont pas encore de traduction)
import json
T = json.load(open('outils/traductions.json', encoding='utf-8'))
for lang, nom in (('en', 'anglais'), ('es', 'espagnol')):
    d = {k: v[lang] for k, v in T.items() if lang in v}
    with open(f'i18n-{lang}.js', 'w', encoding='utf-8') as f:
        f.write(f'/* Explorer-lab · interface en {nom} : texte français → traduction. Généré par outils/dict-source.py depuis outils/traductions.json */\n')
        f.write(f'window.EL_DICT = window.EL_DICT || {{}};\nwindow.EL_DICT.{lang} = ' + json.dumps(d, ensure_ascii=False, indent=0) + ';\n')
    print(lang, len(d))
