# Jigpedia · provador 3D · JIG3D-03

Extraia o ZIP e abra `demo.html` no navegador. A demo funciona offline, com three.js r149 local e as 66 fotos do pacote. Escolha uma cor pelo dial ou pelas setas. Também é possível abrir uma cor diretamente, por exemplo, com `demo.html#holo`.

## Revisão JIG3D-03

- O Glow entra com a luz apagada e a emissão verde já ativa. “Acender a luz” restaura a iluminação de estúdio. “Apagar a luz” volta ao modo escuro. Ao selecionar Glow de novo, ele volta ao padrão escuro.
- Gold ganha reflexos móveis de metal polido sobre pigmento dourado quente, granulação de brilho e película holográfica.
- Silver combina pigmento prateado, reflexos mais definidos de metal polido e película holográfica mais visível.
- Chartreuse recebe a mesma trama óptica do Holo em intensidade menor, com o amarelo-esverdeado como cor dominante.
- A inscrição permanece 25% menor, na mesma posição nos dois moldes. O pacote mantém as 22 pinturas e as 66 fotos reais.

## Integração na home

Copie `jig3d.js` e `jig3d-perfis.json` para a pasta dos arquivos equivalentes no projeto Astro/Vite da Jigpedia. Se o componente em uso corresponder ao original fornecido, aplique também o `ProvadorCores.astro` incluído. Em um componente com alterações posteriores, porte apenas a lógica de sincronização do botão. Após `pinta(slug)`, leia `jig.luzApagada()` para configurar o rótulo e o estado do botão. O three.js 0.149 do site continua compatível. A pasta `vendor/`, o HTML e a cópia das 66 fotos servem à demo local.

O módulo exporta `PINTURAS` com as 22 receitas e mantém o contrato abaixo.

```js
const jig = montarJig(THREE, palco, { reduz });
jig.pinta('holo');
jig.molde('curto');
jig.pinta('glow');
jig.luzApagada(); // true ao entrar em Glow.
jig.escuro(false); // Acende a luz.
jig.temLuz('keimura'); // 'uv'. Glow e Zebra retornam 'glow'.
```

## Renderização

- **Pintura.** A GPU combina pigmentos do dorso ao ventre, pó metálico, película e verniz no mesmo shader. A troca atualiza parâmetros e usa a mesma máscara tipográfica de 384 × 96. O módulo anterior reconstruía duas imagens de 1024 × 512 a cada troca.
- **Forma.** A malha usa os perfis originais e os comprimentos de 3,4 e 2,0. Os dois moldes têm flancos planos com uma curvatura leve junto ao bisel e pontas fechadas. A cabeça afina gradualmente na espessura perto da argola. Cada corpo usa 4.200 triângulos, ante 44.800 no módulo original. O molde curto é construído no primeiro uso.
- **Luz.** Réguas horizontais, painéis amplos e luzes de contorno são calculados pela direção do reflexo. A compressão suave das altas luzes conserva o tom do Chartreuse e do Pink. No Holo, o espectro se desloca com o ângulo sobre o flanco liso. A lente do olho é simulada pelo próprio verniz do shader.
- **Interação.** O giro e o arrasto usam o eixo vertical. Cor e molde são aplicados no meio de uma volta de 180°. A preferência por movimento reduzido elimina o giro e a pulsação da aura. O renderizador pausa quando o palco sai da tela ou a aba fica oculta. Glow e Zebra têm modo escuro, e Keimura tem simulação UV. A aura desaparece nesses modos.

## Peso e desempenho medidos

Valores em kB decimais. No site, com three.js já instalado, o módulo e os perfis somam **33,8 kB brutos** ou **11,4 kB em gzip** antes do empacotamento do Astro. O HTML da demo tem **53,5 kB**, o three.js local tem **608,1 kB** e as 66 fotos somam **543,9 kB**. A demo carrega somente as três imagens ligadas à cor selecionada.

| Teste local | Módulo atual | Alternativa |
| --- | ---: | ---: |
| Do início da navegação ao primeiro quadro com o jig, mediana de cinco aberturas em 390 px | 473 ms | 60 ms |
| Do início da montagem ao primeiro quadro, mediana nas mesmas cinco aberturas | 452 ms | 41 ms |
| Tempo síncrono de `pinta()` em movimento reduzido, mediana sobre 22 cores × 5 aberturas | 39,4 ms | Abaixo da resolução de 0,1 ms do cronômetro |
| Glow e Holo em giro contínuo, viewport de 390 px | 9,5 e 10,0 fps | 60,0 e 59,6 fps |
| Glow e Holo em giro contínuo, viewport de 1.280 px | 10,2 e 9,2 fps | 60,0 e 60,0 fps |

Medições no Chromium 133 headless com SwiftShader. Os dois módulos usaram o mesmo palco e o mesmo arquivo local do three.js, com DPR 2 em 390 px e DPR 1 em 1.280 px. O primeiro quadro é o primeiro ciclo de animação após o desenho do jig. Os fps contam quadros de desenho distintos durante 2,4 s após a estabilização de cada cor. Em uma abertura adicional da **demo completa** a 390 px com `file://`, o primeiro quadro ocorreu em **141 ms**.

A verificação desta revisão cobriu as 22 cores e suas três fotos, os dois flancos, os moldes, a troca rápida de cor, os três modos de luz, a pausa fora da tela, o movimento reduzido, a largura de 390 px e a comparação com fotos sem WebGL. O shader também foi verificado com WebGL 1. A meta de tempo e fluidez em celular físico segue para validação na prévia da home, pois os números acima vieram de emulação local com WebGL por software.

## Receitas das 22 cores

As receitas são interpretações visuais dos três exemplares de cada cor. Os matizes, a granulação, o contraste e a intensidade da película são escolhas estéticas para um corpo fictício. O modo UV representa a fluorescência como efeito visual.

| Cor | Como foi feita |
| --- | --- |
| Glow | Pigmento fosforescente marfim esverdeado com dorso sálvia e ventre mais claro. Abre no escuro, com emissão mais forte no ventre. Na luz de estúdio, o pigmento e uma aura suave aparecem. |
| Iwashi | Dorso azul-petróleo, ombro turquesa, flanco prateado, linha lateral fina e pintas irregulares apenas após a inscrição. |
| Gold | Pigmento dourado com ombro âmbar e ventre champanhe. A película holográfica e as faixas de brilho móvel realçam o metal. |
| Pink | Magenta forte no dorso e no ombro, flanco rosa brilhante e ventre rosa claro. Reflexos suaves conservam a saturação. |
| Zebra | Listras alternam pigmento claro fosforescente e metal escuro em toda a seção até a barriga. Só as faixas claras emitem luz. |
| Silver | Metal frio de baixa rugosidade, flanco prata, reflexos de estúdio com recortes escuros e película holográfica. |
| Akakin | Dorso vermelho-escuro, ombro vermelho vivo e flanco ouro com grão metálico. |
| Blue pink | Dorso cobalto, prata azulada no flanco e rosa vivo no ventre. |
| Green gold | Dorso verde-esmeralda, flanco dourado e ventre âmbar. Verniz e pó metálico realçam a transição. |
| Keimura | Dorso azul-lavanda, centro perolado e metade inferior violeta, com divisa ondulada conforme a primeira foto. Em UV, a cena fica violeta e o corpo ganha brilho lilás. |
| Chartreuse | Verde-limão no dorso, amarelo-esverdeado vivo no flanco e película holográfica suave que varia com o ângulo. |
| Holo | Prata azulada sob película óptica lisa. Película intensa com arco-íris visível no flanco e mudança de matiz conforme o jig gira. |
| Purple | Violeta-escuro no dorso, flanco ametista e ventre lavanda. Pó e película sutis. |
| Candy | Faixas suaves de rosa, ciano e amarelo, com dorso rosa, ventre dourado claro e reflexos discretos de película. |
| Back | Dorso rosa concentrado, transição curta para prata fria no restante da lateral. |
| Katakuchi | Dorso grafite azulado, flanco prata e filete azul estreito. |
| Aji | Dorso oliva, flanco bege acinzentado, ventre pérola e uma linha dourada delicadamente curva. |
| Flash | Prata fria com baixa rugosidade, partículas brilhantes, reflexos concentrados e iridescência discreta. |
| Kibinago | Dorso grafite-azulado, faixa metálica azul estreita, filete dourado fino acima e ventre prata. |
| Red head | Cabeça vermelho-vivo com transição gradual para o branco perolado. A película holográfica aparece no corpo claro. |
| Mirror | Cromo liso de baixa rugosidade. Reflexos bem definidos e recorte escuro conforme o ângulo. |
| Saba | Dorso azul-petróleo com barras escuras onduladas e irregulares, flanco verde-azulado e ventre prateado. |
