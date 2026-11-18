# Prompt para o GPT (copie o bloco abaixo)

````
Você é diretor de arte e designer de interface (UI/UX) sênior. Preciso do REDESENHO COMPLETO da página inicial (home) do site Jigpedia (jigpedia.com), de cima a baixo, em versão desktop e mobile.

## 1. Contexto
Jigpedia é a enciclopédia dos jigs (iscas metálicas de pesca) de todo o mundo: 258 marcas, 1.605 jigs, 34 países. Projeto pessoal, site estático em português (com versão em inglês). Serve para: acessar rápido páginas de fabricantes e jigs (fotos, cores, pesos, medidas e link oficial), mapear todas as marcas do mundo, ver vídeos por jig, acompanhar notícias do Japão (Jig News), conhecer a cultura dos jigs pelo mundo (marca e país do dia) e aprender (glossário e guias).
O site cresceu por etapas e acumulou "remendos": cada seção foi criada em momentos diferentes, então a interface não é harmônica. Quero que você analise tudo e proponha um design profissional, integrado e coerente, repensando todos os elementos.

## 2. A home hoje (veja as imagens anexas), de cima para baixo
1. CABEÇALHO: logotipo (círculo vermelho com três jigs em diagonal + "Jigpedia"); menu em 5 grupos: Catálogo (Jigs, Marcas, Por peso), Jigs em ação, Notícias, Aprenda (Vídeos, Glossário, Guias), Sobre (O projeto "em breve", Instagram, Contato "em breve"); campo de busca ("Buscar jig ou fabricante…"); botão de idioma EN/PT. No celular: ícone de busca e botão hambúrguer que abre um painel de tela cheia com sanfona.
2. HERO (fundo azul-índigo com ondas seigaiha): subtítulo "A enciclopédia dos jigs de todo o mundo", título "Jigpedia", frase "Jigs para curiosos", três números (marcas / jigs / países) separados por barras vermelhas, e à direita um sol vermelho com três jigs.
3. EXPLORAR (painel branco): (a) "Marcas A–Z" com setas, letras A–Z e uma fileira horizontal de cartões de marcas (logo, nome, quantidade de jigs; o primeiro é "Todos os Jigs"); (b) "Escolha pelo país": chips (Todos, 5 países principais com contagem, "Outros países" que abre um painel com busca e países agrupados por continente; ao escolher, a fileira de marcas é filtrada); (c) "Escolha pelo peso": chips de faixas de peso (Até 6 g … +120 g) que levam ao catálogo.
4. DESCUBRA (3 cartões; todo dia mudam a marca e o país): "Novidades/Atualizações" (último jig adicionado, miniaturas e botão Confira), "Marca em foco" (jig da marca do dia, "4 jigs · Austrália", botão Conheça) e "País em foco" (mapa do país, nome com kanji, "2 marcas · 4 jigs", botão Explore). No celular rolam para o lado.
5. JIG NEWS (notícias do Japão, títulos traduzidos para o português com o original em japonês): fileira horizontal de cartões de vídeo, artigo ou post, com etiquetas (formato, assunto, idioma), carimbo de data, fonte e link.
6. APRENDA (faixa azul com ondas): cabeçalho "Aprenda" + link "Começar a aprender"; linha 1 com "Vídeos por Jig" e "Aulas em vídeo" (miniaturas de vídeo que trocam a cada 6 horas); um fio fino; linha 2 com "Termo do dia" e "Guia do dia" (capa ilustrada, título e resumo; trocam todo dia). Todas rolam para o lado.
7. COLEÇÃO MARIA (cartão promocional claro): logo da Maria, "Coleção Maria", "Os jigs que fizeram história", botão Explorar e quatro fotos de jigs.
8. ONDAS + RODAPÉ: ilustração de ondas com um peixe saltando; rodapé com logotipo, "powered by Big T", botão do Instagram (@macrojig), "Atualizado em dd/mm/aaaa" e "Imagens e marcas © de cada fabricante".

## 3. O que já sei que está desarmonizado (confirme e vá além)
- Cabeçalhos de seção diferentes entre si: alguns com selo de kanji (報, 学), outros sem; tamanhos, pesos e alinhamentos variam.
- Vários "sistemas de cartão" diferentes: cartão de marca, cartão do Descubra, cartão de notícia, bloco de vídeo, cartão de termo/guia, cartão Maria. Raios, bordas, sombras e proporções não seguem uma regra.
- Alternância de fundos (azul-índigo, branco, cinza, azul de novo, claro) sem lógica de ritmo.
- Botões e links em vários estilos (botão vermelho, link vermelho, link azul-claro, seta → e seta ↗).
- Linhas horizontais que rolam para o lado com larguras e pistas visuais diferentes (no desktop ficam cortadas sem indicar que há mais).
- Hierarquia fraca na home: não há uma chamada principal clara (buscar? explorar marcas? aprender?); a busca fica pequena no cabeçalho.
- Seção Explorar é densa no celular (letras, marcas, país e peso juntos).
- Falta um espaço que conte o projeto ("O projeto" está "em breve").

## 4. Fixo (não mude)
- Conteúdo, dados, números e textos existentes (português e inglês). Não invente dados nem textos de marketing falsos; se sugerir textos novos, marque como "sugestão".
- Identidade: paleta "Tetsukon": azul-índigo #0F1F3D, azul-marinho #1A2F57, vermelho shu #D4432A (acento), azul-mar #6FB3BF, teal #2B7A8A, papel #EDF0F3, #DDE2E9, branco, tinta #121722, cinza #5F6B80, linhas #D5DBE4. Motivos: ondas seigaiha, sol vermelho, estética ukiyo-e contemporânea. Logotipo: círculo vermelho com três jigs em diagonal (branco, azul-mar e índigo) + "Jigpedia" (arquivo `04-assets/logo-jigpedia.svg`).
- Tipografia atual: Meiryo / Verdana / Noto Sans JP (e Noto Serif JP em títulos). Você pode propor um par de fontes do Google Fonts melhor, justificando, mas precisa suportar acentos do português e japonês.
- Site estático (Astro), sem login e sem back-end. Tudo o que for dinâmico é escolhido por data no navegador (marca e país do dia, termo e guia do dia, vídeos que trocam a cada 6 horas) e filtros locais (país, letra).
- Imagens disponíveis: fotos de jigs em PNG/WebP com fundo transparente, logos de marcas de formatos variados (alguns brancos, que exigem fundo escuro), mapas de países em SVG, ilustrações de capas de artigos (16:9), miniaturas do YouTube.
- Acessibilidade: contraste mínimo AA, foco visível, alvos de toque de 44 px, texto legível no celular.
- Desempenho: leve; sem bibliotecas pesadas; animações discretas e respeitando "reduzir movimento".

## 4b. Preferências do dono já expressas durante o desenvolvimento (respeite)
- Gosta de seções coesas: mesmo padrão de título, texto e espaçamento em todas. Espaço acima e abaixo do conteúdo de uma faixa deve ser igual.
- Gosta da faixa azul com ondas para vídeos e aprendizado; uma linha fina separa linhas diferentes de conteúdo dentro da mesma faixa.
- Linhas que rolam para o lado devem ter cartões com largura fixa (nunca encolher para caber dois na tela), como as demais linhas de conteúdo do site.
- Setas: "→" para ir a outra página do site; "↗" para links externos e para atalhos que abrem o site de outra fonte. Links de seção ficam na mesma linha ou logo abaixo do título, no padrão das outras seções.
- Não gostou de fundo areia (bege) nem de verde-mar escuro para faixas; evite. Prefere azul-índigo e tons da marca.
- Não quer ícone/kanji decorativo sem função nos títulos de uma faixa; kanji só onde ajuda a identificar o tipo de conteúdo (hoje: 新 novidades, 注 marca, 国 país, 報 notícias, 学 aprender).
- A home precisa ser leve no celular e a rolagem vertical não pode travar sobre as linhas horizontais (cartões do tamanho de um vídeo, no máximo).
- Títulos de notícias sempre em português, com o original em japonês abaixo.

## 4c. Arquivos do pacote (anexados junto com este prompt)
- `01-referencias-capturas/`: capturas da home hoje (desktop 1440 px e mobile 390 px), página inteira e por seção, menus abertos.
- `02-codigo-atual/`: código atual da home (`Home.astro`), do cabeçalho e rodapé (`Base.astro`), do menu (`menu.js`), dos componentes e de todo o CSS (`global.css`, com os tokens no topo). Use para entender a estrutura e o comportamento, não para copiar.
- `03-conteudo-e-dados/`: lista de todas as marcas (`marcas-todas.json`), países com contagem (`paises-contagem.json`), exemplos de notícias com título em português (`noticias-exemplos.json`).
- `04-assets/`: logotipo em SVG, ondas do fundo e do rodapé, fotos de jigs, logos de marcas (claros e escuros), mapas de países, capas ilustradas dos artigos e as imagens da Coleção Maria.
- `00-LEIA-ME.md`: como usar o pacote.

## 5. O que quero que você faça
Passo 1. Diagnóstico: em até 12 tópicos, aponte o que está desarmonizado na home atual (use as imagens), por seção.
Passo 2. Sistema de design: tokens (cores com função: superfície, texto, acento, estados; escala tipográfica; espaçamento em múltiplos de 4/8 px; raios; bordas; sombras), e um catálogo único de componentes: cabeçalho, botão (primário, secundário, link), chip, cabeçalho de seção (um só padrão), cartão base e suas variações (marca, jig, notícia, vídeo, artigo), fileira rolável (com pista de "tem mais" no desktop e no celular), selo/etiqueta, campo de busca, rodapé. Defina as regras de uso dos motivos japoneses (kanji, ondas, sol) para que sejam sistemáticos e não decorativos aleatórios.
Passo 3. Reorganização da home: proponha a ordem e o ritmo das seções (fundos, espaços, densidade), uma chamada principal clara no topo e como a busca ganha destaque. Pode juntar, dividir ou reordenar seções, desde que todo o conteúdo atual continue presente. Explique cada decisão em uma frase.
Passo 4. PREVIEWS (o mais importante). Gere imagens de alta fidelidade da home COMPLETA, de cima para baixo:
   - Desktop 1440 px de largura e Mobile 390 px de largura.
   - DUAS direções visuais: (A) evolução refinada da identidade atual (índigo + vermelhão, ondas); (B) uma direção mais editorial e clara, ainda fiel às cores e motivos da marca.
   - Se uma imagem única ficar pequena demais, entregue em fatias na ordem (topo, explorar, descubra, notícias, aprenda, coleção, rodapé), cada uma com o mesmo padrão de largura.
   - Mostre também: menu desktop com submenu aberto, menu mobile aberto, painel "Outros países" aberto e um cartão em estado hover/foco.
   - Use o conteúdo real das capturas (nomes de marcas, jigs, notícias, números). Para fotos, use as das capturas ou marcadores claros, sem inventar produtos.
Passo 5. Recomendação: diga qual direção recomenda e por quê, e liste os 10 ajustes de maior impacto em ordem de prioridade.
Passo 6. Especificação para implementação: lista de variáveis CSS (nome e valor), medidas de espaçamento e dos componentes, larguras de contêiner e pontos de quebra, e o comportamento responsivo de cada seção, para que um desenvolvedor reproduza o design.

## 6. Regras de qualidade
- Texto das imagens correto, com acentos ("Descubra", "Glossário", "Jigs em ação"); confira letra por letra.
- Mesmos padrões em todas as seções (um cabeçalho de seção, uma família de cartões, um estilo de botão e de link).
- Nada de ornamentos sem função. Respiro generoso, hierarquia clara, ritmo vertical consistente.
- Não use imagens de terceiros fora das anexadas; não invente logotipos de marcas.
- Responda em português do Brasil.
````
