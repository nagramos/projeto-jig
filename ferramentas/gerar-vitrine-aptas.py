#!/usr/bin/env python3
"""Lista os jigs cuja foto principal serve para a vitrine "Jigs em destaque" da home.
Critérios (skill jigpedia-ui, seção 4): fundo branco nas bordas, uma peça só e o jig ocupando boa parte da imagem
(sem foto de pesca, embalagem, texto grande ou jig minúsculo no quadro).
Uso: python3 ferramentas/gerar-vitrine-aptas.py   -> grava data/home-vitrine-aptas.json
Rode de novo quando entrarem jigs ou fotos novas. Só lê as fotos; não altera nenhuma."""
import json, glob, os
from collections import deque
from PIL import Image

def pecas(mask, w, h):
    """Conta pedaços separados e relevantes da silhueta (jig e anzol soltos contam; embalagem e colagens têm muitos)."""
    visto = [[False] * w for _ in range(h)]
    tam = []
    for y0 in range(h):
        for x0 in range(w):
            if mask[y0][x0] and not visto[y0][x0]:
                q = deque([(x0, y0)]); visto[y0][x0] = True; n = 0
                while q:
                    x, y = q.popleft(); n += 1
                    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (-1, -1), (1, -1), (-1, 1)):
                        a, b = x + dx, y + dy
                        if 0 <= a < w and 0 <= b < h and mask[b][a] and not visto[b][a]:
                            visto[b][a] = True; q.append((a, b))
                tam.append(n)
    total = sum(tam) or 1
    grandes = sum(1 for n in tam if n / total >= 0.08)
    pequenos = sum(1 for n in tam if 0.004 <= n / total < 0.08)  # letras, números e selos viram muitos pedaços pequenos
    return grandes, pequenos

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
aptas, recusadas = [], 0
for f in sorted(glob.glob(os.path.join(RAIZ, 'data/jigs/*/*.json'))):
    d = json.load(open(f, encoding='utf8'))
    main = (d.get('images') or {}).get('main')
    if not main:
        continue
    p = os.path.join(RAIZ, 'public', main.lstrip('/'))
    if not os.path.exists(p):
        recusadas += 1
        continue
    im = Image.open(p).convert('RGB')
    im.thumbnail((200, 200))
    w, h = im.size
    px = im.load()
    borda = [px[x, y] for x in range(w) for y in (0, h - 1)] + [px[x, y] for y in range(h) for x in (0, w - 1)]
    brancas = sum(1 for c in borda if min(c) >= 247) / len(borda)
    nb = [(x, y) for y in range(h) for x in range(w) if min(px[x, y]) < 225]
    if not nb or brancas < 0.97:
        recusadas += 1
        continue
    xs = [a for a, _ in nb]; ys = [b for _, b in nb]
    # tamanho do jig no quadro do card (aprox. 4:3, imagem inteira, sem cortar)
    esc = min(4 / w, 3 / h)
    bw, bh = (max(xs) - min(xs) + 1) * esc / 4, (max(ys) - min(ys) + 1) * esc / 3
    area = len(nb) / (w * h)
    # jig ocupa boa parte da largura ou da altura e não é uma cena cheia (muita área não branca)
    mask = [[min(px[x, y]) < 225 for x in range(w)] for y in range(h)]
    if max(bw, bh) >= 0.6 and area <= 0.55 and (lambda g: g[0] <= 2 and g[1] <= 3)(pecas(mask, w, h)):
        aptas.append(d['id'])
    else:
        recusadas += 1
json.dump(sorted(aptas), open(os.path.join(RAIZ, 'data/home-vitrine-aptas.json'), 'w'), ensure_ascii=False)
print(len(aptas), 'aptas;', recusadas, 'recusadas')
