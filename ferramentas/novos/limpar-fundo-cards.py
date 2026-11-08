#!/usr/bin/env python3
"""Fundo branco para as fotos que aparecem nos CARDS (images.main) de modelos com fundo sujo.
Usa GrabCut (OpenCV): borda = fundo certo, centro = provável jig. Guarda só o jig e componentes próximos (anzóis),
recorta, centraliza e compõe sobre branco. Uso: limpar-fundo-cards.py fabricante slug[:corte_inferior_%] ..."""
import sys, numpy as np, cv2
from PIL import Image
RAIZ = __file__.rsplit('/ferramentas/', 1)[0]
def limpar(caminho, corte_baixo=0, caixa=None):
    im = Image.open(caminho).convert('RGB')
    if corte_baixo: im = im.crop((0, 0, im.width, int(im.height * (1 - corte_baixo / 100))))
    grande = cv2.cvtColor(np.asarray(im), cv2.COLOR_RGB2BGR); H, W = grande.shape[:2]
    k = min(1.0, 640 / max(H, W))      # o GrabCut roda numa versão reduzida (rápido); a máscara volta ao tamanho original
    a = cv2.resize(grande, (int(W * k), int(H * k)), interpolation=cv2.INTER_AREA) if k < 1 else grande; h, w = a.shape[:2]
    m = np.full((h, w), cv2.GC_PR_BGD, np.uint8)
    if caixa:   # caixa (x0,y0,x1,y1 em frações) onde está o jig: fora dela é fundo certo
        m[:] = cv2.GC_BGD; x0, y0, x1, y1 = caixa; m[int(h * y0):int(h * y1), int(w * x0):int(w * x1)] = cv2.GC_PR_FGD
    else:
        m[int(h * .15):int(h * .85), int(w * .10):int(w * .90)] = cv2.GC_PR_FGD
    b = max(3, int(min(h, w) * .03)); m[:b] = m[-b:] = cv2.GC_BGD; m[:, :b] = m[:, -b:] = cv2.GC_BGD
    bgd = np.zeros((1, 65)); fgd = np.zeros((1, 65))
    cv2.grabCut(a, m, None, bgd, fgd, 6, cv2.GC_INIT_WITH_MASK)
    fg = ((m == cv2.GC_FGD) | (m == cv2.GC_PR_FGD)).astype(np.uint8)
    fg = cv2.morphologyEx(fg, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(fg)
    if n > 1:
        area = st[1:, cv2.CC_STAT_AREA]; maior = 1 + int(np.argmax(area)); x, y, bw, bh = st[maior, :4]
        keep = np.zeros_like(fg)
        for i in range(1, n):
            xi, yi, wi, hi, ai = st[i]
            perto = xi < x + bw * 1.15 and xi + wi > x - bw * .15 and yi < y + bh * 2.5 and yi + hi > y - bh * .8
            if i == maior or (ai > area.max() * .004 and perto): keep[lab == i] = 1
        fg = keep
    if k < 1: fg = (cv2.resize(fg.astype(np.float32), (W, H), interpolation=cv2.INTER_LINEAR) > .5).astype(np.uint8); h, w = H, W
    suave = cv2.GaussianBlur(fg.astype(np.float32), (0, 0), 1.2)[..., None]
    rgb = np.asarray(im).astype(np.float32)
    out = (rgb * suave + 255 * (1 - suave)).clip(0, 255).astype(np.uint8)
    ys, xs = np.where(fg > 0); pad = int(max(h, w) * .03)
    x0, x1, y0, y1 = max(xs.min() - pad, 0), min(xs.max() + pad, w), max(ys.min() - pad, 0), min(ys.max() + pad, h)
    return Image.fromarray(out).crop((x0, y0, x1, y1))
if __name__ == '__main__':
    fab = sys.argv[1]
    for arg in sys.argv[2:]:
        slug, _, c = arg.partition(':'); p = f'{RAIZ}/public/images/{fab}/{slug}/principal.webp'
        corte, _, caixa = c.partition('@')      # slug:corte%@x0,y0,x1,y1
        limpar(p, float(corte or 0), [float(v) for v in caixa.split(',')] if caixa else None).save(p, 'WEBP', quality=90); print('ok', slug)
