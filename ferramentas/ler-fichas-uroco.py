#!/usr/bin/env python3
"""Lê as fichas de pedido (ORDER SHEET) da Uroco, que são PDFs só com imagem.

    python3 ferramentas/ler-fichas-uroco.py <pasta-com-os-pdfs> [modelo ...]

Cada PDF tem uma tabela: código e nome da cor | foto | uma coluna por peso (JAN CODE),
e embaixo os preços de cada peso. O script:
  1. converte o PDF em imagem (pdftoppm, 300 dpi);
  2. acha no OCR (tesseract, japonês) os códigos "#001", o cabeçalho "ITEM IMAGE",
     as colunas "JAN", os pesos do cabeçalho e os preços "¥1,800";
  3. lê o nome de cada cor recortando só a coluna de nomes daquela linha;
  4. recorta a foto de cada cor e salva em public/images/jigs/uroco/<modelo>/NNN.webp;
  5. grava os dados em data/jigs/uroco/<modelo>.json (status "extracted").
Precisa de: poppler-utils (pdftoppm), tesseract-ocr + tesseract-ocr-jpn, Pillow.
Os nomes lidos por OCR podem ter erros: ficam com nameReviewed = false para conferir.
"""
import json, os, re, subprocess, sys, tempfile, datetime, unicodedata
from PIL import Image, ImageOps

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
CORRECOES = json.load(open(os.path.join(RAIZ, 'ferramentas/correcoes-uroco.json'), encoding='utf8'))
FAB = 'uroco'


def ocr_tsv(img_path, lang='jpn+eng', psm='11'):
    out = subprocess.run(['tesseract', img_path, '-', '-l', lang, '--psm', psm, 'tsv'],
                         capture_output=True, text=True).stdout
    linhas = [l.split('\t') for l in out.splitlines()[1:]]
    return [dict(x=int(l[6]), y=int(l[7]), w=int(l[8]), h=int(l[9]), t=l[11].strip())
            for l in linhas if len(l) == 12 and l[11].strip()]


def ocr_texto(img, lang='jpn', psm='6'):
    with tempfile.NamedTemporaryFile(suffix='.png') as f:
        img.save(f.name)
        return subprocess.run(['tesseract', f.name, '-', '-l', lang, '--psm', psm],
                              capture_output=True, text=True).stdout


def peso(t):
    """'120g' -> 120 ; OCR às vezes lê 'g' como '9': '1609' -> 160."""
    t = unicodedata.normalize('NFKC', t).lower().replace(' ', '')
    m = re.fullmatch(r'(\d{2,3})[g9]', t) or re.fullmatch(r'(\d{2,3})g\S*', t)
    return int(m.group(1)) if m else None


def limpar_nome(txt):
    txt = unicodedata.normalize('NFKC', txt)
    linhas = []
    for l in txt.splitlines():
        l = re.sub(r'#\s*[O0o]?\s*\d{3}\s*[A-Z]{0,5}', '', l)   # o próprio código
        l = re.sub(r'\b(NEW|UV|個)\b', '', l)
        l = re.sub(r'[|_~—=()\[\]{}<>«»"\'`.,:;]+', ' ', l)
        l = re.sub(r'\s+', '', l)
        if re.search(r'[ぁ-んァ-ヶ一-龠A-Za-z]', l):
            linhas.append(l)
    # linhas que começam com "ノ" são a barra "/" lida errado pelo OCR
    linhas = [re.sub(r'^[ノ/]+', '', l) for l in linhas]
    # com nome em japonês, linhas só em letras latinas são o nome em inglês ou texto da foto
    if any(re.search(r'[ぁ-んァ-ヶ一-龠]', l) for l in linhas):
        linhas = [l for l in linhas if re.search(r'[ぁ-んァ-ヶ一-龠]', l)]
    # "ノ" no meio do nome também é a barra "/"
    linhas = [re.sub(r'(?<=.)ノ(?=[A-Za-zァ-ヶ一-龠])', '/', l) for l in linhas]
    nome = '/'.join(x for x in linhas if x)
    nome = re.sub(r'(COLOR|NAME|NO\b).*$', '', nome)
    nome = re.sub(r'ノ/|/ノ|/{2,}', '/', nome)
    return nome.strip('/')


def aparar(img):
    """Tira bordas brancas e linhas da tabela em volta da foto."""
    cinza = ImageOps.invert(img.convert('L')).point(lambda v: 255 if v > 25 else 0)
    caixa = cinza.getbbox()
    return img.crop(caixa) if caixa else img


def ler_pdf(pdf, slug, fix={}):
    tmp = tempfile.mkdtemp()
    subprocess.run(['pdftoppm', '-r', '300', '-png', '-singlefile', pdf, os.path.join(tmp, 'p')], check=True)
    pagina = os.path.join(tmp, 'p.png')
    img = Image.open(pagina).convert('RGB')
    pal = ocr_tsv(pagina)

    norm = lambda t: unicodedata.normalize('NFKC', t)
    re_cod = re.compile(r'#\s*[O0o]?\s*(\d{3}[A-Z]{0,5})')
    # linhas da tabela: cada uma começa com "JAN CODE" (agrupa por altura)
    jans = sorted([p for p in pal if p['t'].upper() == 'JAN'], key=lambda p: p['y'])
    linhas = []
    for j in jans:
        if linhas and j['y'] - linhas[-1] < 60:
            continue
        linhas.append(j['y'])
    if not linhas:
        raise ValueError('nenhuma linha "JAN CODE" encontrada')
    x_jan = min(p['x'] for p in jans)
    cods_tsv = [p for p in pal if re_cod.fullmatch(norm(p['t']))]
    cab_tab = [p for p in pal if norm(p['t']).upper().startswith(('COLOR', 'ITEM', 'NEW'))]
    x_esq = min([p['x'] for p in cods_tsv if p['x'] < x_jan] + [p['x'] for p in cab_tab if p['x'] < x_jan] or [int(img.width * 0.05)])
    item = [p for p in pal if norm(p['t']).upper().startswith('ITEM')]
    x_item = item[0]['x'] if item else x_esq + int((x_jan - x_esq) * 0.38)

    # pesos: a linha (mesma altura) com mais pesos, acima da 1ª linha e à direita de x_jan
    cand = [p for p in pal if p['y'] < linhas[0] and p['x'] > x_jan - 60 and peso(p['t'])]
    grupos = {}
    for p in cand:
        grupos.setdefault(round(p['y'] / 40), []).append(p)
    melhor = max(grupos.values(), key=len) if grupos else []
    pesos = [peso(p['t']) for p in sorted(melhor, key=lambda p: p['x'])]
    # preços: números "1,800" (o "¥" às vezes vem separado) numa mesma linha abaixo da última linha
    nums = [p for p in pal if p['y'] > linhas[-1] + 120 and p['x'] > x_jan - 300
            and re.fullmatch(r'[¥￥]?\d,\d{3}', norm(p['t']))]
    linhas_preco = {}
    for p in nums:
        linhas_preco.setdefault(round(p['y'] / 30), []).append(p)
    linha = max(linhas_preco.values(), key=len) if linhas_preco else []
    valores = [int(re.sub(r'\D', '', p['t'])) for p in sorted(linha, key=lambda p: p['x'])]

    altura = (linhas[-1] - linhas[0]) / max(len(linhas) - 1, 1) if len(linhas) > 1 else 220
    pasta_img = os.path.join(RAIZ, 'public/images/jigs', FAB, slug)
    os.makedirs(pasta_img, exist_ok=True)
    cores = []
    for i, y in enumerate(linhas):
        y0 = y - 25
        y1 = linhas[i + 1] - 25 if i + 1 < len(linhas) else y + int(altura) - 25
        # não pega o cabeçalho de uma 2ª tabela ("COLOR NO./NAME ITEM IMAGE") no meio
        meio = [p['y'] for p in cab_tab if y0 + 60 < p['y'] < y1]
        if meio:
            y1 = min(meio) - 15
        recorte = img.crop((x_esq - 20, y0, x_item - 8, y1))
        txt = norm(ocr_texto(recorte.resize((recorte.width * 2, recorte.height * 2), Image.LANCZOS)))
        m = re_cod.search(txt)
        if not m:
            perto = [p for p in cods_tsv if y0 - 20 < p['y'] < y1 and p['x'] < x_item]
            m = re_cod.search(norm(perto[0]['t'])) if perto else None
        code = m.group(1) if m else f'{i + 1:02d}'
        nome = limpar_nome(txt)
        if fix.get('semFotos'):
            cores.append(dict(code=code, nameJa=nome or code, image=None))
            continue
        # a foto começa depois da palavra "FRONT/BACK"; em algumas fichas fica dentro da coluna do nome
        tem_rotulo = any(norm(p['t']).upper() in ('FRONT', 'BACK') and y0 < p['y'] < y1 and x_item - 20 < p['x'] < x_item + 250 for p in pal)
        x_foto = x_esq + int((x_jan - x_esq) * fix['fotoDesde']) if fix.get('fotoDesde') else x_item + (80 if tem_rotulo else 10)
        foto = aparar(img.crop((x_foto, y0 + 22, x_jan - 30, y1 - 22)))
        arq = f'{len(cores) + 1:03d}.webp'
        foto.thumbnail((800, 800))
        foto.save(os.path.join(pasta_img, arq), 'WEBP', quality=82)
        cores.append(dict(code=code, nameJa=nome or code, image=f'/images/jigs/{FAB}/{slug}/{arq}'))
    return pesos, valores, cores


def main():
    pasta = sys.argv[1]
    filtro = sys.argv[2:]
    hoje = datetime.date.today().isoformat()
    for arq in sorted(os.listdir(pasta)):
        if not arq.endswith('.pdf'):
            continue
        slug = arq[:-4]
        if filtro and slug not in filtro:
            continue
        caminho = os.path.join(RAIZ, 'data/jigs', FAB, slug + '.json')
        if not os.path.exists(caminho):
            print('— sem cadastro:', slug); continue
        jig = json.load(open(caminho, encoding='utf8'))
        try:
            pesos, valores, cores = ler_pdf(os.path.join(pasta, arq), slug, CORRECOES.get('fichas', {}).get(slug, {}))
        except Exception as e:
            print(f'✗ {slug}: {e}'); continue
        # correções conferidas à mão (ferramentas/correcoes-uroco.json)
        for c in cores:
            c['code'] = re.sub(r'(\d)Q(?=[A-Z])', r'\1', c['code'])
            c['code'] = re.sub(r'GQ$', 'G', c['code'])
            c['code'] = re.sub(r'Q$', 'G', c['code'])
            for a, b in CORRECOES.get('trocas', {}).items():
                c['nameJa'] = c['nameJa'].replace(a, b)
        fix = CORRECOES.get('fichas', {}).get(slug, {})
        if fix.get('pesos'):
            pesos = fix['pesos']
        if fix.get('cores'):
            if len(fix['cores']) == len(cores):
                for c, (code, nome) in zip(cores, fix['cores']):
                    c['code'], c['nameJa'] = code, nome
            else:
                por_cod = {c['code']: c['image'] for c in cores}
                cores = [dict(code=code, nameJa=nome, image=por_cod.get(code)) for code, nome in fix['cores']]
        sizes = [dict(weightG=w, lengthMm=None, widthMm=None, priceJpy=valores[i] if len(valores) == len(pesos) else None)
                 for i, w in enumerate(pesos)]
        revisadas = {c.get('nameJa'): c for c in jig.get('colors', []) if c.get('nameReviewed')}
        jig.update(
            status='reviewed' if jig.get('status') == 'reviewed' else 'extracted',
            sizes=sizes or jig.get('sizes', []),
            colors=[dict(code=c['code'], nameJa=c['nameJa'], name=revisadas.get(c['nameJa'], {}).get('name', c['nameJa']),
                         nameReviewed=c['nameJa'] in revisadas, family=None, familyJa=None, isNew=False,
                         weightsG=pesos, jan=[], image=c['image'], sourceImage=None) for c in cores],
            images=dict(main=next((c['image'] for c in cores if c['image']), None), gallery=jig.get('images', {}).get('gallery', [])),
        )
        jig['links'] = {**jig.get('links', {}), 'orderSheetPdf': jig.get('links', {}).get('orderSheetPdf')}
        jig['source'] = {**jig.get('source', {}), 'reader': 'uroco-ficha-pdf', 'fetchedAt': hoje, 'reviewedAt': jig.get('source', {}).get('reviewedAt')}
        if jig.get('addedAt') is None:
            jig['addedAt'] = hoje
        with open(caminho, 'w', encoding='utf8') as f:
            json.dump(jig, f, ensure_ascii=False, indent=2)
            f.write('\n')
        print(f'✓ {slug:38} pesos {pesos} preços {valores} | {len(cores)} cores: ' + ', '.join(f"#{c['code']} {c['nameJa']}" for c in cores))


if __name__ == '__main__':
    main()
