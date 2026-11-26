"""Mede o perfil lateral (dorso e ventre ao longo do comprimento) de um jig a partir da foto oficial.
Uso: python3 extrair-perfil.py public/images/jigs/<marca>/<modelo>/<foto>.webp
Saída: JSON com 64 amostras de 'top' e 'bot' (fração do comprimento; índice 0 = cauda, 63 = cabeça).
Mede só a proporção; o molde resultante é um desenho próprio (sem marca, texto ou detalhes do modelo).
Escolha uma foto de lado, de fundo branco ou transparente, sem anzol nem lâmina grudados no corpo.
Requer numpy, pillow e scipy (pip install scipy)."""
import json, sys, numpy as np
from PIL import Image
from scipy import ndimage

def perfil(f):
    a = np.array(Image.open(f).convert('RGBA')).astype(float)
    m = (a[..., 3] > 128) if a[..., 3].min() < 250 else ((a[..., :3].min(axis=2) < 235) | ((a[..., :3].max(axis=2) - a[..., :3].min(axis=2)) > 25))
    m = ndimage.binary_opening(m, iterations=6)  # tira argolas e fios finos
    lab, n = ndimage.label(m); tam = ndimage.sum(m, lab, range(1, n + 1)); m = lab == (1 + int(np.argmax(tam)))
    ys, xs = np.nonzero(m); P = np.stack([xs, ys], 1).astype(float); c = P.mean(0)
    _, _, Vt = np.linalg.svd(P - c, full_matrices=False); ax = Vt[0]
    if ax[0] > 0: ax = -ax  # nas fotos do catálogo a cabeça fica à esquerda
    nrm = np.array([-ax[1], ax[0]])
    if nrm[1] > 0: nrm = -nrm  # normal aponta para o dorso
    t = (P - c) @ ax; s = (P - c) @ nrm; L = t.max() - t.min(); b = np.linspace(t.min(), t.max(), 65)
    top, bot = [], []
    for i in range(64):
        sel = (t >= b[i]) & (t < b[i + 1])
        top.append(float(s[sel].max()) if sel.any() else 0); bot.append(float(s[sel].min()) if sel.any() else 0)
    k = np.ones(9) / 9
    top = np.convolve(np.pad(np.array(top) / L, 4, mode='edge'), k, 'valid')
    bot = np.convolve(np.pad(np.array(bot) / L, 4, mode='edge'), k, 'valid')
    return {'top': [round(x, 4) for x in top], 'bot': [round(x, 4) for x in bot]}

if __name__ == '__main__':
    print(json.dumps(perfil(sys.argv[1])))
