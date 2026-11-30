# Como um jig entra no Jigpedia (guia para o Antigravity)

Leia este arquivo inteiro antes de pesquisar. Ele diz o que o catálogo aceita, em que formato entregar e quem faz o quê. O prompt da tarefa está em `docs/antigravity/PROMPT-MARCAS-NOVAS.md`.

## 1. Divisão do trabalho (importante)

| Etapa | Quem faz | Onde |
|---|---|---|
| Pesquisar marcas e modelos novos, abrir as páginas oficiais, juntar dados e URLs de foto | **Antigravity** | internet |
| Entregar o resultado em JSON + relatório | **Antigravity** | `docs/retornos-antigravity/` numa branch própria |
| Conferir amostras, baixar fotos, converter, enviar ao R2, gravar `data/`, build, PR | **Claude Code** | sessão do Claude, depois da aprovação do Nik |
| Aprovar e fazer merge | **Nik (dono)** | GitHub |

O Antigravity **não** grava em `data/`, `public/`, `src/` nem `ferramentas/`, **não** roda importadores e **não** faz merge. Motivos: as fotos novas vão para o bucket R2 (`https://fotos.jigpedia.com`), que resolve o limite de 20.000 arquivos do Cloudflare, mas o envio usa um token que **não está no GitHub**: ele fica no ambiente do Claude e é injetado pelo proxy da sessão (`ferramentas/lib/r2.js`). Fora desse ambiente o envio falha e `gravarModelo` grava a ficha **sem foto** (e com `FOTOS_LOCAL=1` as fotos iriam para `public/`, voltando a contar no limite). Além disso, um JSON quebrado em `data/` já derrubou o `main` uma vez.

## 2. Regras do catálogo (decididas pelo dono, não reabrir)

**Entra:**
- Metal jig, micro jig, jig de tungstênio, vibração metálica (metal vibe) e blade (lâmina metálica).
- Peso até **60 g** para famílias novas. Se o modelo tem pesos acima de 60 g, liste todos, mas marque `acima60: true`; o dono decide.
- A marca precisa de presença própria verificável: site oficial, **ou** loja oficial em marketplace (Shopee, Tokopedia, Lazada, Mercado Livre, Rakuten, BASE, Amazon da marca), **ou** Instagram da marca. Sem nada disso, vale a loja que vende os jigs dela (diga qual).
- Obrigatório por modelo: **foto oficial** (da marca ou da loja), **link da página de onde vieram os dados**. Sem foto, o modelo não entra.
- Obrigatório por marca: **logo** (URL do arquivo). Se não houver, escreva `"logo": null` e avise no relatório.

**Não entra:** colher (spoon), plug, minnow, jig minnow, sinking pencil, soft/vinil, tairaba, tenya, inchiku, kabura, egi (iscas de lula), jig head com soft, híbridos, sabiki, anzóis, varas, distribuidoras que só revendem outras marcas.

**Ética de acesso:** nunca contornar captcha, login, 403, 429 ou 503. Se o site bloquear, registre em `bloqueados` com a URL e o erro, e siga.

**Não inventar:** cada número (peso, comprimento, preço) e cada nome de cor tem que estar na página citada. Faltou? Use `null` e diga "não verificado". Nunca deduza comprimento de foto nem copie dados de outra marca.

## 3. Formato de entrega (JSON)

Arquivo: `docs/retornos-antigravity/marcas-AAAA-MM-DD.json` (UTF-8, JSON válido, sem comentários).

```json
{
  "rodada": "2026-12-01",
  "foco": "Coreia do Sul e Taiwan",
  "fonteDaLista": "data/manufacturers/ lido em 2026-12-01 (268 marcas)",
  "marcas": [
    {
      "id": "exemplo-lures",
      "name": "Exemplo Lures",
      "nameLocal": "예시 루어",
      "country": "KR",
      "manufacturingCountry": "KR",
      "headquarters": "Busan",
      "presenca": { "tipo": "site", "url": "https://exemplo.co.kr/" },
      "instagram": "https://www.instagram.com/exemplolures/",
      "logo": "https://exemplo.co.kr/img/logo.png",
      "resumoFonte": "Frase da página 'sobre' da marca, copiada no idioma original.",
      "modelos": [
        {
          "slug": "sardina-jig",
          "name": "Sardina Jig",
          "nameLocal": "사르디나 지그",
          "tipo": "metal-jig",
          "url": "https://exemplo.co.kr/product/sardina-jig",
          "urlsExtras": [],
          "acima60": false,
          "discontinued": false,
          "sizes": [
            { "weightG": 20, "lengthMm": 62, "preco": 8000, "moeda": "KRW" },
            { "weightG": 40, "lengthMm": 78, "preco": null, "moeda": null }
          ],
          "colors": [
            { "code": "01", "nameLocal": "블루 핑크", "name": "Blue Pink", "weightsG": [20, 40], "image": "https://exemplo.co.kr/img/sardina_01.jpg", "imageAbre": true },
            { "code": "02", "nameLocal": "글로우", "name": "Glow", "weightsG": [], "image": null, "imageAbre": false }
          ],
          "galeria": ["https://exemplo.co.kr/img/sardina_main.jpg"],
          "descricaoOriginal": "Texto oficial da página, copiado sem traduzir.",
          "videosYoutube": ["dQw4w9WgXcQ"],
          "observacoes": "Comprimento de 40 g lido na tabela da página; 20 g não informado."
        }
      ]
    }
  ],
  "descartadas": [
    { "marca": "Fulano Tackle", "url": "https://...", "motivo": "só vende colheres e plugs" }
  ],
  "bloqueados": [
    { "marca": "Beltrano", "url": "https://...", "erro": "403", "data": "2026-12-01" }
  ],
  "jaNoCatalogo": [
    { "marca": "Jackall", "id": "jackall", "observacao": "aparece na busca, já cadastrada" }
  ]
}
```

Regras dos campos:
- `id` e `slug`: minúsculas, sem acento, palavras separadas por hífen (`major-craft`, `jigpara-short`). Confira que o `id` **não existe** em `data/manufacturers/`.
- `country` e `manufacturingCountry`: código ISO de 2 letras (`JP`, `KR`, `TW`, `BR`, `US`...). `manufacturingCountry` só se a marca declarar onde fabrica; senão `null`.
- `presenca.tipo`: `site`, `marketplace`, `instagram` ou `loja-revendedora`.
- `tipo` do modelo: `metal-jig`, `micro-jig`, `tungstenio`, `vibracao-metalica` ou `blade`.
- `sizes`: um item por peso; `lengthMm` em milímetros (converta cm × 10 e polegadas × 25,4, e diga no campo `observacoes`); preço na moeda da página, sem converter.
- `colors[].image`: **URL direta do arquivo de imagem** (termina em .jpg/.png/.webp ou é o endereço que o navegador mostra ao abrir a imagem). Teste se abre e preencha `imageAbre`. Atenção: algumas lojas mostram o mesmo corpo em todos os pesos; avise em `observacoes`.
- `colors[].weightsG`: vazio quando a cor existe em todos os pesos.
- `descricaoOriginal`: texto oficial **no idioma original**, sem resumir e sem traduzir. Não escreva texto seu aqui.
- `videosYoutube`: só o ID do vídeo, e só vídeo **oficial do modelo** (canal da marca ou da loja oficial); vídeo genérico da marca não entra.

## 4. O que acontece depois (feito pelo Claude Code, para o Antigravity entender)

1. O Claude lê o JSON, valida o formato e confere por amostra 3 afirmações contra as páginas oficiais.
2. Escreve um importador `ferramentas/novos/<marca>.js` que chama `gravarFabricante` e `gravarModelo` de `ferramentas/novos/montar.js`. É isso que baixa cada `image`, converte para WebP de 800 px e envia ao R2; os dados vão para `data/manufacturers/<id>.json` e `data/jigs/<id>/<slug>.json`.
3. Busca o logo (`public/images/manufacturers/<id>/logo.png`), roda validação dos JSON, `node ferramentas/validar-vertical.js`, `node ferramentas/auditar-seo.js`, build e conta arquivos (`find dist -type f | wc -l` < 20.000).
4. Abre um PR por marca; o Nik aprova o merge; o Cloudflare publica.

Por isso o JSON precisa trazer **URL de foto que abre**, **página oficial por modelo** e **nada inventado**: são as três coisas que barram uma importação.

## 5. Como entregar no GitHub

1. Criar a branch `antigravity/marcas-AAAA-MM-DD` a partir da `main`.
2. Adicionar só os dois arquivos em `docs/retornos-antigravity/` (o `.json` e o `.md` do relatório).
3. Commit com a mensagem `Pesquisa de marcas novas (Antigravity) AAAA-MM-DD`.
4. Abrir um Pull Request para a `main` com o resumo do relatório. **Não fazer merge.**
