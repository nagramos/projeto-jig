Prompt MCW-VERT: MC Works, completar o cadastro para o projeto de pesca vertical

Para rodar no ChatGPT com navegação e nível alto, em conversa nova. O retorno vem em JSON; a sessão do Claude valida e importa.

```text
Você vai conferir e completar o cadastro de MC Works (https://www.mcworks.jp/) no Jigpedia, uma enciclopédia de jigs metálicos. Quatro tarefas, tudo em um único JSON.

TAREFA A, catálogo completo. Abra o site oficial e liste TODOS os modelos de jig metálico da marca, incluindo os descontinuados e os que estão só no arquivo do site. Para cada um: "nome", "pagina_oficial", "situacao" ("vigente", "descontinuado" ou "não verificado"). Depois compare com a lista que o Jigpedia já tem (abaixo) e devolva: "faltam_no_jigpedia" (existem no site oficial e não estão na lista, com nome e página) e "sem_pagina_oficial" (estão na lista e você não achou página oficial).

TAREFA B, modalidade segundo o fabricante. Para cada modelo da lista, diga se o PRÓPRIO FABRICANTE o classifica como pesca vertical, slow jig, slow pitch jig ou equivalente. Se sim: "modalidade_oficial" = "vertical" e "trecho" = o texto oficial literal em japonês (ou no idioma da página) que mostra isso, com "url". Se o fabricante não o classifica assim, escreva "sem classificação oficial". Não deduza pelo formato, peso ou aparência do jig.

TAREFA C, comprimentos. Para cada peso de cada modelo da lista, o comprimento em milímetros que consta na página ou no catálogo oficial, com a URL (e número da página do PDF, se for catálogo). Diga se o comprimento inclui o olhal/anel ou o assist hook, quando a página disser. Peso ou comprimento que a página não traz: "não verificado".

TAREFA D, vídeos oficiais. Para cada modelo, os vídeos do PRODUTO publicados pelo próprio fabricante ou no canal oficial dele (qualquer uso: terra, barco, slow pitch), com "id_youtube" (11 caracteres), "titulo" e "url". Sem vídeo oficial: lista vazia. Não inclua vídeo de terceiros.

Regras gerais: use só o site oficial do fabricante, catálogos oficiais em PDF e o canal oficial dele; não use lojas, blogs, resenhas ou relatos. Não invente nem deduza. Quando um dado não existir ou você não conseguir confirmar, escreva "não verificado". Quando a página não existir, "página não encontrada". Cada dado traz o endereço (URL) onde você o viu. Devolva UM bloco JSON, sem texto fora dele, e no fim uma linha dizendo o que você NÃO conseguiu cobrir.

Formato: {"marca":"mc-works","catalogo":[...],"faltam_no_jigpedia":[...],"sem_pagina_oficial":[...],"modelos":[{"slug":"","modalidade_oficial":"","trecho":"","url_modalidade":"","comprimentos":[{"peso_g":0,"comprimento_mm":0,"fonte":""}],"videos":[{"id_youtube":"","titulo":"","url":""}]}]}

Lista atual do Jigpedia (16 modelos): slug | nome | pesos | comprimento | vídeo | página oficial
bunchin1-0 | BUNCHIN1.0 | pesos 150/170/190/220 g | sem comprimento | sem vídeo | https://www.mcworks.jp/products/1454
bunchin1-2 | BUNCHIN1.2 | pesos 160/200/240/270/300 g | sem comprimento | sem vídeo | https://www.mcworks.jp/products/1457
catup | CATUP | pesos 40/60/70/90 g | sem comprimento | sem vídeo | https://www.mcworks.jp/products/1458
gravel | GRAVEL | pesos 75/95/125/155 g | sem comprimento | sem vídeo | https://www.mcworks.jp/products/2687
gutter-jig-fat | GUTTER JIG FAT | pesos 220 g | sem comprimento | sem vídeo | https://www.mcworks.jp/products/1448
gutter-jig-reguler | GUTTER JIG REGULER | pesos 150/170/180/220/250 g | sem comprimento | sem vídeo | https://www.mcworks.jp/products/1452
gutter-jig-slapp | GUTTER JIG SLAPP | pesos 125/150/170/190/220 g | sem comprimento | sem vídeo | https://www.mcworks.jp/products/7682
gutter-jig-slice | GUTTER JIG SLICE | pesos 120/150/170/190/220 g | sem comprimento | sem vídeo | https://www.mcworks.jp/products/5313
gutter-jig-slim | GUTTER JIG SLIM | pesos 110/130/150/180/210/240 g | sem comprimento | sem vídeo | https://www.mcworks.jp/products/1451
gutter-jig-super-slice | GUTTER JIG SUPER SLICE | pesos 150/170/190/220 g | sem comprimento | sem vídeo | https://www.mcworks.jp/products/6293
gutup | GUTUP | pesos 130/170/200/250/300/350/400 g | sem comprimento | sem vídeo | https://www.mcworks.jp/products/2532
killer-jig-iv | KILLER JIG IV | pesos 120/150/170/190/210/240 g | sem comprimento | sem vídeo | https://www.mcworks.jp/products/1442
killer-jig-v | KILLER JIG V | pesos 150/170/190/210/240/270/300 g | sem comprimento | sem vídeo | https://www.mcworks.jp/products/1445
killer-jig-vi | KILLER JIG VI | pesos 180/210/240/300 g | sem comprimento | sem vídeo | https://www.mcworks.jp/products/7125
killer-jig-wd-j | KILLER JIG WD-J | pesos 190/240 g | sem comprimento | sem vídeo | https://www.mcworks.jp/products/4728
tarmac | TARMAC | pesos 70/90/120/150 g | sem comprimento | sem vídeo | https://www.mcworks.jp/products/1461
```

## Regras de importação (Claude)
- `modalidade: "vertical"` e `modalidadeFonte` só com `url` https e `trecho` literal (ferramentas/validar-vertical.js); sem classificação oficial, o campo não é criado.
- Comprimentos só onde houver fonte; preservar valores já confirmados na base.
- Modelos que faltam: criar ficha só depois de conferir a página oficial (um PR por marca).
- Vídeos: conferir que o id existe e que o canal é oficial.
