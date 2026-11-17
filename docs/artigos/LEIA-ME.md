# Artigos do Jigpedia: pacote de partida (17/11/2026)

> Para o novo chat: leia este arquivo e `FONTES.md`, depois continue pelo "Próximos passos".

## Objetivo
Criar uma **nova seção de conteúdo** no Jigpedia (a seção ainda não existe no site; será criada depois) com dois artigos em português:

1. **Guia "Como ler as especificações"**: gramas, mm, 号, centro de gravidade e assist. Quase ninguém explica isso bem em português.
2. **Glossário** de metal jig: uma página por termo, ligada ao catálogo.

O dono quer começar pelo glossário e cobrir: o jig, especificações, centro de gravidade, tipo de trabalho e como/onde usar. Depois, EN e ES (o espanhol quase não tem guias).

## Regras de redação
- Português primeiro; EN/ES depois.
- **Texto próprio, com a fonte citada.** Não copiar trechos de blogs ou portais.
- **Nada inventado.** Quando faltar dado, escrever "não verificado". Texto de fabricante e de loja entra como "segundo o fabricante", nunca como fato medido.
- Diferenciar movimento esquemático (ilustração) de comportamento medido de um modelo.
- Ligar cada verbete a modelos do catálogo só quando houver evidência técnica.
- Fotos: só foto de produto com link para a fonte, ou imagem com licença aberta. Não copiar foto de blog/portal sem permissão. Listar candidatas com origem e licença para o dono decidir.
- Relatórios ao dono em português, e merge só depois da aprovação dele.

## Lista inicial de verbetes (proposta)
grama e 号 · comprimento (mm) · centro de gravidade (frente, centro, traseiro) · formato (curto, semilongo, longo) · tipos de queda (horizontal, oscilante/flutter, deslize/slide) · assist e anzol · recolhimento (ただ巻き) · ワンピッチジャーク · jerk · slow jig · micro jig · tungstênio e chumbo · peso máximo da vara · stop & go · jerk e queda · ヒラ打ち (a confirmar).

## Lacunas conhecidas
- **Lure News**: não apareceu na busca; abrir o site direto ou buscar outro termo.
- **ヒラ打ち**: nenhuma fonte explicou o termo; busca específica.
- **Espanhol**: quase só fichas de loja e um artigo em italiano; precisa de fonte própria.
- Comprimento do **assist traseiro**: não achei medida.
- A maior parte das fontes é TSURI HACK, Tackle Note e páginas de fabricante. Quase nada é teste independente.

## Ilustrações (a ser pedido ao GPT)
Figuras planejadas (ver detalhes e prompt quando o dono mandar):
1. Os três tipos de centro de gravidade (frente, centro, traseiro) no corpo do jig.
2. Tipos de queda: horizontal, oscilante e deslize.
3. Assist frontal com o anzol a cerca de 1/3 do corpo.
4. 号 contra gramas (1 号 = 3,75 g) e por que metal jig usa gramas.
5. Curto, semilongo e longo, com a trajetória no jerk.
Estilo: fundo marinho simplificado, jig, linha e setas de trajetória. Já previsto em `docs/Melhorias-do-projeto.md` (seção 2.1).

## Andamento
- **17/11/2026, 2ª passada:** `FONTES.md` atualizado com confiança e tipo de leitura. O ambiente bloqueou a abertura das páginas, então só trechos de busca foram usados. Confirmado com fonte A: 1号 = 3,75 g (Daiwa) e dados do Megabass Wavingrider (4:6 traseiro). Achado: 号 também mede espessura de linha. Achado: ヒラ打ち é escrito 平打ち, sem definição em nenhuma fonte. Correção: a classificação de formato respaldada é achatado/intermediário/fino-longo, não curto/semilongo/longo.

- **17/11/2026, estrutura:** branch `artigos-secao-aprenda` com glossário e guias dentro de Aprenda (`src/artigos/`, ver LEIA-ME de lá). Pacote v3 do GPT importado: 17 verbetes + 2 guias publicáveis; o resto em rascunho (`docs/artigos/pacote-v3/STATUS.md`). Build não rodado no ambiente: conferir o preview do Cloudflare.

## Próximos passos
1. O dono decide: (a) classificação de formato (usar a das fontes?); (b) 平打ち entra só como "segundo o fabricante" ou fica de fora; (c) abrir/colar as páginas do TSURI HACK, ou liberar o acesso, para leitura integral.
2. Escrever os primeiros verbetes com base A/B já confirmada: **grama e 号**, **centro de gravidade**, **tungstênio e chumbo**, **ワンピッチジャーク**, **ただ巻き**, **stop & go**.
3. Criar a seção no site; pedir as ilustrações ao GPT.
4. Depois: Lure News, páginas oficiais da Jackall, EN e ES.
