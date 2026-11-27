---
name: jigpedia-jig-3d
description: Manual do jig 3D ilustrativo do Jigpedia — moldes (longo e curto), receitas de pintura das 22 cores do dicionário, olho, texto "Jigpedia 26g", luz de estúdio, glow/keimura e o roteiro de teste. Use para criar, ajustar ou levar ao site o jig 3D (provador de cores, home, /aprenda/cores/), ou para acrescentar uma cor ou um molde.
---

# Jig 3D do Jigpedia

Um jig **fictício**, desenhado em código, que mostra as cores do dicionário (`data/cores-termos.json`) girando. Ele não é produto nem cópia de modelo: é ilustração. **Não usar aviso de "ilustração"** na página (decisão do dono, 26/11/2026): o que mostra o que é real são **as 3 fotos reais** da cor, sempre ao lado do jig, legendadas com fabricante, modelo e cor. Siga também a skill `jigpedia-ui` (tokens, celular primeiro).

## 0. Onde está o código (versão no ar desde 26/11/2026: JIG3D-03, feita no GPT e ajustada aqui)
- `src/lib/jig3d.js`: o módulo inteiro (geometria, as 22 receitas em `PINTURAS`, shader GLSL de pintura e luz, olho, texto, aura). Interface: `montarJig(THREE, palco, { reduz })` devolve `{ pinta(slug), molde('longo'|'curto'), escuro(bool), temLuz(slug), luzApagada(), girar(radianos) }` (`girar` fixa o ângulo; serve para as capturas de teste).
- `src/lib/jig3d-perfis.json`: perfis medidos dos dois moldes.
- `src/components/ProvadorCores.astro`: dial, botões, fotos reais e carga preguiçosa (`import('three')` só quando o palco aparece).
- `src/styles/global.css`, regras `.prov-*` (inclui o esfumado das bordas no modo escuro: `.prov-palco.escuro canvas`).
- `referencia/LEIA-PRIMEIRO-JIG3D-03.md`: notas do GPT (o que mudou, medições, tabela das 22 cores).
- `previa/`: prévia e capturas de teste (seção 9). `referencia/molde-longo-samurai/`: as 4 fotos de forma do molde longo novo.
- Histórico: `referencia/jig-lab.html` é a versão anterior (textura pintada em canvas), mantida só para consulta; **não** é mais o que está no site.

Para mudar o jig: editar `src/lib/jig3d.js`, `npm run build`, testar como na seção 9, PR e merge (guia de trabalho).

## 1. Tecnologia
- **three.js r149**, `https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js` (última versão com build global e com `iridescence` no `MeshPhysicalMaterial`). No site, carregar só quando o módulo entra na tela; sem WebGL, o módulo mostra nome, fotos reais e botão, sem o jig.
- Tudo é gerado em código, sem arquivo de modelo. **A pintura é feita na GPU** (shader GLSL com uniforms por cor: pigmentos do dorso ao ventre, pó metálico, película, verniz e o padrão da cor em `PADRAO`). Trocar de cor só muda parâmetros; o texto usa uma máscara de 384×96. Cerca de 4.200 triângulos por molde.
- No site o three.js 0.149 vem do npm (`import('three')`), não do CDN.

## 2. Moldes (etapa 1, aprovada)
- **Dois moldes, em escala:** **longo** (comprimento 3.4, proporção do Yo-Zuri Blanka Special, também em `referencia/perfis.json`; ver "Molde longo novo" abaixo) e **curto** (2.0, proporção do Major Craft Jigpara Short). O médio (Zeake R-Sardine) foi descartado pelo dono.
- O perfil vem de `referencia/extrair-perfil.py`, que mede a proporção na foto oficial (dorso e ventre ao longo do comprimento) e suaviza. É só proporção: nada de marca, texto ou detalhe do modelo.
- **Geometria** (`geoMolde`): anéis ao longo do comprimento; seção quase retangular (laterais planas: expoente .45 na espessura, .85 na altura); espessura = 15% da altura local; pontas arredondadas com o fator `ponta`; argolas sólidas (toro) nas duas pontas; cabeça em +x.
- **UV:** `u` = volta em torno do corpo (dorso em u=.5), `v` = comprimento (0 cauda, 1 cabeça). Na pintura: `t` = comprimento, `s = -cos(2πu)` = +1 no dorso, -1 no ventre.
- **Forma de cada molde** em `MOLDES` (`jig3d.js`, **só no branch do molde novo**, seção 10): `corte` (`'reto'` = seção quase retangular; `'lente'` = flancos planos que fecham numa quina arredondada no dorso e no ventre, `lente(a) = (1-|a|^3)^.7`), `espessura` (meia espessura ÷ altura local) e `olho` ([t, desvio vertical ÷ meia altura]). A pintura usa o flanco da seção de referência (`face` do shader), então afinar a geometria não apaga texto nem olho.
- **Molde longo novo (27/11/2026, em teste, ainda não aprovado pelo dono; o código está no branch da seção 10, o site ainda usa o perfil antigo):** proporção do Daiwa Samurai Jig R, medida na foto rosa de lado (`referencia/molde-longo-samurai/vista-1.webp`) com `referencia/medir-contorno-colunas.py` + `referencia/perfil-de-colunas.py`. Correções à mão: na cabeça (x < 121 na foto) o anel e a linha do assist foram trocados por reta do nariz (81,337) ao dorso; na barriga (x < 110) idem; na cauda (x > 500) a peça do olhal foi trocada por reta até a ponta (527,339). Altura máxima 20% do comprimento, a 60% da cauda (a foto azul deu o mesmo). Corte `'lente'`, espessura .13 e olho em t=.90, desvio .22. A espessura é **estimada** (a foto de cima é oblíqua); falta uma foto de frente para medir.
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

## 5. Pintura (etapa 2, aprovada; hoje feita no shader, receitas em `PINTURAS`)
Cada cor é só pintura, em camadas:
1. **Pigmento e degradê** do dorso ao ventre (`grad(s, [[s, cor], ...])`), calibrados pelas 3 fotos reais escolhidas (`public/images/cores/<termo>-<n>.webp`).
2. **Pó metálico** (`fl`): variação fina de brilho na cor dos metálicos.
3. **Película iridescente** (`ir`): forte na holo (1), leve nas cores com papel holográfico (.25 a .5), zero nas tintas.
4. **Metal/rugosidade** (`m`, `r`): metais 1/.13–.17; tintas 0–.15/.35–.45; mirror 1/.03.
5. **Padrões de cor** (não relevo): pintas irregulares da iwashi (só depois do texto, t > .42), linha lateral, faixa azul da kibinago, barras onduladas da saba, listras da zebra **até a barriga**, faixas pastel da candy, cabeça vermelha da red head.
- **Keimura com luz normal:** cores medidas na foto real 1 (dorso azul-lavanda, meio claro, metade de baixo violeta com divisa ondulada).
- **Ordem do dial:** glow, iwashi, gold, depois do termo com mais cores para o com menos (pink, zebra, silver, akakin, blue pink, green gold, keimura, chartreuse, holo, purple, candy, back, katakuchi, aji, flash, kibinago, red head, mirror, saba).

## 6. Luz (etapa 3, aprovada)
- **Estúdio:** calculado no próprio shader pela direção do reflexo: réguas horizontais de luz (riscos no metal), painéis amplos e contorno dos dois lados. No holo, o espectro muda com o ângulo sobre o flanco liso.
- **Tom:** a exposição é por cor (`exposicao` na receita: glow .85, zebra .91, keimura .89) e o shader comprime as altas luzes para não estourar as claras nem lavar chartreuse e pink.
- **Glow e zebra glow:** abrem **com a luz acesa** (decisão do dono, 26/11/2026). "Apagar a luz" escurece a cena e liga o brilho, com a barriga da glow mais forte; aí o botão vira "Acender a luz".
- **Keimura:** abre **já em luz UV** (decisão do dono). Botão "Voltar à luz normal" / "Simular luz UV" (não "como o peixe vê", que exigiria fonte): cena violeta e brilho lilás.
- A cor que abre no escuro é definida em `jig3d.js` (`escurecer = ... === 'keimura'`, em dois lugares). O botão lê `jig.luzApagada()` depois de `pinta()`.
- **Modo escuro:** o fundo da cena esfuma nas bordas (máscara CSS no canvas quando o palco tem a classe `escuro`), nunca um retângulo duro.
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
**Ferramentas prontas (`previa/`):**
- `bash .claude/skills/jigpedia-jig-3d/previa/montar.sh <pasta>`: empacota `src/lib/jig3d.js` numa página sozinha (`<pasta>/index.html?cor=iwashi&molde=longo&parado`), sem precisar do build do site.
- `node previa/capturar.cjs <pasta> <prefixo> <cor> <molde> -0.26,0,-0.8,-1.3`: capturas em ângulos fixos (-0.26 é a posição de abertura do site; 0 é de lado).
- `node previa/capturar.cjs <pasta> <pasta-quadros> <cor> <molde> volta:120` e depois `ffmpeg -framerate 24 -i <pasta-quadros>/%03d.png -vf "scale=1280:-2,format=yuv420p" -c:v libx264 -crf 18 volta.mp4`: vídeo de uma volta inteira.
- O Playwright precisa rodar de uma pasta fora do repositório (copie `capturar.cjs` para lá).

Capturas com Playwright e WebGL por software (ver `jigpedia-ui`, seção 6), com `reducedMotion:'reduce'` para o jig ficar parado na mesma posição:
- desktop 1280: iwashi, akakin, gold, holo, mirror, chartreuse, pink, zebra; glow com e sem luz; keimura com e sem UV; molde curto;
- celular 390: o módulo cabe numa tela e não há rolagem lateral;
- comparar cada cor com as 3 fotos reais.

## 10. Trabalho em andamento (atualize ao retomar)
- **Branch:** `claude/confident-dijkstra-lo5mi0` (sem PR em 27/11/2026). Tem o molde longo novo (`MOLDES`, perfil novo em `jig3d-perfis.json`), a correção do texto (a textura do texto é lida fora do `if`; dentro dele a GPU errava o mipmap e desenhava traços finos em volta) (`girar()` já está no main). Para retomar num chat novo: `git fetch origin claude/confident-dijkstra-lo5mi0` e trabalhar a partir dele.
- **Esperando o dono:** aprovar o molde longo novo (vídeo da volta e closes já enviados em iwashi).
- **Pendências do molde novo:** (1) nariz mais anguloso e alto, como no jig real; (2) cauda terminando em ponta fina na linha do dorso (hoje fecha no centro); (3) espessura medida numa foto de frente; (4) conferir as 22 cores, sobretudo **gold**, que ganhou reflexos rosados em "V" fortes com os flancos curvos; (5) celular 390.
- **JIG3D-04 (GPT):** `docs/prompts-gpt/JIG3D-04.md` + `docs/prompts-gpt/anexos/pacote-jig3d-04.zip` pedem ao GPT para trocar o corpo do molde longo pelo modelo 3D dele, mantendo pintura, luz e efeitos. O contrato da malha (atributo `paintCoord` = t, s, flanco, y local; eixos; escala; `medidas(t)`) está em `CONTRATO-MALHA.md` dentro do ZIP. Quando o ZIP voltar: testar com `previa/`, comparar com o molde atual e com as fotos, revisar o `SKILL-atualizacao.md` dele antes de mexer nesta skill.
