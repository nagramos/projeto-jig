#!/usr/bin/env python3
"""BlueBlue (28/11/2026): família (campo series) de cada jig pelas séries oficiais do site (bluebluefishing.com/item/):
シーライド, シーライドミニ e シーライドロング agrupadas como Searide; フォルテン = Fallten; ジョルティ = Jolty; メタルシャルダス = Metal Shalldus.
Conifer, Essnal, Spinbit II, TG Strike, Tracy e Jol Moore ficam em "Outros". Grava também a sede (Chuo, Tóquio). Idempotente."""
import json, glob
RAIZ = __file__.rsplit('/ferramentas/', 1)[0]
REGRAS = [('SEARIDE', 'Searide'), ('FALLTEN', 'Fallten'), ('JOLTY', 'Jolty'), ('METAL SHALLDUS', 'Metal Shalldus')]
grava = lambda f, j: open(f, 'w').write(json.dumps(j, ensure_ascii=False, indent=2) + '\n')
for f in sorted(glob.glob(f'{RAIZ}/data/jigs/blueblue/*.json')):
    j = json.load(open(f)); s = next((v for p, v in REGRAS if j['name'].upper().startswith(p)), None)
    if j.get('series') != s: j['series'] = s; grava(f, j)
f = f'{RAIZ}/data/manufacturers/blueblue.json'; m = json.load(open(f)); m['headquarters'] = 'Chuo, Tóquio'; grava(f, m)
print('ok')
