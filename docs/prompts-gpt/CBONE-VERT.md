Prompt CBONE-VERT: CB ONE, completar o cadastro para o projeto de pesca vertical

Para rodar no ChatGPT com navegação e nível alto, em conversa nova. O retorno vem em JSON; a sessão do Claude valida e importa.

```text
Você vai conferir e completar o cadastro de CB ONE (https://www.cbone.co.jp/) no Jigpedia, uma enciclopédia de jigs metálicos. Quatro tarefas, tudo em um único JSON.

Verificação extra: o endereço oficial correto do catálogo é cb-one.co.jp (o cadastro tem outro); informe a URL oficial de cada modelo.

TAREFA A, catálogo completo. Abra o site oficial e liste TODOS os modelos de jig metálico da marca, incluindo os descontinuados e os que estão só no arquivo do site. Para cada um: "nome", "pagina_oficial", "situacao" ("vigente", "descontinuado" ou "não verificado"). Depois compare com a lista que o Jigpedia já tem (abaixo) e devolva: "faltam_no_jigpedia" (existem no site oficial e não estão na lista, com nome e página) e "sem_pagina_oficial" (estão na lista e você não achou página oficial).

TAREFA B, modalidade segundo o fabricante. Para cada modelo da lista, diga se o PRÓPRIO FABRICANTE o classifica como pesca vertical, slow jig, slow pitch jig ou equivalente. Se sim: "modalidade_oficial" = "vertical" e "trecho" = o texto oficial literal em japonês (ou no idioma da página) que mostra isso, com "url". Se o fabricante não o classifica assim, escreva "sem classificação oficial". Não deduza pelo formato, peso ou aparência do jig.

TAREFA C, comprimentos. Para cada peso de cada modelo da lista, o comprimento em milímetros que consta na página ou no catálogo oficial, com a URL (e número da página do PDF, se for catálogo). Diga se o comprimento inclui o olhal/anel ou o assist hook, quando a página disser. Peso ou comprimento que a página não traz: "não verificado".

TAREFA D, vídeos oficiais. Para cada modelo, os vídeos do PRODUTO publicados pelo próprio fabricante ou no canal oficial dele (qualquer uso: terra, barco, slow pitch), com "id_youtube" (11 caracteres), "titulo" e "url". Sem vídeo oficial: lista vazia. Não inclua vídeo de terceiros.

Regras gerais: use só o site oficial do fabricante, catálogos oficiais em PDF e o canal oficial dele; não use lojas, blogs, resenhas ou relatos. Não invente nem deduza. Quando um dado não existir ou você não conseguir confirmar, escreva "não verificado". Quando a página não existir, "página não encontrada". Cada dado traz o endereço (URL) onde você o viu. Devolva UM bloco JSON, sem texto fora dele, e no fim uma linha dizendo o que você NÃO conseguiu cobrir.

Formato: {"marca":"cb-one","catalogo":[...],"faltam_no_jigpedia":[...],"sem_pagina_oficial":[...],"modelos":[{"slug":"","modalidade_oficial":"","trecho":"","url_modalidade":"","comprimentos":[{"peso_g":0,"comprimento_mm":0,"fonte":""}],"videos":[{"id_youtube":"","titulo":"","url":""}]}]}

Lista atual do Jigpedia (15 modelos): slug | nome | pesos | comprimento | vídeo | página oficial
c1-longlide | C1 LONGLIDE | pesos 110/140/170/200/230/300/350/400 g | com comprimento | sem vídeo | https://cb-one.co.jp/products/c1-longlide/
c1-semilong | C1 SEMILONG | pesos 110/130/150/175/200/320 g | com comprimento | sem vídeo | https://cb-one.co.jp/products/c1-semilong/
c1 | C1 | pesos 30/45/60/80/100/120/150/175/200/300 g | com comprimento | sem vídeo | https://cb-one.co.jp/products/c1/
d3-semilong | D3 SEMILONG | pesos 95/115/145/175/205/235 g | com comprimento | sem vídeo | https://cb-one.co.jp/products/d3-semilong/
f1 | F1 | pesos 30/45/60/80/100/120/150 g | com comprimento | sem vídeo | https://cb-one.co.jp/products/f1/
g2 | G2 | pesos 80/110/130/150/180/210/250 g | com comprimento | sem vídeo | https://cb-one.co.jp/products/g2/
mb1-semilong | MB1 SEMILONG | pesos 100/120/150/180 g | com comprimento | sem vídeo | https://cb-one.co.jp/products/mb1-semilong/
mb1 | MB1 | pesos 80/100/120 g | com comprimento | sem vídeo | https://cb-one.co.jp/products/mb1/
octagon | OCTAGON | pesos 300/350/400 g | com comprimento | sem vídeo | https://cb-one.co.jp/products/octagon/
quick-zero1 | QUICK ZERO1 | pesos 45/55/80/100/130/150/180/200/230/250/300/350/400 g | com comprimento | sem vídeo | https://cb-one.co.jp/products/quickzero1/
xs | XS | pesos 30/40/50/60/80/100/120/150/180/210/250/300 g | com comprimento | sem vídeo | https://cb-one.co.jp/products/xs/
z4 | Z4 | pesos 80/100/130/150/180/210 g | com comprimento | sem vídeo | https://cb-one.co.jp/products/z4/
zero1-semilong | ZERO1 SEMILONG | pesos 110/140/170/200/250 g | com comprimento | sem vídeo | https://cb-one.co.jp/products/zero1-semilong/
zero1 | ZERO1 | pesos 35/45/60/80/100/130/160/190 g | com comprimento | sem vídeo | https://cb-one.co.jp/products/zero1/
zero2 | ZERO2 | pesos 35/45/60/80/100 g | com comprimento | sem vídeo | https://cb-one.co.jp/products/zero2/
```

## Regras de importação (Claude)
- `modalidade: "vertical"` e `modalidadeFonte` só com `url` https e `trecho` literal (ferramentas/validar-vertical.js); sem classificação oficial, o campo não é criado.
- Comprimentos só onde houver fonte; preservar valores já confirmados na base.
- Modelos que faltam: criar ficha só depois de conferir a página oficial (um PR por marca).
- Vídeos: conferir que o id existe e que o canal é oficial.
