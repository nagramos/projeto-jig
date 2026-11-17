# Artigos da seção Aprenda (glossário e guias)

Cada artigo é um arquivo `.md` nesta pasta. O site cria a página sozinho. Os arquivos ficam em:

- `glossario/<termo>.md` → página `/aprenda/glossario/<termo>/` (um termo por página)
- `guias/<tema>.md` → página `/aprenda/guias/<tema>/` (artigo longo)

O nome do arquivo (sem `.md`) é o endereço da página. Use minúsculas, sem acento, com hífen.

## Cabeçalho (entre `---`, no topo do arquivo)

```yaml
---
titulo: "Centro de gravidade"          # obrigatório
termo: "号 (gō)"                        # opcional: termo original, aparece abaixo do título
resumo: "Duas frases que definem o termo."   # obrigatório; vira a abertura e a descrição do Google
revisado: 2026-11-17                    # obrigatório: data da última revisão
ordem: 1                                # só nos guias: posição na lista
jigs:                                   # opcional: jigs citados (fabricante/modelo, como no endereço do site)
  - megabass/metal-x-wavingrider
marcas:                                 # opcional: marcas citadas (id da marca)
  - megabass
relacionados:                           # opcional: outros artigos (nome do arquivo, sem .md)
  - tipos-de-queda
fontes:                                 # só links
  - rotulo: "Megabass: METAL-X Wavingrider"
    url: "https://megabass.co.jp/site/products/metal-x-wavingrider/"
---
```

Se faltar um campo obrigatório, ou se um jig ou uma marca não existir no catálogo, o site **para o build e avisa qual artigo e qual campo**. Artigos listados em `relacionados` que ainda não existem são ignorados até serem criados.

## Corpo do texto

Markdown comum: `## Título de seção`, listas com `-`, **negrito**, links `[texto](endereço)` e imagens `![descrição](/images/arquivo.png)`.

## Regras de redação

- Texto próprio, com a fonte citada. Não copiar trechos de blogs ou portais.
- Nada inventado: onde faltar dado, escreva "não verificado". Texto de fabricante entra como "segundo o fabricante".
- Desenho de trajetória é esquema ilustrativo, nunca medição de um modelo.
- Ligar a jigs e marcas só quando houver evidência técnica na fonte.
- Fotos: sempre com link da fonte na legenda.

## Vídeos do YouTube

Dentro do texto, use o bloco abaixo (troque o código do vídeo). Ele mantém a proporção 16:9 e carrega sob demanda:

```html
<div class="art-video"><iframe src="https://www.youtube-nocookie.com/embed/CODIGO" title="Título do vídeo" loading="lazy" allowfullscreen></iframe></div>
```

## Rascunhos

Textos ainda não aprovados ficam em `docs/artigos/pacote-v3/` (fora do site). Só entram em `src/artigos/` depois de revisados.
