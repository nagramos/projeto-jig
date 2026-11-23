Prompt BEAT-VERT: &beat, completar o cadastro para o projeto de pesca vertical

Para rodar no ChatGPT com navegação e nível alto, em conversa nova. O retorno vem em JSON; a sessão do Claude valida e importa.

```text
Você vai conferir e completar o cadastro de &beat (https://beat-jig.com/) no Jigpedia, uma enciclopédia de jigs metálicos. Quatro tarefas, tudo em um único JSON.

TAREFA A, catálogo completo. Abra o site oficial e liste TODOS os modelos de jig metálico da marca, incluindo os descontinuados e os que estão só no arquivo do site. Para cada um: "nome", "pagina_oficial", "situacao" ("vigente", "descontinuado" ou "não verificado"). Depois compare com a lista que o Jigpedia já tem (abaixo) e devolva: "faltam_no_jigpedia" (existem no site oficial e não estão na lista, com nome e página) e "sem_pagina_oficial" (estão na lista e você não achou página oficial).

TAREFA B, modalidade segundo o fabricante. Para cada modelo da lista, diga se o PRÓPRIO FABRICANTE o classifica como pesca vertical, slow jig, slow pitch jig ou equivalente. Se sim: "modalidade_oficial" = "vertical" e "trecho" = o texto oficial literal em japonês (ou no idioma da página) que mostra isso, com "url". Se o fabricante não o classifica assim, escreva "sem classificação oficial". Não deduza pelo formato, peso ou aparência do jig.

TAREFA C, comprimentos. Para cada peso de cada modelo da lista, o comprimento em milímetros que consta na página ou no catálogo oficial, com a URL (e número da página do PDF, se for catálogo). Diga se o comprimento inclui o olhal/anel ou o assist hook, quando a página disser. Peso ou comprimento que a página não traz: "não verificado".

TAREFA D, vídeos oficiais. Para cada modelo, os vídeos do PRODUTO publicados pelo próprio fabricante ou no canal oficial dele (qualquer uso: terra, barco, slow pitch), com "id_youtube" (11 caracteres), "titulo" e "url". Sem vídeo oficial: lista vazia. Não inclua vídeo de terceiros.

Regras gerais: use só o site oficial do fabricante, catálogos oficiais em PDF e o canal oficial dele; não use lojas, blogs, resenhas ou relatos. Não invente nem deduza. Quando um dado não existir ou você não conseguir confirmar, escreva "não verificado". Quando a página não existir, "página não encontrada". Cada dado traz o endereço (URL) onde você o viu. Devolva UM bloco JSON, sem texto fora dele, e no fim uma linha dizendo o que você NÃO conseguiu cobrir.

Formato: {"marca":"beat","catalogo":[...],"faltam_no_jigpedia":[...],"sem_pagina_oficial":[...],"modelos":[{"slug":"","modalidade_oficial":"","trecho":"","url_modalidade":"","comprimentos":[{"peso_g":0,"comprimento_mm":0,"fonte":""}],"videos":[{"id_youtube":"","titulo":"","url":""}]}]}

Lista atual do Jigpedia (18 modelos): slug | nome | pesos | comprimento | vídeo | página oficial
and-bobcat | &BOBCAT | pesos 200/250/300/350/400/450/500/550/600/650/700 g | sem comprimento | sem vídeo | https://beat-jig.com/product-item/200
and-kai-sl | &Kai-SL | pesos 130/160/180/200/250/300/350/400 g | com comprimento | sem vídeo | https://beat-jig.com/product-item/481
and-kai | &Kai | pesos 45/65/80/100/130/160/180/200/220/250/300/350/400/500/600 g | com comprimento | com vídeo | https://beat-jig.com/product-item/138
and-v-scale | &V scale | pesos 30/45/60/80/100/130/160/180/200 g | sem comprimento | sem vídeo | https://beat-jig.com/product-item/166
baby-zigray | Baby ZIGRAY | pesos 30/45/55/65/75/85/95/110 g | com comprimento | com vídeo | https://beat-jig.com/product-item/169
beeline-skim | BEELINE SKIM | pesos 100/130/160/180/200/250/300/350/400 g | sem comprimento | sem vídeo | https://beat-jig.com/product-item/192
beeline | BeeLine | pesos 100/130/160/180/210/240/270 g | sem comprimento | sem vídeo | https://beat-jig.com/product-item/189
both-f-sl | Both-F SL | pesos 110/130/150/180/200/220/250/300 g | sem comprimento | sem vídeo | https://beat-jig.com/product-item/186
both-f | Both-F | pesos 100/130/160/180/200/220/250 g | com comprimento | com vídeo | https://beat-jig.com/product-item/183
dualstar | Dualstar | pesos 130/160/180/200/250/300/350/400 g | com comprimento | com vídeo | https://beat-jig.com/product-item/177
kaeri | KAERI | pesos 40/60/80/100/120/135/150/180/210 g | com comprimento | com vídeo | https://beat-jig.com/product-item/510
kick-s | KICK-S | pesos 130/160/180/200 g | sem comprimento | sem vídeo | https://beat-jig.com/product-item/566
kick | KICK | pesos 130/160/180/200 g | sem comprimento | sem vídeo | https://beat-jig.com/product-item/561
potbelly | POTBELLY | pesos 55/65/75/100/130/160/180/200/250 g | com comprimento | com vídeo | https://beat-jig.com/product-item/143
squama-d | SQUAMA D | pesos 280/330/360 g | sem comprimento | sem vídeo | https://beat-jig.com/product-item/158
squama-s | SQUAMA S | pesos 130/150/170/190/220 g | sem comprimento | sem vídeo | https://beat-jig.com/product-item/146
squama-sl | SQUAMA SL | pesos 130/150/170/190/220/250 g | sem comprimento | sem vídeo | https://beat-jig.com/product-item/152
woof | WOOF | pesos 100/130/160/180 g | sem comprimento | sem vídeo | https://beat-jig.com/product-item/206
```

## Regras de importação (Claude)
- `modalidade: "vertical"` e `modalidadeFonte` só com `url` https e `trecho` literal (ferramentas/validar-vertical.js); sem classificação oficial, o campo não é criado.
- Comprimentos só onde houver fonte; preservar valores já confirmados na base.
- Modelos que faltam: criar ficha só depois de conferir a página oficial (um PR por marca).
- Vídeos: conferir que o id existe e que o canal é oficial.
