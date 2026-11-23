Prompt SFC-VERT: Seafloor Control, completar o cadastro para o projeto de pesca vertical

Para rodar no ChatGPT com navegação e nível alto, em conversa nova. O retorno vem em JSON; a sessão do Claude valida e importa.

```text
Você vai conferir e completar o cadastro de Seafloor Control (https://seafloor-control.com/ja/) no Jigpedia, uma enciclopédia de jigs metálicos. Quatro tarefas, tudo em um único JSON.

Verificação extra desta marca: confirme se a série TG, o Nova FFFF e o MUU110 existem no site oficial e quais pesos e comprimentos cada um tem; diga se algum modelo da lista abaixo já saiu de linha.

TAREFA A, catálogo completo. Abra o site oficial e liste TODOS os modelos de jig metálico da marca, incluindo os descontinuados e os que estão só no arquivo do site. Para cada um: "nome", "pagina_oficial", "situacao" ("vigente", "descontinuado" ou "não verificado"). Depois compare com a lista que o Jigpedia já tem (abaixo) e devolva: "faltam_no_jigpedia" (existem no site oficial e não estão na lista, com nome e página) e "sem_pagina_oficial" (estão na lista e você não achou página oficial).

TAREFA B, modalidade segundo o fabricante. Para cada modelo da lista, diga se o PRÓPRIO FABRICANTE o classifica como pesca vertical, slow jig, slow pitch jig ou equivalente. Se sim: "modalidade_oficial" = "vertical" e "trecho" = o texto oficial literal em japonês (ou no idioma da página) que mostra isso, com "url". Se o fabricante não o classifica assim, escreva "sem classificação oficial". Não deduza pelo formato, peso ou aparência do jig.

TAREFA C, comprimentos. Para cada peso de cada modelo da lista, o comprimento em milímetros que consta na página ou no catálogo oficial, com a URL (e número da página do PDF, se for catálogo). Diga se o comprimento inclui o olhal/anel ou o assist hook, quando a página disser. Peso ou comprimento que a página não traz: "não verificado".

TAREFA D, vídeos oficiais. Para cada modelo, os vídeos do PRODUTO publicados pelo próprio fabricante ou no canal oficial dele (qualquer uso: terra, barco, slow pitch), com "id_youtube" (11 caracteres), "titulo" e "url". Sem vídeo oficial: lista vazia. Não inclua vídeo de terceiros.

Regras gerais: use só o site oficial do fabricante, catálogos oficiais em PDF e o canal oficial dele; não use lojas, blogs, resenhas ou relatos. Não invente nem deduza. Quando um dado não existir ou você não conseguir confirmar, escreva "não verificado". Quando a página não existir, "página não encontrada". Cada dado traz o endereço (URL) onde você o viu. Devolva UM bloco JSON, sem texto fora dele, e no fim uma linha dizendo o que você NÃO conseguiu cobrir.

Formato: {"marca":"seafloor-control","catalogo":[...],"faltam_no_jigpedia":[...],"sem_pagina_oficial":[...],"modelos":[{"slug":"","modalidade_oficial":"","trecho":"","url_modalidade":"","comprimentos":[{"peso_g":0,"comprimento_mm":0,"fonte":""}],"videos":[{"id_youtube":"","titulo":"","url":""}]}]}

Lista atual do Jigpedia (21 modelos): slug | nome | pesos | comprimento | vídeo | página oficial
abyss | abyss | pesos 60/80/100/130/150/180/200/230/260/290/320/350/400/450/500/600/700/800/900 g | sem comprimento | com vídeo | https://seafloor-control.com/ja/items/abyss/
amu | amu | pesos 130/150/180/210/240/270/300/350/400/450/500 g | sem comprimento | sem vídeo | https://seafloor-control.com/ja/items/amu/
arc | arc | pesos 90/120/140/170/200/230/260/290/320/350/400/450/500/600/700/800/900/1100/1300/1500 g | sem comprimento | com vídeo | https://seafloor-control.com/ja/items/arc/
arrow | arrow | pesos 60/80/100/130/150/180/200/230/260/290/320/350/400/450/500/600/700/800/900 g | sem comprimento | com vídeo | https://seafloor-control.com/ja/items/arrow/
ash-long | ash LONG | pesos 200/250/300 g | sem comprimento | sem vídeo | https://seafloor-control.com/ja/items/ash-long/
ash | ash | pesos 150/180/210/240/270/300/320/350/400/450/500 g | sem comprimento | sem vídeo | https://seafloor-control.com/ja/items/ash/
cranky-semi-long | cranky semi-long | pesos 130/150/180/200/230/260/290/320/350/380/420/450/500/600/700/800/900 g | sem comprimento | com vídeo | https://seafloor-control.com/ja/items/cranky-semilong/
cranky | cranky | pesos 90/120/140/170/200/230/260/290/320/350/400/450/500/600/700/800/900 g | sem comprimento | com vídeo | https://seafloor-control.com/ja/items/cranky/
gawky | gawky | pesos 60/80/100/130/150/180/220/260/300/340/380/420/450/500/600/700/800/900 g | sem comprimento | com vídeo | https://seafloor-control.com/ja/items/gawky/
messiah-semi-long | messiah semi-long | pesos 60/80/100/130/150/180/210/240/270/300/330/360/390/420/450/500/600/700/800/900/1100/1300/1500 g | sem comprimento | sem vídeo | https://seafloor-control.com/ja/items/messiah-semilong/
messiah-short | messiah short | pesos 130/150/180/220/250/280/310/340 g | sem comprimento | sem vídeo | https://seafloor-control.com/ja/items/messiah-short/
messiah | messiah | pesos 100/130/150/180/220/260/300/350/400/450/500/550/600 g | sem comprimento | sem vídeo | https://seafloor-control.com/ja/items/messiah/
nova | NOVA | pesos 150/180/210/240/270/300 g | sem comprimento | sem vídeo | https://seafloor-control.com/ja/items/nova/
oblique | oblique | pesos  g | sem comprimento | com vídeo | https://seafloor-control.com/ja/items/nav_detail/
rector | rector | pesos 60/80/100/130/150/180/210/240/270/300 g | sem comprimento | com vídeo | https://seafloor-control.com/ja/items/rector/
s-legend | S LEGEND | pesos 100/130/160/180/210/240/270/300/330/360/410/460/500/600/700/800/900 g | sem comprimento | sem vídeo | https://seafloor-control.com/ja/items/s-legend/
secretrector | secretrector | pesos 90/120/140/170/200/230/260/290/320/350/400/450/500/600/700/800/900 g | sem comprimento | com vídeo | https://seafloor-control.com/ja/items/secretrector/
snap | Snap | pesos 60/80/100/120 g | sem comprimento | sem vídeo | https://seafloor-control.com/ja/items/nav_snap/
spunky | spunky | pesos 60/80/100/130/150/180/210/240/270/300/330/360/390/420/450/500/600/700/800/900/1100/1300/1500 g | sem comprimento | com vídeo | https://seafloor-control.com/ja/items/spunky/
tai-bait | TAI-BAIT | pesos 60/80/100/120 g | sem comprimento | sem vídeo | https://seafloor-control.com/ja/items/tai-bait/
tiny | Tiny | pesos 30/40/60 g | sem comprimento | sem vídeo | https://seafloor-control.com/ja/items/tiny/
```

## Regras de importação (Claude)
- `modalidade: "vertical"` e `modalidadeFonte` só com `url` https e `trecho` literal (ferramentas/validar-vertical.js); sem classificação oficial, o campo não é criado.
- Comprimentos só onde houver fonte; preservar valores já confirmados na base.
- Modelos que faltam: criar ficha só depois de conferir a página oficial (um PR por marca).
- Vídeos: conferir que o id existe e que o canal é oficial.
