Prompt SEAFALCON-VERT: Sea Falcon / Bluing Hearts, completar o cadastro para o projeto de pesca vertical

Para rodar no ChatGPT com navegação e nível alto, em conversa nova. O retorno vem em JSON; a sessão do Claude valida e importa.

```text
Você vai conferir e completar o cadastro de Sea Falcon / Bluing Hearts (https://seafalcon.jp/) no Jigpedia, uma enciclopédia de jigs metálicos. Quatro tarefas, tudo em um único JSON.

TAREFA A, catálogo completo. Abra o site oficial e liste TODOS os modelos de jig metálico da marca, incluindo os descontinuados e os que estão só no arquivo do site. Para cada um: "nome", "pagina_oficial", "situacao" ("vigente", "descontinuado" ou "não verificado"). Depois compare com a lista que o Jigpedia já tem (abaixo) e devolva: "faltam_no_jigpedia" (existem no site oficial e não estão na lista, com nome e página) e "sem_pagina_oficial" (estão na lista e você não achou página oficial).

TAREFA B, modalidade segundo o fabricante. Para cada modelo da lista, diga se o PRÓPRIO FABRICANTE o classifica como pesca vertical, slow jig, slow pitch jig ou equivalente. Se sim: "modalidade_oficial" = "vertical" e "trecho" = o texto oficial literal em japonês (ou no idioma da página) que mostra isso, com "url". Se o fabricante não o classifica assim, escreva "sem classificação oficial". Não deduza pelo formato, peso ou aparência do jig.

TAREFA C, comprimentos. Para cada peso de cada modelo da lista, o comprimento em milímetros que consta na página ou no catálogo oficial, com a URL (e número da página do PDF, se for catálogo). Diga se o comprimento inclui o olhal/anel ou o assist hook, quando a página disser. Peso ou comprimento que a página não traz: "não verificado".

TAREFA D, vídeos oficiais. Para cada modelo, os vídeos do PRODUTO publicados pelo próprio fabricante ou no canal oficial dele (qualquer uso: terra, barco, slow pitch), com "id_youtube" (11 caracteres), "titulo" e "url". Sem vídeo oficial: lista vazia. Não inclua vídeo de terceiros.

Regras gerais: use só o site oficial do fabricante, catálogos oficiais em PDF e o canal oficial dele; não use lojas, blogs, resenhas ou relatos. Não invente nem deduza. Quando um dado não existir ou você não conseguir confirmar, escreva "não verificado". Quando a página não existir, "página não encontrada". Cada dado traz o endereço (URL) onde você o viu. Devolva UM bloco JSON, sem texto fora dele, e no fim uma linha dizendo o que você NÃO conseguiu cobrir.

Formato: {"marca":"sea-falcon-bluing-hearts","catalogo":[...],"faltam_no_jigpedia":[...],"sem_pagina_oficial":[...],"modelos":[{"slug":"","modalidade_oficial":"","trecho":"","url_modalidade":"","comprimentos":[{"peso_g":0,"comprimento_mm":0,"fonte":""}],"videos":[{"id_youtube":"","titulo":"","url":""}]}]}

Lista atual do Jigpedia (29 modelos): slug | nome | pesos | comprimento | vídeo | página oficial
cast-jig | Cast Jig | pesos 30/40/60 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2019/03/27/cast-jig/
cast-slim | Cast Slim | pesos 35/45/60 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2019/03/27/cast-slim/
cutlassfish-jig-casting | Cutlassfish Jig Casting | pesos 30/40/55 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2021/02/08/cutlassfish-jig-casting/
cutlassfish-semi-long | Cutlassfish Semi-Long | pesos 75/90/110/130/150 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2020/03/06/cutlassfish-semi-long/
dashing-slider | Dashing Slider | pesos 115/135/155/175/220/250/280 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2019/03/27/dashing-slider/
dead-bait-metal-cast | Dead Bait Metal Cast | pesos 20/30/40 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2019/03/27/dead-bait-metal-cast/
dead-bait-metal | Dead Bait Metal | pesos 80/100/120/140/160 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2019/03/27/dead-bait-metal/
deep-neo | Deep Neo | pesos 150/200/250/320/400/500 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2020/03/06/z-slow-deep-neo/
dragon-knight | Dragon Knight | pesos 100/130/160/200 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2020/03/06/dragon-knight/
long-slider | Long Slider | pesos 85/115/145/175/210 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2021/10/12/long-slider-2/
old-long-slider | -OLD- Long Slider | pesos 85/115/145/175/210 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2019/03/27/long-slider/
pentagon-jig | Pentagon Jig | pesos 40/60/80/100 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2020/03/06/pentagon-jig/
real-cutlassfish | Real Cutlassfish | pesos 180/230/280/330/400 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2021/02/08/real-cutlassfish/
real-mackerel | Real Mackerel | pesos 10/20/30/40/60/80/100/120/150/200/280/350 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2021/02/12/real-mackerel/
rear-light | Rear Light | pesos 120/140/160/190/220 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2019/03/27/real-light/
s-impact | S Impact | pesos 120/160/200 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2019/03/27/s-impact/
sharp-shooter | Sharp Shooter | pesos 20/30/40/60 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2021/02/08/sharp-shooter/
slim-jig | Slim Jig | pesos 50/60/80/100/120/150 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2019/03/27/slim-jig/
slow-squid | Slow Squid | pesos 90/120/150/180/300/400 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2019/03/27/slow-squid/
super-drain | Super Drain | pesos 130/170/200/300/400/500 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2019/03/27/super-drain/
swimming-squid | Swimming Squid | pesos 30/45/60 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2021/02/08/swimming-squid/
tg-squid | TG Squid | pesos 30 g | sem comprimento | com vídeo | https://bluing-hearts.com/2021/02/08/tg-squid/
ultra-real-squid | Ultra Real Squid | pesos 120/130/150 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2020/03/03/ultra-real-squid/
z-remain | Z Remain | pesos 110/140/170/200/260 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2019/03/27/falcon-z-remain/
z-slide | Z Slide | pesos 60/90/120/150/180/220 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2019/03/27/z-slide/
z-slow-mini | Z Slow Mini | pesos 35/45/65 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2021/02/08/z-slow-mini/
z-slow-neo | Z Slow Neo | pesos 120/150/180/220 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2019/03/27/z-slow-neo/
z-slow-tg | Z Slow TG | pesos 5/7/10 g | com comprimento | sem vídeo | https://shop.seafalcon.jp/view/item/000000000047
z-slow | Z Slow | pesos 70/90/120/150/180/220/280/350/400 g | sem comprimento | sem vídeo | https://bluing-hearts.com/2019/03/27/z-slow-jig/
```

## Regras de importação (Claude)
- `modalidade: "vertical"` e `modalidadeFonte` só com `url` https e `trecho` literal (ferramentas/validar-vertical.js); sem classificação oficial, o campo não é criado.
- Comprimentos só onde houver fonte; preservar valores já confirmados na base.
- Modelos que faltam: criar ficha só depois de conferir a página oficial (um PR por marca).
- Vídeos: conferir que o id existe e que o canal é oficial.
