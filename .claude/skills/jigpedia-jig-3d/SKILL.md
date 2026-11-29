---
name: jigpedia-jig-3d
description: Manual do jig 3D ilustrativo do Jigpedia — moldes (longo e curto), receitas de pintura das 22 cores do dicionário, olho, texto "Jigpedia 26g", luz de estúdio, glow/keimura e o roteiro de teste. Use para criar, ajustar ou levar ao site o jig 3D (provador de cores, home, /aprenda/cores/), ou para acrescentar uma cor ou um molde.
---

# Jig 3D do Jigpedia

Um jig **fictício**, desenhado em código, que mostra as cores do dicionário (`data/cores-termos.json`) girando. Ele não é produto nem cópia de modelo: é ilustração. **Não usar aviso de "ilustração"** na página (decisão do dono, 26/11/2026): o que mostra o que é real são **as 3 fotos reais** da cor, sempre ao lado do jig, legendadas com fabricante, modelo e cor. Siga também a skill `jigpedia-ui` (tokens, celular primeiro).

## 0. Onde está o código (versão no ar desde 26/11/2026: JIG3D-03, feita no GPT e ajustada aqui)
- `src/lib/jig3d.js`: o módulo inteiro (geometria, as 22 receitas em `PINTURAS`, shader GLSL de pintura e luz, olho, texto, aura). Interface: `montarJig(THREE, palco, { reduz })` devolve `{ pinta(slug), molde('longo'|'curto'), escuro(bool), temLuz(slug), luzApagada() }`.
- `src/lib/jig3d-perfis.json`: perfis medidos dos dois moldes.
- `src/components/ProvadorCores.astro`: dial, botões, fotos reais e carga preguiçosa (`import('three')` só quando o palco aparece).
- `src/styles/global.css`, regras `.prov-*` (inclui o fundo do modo escuro: `.prov-palco.escuro::before`, e `.uv` para a keimura).
- `referencia/LEIA-PRIMEIRO-JIG3D-03.md`: notas do GPT (o que mudou, medições, tabela das 22 cores).
- Histórico: `referencia/jig-lab.html` é a versão anterior (textura pintada em canvas), mantida só para consulta; **não** é mais o que está no site.

Para mudar o jig: editar `src/lib/jig3d.js`, `npm run build`, testar como na seção 9, PR e merge (guia de trabalho).

## 1. Tecnologia
- **three.js r149**, `https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js` (última versão com build global e com `iridescence` no `MeshPhysicalMaterial`). No site, carregar só quando o módulo entra na tela; sem WebGL, o módulo mostra nome, fotos reais e botão, sem o jig.
- Tudo é gerado em código, sem arquivo de modelo. **A pintura é feita na GPU** (shader GLSL com uniforms por cor: pigmentos do dorso ao ventre, pó metálico, película, verniz e o padrão da cor em `PADRAO`). Trocar de cor só muda parâmetros; o texto usa uma máscara de 1024×256 (anisotropia 8), lida fora de `if` no shader para o mipmap não desenhar um traço na borda da faixa. Cerca de 4.200 triângulos por molde.
- No site o three.js 0.149 vem do npm (`import('three')`), não do CDN.

## 2. Moldes (etapa 1, aprovada)
- **Dois moldes:** **longo** (comprimento 3.4, proporção do Yo-Zuri Blanka Special) e **curto** (2.4, proporção do Major Craft Jigpara Short). O curto era 2.0 (escala exata) e ficou 20% maior por decisão do dono (28/11/2026), porque sumia no palco; **as argolas continuam do mesmo tamanho** nos dois moldes. O médio (Zeake R-Sardine) foi descartado pelo dono.
- O perfil vem de `referencia/extrair-perfil.py`, que mede a proporção na foto oficial (dorso e ventre ao longo do comprimento) e suaviza. É só proporção: nada de marca, texto ou detalhe do modelo.
- **Geometria** (`geoMolde`): anéis ao longo do comprimento; seção quase retangular (laterais planas: expoente .45 na espessura, .85 na altura); espessura = 15% da altura local; pontas arredondadas com o fator `ponta`; argolas sólidas (toro) nas duas pontas; cabeça em +x.
- **UV:** `u` = volta em torno do corpo (dorso em u=.5), `v` = comprimento (0 cauda, 1 cabeça). Na pintura: `t` = comprimento, `s = -cos(2πu)` = +1 no dorso, -1 no ventre.
- **Corpo liso.** Relevo de escamas foi testado e **rejeitado** (cria forma que não existe no jig). Não usar normal map de escamas no corpo. Escama **só como efeito óptico da película da holo** (aprovado pelo dono em 29/11/2026, ver seção 5).

## 3. Olho
Preto, com **um ponto branco grande voltado para a cauda** e um ponto pequeno do outro lado; lente de verniz quase transparente por cima (opacidade ~.07), com o reflexo do estúdio na borda da íris (força .085) para o olho ter volume de resina. Diâmetro ≈ metade da altura local, em t=.86.

## 4. Texto "Jigpedia 26g"
- Em todos os jigs, perto da cauda (t de .1 a .38), nos dois lados, numa faixa que segue a curva da lateral, **meia altura de letra abaixo do centro**.
- **Nunca com borda.** Cor: preto em jig claro, branco em jig escuro. Fixos pelo dono:
  - preto: glow, iwashi, pink, green gold, keimura, chartreuse, purple;
  - branco: gold, silver, akakin, holo;
  - zebra: vermelho do site (`--shu` #d4432a). Sob o texto a listra escura fica mais rala (62%) para a letra ler.
  - Com a luz apagada (glow e zebra), a letra fica quase preta: a serigrafia bloqueia o fósforo, como no jig real.
  - Os demais: preto se a pintura perto da cauda for clara (luminância > .55), senão branco.

## 5. Pintura (etapa 2, aprovada; hoje feita no shader, receitas em `PINTURAS`)
Cada cor é só pintura, em camadas:
1. **Pigmento e degradê** do dorso ao ventre (`grad(s, [[s, cor], ...])`), calibrados pelas 3 fotos reais escolhidas (`public/images/cores/<termo>-<n>.webp`).
2. **Pó metálico** (`fl`): variação fina de brilho na cor dos metálicos.
3. **Película iridescente** (`ir`): forte na holo (1), leve nas cores com papel holográfico (.25 a .5), zero nas tintas (a chartreuse estava com .52 e foi zerada em 28/11/2026).
4. **Metal/rugosidade** (`m`, `r`): metais 1/.13–.17; tintas 0–.15/.35–.45; mirror 1/.03.
5. **Padrões de cor** (não relevo): pintas irregulares da iwashi (só depois do texto, t > .42), linha lateral, faixa azul da kibinago, barras onduladas da saba, listras da zebra **até a barriga**, faixas pastel da candy, cabeça vermelha da red head.
- **Keimura com luz normal:** cores medidas na foto real 1 (dorso azul-lavanda, meio claro, metade de baixo violeta com divisa ondulada). Desde 28/11/2026 a metade clara é metálica (verniz UV sobre base prateada: metal .72, rugosidade .16) e as bordas acendem violeta (Fresnel), a metade violeta continua tinta.
- **Holo (desde 29/11/2026, V2 do Antigravity):** `tramaHolo: 1`, escamas holográficas organizadas na película, sob o verniz, com ondas coerentes de arco-íris; o corpo continua liso e o texto continua legível. **Só na holo** (decisão do dono, 29/11/2026): a V2 também pôs escamas em silver, green gold, chartreuse e mirror, e foi revertido porque as cinco ficaram parecidas no dial.
- **Flash (desde 29/11/2026):** `tramaHolo: 2`, modo próprio, distinto da holo: prata fria de rugosidade baixíssima, micro-espelhos quadrados (mirror-ball) que piscam ao girar e iridescência fria discreta.
- **Silver, green gold, mirror e as demais metálicas:** `tramaHolo: 0` (fita/lente vertical leve). **Chartreuse continua sem película** (zerada em 28/11/2026, mantido em 29/11/2026).
- **Ordem do dial:** glow, iwashi, gold, depois do termo com mais cores para o com menos (pink, zebra, silver, akakin, blue pink, green gold, keimura, chartreuse, holo, purple, candy, back, katakuchi, aji, flash, kibinago, red head, mirror, saba).

## 6. Luz (etapa 3, aprovada)
- **Estúdio:** calculado no próprio shader pela direção do reflexo: réguas horizontais de luz (riscos no metal), painéis amplos e contorno dos dois lados. No holo, o espectro muda com o ângulo sobre o flanco liso.
- **Tom:** a exposição é por cor (`exposicao` na receita: glow .85, zebra .91, keimura .89) e o shader comprime as altas luzes para não estourar as claras nem lavar chartreuse e pink.
- **Glow e zebra glow:** abrem **com a luz acesa** (decisão do dono, 26/11/2026). "Apagar a luz" escurece a cena e liga o brilho, com a barriga da glow mais forte; aí o botão vira "Acender a luz".
- **Keimura:** abre **já em luz UV** (decisão do dono). Botão "Voltar à luz normal" / "Simular luz UV" (não "como o peixe vê", que exigiria fonte): cena violeta e brilho lilás.
- A cor que abre no escuro é definida em `jig3d.js` (`escurecer = ... === 'keimura'`, em dois lugares). O botão lê `jig.luzApagada()` depois de `pinta()`.
- **Modo escuro:** o canvas é sempre transparente; o escuro é um degradê radial em CSS atrás do jig (`.prov-palco.escuro::before`, tom violeta com `.uv`), que entra em .3 s. Nunca um retângulo duro.
- **Luz lateral:** quando o jig gira perto de 45°, o reflexo aponta para o lado e as luzes da frente somem; um painel largo e uma régua fina laterais (`lateral` em `estudio`) entram só nesse intervalo, sem mudar a vista de frente.
- **Aura:** com a luz acesa, glow, zebra e keimura têm um brilho suave em volta (casca maior com shader aditivo, forte no centro e esmaecendo para fora, pulsando devagar). Ao apagar a luz, a aura some e o jig brilha.

## 7. Interação
- Giro **no eixo vertical**; arrastar gira; giro automático lento; troca de cor ou molde com meia volta (a pintura troca no meio do giro). Com `prefers-reduced-motion`, nada gira e a troca é instantânea.
- **Inclinação (decisão do dono, 28/11/2026):** só durante o arrasto, subir ou descer o dedo inclina o jig **até 30° em torno do próprio comprimento** (mostra dorso ou ventre e faz os reflexos correrem); ao soltar, volta para a vertical como uma mola macia. Ordem dos eixos `YXZ` (inclinar no eixo da tela tirava o jig do quadro quando ele estava de frente). No celular o arrasto começa para o lado; começar para cima ou para baixo rola a página (`touch-action: pan-y`).
- **Inércia e retorno do giro:** soltar com velocidade deixa o jig girando e parando aos poucos; depois de 3,5 s sem arrastar, o giro automático volta acelerando em 1,2 s. Toque sem arrastar (ou rolagem da página) não pausa o giro.
- A página sabe quando a cena escurece pelo `aoMudarLuz(tipo)` de `montarJig` (a classe `.escuro` do palco vira no meio do giro, junto com a cor).
- Enquadramento calculado para o molde longo caber inteiro na largura, com folga para as argolas.
- Link direto: `#<termo>` abre o provador naquela cor.

## 8. Para acrescentar uma cor
1. O termo precisa existir em `data/cores-termos.json`, com as 3 fotos escolhidas pelo dono.
2. Medir dorso/flanco/ventre nas fotos (amostrar colunas no meio do jig a 10%, 50% e 90% da altura) e montar a receita em `P` com `grad`.
3. Definir `m`, `r`, `ir`, `fl` e a cor do texto. Conferir ao lado das fotos reais.

## 9. Roteiro de teste (antes de mostrar ao dono)
Capturas com Playwright e WebGL por software (ver `jigpedia-ui`, seção 6), com `reducedMotion:'reduce'` para o jig ficar parado na mesma posição:
- desktop 1280: iwashi, akakin, gold, holo, mirror, chartreuse, pink, zebra; glow com e sem luz; keimura com e sem UV; molde curto;
- celular 390: o módulo cabe numa tela e não há rolagem lateral;
- comparar cada cor com as 3 fotos reais.
