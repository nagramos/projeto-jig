Prompt DEEP-VERT: Deep Liner, completar o cadastro para o projeto de pesca vertical

Para rodar no ChatGPT com navegação e nível alto, em conversa nova. O retorno vem em JSON; a sessão do Claude valida e importa.

```text
Você vai conferir e completar o cadastro de Deep Liner (https://www.deepliner.com/) no Jigpedia, uma enciclopédia de jigs metálicos. Quatro tarefas, tudo em um único JSON.

TAREFA A, catálogo completo. Abra o site oficial e liste TODOS os modelos de jig metálico da marca, incluindo os descontinuados e os que estão só no arquivo do site. Para cada um: "nome", "pagina_oficial", "situacao" ("vigente", "descontinuado" ou "não verificado"). Depois compare com a lista que o Jigpedia já tem (abaixo) e devolva: "faltam_no_jigpedia" (existem no site oficial e não estão na lista, com nome e página) e "sem_pagina_oficial" (estão na lista e você não achou página oficial).

TAREFA B, modalidade segundo o fabricante. Para cada modelo da lista, diga se o PRÓPRIO FABRICANTE o classifica como pesca vertical, slow jig, slow pitch jig ou equivalente. Se sim: "modalidade_oficial" = "vertical" e "trecho" = o texto oficial literal em japonês (ou no idioma da página) que mostra isso, com "url". Se o fabricante não o classifica assim, escreva "sem classificação oficial". Não deduza pelo formato, peso ou aparência do jig.

TAREFA C, comprimentos. Para cada peso de cada modelo da lista, o comprimento em milímetros que consta na página ou no catálogo oficial, com a URL (e número da página do PDF, se for catálogo). Diga se o comprimento inclui o olhal/anel ou o assist hook, quando a página disser. Peso ou comprimento que a página não traz: "não verificado".

TAREFA D, vídeos oficiais. Para cada modelo, os vídeos do PRODUTO publicados pelo próprio fabricante ou no canal oficial dele (qualquer uso: terra, barco, slow pitch), com "id_youtube" (11 caracteres), "titulo" e "url". Sem vídeo oficial: lista vazia. Não inclua vídeo de terceiros.

Regras gerais: use só o site oficial do fabricante, catálogos oficiais em PDF e o canal oficial dele; não use lojas, blogs, resenhas ou relatos. Não invente nem deduza. Quando um dado não existir ou você não conseguir confirmar, escreva "não verificado". Quando a página não existir, "página não encontrada". Cada dado traz o endereço (URL) onde você o viu. Devolva UM bloco JSON, sem texto fora dele, e no fim uma linha dizendo o que você NÃO conseguiu cobrir.

Formato: {"marca":"deepliner","catalogo":[...],"faltam_no_jigpedia":[...],"sem_pagina_oficial":[...],"modelos":[{"slug":"","modalidade_oficial":"","trecho":"","url_modalidade":"","comprimentos":[{"peso_g":0,"comprimento_mm":0,"fonte":""}],"videos":[{"id_youtube":"","titulo":"","url":""}]}]}

Lista atual do Jigpedia (15 modelos): slug | nome | pesos | comprimento | vídeo | página oficial
cx-beta | CX Beta | pesos 30/40/60/80/100/130/150/180/200/250/300/350/400/500/600/700/800/900/1000/1300/1500 g | sem comprimento | sem vídeo | https://www.deepliner.com/jig/cx-beta.html
slow-skip-cx | Slow Skip CX | pesos 30/60/80/100/130/150/180/200/220/250/270/300/330/350/380/400/430/450/480/500/550/600/650/700/750/800/850/900/950/1000/1500 g | sem comprimento | sem vídeo | https://www.deepliner.com/jig/slowskip_cx.html
slow-skip-fb | Slow Skip FB | pesos 30/70/100/130/150/180/200/220/250/270/300/330/350/380/400/430/450/480/500/530/550/600/630/650/700/730/750/800/830/850/900/930/1000/1500 g | sem comprimento | sem vídeo | https://www.deepliner.com/jig/slowskip_fb.html
slow-skip-freq | Slow Skip Freq | pesos 30/40/60/80/100/130/150/180/200/220/250/270/300/330/350/380/430/450/480/500/530/550/580/600/650/680/700/730/750/780/800/830/850/880/900/950/1000/1500 g | sem comprimento | sem vídeo | https://www.deepliner.com/jig/slowskip_freq.html
slow-skip-ovo | Slow Skip OVO | pesos 30/60/80/100/130/150/180/200/220/250/280/300/330/350/380/400/430/450/480/500/530/550/580/600/650/700/750/800/850/900/950/1000/1500 g | sem comprimento | sem vídeo | https://www.deepliner.com/jig/slowskip_ovo.html
slow-skip-vb | Slow Skip VB | pesos 30/60/80/100/130/150/180/200/220/250/270/300/330/350/380/400/430/450/480/500/550/600/650/700/750/800/850/900/950/1000/1500 g | sem comprimento | sem vídeo | https://www.deepliner.com/jig/slowskip_vb.html
slow-skip-vib | Slow Skip VIB | pesos 30/55/75/95/130/150/180/210/250/280/300/330/350/380/400/430/450/480/500/540/570/650/700/750/800/850/900/950/1000/1500 g | sem comprimento | sem vídeo | https://www.deepliner.com/jig/slowskip_vib.html
spindle-n | Spindle-N | pesos 30/60/80/100/130/150/180/210/250/270/300/330/350/380/400/450/500/550/600/650/700/750/800/850/900/950/1000/1100/1200/1300/1400/1500 g | sem comprimento | sem vídeo | https://www.deepliner.com/jig/spindle-n.html
spindle | Spindle | pesos 30/60/80/100/130/150/180/210/250/270/300/330/350/380/400/450/500/550/600/650/700/750/800/850/900/950/1000/1100/1200/1300/1400/1500 g | sem comprimento | sem vídeo | https://www.deepliner.com/jig/spindle.html
spy-c | SPY-C | pesos 30/40/60/80/100/130/150/180/200/220/250/270/300/350/400/450/500/600/700/800/900/1000/1200/1500 g | sem comprimento | sem vídeo | https://www.deepliner.com/jig/spy-c.html
spy-n | SPY-N | pesos 30/60/80/100/130/150/180/200/220/250/300/350/400/450/500/550/600/700/800/850/900/950/1000/1500 g | sem comprimento | sem vídeo | https://www.deepliner.com/jig/spy-n.html
spy-v | SPY-V | pesos 30/40/60/80/100/130/150/180/200/220/250/300/350/400/450/500/550/600/700/800/850/900/950/1000/1500 g | sem comprimento | sem vídeo | https://www.deepliner.com/jig/spy-v.html
spy | SPY | pesos 30/80/100/140/180/250/300/400/500/600/700/800/900/1000 g | sem comprimento | sem vídeo | https://www.deepliner.com/jig/spy.html
super-rocket | Super Rocket | pesos 30/80/100/140/180/250/300/350/400/450/500 g | sem comprimento | sem vídeo | https://www.deepliner.com/jig/super-rocket.html
vb-beta | VB Beta | pesos 30/40/60/80/100/130/150/180/200/250/300/350/400/500/600/700/800/900/1000/1300/1500 g | sem comprimento | sem vídeo | https://www.deepliner.com/jig/vb-beta.html
```

## Regras de importação (Claude)
- `modalidade: "vertical"` e `modalidadeFonte` só com `url` https e `trecho` literal (ferramentas/validar-vertical.js); sem classificação oficial, o campo não é criado.
- Comprimentos só onde houver fonte; preservar valores já confirmados na base.
- Modelos que faltam: criar ficha só depois de conferir a página oficial (um PR por marca).
- Vídeos: conferir que o id existe e que o canal é oficial.
