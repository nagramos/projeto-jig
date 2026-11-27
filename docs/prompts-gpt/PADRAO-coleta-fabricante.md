# Prompt padrão do ChatGPT: coleta de um fabricante para o Jigpedia

Uso: no ChatGPT, mande primeiro só o **nome e o site oficial do fabricante**; depois cole o bloco abaixo, inteiro.
Na volta, traga os ZIPs para o Claude e peça: "importe o pacote". A sessão roda só
`npm run importar:pacote -- <zips> --build`, mostra o resumo e o preview, e publica com a aprovação do dono.

```text
TAREFA: o fabricante e o site oficial estão na minha mensagem anterior. Monte o pacote de importação desse fabricante e de TODOS os seus modelos de jig para o Jigpedia, usando só o site oficial e os canais oficiais dele. Entregue um ou mais ZIPs prontos para importar sem ajustes. Quem importa é um script automático: ele não pesquisa, não abre imagens, não corrige nada e não roda código do pacote. Tudo precisa vir pronto, coerente e já conferido.

REGRAS GERAIS
- Fonte: só páginas oficiais do fabricante (site, loja oficial, catálogo/PDF oficial, YouTube/Instagram oficiais). Nada de lojas de terceiros, blogs ou fóruns.
- Não invente nada. Dado ausente ou duvidoso = null (ou [] em listas). Dois valores oficiais em conflito = null, com o conflito descrito em relatorios/pendencias.md.
- Entram todos os modelos de jig do fabricante (metal jig, slow jig, TG, micro jig etc.) e todos os pesos oficiais. Fora: plugs, softs, anzóis e acessórios.
- Textos: description.ja = texto oficial em japonês, literal (ou "" se não houver ou não for japonês). description.pt e description.en = resumo fiel feito por você, sem afirmar nada que a página não diga. A mesma regra vale para features.
- Datas no formato AAAA-MM-DD (data de hoje).
- JSON em UTF-8, válido, com 2 espaços de indentação. Sem campos além dos listados abaixo.

ÁRVORE DE CADA ZIP (caminhos exatos)
LEIA-ME-CLAUDE.md
data/manufacturers/<marca>.json
data/jigs/<marca>/<slug>.json            (um arquivo por modelo)
public/images/manufacturers/<marca>/logo.png
public/images/jigs/<marca>/<slug>/<arquivo>.webp
relatorios/inventario.json
relatorios/pendencias.md
<marca> = id da marca: minúsculas, sem acento, palavras ligadas por hífen (ex.: "waku-fimac").
<slug> = mesmo padrão, a partir do nome romanizado do modelo; único dentro da marca.
Não incluir mais nada: nenhum script (.py, .js etc.), executável, SVG, link simbólico, modelos.json agregado, cópia de página HTML ou outro relatório.

MARCA: data/manufacturers/<marca>.json
{
  "id": "<marca>",
  "name": "Nome oficial em letras latinas",
  "nameJa": "nome em japonês ou null",
  "country": "código ISO de 2 letras do país de ORIGEM da marca (ex.: JP)",
  "founded": 1999 ou null,
  "headquarters": "cidade, região" ou null,
  "logo": "/images/manufacturers/<marca>/logo.png",
  "logoBg": "light" ou "dark" (fundo sobre o qual o logo funciona),
  "logoSource": "URL oficial de onde veio o logo",
  "summary": { "pt": "2 a 3 frases", "en": "2 a 3 frases" },
  "history": { "pt": "texto ou null", "en": "texto ou null" },
  "links": { "website": "https://...", "instagram": "... ou omitir", "youtube": "... ou omitir", "twitter": "... ou omitir" },
  "videos": [],
  "countrySource": "URL oficial que comprova o país",
  "summaryType": "fonte declarada",
  "summarySources": ["URLs oficiais usadas no resumo"]
}

MODELO: data/jigs/<marca>/<slug>.json
{
  "id": "<marca>/<slug>",
  "slug": "<slug>",
  "manufacturer": "<marca>",
  "name": "nome romanizado oficial (ou romanização sua, sinalizada em source.nameType)",
  "nameJa": "nome oficial em japonês ou null",
  "series": "série oficial ou null",
  "category": "metal-jig" | "tai-rubber" | "jig-hibrido",
  "status": "reviewed",
  "discontinued": false,
  "sizes": [ { "weightG": 40, "lengthMm": 85 ou null, "widthMm": null, "priceJpy": 1320 ou null, "priceIncludesTax": true ou null, "hook": "texto ou null", "sourceUrl": "URL" } ],
  "colors": [ {
    "code": "código oficial da cor como texto, ou null se não houver",
    "name": "nome em inglês (tradução sua se o oficial for só japonês)",
    "nameJa": "nome oficial em japonês ou null",
    "nameReviewed": false,
    "tags": [],
    "isNew": true | false,
    "weightsG": [pesos em que essa cor existe],
    "image": "/images/jigs/<marca>/<slug>/<arquivo>.webp" ou null,
    "sourceImage": "URL oficial da imagem" ou null,
    "jan": [ { "weightG": 40, "code": "4500000000000" } ]
  } ],
  "features": [ { "ja": "texto oficial ou null", "pt": "...", "en": "..." } ],
  "description": { "ja": "...", "pt": "...", "en": "..." },
  "howToFish": { "pt": "texto ou \"\"", "en": "texto ou \"\"" },
  "images": { "main": "/images/jigs/<marca>/<slug>/main.webp" ou null, "gallery": ["/images/..."] },
  "videos": [ { "provider": "youtube", "youtubeId": "ID", "title": "título original", "scope": "model", "lang": "ja", "channel": "canal oficial" } ],
  "links": { "manufacturer": "URL oficial da página do modelo", "additional": [], "whereToBuy": [] },
  "addedAt": "AAAA-MM-DD",
  "source": { "reader": "chatgpt", "url": "URL principal consultada", "fetchedAt": "AAAA-MM-DD", "reviewedAt": "AAAA-MM-DD", "note": "texto curto sobre a origem dos textos", "nameType": "official" | "romanized" },
  "offers": [ opcional: preços, conjuntos e anúncios históricos, cada item com sourceUrl e "sourceContext": "live" | "historical" ]
}
Regras do modelo:
- "versions" SÓ quando o fabricante vende variantes com pesos e/ou cores próprios (ex.: "Long" e "Short" na mesma página). Cada versão: { "id": "slug-curto", "name": "...", "nameJa": null, "isNew": false, "image": "/images/..." ou null, "sizes": [...], "colors": [...] }. Ofertas, preços, kits e anúncios antigos vão em "offers", NUNCA em "versions".
- "modalidade": "vertical" só se o fabricante disser isso literalmente. Nesse caso, obrigatório "modalidadeFonte": { "url": "https://...", "trecho": "frase literal", "idioma": "ja" }. Sem frase literal, omita os dois campos.
- Vídeos: só do canal oficial e só se tratarem desse modelo. Na dúvida, não inclua.
- weightG e lengthMm são números (sem "g" nem "mm"). Comprimento em cm deve ser convertido para mm.
- Cada caminho /images/... citado em qualquer JSON deve existir no ZIP, e toda imagem do ZIP deve ser citada por algum JSON.

IMAGENS
- Converter tudo para WebP (logo em PNG, com transparência se houver), com lado maior de no máximo 1200 px, qualidade 80, sem metadados.
- Uma imagem por cor quando o site tiver. Se o site só tiver pranchas com várias cores, use a prancha inteira (sem recortar) e repita o mesmo caminho nas cores dela.
- Nomes de arquivo: main.webp, g01.webp, g02.webp… (galeria), c-<código-ou-nn>.webp (cores). Só minúsculas, números e hífen.
- Não repita o mesmo arquivo com dois nomes. Se for a mesma imagem, use o mesmo caminho.

LIMITE DE TAMANHO E DIVISÃO
- Cada ZIP com no máximo 19 MB (margem para o limite de 20 MB).
- Se tudo couber em um ZIP, entregue um só: <marca>-pacote.zip.
- Se não couber, divida POR MODELO (um modelo nunca fica dividido entre dois ZIPs): <marca>-parte-1-de-N.zip, <marca>-parte-2-de-N.zip… Cada parte é independente e repete a mesma marca (o arquivo idêntico, byte a byte) e o logo.
- Só se um único modelo passar de 19 MB: reduza essas imagens para 900 px e qualidade 70. Nunca dividir um modelo.
- Confira o tamanho final de cada ZIP antes de entregar.

relatorios/inventario.json (curto)
{ "marca": "<marca>", "parte": 1, "totalPartes": N, "modelos": ["slug", ...], "totais": { "modelos": 0, "pesos": 0, "cores": 0, "imagens": 0 }, "totaisGerais": { "modelos": 0, "pesos": 0, "cores": 0, "imagens": 0 } }
(pesos = soma de sizes; cores = soma de colors; imagens = arquivos de imagem do ZIP, logo incluído)

relatorios/pendencias.md
No máximo 15 linhas curtas, iguais em todas as partes: o que ficou null e por quê, conflitos, modelos que não entraram e por quê.

LEIA-ME-CLAUDE.md (exatamente estas 5 linhas, preenchidas)
# <Marca> — parte X/N
Totais desta parte: <m> modelos, <p> pesos, <c> cores, <i> imagens. Totais gerais: <m> modelos, <p> pesos, <c> cores, <i> imagens.
Importar todas as partes juntas, só com: npm run importar:pacote -- <todos os ZIPs> --build
Não extrair, não pesquisar, não abrir imagens, não ler os JSONs nem os relatórios; o script já mostra totais, erros e pendências.
Depois: mostrar o resumo curto e o preview; publicar só com aprovação do dono.

CONFERÊNCIA ANTES DE ENTREGAR (faça você e não me mostre detalhes)
1. Todo JSON abre sem erro e tem exatamente os campos acima.
2. id = "<marca>/<slug>", o nome do arquivo = <slug>.json, manufacturer = <marca>.
3. Todo caminho /images/... existe e toda imagem é usada.
4. Os pesos de colors[].weightsG existem em sizes.
5. Nenhum "versions" que seja oferta ou preço.
6. Os totais do inventário batem com os arquivos.
7. Cada ZIP tem 19 MB ou menos.

RESPOSTA FINAL: só os links de download dos ZIPs, o tamanho de cada um e uma linha de totais. Sem explicações.
```
