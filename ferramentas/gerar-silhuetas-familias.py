#!/usr/bin/env python3
"""Silhuetas das famílias (cartão de linha) das marcas com texto editorial (SEO-02).

    python3 ferramentas/gerar-silhuetas-familias.py [marca ...]

Para cada família de data/manufacturers/<marca>.json -> editorial.cartoes, lê a foto
principal de dois ou três modelos e grava o contorno em SVG (viewBox + path) em
data/familias-silhuetas.json. A foto oficial só é lida, nunca alterada: o contorno vem
do recorte (canal alfa, ou o branco ligado à borda), deitado na horizontal, sem anzóis
e linhas finas. Os representantes e a ordem ficam no JSON ("modelos"); quem já tem a
lista preenchida mantém a escolha e só tem o contorno refeito.
As famílias seguem a regra da página da marca: séries com 2+ modelos; o resto vai para
"__outros". Precisa de Pillow e numpy.
"""
import glob, json, os, sys
from collections import defaultdict
import numpy as np
from PIL import Image, ImageFilter, ImageDraw

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SAIDA = os.path.join(RAIZ, 'data/familias-silhuetas.json')


def abrir(path):
    """Foto local de public/ ou, nas importações novas, foto no R2 (https://fotos.jigpedia.com/...)."""
    if '://' in path:
        import io, urllib.request
        url = path[path.index('http'):]
        return Image.open(io.BytesIO(urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=60).read()))
    return Image.open(path)


def mascara(path, alvo=240):
    im = abrir(path).convert('RGBA')
    a = np.array(im)
    if (a[..., 3] < 250).mean() > 0.05:
        m = a[..., 3] > 110
        mi = Image.fromarray((m * 255).astype('uint8'))
    else:
        # fundo branco: só o branco ligado à borda é fundo (partes claras do jig ficam)
        rgb = a[..., :3].astype(int)
        claro = rgb.min(axis=2) > 243
        g = Image.fromarray(np.where(claro, 255, 0).astype('uint8'))
        g2 = Image.new('L', (g.width + 2, g.height + 2), 255); g2.paste(g, (1, 1))
        ImageDraw.floodfill(g2, (0, 0), 128)
        bg = np.array(g2)[1:-1, 1:-1] == 128
        mi = Image.fromarray(np.where(bg, 0, 255).astype('uint8'))
    mi = mi.crop(mi.getbbox())
    w, h = mi.size; s0 = 300 / max(w, h)
    mi = mi.resize((max(1, round(w * s0)), max(1, round(h * s0))), Image.LANCZOS).point(lambda v: 255 if v > 110 else 0)
    lab, areas = componentes(np.array(mi))
    if areas:
        big = int(np.argmax(areas)) + 1
        mi = Image.fromarray(np.where(lab == big, 255, 0).astype('uint8'))
        mi = mi.crop(mi.getbbox())
    # gira para o eixo maior ficar na horizontal (cabeça segue do lado em que está)
    arr = np.array(mi) > 0; ys, xs = np.nonzero(arr)
    xs = xs - xs.mean(); ys = ys - ys.mean()
    cov = np.cov(np.vstack([xs, ys])); w_, v = np.linalg.eigh(cov); vx, vy = v[:, 1]
    ang = np.degrees(np.arctan2(vy, vx))
    if ang > 90: ang -= 180
    if ang < -90: ang += 180
    mi = mi.rotate(ang, resample=Image.BICUBIC, expand=True)
    mi = mi.crop(mi.getbbox())
    w, h = mi.size
    s = alvo / max(w, h)
    mi = mi.resize((max(1, round(w * s)), max(1, round(h * s))), Image.LANCZOS)
    mi = mi.point(lambda v: 255 if v > 110 else 0)
    pad = Image.new('L', (mi.width + 20, mi.height + 20), 0); pad.paste(mi, (10, 10)); mi = pad
    k = 5
    mi = mi.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))
    mi = mi.filter(ImageFilter.MinFilter(k)).filter(ImageFilter.MaxFilter(k))
    inv = mi.copy(); ImageDraw.floodfill(inv, (0, 0), 128)
    arr = np.array(inv); full = np.where(arr == 128, 0, 255).astype('uint8')
    return full

def componentes(m):
    m = m > 0; h, w = m.shape; lab = np.zeros((h, w), int); n = 0; areas = []
    for y in range(h):
        for x in range(w):
            if m[y, x] and not lab[y, x]:
                n += 1; st = [(y, x)]; lab[y, x] = n; c = 0
                while st:
                    cy, cx = st.pop(); c += 1
                    for dy, dx in ((1,0),(-1,0),(0,1),(0,-1)):
                        ny, nx = cy+dy, cx+dx
                        if 0 <= ny < h and 0 <= nx < w and m[ny, nx] and not lab[ny, nx]:
                            lab[ny, nx] = n; st.append((ny, nx))
                areas.append(c)
    return lab, areas

def contorno(m):
    # Moore neighbour tracing do contorno externo
    h, w = m.shape
    ys, xs = np.nonzero(m)
    i = np.lexsort((xs, ys))[0]; start = (ys[i], xs[i])
    dirs = [(-1,-1),(-1,0),(-1,1),(0,1),(1,1),(1,0),(1,-1),(0,-1)]
    pts = [start]; cur = start; back = 7
    for _ in range(20000):
        found = False
        for k in range(8):
            d = (back + 1 + k) % 8
            ny, nx = cur[0] + dirs[d][0], cur[1] + dirs[d][1]
            if 0 <= ny < h and 0 <= nx < w and m[ny, nx]:
                back = (d + 4) % 8; cur = (ny, nx); found = True; break
        if not found or cur == start: break
        pts.append(cur)
    return [(x, y) for y, x in pts]

def rdp(p, eps):
    if len(p) < 3: return p
    a, b = np.array(p[0], float), np.array(p[-1], float)
    ab = b - a; L = np.hypot(*ab)
    P = np.array(p, float)
    d = np.abs(ab[0]*(P[:,1]-a[1]) - ab[1]*(P[:,0]-a[0])) / L if L else np.hypot(*(P - a).T)
    i = int(d.argmax())
    if d[i] > eps: return rdp(p[:i+1], eps)[:-1] + rdp(p[i:], eps)
    return [p[0], p[-1]]

def svg_path(path, alvo=240, eps=0.9):
    m = mascara(path, alvo)
    lab, areas = componentes(m)
    if not areas: return None
    big = max(areas); d = []; manter = np.zeros(m.shape, bool)
    H, W = m.shape
    for idx, ar in enumerate(areas, 1):
        if ar < big: continue
        manter |= lab == idx
        pts = contorno(lab == idx)
        half = len(pts) // 2
        sp = rdp(pts[:half+1], eps)[:-1] + rdp(pts[half:] + [pts[0]], eps)[:-1]
        # suaviza com quadráticas pelos pontos médios
        n = len(sp)
        if n < 3: continue
        mid = lambda a, b: ((a[0]+b[0])/2, (a[1]+b[1])/2)
        s0 = mid(sp[-1], sp[0]); seg = [f"M{s0[0]:.1f} {s0[1]:.1f}"]
        for k in range(n):
            c = sp[k]; e = mid(sp[k], sp[(k+1) % n])
            seg.append(f"Q{c[0]:.1f} {c[1]:.1f} {e[0]:.1f} {e[1]:.1f}")
        d.append("".join(seg) + "Z")
    ys, xs = np.nonzero(manter)
    x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
    return {"viewBox": f"{x0} {y0} {x1-x0} {y1-y0}", "d": "".join(d)}

def familias(marca):
    js = [json.load(open(f, encoding='utf8')) for f in sorted(glob.glob(os.path.join(RAIZ, f'data/jigs/{marca}/*.json')))]
    grp = defaultdict(list)
    for j in js: grp[j.get('series')].append(j)
    nomes = {s for s, v in grp.items() if s and len(v) >= 2}
    out = {s: grp[s] for s in nomes}
    resto = [j for j in js if j.get('series') not in nomes]
    if resto: out['__outros'] = resto
    return out


def main():
    marcas = sys.argv[1:] or sorted(os.path.basename(f)[:-5] for f in glob.glob(os.path.join(RAIZ, 'data/manufacturers/*.json'))
                                    if (json.load(open(f, encoding='utf8')).get('editorial') or {}).get('cartoes'))
    atual = json.load(open(SAIDA, encoding='utf8')) if os.path.exists(SAIDA) else {}
    for m in marcas:
        fams = familias(m); reg = atual.setdefault(m, {})
        for chave in list(reg):
            if chave not in fams: del reg[chave]
        for chave, js in fams.items():
            porslug = {j['slug']: j for j in js if (j.get('images') or {}).get('main')}
            modelos = [s for s in (reg.get(chave) or {}).get('modelos', []) if s in porslug]
            if not modelos:
                modelos = [j['slug'] for j in sorted(porslug.values(), key=lambda j: (-len(j.get('colors') or []), j['slug']))][:3]
            sil = []
            for s in modelos:
                r = svg_path(os.path.join(RAIZ, 'public', porslug[s]['images']['main'].lstrip('/')))
                if r: sil.append({'modelo': s, **r})
            reg[chave] = {'modelos': modelos, 'silhuetas': sil}
            print(f'{m} / {chave}: {", ".join(modelos)}')
    with open(SAIDA, 'w', encoding='utf8') as f:
        json.dump(atual, f, ensure_ascii=False, indent=1)
        f.write('\n')


if __name__ == '__main__':
    main()
