#!/usr/bin/env python3
"""BlueBlue, modelos novos de 28/11/2026, lidos das páginas oficiais (www.bluebluefishing.com/item/detail/<id>/):
TRACY (vibration de chapa metálica) e os jigs com corpo de shad liberados pelo dono ("jigs com shad"): JOLTY, JOLTY mini,
JOLTY 45・55 (jig head com soft shad e, no 45/55, lâmina) e JOL MOORE (jig head com soft, sistema Dual Hold).
Fora do escopo: a LEPTIS (130/150 g, família nova acima de 60 g; aguarda o dono), as jig heads e os softs vendidos avulsos
(peças de reposição).
NINJARI Set (jig head com soft reto para wind) liberado pelo dono em 28/11/2026.

Uso: blueblue-novos.py PASTA_HTML PASTA_FOTOS
  PASTA_HTML: páginas salvas como d_<slug>.html. PASTA_FOTOS: recebe <slug>/<código>.webp (fundo branco, recorte justo),
  que depois vão ao R2 com:  NODE_USE_ENV_PROXY=1 node ferramentas/novos/r2-pasta.mjs PASTA_FOTOS jigs/blueblue
A tabela COLORCHART traz nome e foto de cada cor na mesma ordem; os pesos de cada cor vêm da lista "cor × peso" da loja.
Textos PT/EN: ferramentas/brutos/blueblue/textos-2026-11-28.json. Idempotente (não baixa de novo a foto que já existe)."""
import sys, os, re, json, html, io, time, urllib.request
import numpy as np
from PIL import Image
RAIZ = __file__.rsplit('/ferramentas/', 1)[0]
SITE = 'https://www.bluebluefishing.com'
R2 = 'https://fotos.jigpedia.com/jigs/blueblue'
MODELOS = {
    'tracy':       ('000037', 'TRACY', 'トレイシー', 'metal-jig'),
    'jolty':       ('002226', 'JOLTY', 'ジョルティ', 'jig-hibrido'),
    'jolty-mini':  ('002827', 'JOLTY mini', 'ジョルティmini', 'jig-hibrido'),
    'jolty-45-55': ('005424', 'JOLTY 45・55', 'ジョルティ45・55', 'jig-hibrido'),
    'jolmoore':    ('006052', 'JOL MOORE', 'ジョルムーア', 'jig-hibrido'),
    'ninjari':     ('003170', 'NINJARI Set', 'ニンジャリセット', 'jig-hibrido'),   # liberado pelo dono em 28/11/2026
}
# a página do conjunto Ninjari dá só os tamanhos S/M/L; os pesos (com o soft) estão na página da jig head (item 000772)
PESOS = {'ninjari': [13.0, 20.0, 32.0]}
TEXTOS = json.load(open(f'{RAIZ}/ferramentas/brutos/blueblue/textos-2026-11-28.json'))
pasta_html, pasta_fotos = sys.argv[1], sys.argv[2]

def linhas(h):
    h = re.sub(r'<script.*?</script>|<style.*?</style>', '', h, flags=re.S)
    return [html.unescape(l.strip()) for l in re.sub(r'<[^>]+>', '\n', h).split('\n') if l.strip()]

def foto(url, dest):
    if os.path.exists(dest): return
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    im = Image.open(io.BytesIO(urllib.request.urlopen(req, timeout=60).read())).convert('RGBA'); time.sleep(1)
    fundo = Image.new('RGBA', im.size, (255, 255, 255, 255)); fundo.alpha_composite(im); im = fundo.convert('RGB')
    a = np.asarray(im.convert('L')); ys, xs = np.nonzero(a < 245)
    if len(xs):
        pad = int(max(xs.max() - xs.min(), ys.max() - ys.min()) * .02)
        im = im.crop((max(xs.min() - pad, 0), max(ys.min() - pad, 0), min(xs.max() + pad + 1, im.width), min(ys.max() + pad + 1, im.height)))
    im.thumbnail((800, 800), Image.LANCZOS); os.makedirs(os.path.dirname(dest), exist_ok=True); im.save(dest, 'WEBP', quality=86)

for slug, (iid, nome, nome_ja, cat) in MODELOS.items():
    h = open(f'{pasta_html}/d_{slug}.html', encoding='utf8', errors='ignore').read()
    a = h.find('COLORCHART'); b = h.find('仕様', a); seg = h[a:b]
    imgs = re.findall(r'<img[^>]*src="([^"]+)"', seg)
    nomes = [l for l in linhas(seg)[1:] if l != 'WEB限定カラー']
    assert len(imgs) == len(nomes), (slug, len(imgs), len(nomes))
    imgs, nomes = imgs[:-1], nomes[:-1]          # o último é o logo e o nome da série
    L = linhas(h)
    if slug in PESOS: pesos = PESOS[slug]
    else:
        pesos_txt = next(l for l in L if re.search(r'重さ|ジグヘッド重量', l))
        pesos = [float(x) for x in re.findall(r'(\d+(?:\.\d+)?)', pesos_txt.split('：')[-1].split(']')[-1])]
    disp = {}
    for l in L:
        m = re.match(r'^(.+?)\s*×\s*(\d+(?:\.\d+)?)\s*[gｇ]', l)
        if m: disp.setdefault(m.group(1).strip(), set()).add(float(m.group(2)))
    web = 0; cores = []
    for n, src in zip(nomes, imgs):
        m = re.match(r'#\s*([A-Z]*\d+)\s*(.*)', n)
        if m: code, nja = (m.group(1).lstrip('0') if m.group(1).isdigit() else m.group(1)), m.group(2).strip()
        else: web += 1; code, nja = f'W{web}', n
        ws = sorted(disp.get(n, set()) or disp.get(nja, set()) or set(pesos))
        foto(SITE + src.replace(' ', '%20'), f'{pasta_fotos}/{slug}/{code}.webp')
        cores.append({'code': code, 'nameJa': nja, 'name': nja, 'nameReviewed': False, 'tags': ['web-limitada'] if code.startswith('W') else [],
                      'isNew': False, 'weightsG': [int(w) if w.is_integer() else w for w in ws], 'image': f'{R2}/{slug}/{code}.webp',
                      'sourceImage': SITE + src.replace(' ', '%20'), 'jan': []})
    t = TEXTOS[slug]; url = f'{SITE}/item/detail/{iid}/'
    arq = f'{RAIZ}/data/jigs/blueblue/{slug}.json'; velho = json.load(open(arq)) if os.path.exists(arq) else {}
    j = {'id': f'blueblue/{slug}', 'slug': slug, 'manufacturer': 'blueblue', 'name': nome, 'nameJa': nome_ja, 'series': None, 'category': cat,
         'status': 'extracted', 'sizes': [{'weightG': int(w) if w.is_integer() else w, 'lengthMm': None, 'widthMm': None, 'priceJpy': None} for w in pesos],
         'variants': [], 'colors': cores, 'features': [], 'description': {'ja': t['ja'], 'pt': t['pt'], 'en': t['en']},
         'images': {'main': f"{R2}/{slug}/{t.get('capa', cores[0]['code'])}.webp", 'gallery': []}, 'videos': [],
         'links': {'manufacturer': url, 'additional': [], 'whereToBuy': []}, 'howToFish': {'pt': ''}, 'discontinued': False,
         'addedAt': velho.get('addedAt', '2026-11-28'), 'addedTs': velho.get('addedTs', '2026-11-28T19:30:00.000Z'),
         'source': {'reader': 'novos/blueblue-novos', 'url': url, 'fetchedAt': '2026-11-28', 'reviewedAt': None,
                    'note': t['nota'] + ' Cores, fotos e pesos por cor da página oficial (tabela COLORCHART e lista de compra por peso); cores "WEB限定" são exclusivas da loja on-line. Descrição PT/EN traduzida do texto oficial em japonês (28/11/2026).'}}
    open(arq, 'w').write(json.dumps(j, ensure_ascii=False, indent=2) + '\n')
    print(slug, len(cores), 'cores', pesos)
