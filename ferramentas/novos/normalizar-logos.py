#!/usr/bin/env python3
"""Normaliza logos de fabricantes: fundo transparente, tudo que for 1 cor (preto/branco/cinza)
vira azul da paleta (#0f1f3d); logos coloridos mantêm cores; partes brancas viram azul.
Uso: normalizar-logos.py <pasta_src_png> <pasta_saida>"""
import sys,glob,os
import numpy as np
from PIL import Image
INDIGO=np.array([15,31,61],float)
BOX=(960,320)
def processa(path):
    im=Image.open(path).convert('RGBA'); a=np.asarray(im).astype(float); rgb=a[...,:3]; al=a[...,3]/255
    if (al<0.5).mean()<0.02:  # opaco: remove fundo
        ring=np.concatenate([rgb[:2].reshape(-1,3),rgb[-2:].reshape(-1,3),rgb[:,:2].reshape(-1,3),rgb[:,-2:].reshape(-1,3)])
        bg=np.median(ring,axis=0); d=np.abs(rgb-bg).max(axis=2)
        al=np.clip((d-25)/90,0,1)
    fg=al>.5
    px=rgb[fg]
    mx=px.max(1); mn=px.min(1); sat=(mx-mn)/np.maximum(mx,1)
    col=(sat>.3)&(mx>60)
    neutro=col.mean()<.15
    out=rgb.copy()
    if neutro:
        out[:]=INDIGO
    else:
        s=(rgb.max(2)-rgb.min(2))/np.maximum(rgb.max(2),1)
        claro=(s<.25)&(rgb.mean(2)>170)   # branco/cinza claro some no fundo branco
        out[claro]=INDIGO
    res=np.dstack([out,al*255]).clip(0,255).astype('uint8')
    img=Image.fromarray(res,'RGBA')
    bb=img.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox()
    img=img.crop(bb)
    w,h=img.size; k=min(BOX[0]/w,BOX[1]/h)
    img=img.resize((max(1,round(w*k)),max(1,round(h*k))),Image.LANCZOS)
    return img,neutro,(w,h)
if __name__=='__main__':
    src,dst=sys.argv[1:3]; os.makedirs(dst,exist_ok=True)
    for f in sorted(glob.glob(src+'/*.png')):
        i=os.path.basename(f)[:-4]; img,n,orig=processa(f); img.save(f'{dst}/{i}.png',optimize=True)
        print(i,'mono' if n else 'cor',orig)
