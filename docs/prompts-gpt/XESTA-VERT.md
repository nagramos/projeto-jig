Prompt XESTA-VERT: Xesta, completar o cadastro para o projeto de pesca vertical

Para rodar no ChatGPT com navegação e nível alto, em conversa nova. O retorno vem em JSON; a sessão do Claude valida e importa.

```text
Você vai conferir e completar o cadastro de Xesta (https://xesta.jp/) no Jigpedia, uma enciclopédia de jigs metálicos. Quatro tarefas, tudo em um único JSON.

TAREFA A, catálogo completo. Abra o site oficial e liste TODOS os modelos de jig metálico da marca, incluindo os descontinuados e os que estão só no arquivo do site. Para cada um: "nome", "pagina_oficial", "situacao" ("vigente", "descontinuado" ou "não verificado"). Depois compare com a lista que o Jigpedia já tem (abaixo) e devolva: "faltam_no_jigpedia" (existem no site oficial e não estão na lista, com nome e página) e "sem_pagina_oficial" (estão na lista e você não achou página oficial).

TAREFA B, modalidade segundo o fabricante. Para cada modelo da lista, diga se o PRÓPRIO FABRICANTE o classifica como pesca vertical, slow jig, slow pitch jig ou equivalente. Se sim: "modalidade_oficial" = "vertical" e "trecho" = o texto oficial literal em japonês (ou no idioma da página) que mostra isso, com "url". Se o fabricante não o classifica assim, escreva "sem classificação oficial". Não deduza pelo formato, peso ou aparência do jig.

TAREFA C, comprimentos. Para cada peso de cada modelo da lista, o comprimento em milímetros que consta na página ou no catálogo oficial, com a URL (e número da página do PDF, se for catálogo). Diga se o comprimento inclui o olhal/anel ou o assist hook, quando a página disser. Peso ou comprimento que a página não traz: "não verificado".

TAREFA D, vídeos oficiais. Para cada modelo, os vídeos do PRODUTO publicados pelo próprio fabricante ou no canal oficial dele (qualquer uso: terra, barco, slow pitch), com "id_youtube" (11 caracteres), "titulo" e "url". Sem vídeo oficial: lista vazia. Não inclua vídeo de terceiros.

Regras gerais: use só o site oficial do fabricante, catálogos oficiais em PDF e o canal oficial dele; não use lojas, blogs, resenhas ou relatos. Não invente nem deduza. Quando um dado não existir ou você não conseguir confirmar, escreva "não verificado". Quando a página não existir, "página não encontrada". Cada dado traz o endereço (URL) onde você o viu. Devolva UM bloco JSON, sem texto fora dele, e no fim uma linha dizendo o que você NÃO conseguiu cobrir.

Formato: {"marca":"xesta","catalogo":[...],"faltam_no_jigpedia":[...],"sem_pagina_oficial":[...],"modelos":[{"slug":"","modalidade_oficial":"","trecho":"","url_modalidade":"","comprimentos":[{"peso_g":0,"comprimento_mm":0,"fonte":""}],"videos":[{"id_youtube":"","titulo":"","url":""}]}]}

Lista atual do Jigpedia (29 modelos): slug | nome | pesos | comprimento | vídeo | página oficial
after-burner | AFTER BURNER | pesos  g | sem comprimento | com vídeo | https://xesta.jp/after-burner/
afterburner-mini | AFTERBURNER MINI | pesos 3/5/7/12/15 g | sem comprimento | com vídeo | https://xesta.jp/after-burner-mini-2024/
baby-flare-slj | BABY FLARE SLJ | pesos 30/40/60/80 g | sem comprimento | sem vídeo | https://xesta.jp/baby-flare-slj/
casting-nitro | CASTING NITRO | pesos 15/20/30/40 g | sem comprimento | sem vídeo | https://xesta.jp/castingnitro/
douglas-svill | DOUGLAS SVILL | pesos 150/180/220/270/320 g | sem comprimento | sem vídeo | https://xesta.jp/douglas-svill/
ebiran-bg | EBIRAN BG | pesos 50/60/80 g | sem comprimento | com vídeo | https://xesta.jp/ebiran-bg/
ebiran-blade | EBIRAN BLADE | pesos 20/30/40 g | sem comprimento | com vídeo | https://xesta.jp/ebiran-blade/
flap-slj | FLAP SLJ | pesos 30/40/60/80/100 g | sem comprimento | sem vídeo | https://xesta.jp/flap-slj/
micro-bee | MICRO BEE | pesos 5/7/12 g | sem comprimento | sem vídeo | https://xesta.jp/micro-bee/
nitro-long | NITRO LONG | pesos 80/100/120/150/180/220 g | sem comprimento | sem vídeo | https://xesta.jp/nitor-long/
nitro-vertical | Nitro Vertical | pesos 155/185/220/260/320/380/500 g | sem comprimento | com vídeo | https://xesta.jp/nitro-vertical/
runway-blaze | RUNWAY BLAZE | pesos 45/65/85/105/120 g | sem comprimento | com vídeo | https://xesta.jp/runway-blaze-2/
runway-turbo-sls-tuned | RUNWAY TURBO SLS TUNED | pesos 15/20/30 g | sem comprimento | sem vídeo | https://xesta.jp/runway-turbo-sls-tuned-2/
scramble-agraam-maguro-jigging-sp-color | SCRAMBLE AGRAAM MAGURO JIGGING SP COLOR | pesos 240/280 g | sem comprimento | sem vídeo | https://xesta.jp/scramble-agraam-magurojigging-sp/
scramble-agraam-sakuramasu-edition | scramble AGRAAM SAKURAMASU edition | pesos 130/160/185 g | sem comprimento | com vídeo | https://xesta.jp/scramble-agraam-sakuramasu-edition-2024/
scramble-agraam | SCRAMBLE AGRAAM | pesos 90/110/130/160/200 g | sem comprimento | com vídeo | https://xesta.jp/scramble-agraam-2/
scramble-turbolj | SCRAMBLE turboLJ | pesos 100/120 g | sem comprimento | com vídeo | https://xesta.jp/scramble-turbo-lj/
scramble-turboslj | SCRAMBLE turboSLJ | pesos 30/45/60/80 g | sem comprimento | com vídeo | https://xesta.jp/scramble-turboslj/
slow-bee-slj | SLOW BEE SLJ | pesos 30/40/60/80 g | sem comprimento | sem vídeo | https://xesta.jp/metal-jig-slow-bee-slj/
slow-emotion-chaff | SLOW EMOTION CHAFF | pesos 80/120/150/180/220/270/320/360/420 g | sem comprimento | com vídeo | https://xesta.jp/slowemotion-chaff-2024/
slow-emotion-flap-qr-heavy | SLOW EMOTION FLAP QR HEAVY | pesos 350/400/450/500/600 g | sem comprimento | com vídeo | https://xesta.jp/flap-qr-heavy/
slow-emotion-flap-qr | SLOW EMOTION FLAP QR | pesos 120/150/180/220/260/300 g | sem comprimento | com vídeo | https://xesta.jp/flapqr-2024/
slow-emotion-flare-heavy | SLOW EMOTION FLARE HEAVY | pesos 500/600/700/800/1000/1200 g | sem comprimento | sem vídeo | https://xesta.jp/slow-emotion-flare/
slow-emotion-flare-slim-long | SLOW EMOTION FLARE SLIM LONG | pesos 350 g | sem comprimento | sem vídeo | https://xesta.jp/slow-emotion-flare-slim-long/
slow-emotion-flare-slim-sodane | SLOW EMOTION FLARE SLIM SODANE | pesos 155/175 g | sem comprimento | com vídeo | https://xesta.jp/slow-emotion-flare-slim-sodane/
slow-emotion-flare-slim | SLOW EMOTION FLARE SLIM | pesos 120/150/180/210/250/300/350/400 g | sem comprimento | sem vídeo | https://xesta.jp/slow-emotion-flare-slim/
slow-emotion-flare-tara-jig | SLOW EMOTION FLARE TARA JIG | pesos 500/600/700 g | sem comprimento | sem vídeo | https://xesta.jp/slow-emotion-flare-tara-jig/
slow-emotion-slippy | SLOW EMOTION SLIPPY | pesos 120/150/180/200/250/300/400/500 g | sem comprimento | sem vídeo | https://xesta.jp/slow-emotion-slippy/
villa-rica | VILLA RICA | pesos 180/220/270/320 g | sem comprimento | sem vídeo | https://xesta.jp/villa-rica/
```

## Regras de importação (Claude)
- `modalidade: "vertical"` e `modalidadeFonte` só com `url` https e `trecho` literal (ferramentas/validar-vertical.js); sem classificação oficial, o campo não é criado.
- Comprimentos só onde houver fonte; preservar valores já confirmados na base.
- Modelos que faltam: criar ficha só depois de conferir a página oficial (um PR por marca).
- Vídeos: conferir que o id existe e que o canal é oficial.
