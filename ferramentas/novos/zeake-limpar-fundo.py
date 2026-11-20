#!/usr/bin/env python3
"""Zeake: fundo branco e recorte justo nas fotos originais (1700 px) antes do zeake-revisao.js.
As fotos do site têm fundo cinza-azulado claro e o jig ocupa pouco do quadro; aqui o jig é isolado (GrabCut,
mesma rotina de limpar-fundo-cards.py), composto sobre branco e recortado. As fotos de UV (fundo preto) não passam por aqui.
Uso: zeake-limpar-fundo.py PASTA_ORIGINAIS PASTA_SAIDA"""
import sys, os, json, importlib.util
RAIZ = __file__.rsplit('/ferramentas/', 1)[0]
spec = importlib.util.spec_from_file_location('lf', RAIZ + '/ferramentas/novos/limpar-fundo-cards.py'); lf = importlib.util.module_from_spec(spec); spec.loader.exec_module(lf)
import numpy as np
from PIL import Image
import cv2
def clarear(im):
    # sobra de fundo cinza-azulado muito claro ligada ao branco da borda (perto dos anzóis) vira branco; o brilho dentro do jig não muda
    a = np.array(im.convert('RGB'), dtype=np.uint8); h, w = a.shape[:2]
    for x, y in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)):
        m = np.zeros((h + 2, w + 2), np.uint8)
        cv2.floodFill(a, m, (x, y), (255, 255, 255), (26, 26, 26), (26, 26, 26), 4 | cv2.FLOODFILL_FIXED_RANGE)
    return Image.fromarray(a)
orig, saida = sys.argv[1], sys.argv[2]
os.makedirs(saida, exist_ok=True)
dados = json.load(open(RAIZ + '/ferramentas/brutos/zeake/zeake.json'))
ja = set(); n = 0
for m in dados['modelos']:
    for c in m['cores']:
        nome = c['foto'].split('/uploads/')[1].replace('/', '_')
        if nome in ja: continue
        ja.add(nome); dest = os.path.join(saida, nome.rsplit('.', 1)[0] + '.png')
        if os.path.exists(dest): continue
        clarear(lf.limpar(os.path.join(orig, nome))).save(dest); n += 1
print('limpas', n)
