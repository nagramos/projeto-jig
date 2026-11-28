#!/usr/bin/env python3
"""Megabass (28/11/2026): família (campo series) de cada jig pelo nome oficial do produto, para os cartões de família da página
da marca. As páginas oficiais falam em "série Makippa" (com Sokoppa e Makinotane) e "série maki jig". O X-Crew fica em "Outros".
Também grava a sede (megabass.co.jp/site/company/: Hamamatsu, Shizuoka). Idempotente."""
import json, glob
RAIZ = __file__.rsplit('/ferramentas/', 1)[0]
REGRAS = [('MAKIPPA', 'Makippa'), ('SOKOPPA', 'Makippa'), ('MAKINOTANE', 'Makippa'), ('MAKI JIG', 'Maki Jig'), ('METAL-X', 'Metal-X'),
          ('SLASH BEAT', 'Slash Beat'), ('X-BLAZAR', 'X-Blazar'), ('OKASHIRA', 'Okashira')]
grava = lambda f, j: open(f, 'w').write(json.dumps(j, ensure_ascii=False, indent=2) + '\n')
for f in sorted(glob.glob(f'{RAIZ}/data/jigs/megabass/*.json')):
    j = json.load(open(f)); s = next((v for p, v in REGRAS if j['name'].upper().startswith(p)), None)
    if j.get('series') != s: j['series'] = s; grava(f, j)
f = f'{RAIZ}/data/manufacturers/megabass.json'; m = json.load(open(f)); m['headquarters'] = 'Hamamatsu, Shizuoka'; grava(f, m)
print('ok')
