Prompt SHOUT-VERT: Shout!, completar o cadastro para o projeto de pesca vertical

Para rodar no ChatGPT com navegação e nível alto, em conversa nova. O retorno vem em JSON; a sessão do Claude valida e importa.

```text
Você vai conferir e completar o cadastro de Shout! (https://shout-net.com/) no Jigpedia, uma enciclopédia de jigs metálicos. Quatro tarefas, tudo em um único JSON.

TAREFA A, catálogo completo. Abra o site oficial e liste TODOS os modelos de jig metálico da marca, incluindo os descontinuados e os que estão só no arquivo do site. Para cada um: "nome", "pagina_oficial", "situacao" ("vigente", "descontinuado" ou "não verificado"). Depois compare com a lista que o Jigpedia já tem (abaixo) e devolva: "faltam_no_jigpedia" (existem no site oficial e não estão na lista, com nome e página) e "sem_pagina_oficial" (estão na lista e você não achou página oficial).

TAREFA B, modalidade segundo o fabricante. Para cada modelo da lista, diga se o PRÓPRIO FABRICANTE o classifica como pesca vertical, slow jig, slow pitch jig ou equivalente. Se sim: "modalidade_oficial" = "vertical" e "trecho" = o texto oficial literal em japonês (ou no idioma da página) que mostra isso, com "url". Se o fabricante não o classifica assim, escreva "sem classificação oficial". Não deduza pelo formato, peso ou aparência do jig.

TAREFA C, comprimentos. Para cada peso de cada modelo da lista, o comprimento em milímetros que consta na página ou no catálogo oficial, com a URL (e número da página do PDF, se for catálogo). Diga se o comprimento inclui o olhal/anel ou o assist hook, quando a página disser. Peso ou comprimento que a página não traz: "não verificado".

TAREFA D, vídeos oficiais. Para cada modelo, os vídeos do PRODUTO publicados pelo próprio fabricante ou no canal oficial dele (qualquer uso: terra, barco, slow pitch), com "id_youtube" (11 caracteres), "titulo" e "url". Sem vídeo oficial: lista vazia. Não inclua vídeo de terceiros.

Regras gerais: use só o site oficial do fabricante, catálogos oficiais em PDF e o canal oficial dele; não use lojas, blogs, resenhas ou relatos. Não invente nem deduza. Quando um dado não existir ou você não conseguir confirmar, escreva "não verificado". Quando a página não existir, "página não encontrada". Cada dado traz o endereço (URL) onde você o viu. Devolva UM bloco JSON, sem texto fora dele, e no fim uma linha dizendo o que você NÃO conseguiu cobrir.

Formato: {"marca":"shout","catalogo":[...],"faltam_no_jigpedia":[...],"sem_pagina_oficial":[...],"modelos":[{"slug":"","modalidade_oficial":"","trecho":"","url_modalidade":"","comprimentos":[{"peso_g":0,"comprimento_mm":0,"fonte":""}],"videos":[{"id_youtube":"","titulo":"","url":""}]}]}

Lista atual do Jigpedia (20 modelos): slug | nome | pesos | comprimento | vídeo | página oficial
blade-lance | BLADE LANCE | pesos 30/40/50/60/80/100 g | sem comprimento | sem vídeo | https://shout-net.com/item/6774/
blade-shotel | BLADE SHOTEL | pesos 30/40/50/60/80/100/130 g | sem comprimento | sem vídeo | https://shout-net.com/item/4113/
cradle | Cradle | pesos 80/100/150/200/300/400 g | sem comprimento | sem vídeo | https://shout-net.com/item/187/
flash | FLASH | pesos 100/150/190/250 g | sem comprimento | sem vídeo | https://shout-net.com/item/7040/
general | GENERAL | pesos 180/200/250/300 g | sem comprimento | sem vídeo | https://shout-net.com/item/14670/
lance-heavy-model | LANCE HEAVY Model | pesos 350/400/500 g | sem comprimento | sem vídeo | https://shout-net.com/item/4198/
lance-real-color | Lance Real Color | pesos 130/160/200/250 g | sem comprimento | sem vídeo | https://shout-net.com/item/4061/
lance | LANCE | pesos 80/100/130/160/200/250/300 g | sem comprimento | sem vídeo | https://shout-net.com/item/234/
raise | RAISE | pesos 5/10/15/20/30/40 g | sem comprimento | sem vídeo | https://shout-net.com/item/2508/
shotel-tachiuo-limited-color-2026 | Shotel Tachiuo Limited Color 2026 | pesos 100/130/160/200 g | sem comprimento | sem vídeo | https://shout-net.com/item/14665/
shotel-tachiuo-limited-color | Shotel Tachiuo Limited Color | pesos 100/130/160/200 g | sem comprimento | sem vídeo | https://shout-net.com/item/7881/
shotel | SHOTEL | pesos 100/130/160/200/250/300/400/500 g | sem comprimento | sem vídeo | https://shout-net.com/item/254/
slide-actor | SLIDE ACTOR | pesos 120/160/200/240 g | com comprimento | sem vídeo | https://shout-net.com/item/108/
sn-lance | Sn LANCE | pesos 110/140/170 g | sem comprimento | sem vídeo | https://shout-net.com/item/2127/
splash-s-slide | SPLASH S — SLIDE | pesos 130/150/180 g | sem comprimento | sem vídeo | https://shout-net.com/item/14505/
splash-v-vertical | SPLASH V — VERTICAL | pesos 130/150/180 g | sem comprimento | sem vídeo | https://shout-net.com/item/14538/
stay-400-500 | STAY 400 500 | pesos 400/500 g | sem comprimento | sem vídeo | https://shout-net.com/item/7281/
stay-real-color | Stay Real Color | pesos 100/130/160/200/250 g | sem comprimento | sem vídeo | https://shout-net.com/item/3617/
stay | STAY | pesos 60/80/100/130/160/200/250/300 g | sem comprimento | sem vídeo | https://shout-net.com/item/151/
strobe | STROBE | pesos 100/150/180/250 g | sem comprimento | sem vídeo | https://shout-net.com/item/7028/
```

## Regras de importação (Claude)
- `modalidade: "vertical"` e `modalidadeFonte` só com `url` https e `trecho` literal (ferramentas/validar-vertical.js); sem classificação oficial, o campo não é criado.
- Comprimentos só onde houver fonte; preservar valores já confirmados na base.
- Modelos que faltam: criar ficha só depois de conferir a página oficial (um PR por marca).
- Vídeos: conferir que o id existe e que o canal é oficial.
