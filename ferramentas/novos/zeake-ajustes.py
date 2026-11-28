#!/usr/bin/env python3
"""Zeake, ajustes de 28/11/2026 (idempotente):
1. Descrições PT/EN de todos os modelos (ferramentas/brutos/zeake/textos-2026-11-28.json, traduzidas do japonês oficial)
   e limpeza do japonês (sobras do HTML do Brizy: '<strong class=...', '>feature', linhas repetidas de 'UVライト照射時').
2. Foto do cartão (images.main): uma cor viva e diferente por modelo, no lugar da prata quase igual em todos.
3. S-GRAVITYYHEAD (cabeça de plug com corpo de soft de série), liberado pelo dono em 28/11/2026 ("jig com corpo soft").
   Fotos no R2 (fotos.jigpedia.com), enviadas antes por ferramentas/novos/zeake-r2.mjs.
4. textos-pt/zeake.json: tira as chaves antigas (registros fundidos de antes de 20/11), que já não casam com nenhum modelo."""
import json, os, re, glob
RAIZ = __file__.rsplit('/ferramentas/', 1)[0]
PASTA = f'{RAIZ}/data/jigs/zeake'
TEXTOS = json.load(open(f'{RAIZ}/ferramentas/brutos/zeake/textos-2026-11-28.json'))
NOTA = 'Descrição PT/EN traduzida do texto oficial em japonês da página do modelo (28/11/2026).'
# cor do cartão: escolhida olhando as fotos refeitas, para cada modelo ter um destaque diferente (sem repetir prata)
CAPA = {'b-zapper': 'BZ007', 'f-sardine': 'FS006', 'f-sardine-blade-tune': 'FSB201', 'g-slasher': 'GS003', 'r-sardine': 'RS009',
        'r-sardine-tg': 'RSTG006', 'rs-long': 'RSL019', 's-bit': 'SB010', 's-bit-blade-tune': 'SBB212', 's-gravityy-vibration95': 'SGV95003',
        'z-bit': 'ZB013', 'z-blade': 'ZBL024', 'z-sardine': 'ZS010', 's-gravityyhead': 'SGH005'}

def limpar_ja(t):
    linhas, saida = [l.strip() for l in t.split('\n')], []
    for l in linhas:
        if not l or l.startswith('<strong') or l.startswith('>feature'): continue
        if saida and l == saida[-1]: continue             # repetições seguidas (legendas de foto)
        if l in ('UVライト照射時',): continue
        saida.append(l)
    return '\n\n'.join(saida)

def gravar(p, d): open(p, 'w').write(json.dumps(d, ensure_ascii=False, indent=2) + '\n')

# 3. S-GRAVITYYHEAD
R2 = 'https://fotos.jigpedia.com/jigs/zeake/s-gravityyhead/'
SGH = [('SGH001', 'アカキングローベリー', 'Red-Gold Glow Belly', 'DSC02980'), ('SGH002', 'グリーンゴールドオレンジベリー', 'Green-Gold Orange Belly', 'DSC02969'),
       ('SGH003', 'レッドベリーマイワシ', 'Red Belly Sardine', 'DSC02979'), ('SGH004', 'バーニングマイワシ', 'Burning Sardine', 'DSC02976'),
       ('SGH005', 'ピンクバックレインボーグローベリー', 'Pink Back Rainbow Glow Belly', 'DSC02973'), ('SGH006', 'チャートバックレインボーオレンジベリー', 'Chart Back Rainbow Orange Belly', 'DSC02977'),
       ('SGH007', 'フラッシュピンクグローベリー', 'Flash Pink Glow Belly', 'DSC02975'), ('SGH008', 'ピンクヘッドグロー', 'Pink Head Glow', 'DSC02974'),
       ('SGH009', 'シルバーベイトグローベリー', 'Silver Bait Glow Belly', 'DSC02978')]
URL = 'https://zeake.jp/items/s-gravityyhead/'
p = f'{PASTA}/s-gravityyhead.json'
velho = json.load(open(p)) if os.path.exists(p) else {}
gravar(p, {
    'id': 'zeake/s-gravityyhead', 'slug': 's-gravityyhead', 'manufacturer': 'zeake', 'name': 'S-GRAVITYYHEAD', 'nameJa': 'サーフグラビティーヘッド',
    'series': None, 'category': 'jig-hibrido', 'status': 'extracted',
    'sizes': [{'weightG': g, 'lengthMm': 127, 'widthMm': None, 'priceJpy': 1760} for g in (14, 21, 28)],
    'variants': [],
    'colors': [{'code': c, 'nameJa': ja, 'name': en, 'nameReviewed': False, 'tags': [], 'isNew': False, 'weightsG': [14, 21, 28],
                'image': R2 + c + '.webp', 'sourceImage': f'https://zeake.jp/wp-content/uploads/2022/09/{f}.jpg', 'jan': []} for c, ja, en, f in SGH],
    'features': [], 'description': {},
    'images': {'main': R2 + 'SGH005.webp', 'gallery': []}, 'videos': [],
    'links': {'manufacturer': URL, 'additional': ['https://zeake.jp/items/s-gravityworm/'], 'whereToBuy': []},
    'howToFish': {'pt': ''}, 'discontinued': False, 'addedAt': velho.get('addedAt', '2026-11-28'), 'addedTs': velho.get('addedTs', '2026-11-28T16:00:00.000Z'),
    'source': {'reader': 'novos/zeake-ajustes', 'url': URL, 'fetchedAt': '2026-11-28', 'reviewedAt': None,
               'note': 'Cabeça de plug com corpo de soft (S-GRAVITYWORM shad) de série; os pesos 14/21/28 g são o peso da chumbada (texto oficial). '
                       'Comprimento: "全長5インチ" (5 polegadas = 127 mm). Preço único ¥1.600 (¥1.760 com imposto); garatéias #5 na frente e atrás. ' + NOTA}})

# 1 e 2
for f in sorted(glob.glob(f'{PASTA}/*.json')):
    j = json.load(open(f)); s = j['slug']; t = TEXTOS.get(s)
    if t:
        ja = t.get('ja') or limpar_ja(j.get('description', {}).get('ja', ''))
        j['description'] = {'ja': ja, 'pt': t['pt'], 'en': t['en']}
        n = j.setdefault('source', {}).get('note') or ''
        if NOTA not in n: j['source']['note'] = (n + ' ' + NOTA).strip()
    cod = CAPA.get(s); c = next((c for c in j['colors'] if c['code'] == cod), None)
    if c and c.get('image'): j.setdefault('images', {})['main'] = c['image']
    elif cod: print('cor de capa não encontrada', s, cod)
    gravar(f, j)

# 4
tp = f'{RAIZ}/data/traducoes/textos-pt/zeake.json'
if os.path.exists(tp):
    existentes = {os.path.basename(f)[:-5] for f in glob.glob(f'{PASTA}/*.json')}
    d = {k: v for k, v in json.load(open(tp)).items() if k in existentes and k not in TEXTOS}
    if d: gravar(tp, d)
    else: os.remove(tp)
print('ok')
