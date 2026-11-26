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
categoria: queda                        # obrigatório: tecnica, equipamento, queda, material, micro-jig, testes ou video (filtro da lista)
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

## Fotos e vídeos (formato simples)

Nada de HTML. Escreva assim, cada item sozinho numa linha:

- **Foto com legenda:** `![descrição da foto](/images/aprenda/pasta/foto.jpg "Foto: fonte")`. O texto entre aspas vira a legenda (sempre com a fonte).
- **Galeria de miniaturas:** duas ou mais fotos, uma por linha, sem linha em branco entre elas.
- **Vídeo do YouTube:** `[Título do vídeo](https://youtu.be/CODIGO)`. O vídeo aparece na página, no tamanho certo.
- **Aviso de crédito ou tradução:** linha começando com `>`.

No painel `/admin/` o botão de imagem faz isso sozinho.

## Capa do artigo

Cada artigo pode ter uma capa 16:9. Coloque `public/images/aprenda/capas/<nome-do-artigo>.webp` (1600 × 900), a versão pequena `<nome>-sm.webp` (640 × 360, usada nos cartões) e `<nome>.jpg` (1200 × 675, usada ao compartilhar em redes). O texto alternativo e a legenda ficam em `src/artigos/capas.json`. Artigo sem arquivo de capa aparece sem imagem.

## Rascunhos

Textos ainda não aprovados ficam em `docs/artigos/pacote-v3/` (fora do site). Só entram em `src/artigos/` depois de revisados.

## Traduções em inglês

A tradução de um artigo fica em `src/artigos/en/glossario/<nome>.md` ou `src/artigos/en/guias/<nome>.md`, **com o mesmo nome de arquivo do original em português**. Ela vira a página `/en/aprenda/glossario/<nome>/` (ou `/en/aprenda/guias/<nome>/`), ligada ao original pelo botão PT/EN e pelo `hreflang`.

- Capa com texto escrito (rótulos, legendas no desenho): faça a versão em inglês em `public/images/aprenda/capas/en/<nome>.webp`, `-sm.webp` e `.jpg`, nos mesmos tamanhos; sem ela, a página em inglês usa a capa do português. Esquemas SVG do texto: versões em inglês em `public/images/aprenda/esquemas/en/`.
- Cabeçalho obrigatório: `titulo`, `resumo` e `revisado`. Opcionais: `termo`, `capaAlt` e `capaLegenda` (texto da capa em inglês) e `fontes` (para traduzir os rótulos). Categoria, ordem, jigs, marcas e relacionados vêm do original.
- Só ganha página em inglês o artigo traduzido. Nos "relacionados", aparecem só os que já têm tradução; a lista em inglês avisa quantos faltam e aponta para a lista em português.
- Links internos no texto em inglês: para outro artigo **já traduzido**, use `/en/aprenda/...`; para um ainda sem tradução, use o endereço em português (`/aprenda/...`). O build para e avisa se um link `/en/aprenda/...` apontar para tradução que não existe. Fichas de jig e de marca: `/en/jigs/...` e `/en/fabricantes/...`.
- O menu em inglês tira o "(PT)" do Glossário e dos Guias assim que houver ao menos uma tradução. As aulas em vídeo (`/aprenda/`) continuam só em português.
