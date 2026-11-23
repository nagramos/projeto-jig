Prompt NB-VERT: Nature Boys, completar o cadastro para o projeto de pesca vertical

Para rodar no ChatGPT com navegação e nível alto, em conversa nova. O retorno vem em JSON; a sessão do Claude valida e importa.

```text
Você vai conferir e completar o cadastro de Nature Boys (https://www.e-natureboys.com/) no Jigpedia, uma enciclopédia de jigs metálicos. Quatro tarefas, tudo em um único JSON.

Observação: as descrições de Nature Boys estão sendo pedidas em outro prompt; aqui não repita descrição, só as tarefas A a D.

TAREFA A, catálogo completo. Abra o site oficial e liste TODOS os modelos de jig metálico da marca, incluindo os descontinuados e os que estão só no arquivo do site. Para cada um: "nome", "pagina_oficial", "situacao" ("vigente", "descontinuado" ou "não verificado"). Depois compare com a lista que o Jigpedia já tem (abaixo) e devolva: "faltam_no_jigpedia" (existem no site oficial e não estão na lista, com nome e página) e "sem_pagina_oficial" (estão na lista e você não achou página oficial).

TAREFA B, modalidade segundo o fabricante. Para cada modelo da lista, diga se o PRÓPRIO FABRICANTE o classifica como pesca vertical, slow jig, slow pitch jig ou equivalente. Se sim: "modalidade_oficial" = "vertical" e "trecho" = o texto oficial literal em japonês (ou no idioma da página) que mostra isso, com "url". Se o fabricante não o classifica assim, escreva "sem classificação oficial". Não deduza pelo formato, peso ou aparência do jig.

TAREFA C, comprimentos. Para cada peso de cada modelo da lista, o comprimento em milímetros que consta na página ou no catálogo oficial, com a URL (e número da página do PDF, se for catálogo). Diga se o comprimento inclui o olhal/anel ou o assist hook, quando a página disser. Peso ou comprimento que a página não traz: "não verificado".

TAREFA D, vídeos oficiais. Para cada modelo, os vídeos do PRODUTO publicados pelo próprio fabricante ou no canal oficial dele (qualquer uso: terra, barco, slow pitch), com "id_youtube" (11 caracteres), "titulo" e "url". Sem vídeo oficial: lista vazia. Não inclua vídeo de terceiros.

Regras gerais: use só o site oficial do fabricante, catálogos oficiais em PDF e o canal oficial dele; não use lojas, blogs, resenhas ou relatos. Não invente nem deduza. Quando um dado não existir ou você não conseguir confirmar, escreva "não verificado". Quando a página não existir, "página não encontrada". Cada dado traz o endereço (URL) onde você o viu. Devolva UM bloco JSON, sem texto fora dele, e no fim uma linha dizendo o que você NÃO conseguiu cobrir.

Formato: {"marca":"nature-boys","catalogo":[...],"faltam_no_jigpedia":[...],"sem_pagina_oficial":[...],"modelos":[{"slug":"","modalidade_oficial":"","trecho":"","url_modalidade":"","comprimentos":[{"peso_g":0,"comprimento_mm":0,"fonte":""}],"videos":[{"id_youtube":"","titulo":"","url":""}]}]}

Lista atual do Jigpedia (14 modelos): slug | nome | pesos | comprimento | vídeo | página oficial
current-rider | CURRENT RIDER | pesos 120/150/180/220/260/300 g | sem comprimento | sem vídeo | https://www.e-natureboys.com/lure/current-rider
deep-robber | DEEP ROBBER | pesos 210/310/380/500/600/700/800 g | sem comprimento | sem vídeo | https://www.e-natureboys.com/lure/deep-robber
diving-bird | DIVING BIRD | pesos 125/150/180 g | sem comprimento | sem vídeo | https://www.e-natureboys.com/lure/diving-bird
ikatetsu | Ikatetsu | pesos 65/80/100/120/145/180 g | sem comprimento | sem vídeo | https://www.e-natureboys.com/lure/ikatetsu
rock-rider | ROCK RIDER | pesos 120 g | sem comprimento | sem vídeo | https://www.e-natureboys.com/lure/rock-rider
spin-rider-deep | SPIN RIDER DEEP | pesos 180/220/250/360/460 g | sem comprimento | sem vídeo | https://www.e-natureboys.com/lure/spin-rider-deep
sus-rider | Sus Rider | pesos 70/90 g | sem comprimento | sem vídeo | https://www.e-natureboys.com/lure/susrider
swim-bird | SWIM BIRD | pesos 110/130/150/170/220 g | sem comprimento | sem vídeo | https://www.e-natureboys.com/lure/swim-bird
swim-rider-short | SWIM RIDER SHORT | pesos 80/100/125/145/175/205/295 g | sem comprimento | sem vídeo | https://www.e-natureboys.com/lure/swim-rider-short
swim-rider | SWIM RIDER | pesos 65/90/120/135/150/180/200/230/260/300/350/420 g | sem comprimento | sem vídeo | https://www.e-natureboys.com/lure/swim-rider
switch-rider | Switch Rider | pesos 30/40/60 g | sem comprimento | sem vídeo | https://www.e-natureboys.com/lure/switchrider
tg-rider | TG RIDER | pesos 60/80 g | sem comprimento | sem vídeo | https://www.e-natureboys.com/lure/tgrider
tiny-robber | TINY ROBBER | pesos 110/130/150 g | sem comprimento | sem vídeo | https://www.e-natureboys.com/lure/tiny-robber
wiggle-rider | WIGGLE RIDER | pesos 100/130/160/190/225/265/300/400 g | sem comprimento | sem vídeo | https://www.e-natureboys.com/lure/wiggle-rider
```

## Regras de importação (Claude)
- `modalidade: "vertical"` e `modalidadeFonte` só com `url` https e `trecho` literal (ferramentas/validar-vertical.js); sem classificação oficial, o campo não é criado.
- Comprimentos só onde houver fonte; preservar valores já confirmados na base.
- Modelos que faltam: criar ficha só depois de conferir a página oficial (um PR por marca).
- Vídeos: conferir que o id existe e que o canal é oficial.
