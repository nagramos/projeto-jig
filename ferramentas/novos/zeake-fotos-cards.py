#!/usr/bin/env python3
"""Zeake (28/11/2026): refaz as fotos de cor a partir dos originais de 1700 px, com fundo branco e recorte justo.
As fotos do site têm fundo cinza-azulado claro, em degradê. O GrabCut usado em 20/11 (zeake-limpar-fundo.py) cortava
pedaços de anzóis e lâminas e deixava manchas de fundo perto das argolas. Aqui o fundo é estimado pelas bordas
(superfície suave por canal), e é fundo o que estiver ligado à borda e perto dessa cor (preenchimento a partir da borda);
o jig, os anzóis e a lâmina ficam inteiros. Depois: recorte justo com 2% de respiro (antes eram ~7%), para o jig
preencher o cartão. Fotos de UV (fundo preto) não passam por aqui.
Uso: zeake-fotos-cards.py PASTA_ORIGINAIS [slug ...]   (grava por cima de public/images/jigs/zeake/<slug>/<código>.webp)"""
import sys, os, json, glob
import numpy as np, cv2
from PIL import Image
RAIZ = __file__.rsplit('/ferramentas/', 1)[0]
TOL = int(os.environ.get('TOL', 16))   # distância máxima até a cor do fundo estimada
TOL_COR = {'ZB015': 6}                 # corpo branco glow quase da cor do fundo: tolerância menor

def fundo_estimado(a):
    """Superfície quadrática por canal, ajustada nos pixels da borda (8%)."""
    h, w = a.shape[:2]; b = max(8, int(min(h, w) * .08))
    m = np.zeros((h, w), bool); m[:b] = m[-b:] = True; m[:, :b] = m[:, -b:] = True
    ys, xs = np.nonzero(m); sel = np.random.default_rng(0).choice(len(ys), min(20000, len(ys)), replace=False); ys, xs = ys[sel], xs[sel]
    X = lambda y, x: np.stack([np.ones_like(x), x, y, x * x, y * y, x * y], 1).astype(np.float64)
    yy, xx = ys / h, xs / w; A = X(yy, xx)
    gy, gx = np.mgrid[0:h, 0:w]; G = X(gy.ravel() / h, gx.ravel() / w)
    out = np.zeros_like(a, dtype=np.float32)
    for c in range(3):
        v = a[ys, xs, c].astype(np.float64); coef = np.linalg.lstsq(A, v, rcond=None)[0]
        r = v - A @ coef; ok = np.abs(r) < 3 * (r.std() + 1)          # descarta pedaços do jig que tocam a borda
        coef = np.linalg.lstsq(A[ok], v[ok], rcond=None)[0]
        out[..., c] = (G @ coef).reshape(h, w)
    return out

def recortar(caminho):
    im = Image.open(caminho).convert('RGB'); a = np.asarray(im).astype(np.float32); h, w = a.shape[:2]
    bg = fundo_estimado(a)
    perto = (np.abs(a - bg).max(axis=2) < TOL).astype(np.uint8)       # 1 = parece fundo
    # fundo = parte "parecida com o fundo" ligada à borda
    n, lab = cv2.connectedComponents(perto, connectivity=4)
    borda = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    fundo = np.isin(lab, list(borda))
    fg = (~fundo).astype(np.uint8)
    fg = cv2.morphologyEx(fg, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))   # tira pontinhos de ruído
    # mantém o objeto principal e o que estiver ligado/próximo (anzóis, lâmina, argolas); descarta poeira solta
    n, lab, st, _ = cv2.connectedComponentsWithStats(cv2.dilate(fg, np.ones((15, 15), np.uint8)))
    if n > 1:
        maior = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA])); keep = np.zeros_like(fg)
        for i in range(1, n):
            if i == maior or st[i, cv2.CC_STAT_AREA] > st[maior, cv2.CC_STAT_AREA] * .02: keep[lab == i] = 1
        fg = fg & keep
    suave = cv2.GaussianBlur(fg.astype(np.float32), (0, 0), 1.0)[..., None]
    # dentro do jig a cor original; na transição, mistura com branco (o fundo vira branco puro)
    out = (a * suave + 255 * (1 - suave)).clip(0, 255).astype(np.uint8)
    ys, xs = np.nonzero(fg); pad = int(max(xs.max() - xs.min(), ys.max() - ys.min()) * .02)
    x0, x1, y0, y1 = max(xs.min() - pad, 0), min(xs.max() + pad + 1, w), max(ys.min() - pad, 0), min(ys.max() + pad + 1, h)
    return Image.fromarray(out).crop((x0, y0, x1, y1)), fg.mean()

if __name__ == '__main__':
    orig = sys.argv[1]; so = set(sys.argv[2:])
    for f in sorted(glob.glob(f'{RAIZ}/data/jigs/zeake/*.json')):
        j = json.load(open(f))
        if so and j['slug'] not in so: continue
        for c in j['colors']:
            src = c.get('sourceImage') or ''
            if '/uploads/' not in src or not c.get('image', '').startswith('/images/'): continue
            nome = src.split('/uploads/')[1].replace('/', '_'); p = os.path.join(orig, nome)
            if not os.path.exists(p): print('  sem original', j['slug'], c['code']); continue
            o = Image.open(p)
            if np.asarray(o.convert('L'))[:20].mean() < 80: print('  fundo escuro (UV), fica como está', c['code']); continue
            global TOL; TOL = TOL_COR.get(c['code'], int(os.environ.get('TOL', 16)))
            img, frac = recortar(p); img.thumbnail((900, 900), Image.LANCZOS)
            img.save(RAIZ + '/public' + c['image'], 'WEBP', quality=86)
            print(j['slug'], c['code'], img.size, f'{frac:.2f}')
