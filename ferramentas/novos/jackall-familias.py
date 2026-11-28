#!/usr/bin/env python3
"""Jackall (28/11/2026): grava a família (campo series) de cada jig pelo nome oficial do produto, para os cartões de família
da página da marca. As linhas seguem os nomes da Jackall (BamBluz, BIG BACKER, ANCHOVY METAL, FLAG TRAP, RASPATEEN, SABULL,
CiAN, CUT BACKER); o site oficial agrupa por peixe-alvo, mas usa "BIG BACKERシリーズ" e tem a categoria "ロックショア (CiAN)".
Modelos fora dessas linhas ficam sem série (vão para "Outros modelos"). Idempotente."""
import json, glob
RAIZ = __file__.rsplit('/ferramentas/', 1)[0]
REGRAS = [('TG BAMBLUZ', 'BamBluz'), ('BAMBLUZ', 'BamBluz'), ('BIGBACKER', 'Big Backer'), ('ANCHOVYMETAL', 'Anchovy Metal'),
          ('FLAG TRAP', 'Flag Trap'), ('RASPATEEN', 'Raspateen'), ('SABULL', 'Sabull'), ('CIAN', 'CiAN'), ('CUT BACKER', 'Cut Backer'), ('CUTBACKER', 'Cut Backer')]
for f in sorted(glob.glob(f'{RAIZ}/data/jigs/jackall/*.json')):
    t = open(f).read(); j = json.loads(t); n = j['name'].upper()
    s = next((v for p, v in REGRAS if n.startswith(p)), None)
    if j.get('series') != s:
        j['series'] = s; open(f, 'w').write(json.dumps(j, ensure_ascii=False, indent=2) + '\n')
print('ok')
