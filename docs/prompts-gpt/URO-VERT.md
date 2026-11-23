Prompt URO-VERT: Uroco, completar o cadastro para o projeto de pesca vertical

Para rodar no ChatGPT com navegação e nível alto, em conversa nova. O retorno vem em JSON; a sessão do Claude valida e importa.

```text
Você vai conferir e completar o cadastro de Uroco (https://urocolure.com/) no Jigpedia, uma enciclopédia de jigs metálicos. Quatro tarefas, tudo em um único JSON.

Observação: as descrições de Uroco estão sendo pedidas em outro prompt; aqui não repita descrição, só as tarefas A a D.

TAREFA A, catálogo completo. Abra o site oficial e liste TODOS os modelos de jig metálico da marca, incluindo os descontinuados e os que estão só no arquivo do site. Para cada um: "nome", "pagina_oficial", "situacao" ("vigente", "descontinuado" ou "não verificado"). Depois compare com a lista que o Jigpedia já tem (abaixo) e devolva: "faltam_no_jigpedia" (existem no site oficial e não estão na lista, com nome e página) e "sem_pagina_oficial" (estão na lista e você não achou página oficial).

TAREFA B, modalidade segundo o fabricante. Para cada modelo da lista, diga se o PRÓPRIO FABRICANTE o classifica como pesca vertical, slow jig, slow pitch jig ou equivalente. Se sim: "modalidade_oficial" = "vertical" e "trecho" = o texto oficial literal em japonês (ou no idioma da página) que mostra isso, com "url". Se o fabricante não o classifica assim, escreva "sem classificação oficial". Não deduza pelo formato, peso ou aparência do jig.

TAREFA C, comprimentos. Para cada peso de cada modelo da lista, o comprimento em milímetros que consta na página ou no catálogo oficial, com a URL (e número da página do PDF, se for catálogo). Diga se o comprimento inclui o olhal/anel ou o assist hook, quando a página disser. Peso ou comprimento que a página não traz: "não verificado".

TAREFA D, vídeos oficiais. Para cada modelo, os vídeos do PRODUTO publicados pelo próprio fabricante ou no canal oficial dele (qualquer uso: terra, barco, slow pitch), com "id_youtube" (11 caracteres), "titulo" e "url". Sem vídeo oficial: lista vazia. Não inclua vídeo de terceiros.

Regras gerais: use só o site oficial do fabricante, catálogos oficiais em PDF e o canal oficial dele; não use lojas, blogs, resenhas ou relatos. Não invente nem deduza. Quando um dado não existir ou você não conseguir confirmar, escreva "não verificado". Quando a página não existir, "página não encontrada". Cada dado traz o endereço (URL) onde você o viu. Devolva UM bloco JSON, sem texto fora dele, e no fim uma linha dizendo o que você NÃO conseguiu cobrir.

Formato: {"marca":"uroco","catalogo":[...],"faltam_no_jigpedia":[...],"sem_pagina_oficial":[...],"modelos":[{"slug":"","modalidade_oficial":"","trecho":"","url_modalidade":"","comprimentos":[{"peso_g":0,"comprimento_mm":0,"fonte":""}],"videos":[{"id_youtube":"","titulo":"","url":""}]}]}

Lista atual do Jigpedia (34 modelos): slug | nome | pesos | comprimento | vídeo | página oficial
center-short-sp | CENTER SHORT SP | pesos 125/145/175 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17124
center-short | CENTER SHORT | pesos 80/100/125/145/175 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17109
chibi-hiroto-models | CHIBI HIROTO MODELS | pesos 30/40/50/60 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17040
chibi-short-hiroto-models | CHIBI SHORT HIROTO MODELS | pesos 30/40/50/60 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17057
chibi-short | CHIBI SHORT | pesos 30/40/50/60 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17068
chibi | CHIBI | pesos 30/40/50/60 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17049
corojig-brade-slim | COROJIG BRADE SLIM | pesos 40/60/80/100/120 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17086
cs-awabi-hiroto-models | CS AWABI HIROTO MODELS | pesos 125/145/175 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-18893
long | LONG | pesos 250/300 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17134
original-250up | ORIGINAL 250UP | pesos 250/300/350/400/450 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17143
original-aluminum-inshore | ORIGINAL ALUMINUM INSHORE | pesos 80/120/160 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17149
original-aluminum | ORIGINAL ALUMINUM | pesos 200/250/300/350/400 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17154
original-awabi-hiroto-models | ORIGINAL AWABI HIROTO MODELS | pesos 120/160/200 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-18915
original-blue-glow | ORIGINAL BLUE GLOW | pesos 250/300/400 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17161
original-hiroto-models-10th-250up | ORIGINAL HIROTO MODELS 10TH 250UP | pesos 250/300/400 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17167
original-hiroto-models-10th | ORIGINAL HIROTO MODELS 10TH | pesos 120/160/200 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17176
original-hiroto-models-heavy-weight | ORIGINAL HIROTO MODELS HEAVY WEIGHT | pesos 250/300/350/400/450 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17183
original-hiroto-models | ORIGINAL HIROTO MODELS | pesos 120/160/200 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17193
original-ibic | ORIGINAL IBIC | pesos 80/120/160/200 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17206
original-tachicoro | ORIGINAL TACHICORO | pesos 120/160/200 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17228
original-zebra-uv | ORIGINAL ZEBRA UV | pesos 250/300/350/400/450 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17236
original | ORIGINAL | pesos 80/120/160/200 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17214
short-aluminum | SHORT ALUMINUM | pesos 120/150/180/210 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17294
short-awabi-hiroto-models | SHORT AWABI HIROTO MODELS | pesos 120/150/180/210 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-18904
short-blue-glow | SHORT BLUE GLOW | pesos 240/270/300 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17301
short-heavy-weight | SHORT HEAVY WEIGHT | pesos 240/270/300 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17357
short-hiroto-models-10th | SHORT HIROTO MODELS 10TH | pesos 120/150/180/210 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17307
short-hiroto-models-heavy-weight | SHORT HIROTO MODELS HEAVY WEIGHT | pesos 240/270/300 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17312
short-hiroto-models | SHORT HIROTO MODELS | pesos 120/150/180/210 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17318
short-risky | SHORT RISKY | pesos 150/180 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17501
short-sp-colors | SHORT SP COLORS | pesos 120/150/180/210 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17362
short | SHORT | pesos 120/150/180/210 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17343
urocoro-jig-blade-tune | UROCORO JIG BLADE TUNE | pesos 40/60/90 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17941
urocoro-jig | UROCORO JIG | pesos 120/150/180/210/250/300 g | sem comprimento | sem vídeo | https://urocolure.com/products/post-17408
```

## Regras de importação (Claude)
- `modalidade: "vertical"` e `modalidadeFonte` só com `url` https e `trecho` literal (ferramentas/validar-vertical.js); sem classificação oficial, o campo não é criado.
- Comprimentos só onde houver fonte; preservar valores já confirmados na base.
- Modelos que faltam: criar ficha só depois de conferir a página oficial (um PR por marca).
- Vídeos: conferir que o id existe e que o canal é oficial.
