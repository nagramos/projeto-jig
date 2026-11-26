---
name: jigpedia-jig-3d
description: Manual do jig 3D ilustrativo do Jigpedia — moldes (longo e curto), receitas de pintura das 22 cores do dicionário, olho, texto "Jigpedia 26g", luz de estúdio, glow/keimura e o roteiro de teste. Use para criar, ajustar ou levar ao site o jig 3D (provador de cores, home, /aprenda/cores/), ou para acrescentar uma cor ou um molde.
---

# Jig 3D do Jigpedia

Um jig **fictício**, desenhado em código, que mostra as cores do dicionário (`data/cores-termos.json`) girando. Ele não é produto nem cópia de modelo: é ilustração. **Não usar aviso de "ilustração"** na página (decisão do dono, 26/11/2026): o que mostra o que é real são **as 3 fotos reais** da cor, sempre ao lado do jig, legendadas com fabricante, modelo e cor. Siga também a skill `jigpedia-ui` (tokens, celular primeiro).

Implementação de referência, aprovada pelo dono em 26/11/2026: `referencia/jig-lab.html` (os marcadores `__PERFIS__` e `__DATA__` recebem `referencia/perfis.json` e a lista de termos com fotos).

## 1. Tecnologia
- **three.js r149**, `https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js` (última versão com build global e com `iridescence` no `MeshPhysicalMaterial`). No site, carregar só quando o módulo entra na tela; sem WebGL, o módulo mostra nome, fotos reais e botão, sem o jig.
- Tudo é gerado em código: geometria, texturas (canvas pintado pixel a pixel), olho, texto. Nenhum arquivo de modelo.

## 2. Moldes (etapa 1, aprovada)
- **Dois moldes, em escala:** **longo** (comprimento 3.4, proporção do Yo-Zuri Blanka Special) e **curto** (2.0, proporção do Major Craft Jigpara Short). O médio (Zeake R-Sardine) foi descartado pelo dono.
- O perfil vem de `referencia/extrair-perfil.py`, que mede a proporção na foto oficial (dorso e ventre ao longo do comprimento) e suaviza. É só proporção: nada de marca, texto ou detalhe do modelo.
- **Geometria** (`geoMolde`): anéis ao longo do comprimento; seção quase retangular (laterais planas: expoente .45 na espessura, .85 na altura); espessura = 15% da altura local; pontas arredondadas com o fator `ponta`; argolas sólidas (toro) nas duas pontas; cabeça em +x.
- **UV:** `u` = volta em torno do corpo (dorso em u=.5), `v` = comprimento (0 cauda, 1 cabeça). Na pintura: `t` = comprimento, `s = -cos(2πu)` = +1 no dorso, -1 no ventre.
- **Corpo liso.** Relevo de escamas foi testado e **rejeitado** (cria forma que não existe no jig). Não usar normal map de escamas.

## 3. Olho
Preto, com **um ponto branco grande voltado para a cauda** e um ponto pequeno do outro lado; lente de verniz quase transparente por cima (opacidade ~.07). Diâmetro ≈ metade da altura local, em t=.86.

## 4. Texto "Jigpedia 26g"
- Em todos os jigs, perto da cauda (t de .1 a .38), nos dois lados, numa faixa que segue a curva da lateral, **meia altura de letra abaixo do centro**.
- **Nunca com borda.** Cor: preto em jig claro, branco em jig escuro. Fixos pelo dono:
  - preto: glow, iwashi, pink, green gold, keimura, chartreuse, purple;
  - branco: gold, silver, akakin, holo;
  - zebra: vermelho do site (`--shu` #d4432a).
  - Os demais: preto se a pintura perto da cauda for clara (luminância > .55), senão branco.

## 5. Pintura (etapa 2, aprovada)
Cada cor é só pintura, em camadas:
1. **Pigmento e degradê** do dorso ao ventre (`grad(s, [[s, cor], ...])`), calibrados pelas 3 fotos reais escolhidas (`public/images/cores/<termo>-<n>.webp`).
2. **Pó metálico** (`fl`): variação fina de brilho na cor dos metálicos.
3. **Película iridescente** (`ir`): forte na holo (1), leve nas cores com papel holográfico (.25 a .5), zero nas tintas.
4. **Metal/rugosidade** (`m`, `r`): metais 1/.13–.17; tintas 0–.15/.35–.45; mirror 1/.03.
5. **Padrões de cor** (não relevo): pintas irregulares da iwashi (só depois do texto, t > .42), linha lateral, faixa azul da kibinago, barras onduladas da saba, listras da zebra **até a barriga**, faixas pastel da candy, cabeça vermelha da red head.
- **Keimura com luz normal:** cores medidas na foto real 1 (dorso azul-lavanda, meio claro, metade de baixo violeta com divisa ondulada).
- **Ordem do dial:** glow, iwashi, gold, depois do termo com mais cores para o com menos (pink, zebra, silver, akakin, blue pink, green gold, keimura, chartreuse, holo, purple, candy, back, katakuchi, aji, flash, kibinago, red head, mirror, saba).

## 6. Luz (etapa 3, aprovada)
- **Estúdio novo:** mapa de ambiente gerado de uma cena com fundo escuro, faixas de luz longas e finas (riscos no metal), softbox quente na frente, luz fria nos dois lados de trás, painel frontal suave e painel de baixo. Luzes: principal quente, contorno dos dois lados, preenchimento baixo, hemisférica fraca.
- **Tom:** `LinearToneMapping`, exposição .92; cores claras de tinta recebem menos exposição (`ex`: glow .62, zebra .75, keimura .8) para não estourar.
- **Glow e zebra glow:** "Apagar a luz" escurece a cena e liga o brilho (emissive), com a barriga da glow mais forte.
- **Keimura:** "Simular luz UV" (não "como o peixe vê", que exigiria fonte): cena violeta e brilho lilás.
- **Aura:** com a luz acesa, glow, zebra e keimura têm um brilho suave em volta (casca maior com shader aditivo, forte no centro e esmaecendo para fora, pulsando devagar). Ao apagar a luz, a aura some e o jig brilha.

## 7. Interação
- Giro **só no eixo vertical**; arrastar gira; giro automático lento; troca de cor ou molde com meia volta (a pintura troca no meio do giro). Com `prefers-reduced-motion`, nada gira e a troca é instantânea.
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
