#!/usr/bin/env python3
"""Lê os jigs da Seafloor Control, cujo site mostra tudo em imagens.

    python3 ferramentas/ler-seafloor.py <pasta-com-os-html> [modelo ...]

Para cada modelo, a página usa imagens em /wp-content/themes/sfc2022/img/item/<pasta>/:
  area1-wt.png   pesos e preços ("130g ¥2,350") e os pesos de cada cor ("130g~300g/02・03")
  colorN.png     foto da cor N
  colorpopN.png  foto ampliada com o nome embaixo ("01.シルバーグローベリー")
O script baixa essas imagens, lê os textos com OCR (tesseract, japonês), salva as fotos em
public/images/jigs/seafloor-control/<modelo>/ e grava data/jigs/seafloor-control/<modelo>.json.
Nomes lidos por OCR ficam com nameReviewed = false para conferir.
Precisa de: tesseract-ocr + tesseract-ocr-jpn, Pillow; acesso a seafloor-control.com.
"""
import io, json, os, re, subprocess, sys, tempfile, datetime, unicodedata, urllib.request
from PIL import Image

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
FAB = 'seafloor-control'
BASE = 'https://seafloor-control.com'
CORR = os.path.join(RAIZ, 'ferramentas/correcoes-seafloor.json')
CORRECOES = json.load(open(CORR, encoding='utf8')) if os.path.exists(CORR) else {}
UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36'}


def baixar(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
        return r.read()


def imagem(url):
    im = Image.open(io.BytesIO(baixar(url)))
    if im.mode in ('P', 'LA', 'RGBA'):
        im = im.convert('RGBA')
        fundo = Image.new('RGB', im.size, 'white')
        fundo.paste(im, mask=im.split()[-1])
        return fundo
    return im.convert('RGB')


def ocr(im, psm='6', escala=3, lang='jpn'):
    im = im.resize((im.width * escala, im.height * escala), Image.LANCZOS)
    with tempfile.NamedTemporaryFile(suffix='.png') as f:
        im.save(f.name)
        txt = subprocess.run(['tesseract', f.name, '-', '-l', lang, '--psm', psm], capture_output=True, text=True).stdout
    return unicodedata.normalize('NFKC', txt)


def ler_modelo(html, slug):
    pastas = re.findall(r'/img/item/([^/"\s)]+)/color(?:pop)?\d+\.(?:png|jpg)', html)
    if not pastas:
        raise ValueError('imagens de cor não encontradas')
    pasta = max(set(pastas), key=pastas.count)
    base = f'{BASE}/wp-content/themes/sfc2022/img/item/{pasta}/'
    nums = sorted({int(n) for n in re.findall(rf'/img/item/{re.escape(pasta)}/colorpop(\d+)\.', html)} |
                  {int(n) for n in re.findall(rf'/img/item/{re.escape(pasta)}/color(\d+)\.', html)})
    ext = (re.search(rf'/img/item/{re.escape(pasta)}/color\d+\.(png|jpg)', html) or [None, 'png'])[1]

    # pesos e preços
    # imagens com a ficha de pesos: "*wt*" ou, se não houver, as de texto da área 1 (sem as versões "_sp")
    wt = sorted(set(re.findall(rf'/img/item/{re.escape(pasta)}/([\w-]*wt[\w-]*)\.(?:png|jpg)', html)))
    if not wt:
        wt = sorted(n for n in set(re.findall(rf'/img/item/{re.escape(pasta)}/((?:area\d|spec|weight|text)[\w-]*)\.(?:png|jpg)', html))
                    if not n.endswith('_sp') and 'img' not in n and 'bg' not in n)
    txt_wt = ''
    for nome in sorted(wt):
        for e in ('png', 'jpg'):
            if f'{nome}.{e}' in html:
                try:
                    txt_wt += ocr(imagem(base + f'{nome}.{e}')) + '\n'
                except Exception:
                    pass
    txt_wt = re.sub(r'(?<=\d)[oO](?=\s*g)', '0', txt_wt)   # "45og" -> "450g"
    precos = {}
    for m in re.finditer(r'(\d{2,4})\s*g\s*[¥￥Y\\]?\s*(\d{1,2}[,.]?\d{3})(?!\d)', txt_wt):
        precos.setdefault(int(m.group(1)), int(re.sub(r'\D', '', m.group(2))))
    pesos_txt = sorted({int(w) for w in re.findall(r'(\d{2,4})\s*g', txt_wt) if 5 <= int(w) <= 1500})
    pesos = sorted(precos) or pesos_txt
    # pesos de cada cor: "全ウェイト/01" ou "130g~300g/02・03・04"
    faixa_cor = {}
    for m in re.finditer(r'(全ウ[ェエ]イト|(\d+)\s*g\s*[~〜～\-ー]\s*(\d+)\s*g)\s*[/／]\s*([\d・,、\s]+)', txt_wt):
        ws = pesos if m.group(1).startswith('全') else [w for w in pesos if int(m.group(2)) <= w <= int(m.group(3))]
        for n in re.findall(r'\d+', m.group(4)):
            faixa_cor[int(n)] = ws

    pasta_img = os.path.join(RAIZ, 'public/images/jigs', FAB, slug)
    os.makedirs(pasta_img, exist_ok=True)
    cores = []
    for n in nums:
        nome = ''
        titulo = re.search(rf'title="([^"]*)"\s+href="[^"]*/{re.escape(pasta)}/colorpop{n}\.', html)
        try:
            pop = imagem(base + f'colorpop{n}.png')
            rodape = pop.crop((0, int(pop.height * 0.78), pop.width, pop.height))
            nome = titulo.group(1) if titulo and titulo.group(1).strip() else ocr(rodape, '7').strip()
        except Exception:
            pop = None
        try:
            foto = imagem(base + f'color{n}.{ext}')
        except Exception:
            foto = pop.crop((0, 0, pop.width, int(pop.height * 0.78))) if pop else None
        m = re.match(r'^\s*(\d{1,3})\s*[.．,、]?\s*(.*)$', nome)
        code = f'{n:02d}'
        nome = (m.group(2) if m else nome).replace(' ', '').strip('.・')
        img = None
        if foto:
            arq = f'{len(cores) + 1:03d}.webp'
            foto.thumbnail((800, 800))
            foto.save(os.path.join(pasta_img, arq), 'WEBP', quality=82)
            img = f'/images/jigs/{FAB}/{slug}/{arq}'
        cores.append(dict(code=code, nameJa=nome or f'カラー{code}', weightsG=faixa_cor.get(n, pesos), image=img))

    sizes = [dict(weightG=w, lengthMm=None, widthMm=None, priceJpy=precos.get(w)) for w in pesos]
    desc = ''
    for nome in ('area1.png', 'area1-content1.png'):
        if not desc and f'/img/item/{pasta}/{nome}' in html:
            try:
                desc = re.sub(r'\s+', '', ocr(imagem(base + nome), '6', 2))
            except Exception:
                pass
    return sizes, cores, desc


def main():
    pasta_html = sys.argv[1]
    filtro = sys.argv[2:]
    hoje = datetime.date.today().isoformat()
    for arq in sorted(os.listdir(pasta_html)):
        slug = arq[:-5]
        if not arq.endswith('.html') or (filtro and slug not in filtro):
            continue
        caminho = os.path.join(RAIZ, 'data/jigs', FAB, slug + '.json')
        jig = json.load(open(caminho, encoding='utf8'))
        html = open(os.path.join(pasta_html, arq), encoding='utf8', errors='replace').read()
        try:
            sizes, cores, desc = ler_modelo(html, slug)
        except Exception as e:
            print(f'✗ {slug}: {e}'); continue
        fix = CORRECOES.get(slug, {})
        for c in cores:
            if c['code'] in fix.get('nomes', {}):
                c['nameJa'] = fix['nomes'][c['code']]
            if c['code'] in fix.get('pesosCor', {}):
                c['weightsG'] = fix['pesosCor'][c['code']]
        for sz in sizes:
            if str(sz['weightG']) in fix.get('precos', {}):
                sz['priceJpy'] = fix['precos'][str(sz['weightG'])]
        # sem ficha de pesos na página: usa os pesos que vieram da planilha
        if not sizes:
            sizes = jig.get('sizes', [])
            for c in cores:
                c['weightsG'] = c['weightsG'] or [sz['weightG'] for sz in sizes]
        jig.update(
            status='reviewed' if jig.get('status') == 'reviewed' else 'extracted',
            sizes=sizes or jig.get('sizes', []),
            colors=[dict(code=c['code'], nameJa=c['nameJa'], name=c['nameJa'], nameReviewed=False, family=None, familyJa=None,
                         isNew=False, weightsG=c['weightsG'], jan=[], image=c['image'], sourceImage=None) for c in cores],
            images=dict(main=next((c['image'] for c in cores if c['image']), None), gallery=jig.get('images', {}).get('gallery', [])),
            description={'ja': desc, 'pt': (jig.get('description') or {}).get('pt', '')},
        )
        jig['source'] = {**jig.get('source', {}), 'reader': 'seafloor-imagens', 'fetchedAt': hoje}
        with open(caminho, 'w', encoding='utf8') as f:
            json.dump(jig, f, ensure_ascii=False, indent=2)
            f.write('\n')
        print(f"✓ {slug:22} pesos {[s['weightG'] for s in sizes]} preços {[s['priceJpy'] for s in sizes]} | {len(cores)} cores: " +
              ', '.join(f"#{c['code']} {c['nameJa']}({len(c['weightsG'])})" for c in cores))


if __name__ == '__main__':
    main()
