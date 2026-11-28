#!/usr/bin/env python3
"""Jackson (28/11/2026): família (campo series) de cada jig pelo nome oficial do produto, para os cartões de família da página
da marca (Metal Effect, Tobisugi Daniel, Gallop, Plunge; o Tachijig fica em "Outros"). Também grava fundação e sede,
do perfil oficial (jackson.jp/company: 1975, Shizuoka). Idempotente."""
import json, glob
RAIZ = __file__.rsplit('/ferramentas/', 1)[0]
REGRAS = [('METAL EFFECT', 'Metal Effect'), ('TOBISUGI DANIEL', 'Tobisugi Daniel'), ('GALLOP', 'Gallop'), ('PLUNGE', 'Plunge')]
grava = lambda f, j: open(f, 'w').write(json.dumps(j, ensure_ascii=False, indent=2) + '\n')
for f in sorted(glob.glob(f'{RAIZ}/data/jigs/jackson/*.json')):
    j = json.load(open(f)); s = next((v for p, v in REGRAS if j['name'].upper().startswith(p)), None)
    if j.get('series') != s: j['series'] = s; grava(f, j)
f = f'{RAIZ}/data/manufacturers/jackson.json'; m = json.load(open(f))
m['founded'] = 1975; m['headquarters'] = 'Shizuoka'; grava(f, m)
print('ok')
