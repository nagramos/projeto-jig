# Lê os PDFs oficiais de JAN da Major Craft (um por modelo, linkado em "JAN" na página do produto) e grava
# ferramentas/brutos/major-craft/jan.json: { slug: { "<peso>": { "<código da cor>": "<JAN de 13 dígitos>" } } }
# Os PDFs variam de formato (JAN inteiro, "4560350 785683" ou só os 6 últimos dígitos com o prefixo no cabeçalho); o peso é o da
# palavra "NNg" mais próxima acima da linha, na mesma coluna. Um modelo com resultado suspeito (mesma cor e peso com dois JAN, ou
# linha sem peso) NÃO entra: melhor sem JAN do que com JAN errado.
# Uso: python3 -I ferramentas/novos/major-craft-jan.py <pasta_com_pdfs> <slug> ...   (os PDFs são baixados antes, por curl, como <slug>.pdf)
import json, re, sys, os, unicodedata, pdfplumber
pdfdir = sys.argv[1]
nk = lambda s: unicodedata.normalize('NFKC', s)
saida, avisos = {}, {}
for slug in sys.argv[2:]:
    dest = os.path.join(pdfdir, slug + '.pdf')
    if not os.path.exists(dest): continue
    res, ruim, n_ent = {}, [], 0
    with pdfplumber.open(dest) as pdf:
        for page in pdf.pages:
            palavras = []
            for w in page.extract_words():
                t = nk(w['text']); m = re.match(r'^(\d{13})(#.*)$', t)
                if m: palavras += [{**w, 'text': m.group(1)}, {**w, 'text': m.group(2), 'x0': w['x0'] + 28}]
                else: palavras.append({**w, 'text': t})
            pesos = [w for w in palavras if re.match(r'^\d+(?:\.\d+)?g$', w['text'])]
            cores = [w for w in palavras if re.match(r'^#\d+', w['text'])]
            for c in cores:
                cod = re.match(r'^#(\d+)', c['text']).group(1).lstrip('0') or '0'
                linha = sorted([w for w in palavras if abs(w['top'] - c['top']) < 2.5 and w['x1'] <= c['x0'] + 3 and w['x0'] >= c['x0'] - 125 and re.match(r'^\d+$', w['text'])], key=lambda w: w['x0'])
                dig = ''.join(w['text'] for w in linha)
                if len(dig) == 13: jan = dig
                elif len(dig) == 6:
                    acima = [w for w in palavras if w['top'] < c['top'] and c['x0'] - 140 <= w['x0'] <= c['x0'] + 40 and re.match(r'^\(?\d{7}\)?$', w['text'])]
                    if not acima: ruim.append(f'#{cod} sem prefixo'); continue
                    jan = re.sub(r'\D', '', max(acima, key=lambda w: w['top'])['text']) + dig
                else: ruim.append(f'#{cod} dígitos={dig}'); continue
                if len(jan) != 13: ruim.append(f'#{cod} jan={jan}'); continue
                n_ent += 1
                pc = [p for p in pesos if p['top'] < c['top'] + 1 and c['x0'] - 150 <= p['x0'] <= c['x0'] + 60]
                if not pc: ruim.append(f'#{cod} sem peso'); continue
                p = max(pc, key=lambda p: (p['top'], -abs(p['x0'] - c['x0'])))
                peso = f"{float(p['text'][:-1]):g}"
                d = res.setdefault(peso, {})
                if cod in d and d[cod] != jan: ruim.append(f'colisão {peso}g #{cod}')
                d.setdefault(cod, jan)
    if ruim: avisos[slug] = ruim[:4]; print('DESCARTADO', slug, n_ent, 'entradas;', ruim[:3]); continue
    saida[slug] = res; print('ok', slug, {p: len(v) for p, v in res.items()})
json.dump(saida, open('ferramentas/brutos/major-craft/jan.json', 'w'), ensure_ascii=False, indent=1)
