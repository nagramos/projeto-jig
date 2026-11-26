# JIG3D-01: nova renderização do jig 3D (provador de cores da home)

Como usar: abra o ChatGPT no modo mais forte da sua assinatura (raciocínio estendido e, se houver, Canvas ou execução de código). Anexe o ZIP `pacote-jig3d.zip` e cole o bloco abaixo. Quando o GPT devolver o ZIP, mande para o Claude testar no site antes de qualquer merge.

O pacote tem:
- `demo-atual.html`: a versão aprovada, que abre direto no navegador (three.js r149 pela internet);
- `codigo/jig3d.js`: o módulo usado no site (geometria, pinturas, luz, olho, texto, aura);
- `codigo/jig3d-perfis.json`: perfis medidos (longo e curto);
- `codigo/ProvadorCores.astro` e `codigo/estilos-provador.css`: como o módulo é usado na home;
- `codigo/extrair-perfil.py`: como os perfis foram medidos nas fotos oficiais;
- `MANUAL-jig3d.md`: todas as regras aprovadas pelo dono;
- `dados/cores-termos.json`: os 22 termos de cor;
- `fotos-reais/`: as 3 fotos reais de cada cor (`<termo>-1.webp` a `-3.webp`), que são a referência de cor.

```text
VOCÊ É O DIRETOR TÉCNICO DE 3D DO JIGPEDIA (jigpedia.com), uma enciclopédia de metal jigs de pesca, sem loja.
O site tem na home um "provador de cores": um jig 3D FICTÍCIO, desenhado em código, que gira e troca de cor
num dial com 22 cores (glow, iwashi, gold, pink, zebra, silver, akakin, blue pink, green gold, keimura,
chartreuse, holo, purple, candy, back, katakuchi, aji, flash, kibinago, red head, mirror, saba).
Ao lado do jig ficam 3 fotos reais de cada cor. Anexei o pacote completo da versão aprovada.

TAREFA
Criar uma ALTERNATIVA mais leve e mais bonita (mais realista) do jig 3D, sem mudar o que já foi aprovado.
Leia primeiro MANUAL-jig3d.md e abra demo-atual.html para ver o resultado atual.

O QUE DEVE MELHORAR
1. Realismo da pintura: degradê dorso→flanco→ventre, pó metálico, película iridescente (holográfica) e
   verniz, comparando cada cor com as 3 fotos em fotos-reais/. Holo deve parecer papel holográfico de verdade
   (arco-íris que muda com o ângulo), mas SEM relevo de escamas (relevo foi testado e rejeitado pelo dono).
2. Forma: manter os 2 moldes (longo e curto) e as proporções de jig3d-perfis.json; melhorar quinas, pontas,
   espessura e a transição da cabeça, com laterais planas como um jig de metal real.
3. Luz: estúdio de foto de produto (riscos de luz no metal, contorno dos dois lados), sem estourar as cores
   claras (glow, zebra, keimura) e sem lavar as fortes (chartreuse, pink).
4. Leveza: hoje a textura de cor (1024x512) é pintada pixel a pixel em JavaScript a cada troca de cor.
   Proponha algo mais leve e rápido no celular (por exemplo, pintura em shader GLSL com uniforms por cor,
   menos polígonos, sem canvas grande), mantendo a qualidade. Meta: abrir em menos de 1 s num celular médio
   e manter 60 quadros por segundo; pausar quando a seção sai da tela.

O QUE NÃO PODE MUDAR (regras do dono)
- É um jig fictício: nada de marca, logo, texto ou desenho de modelo real.
- Olho: preto, com um ponto branco grande voltado para a cauda e lente de verniz por cima.
- Texto "Jigpedia 26g" perto da cauda, nos dois lados, meia altura de letra abaixo do centro, SEM borda.
  Cor do texto: preto em glow, iwashi, pink, green gold, keimura, chartreuse e purple; branco em gold, silver,
  akakin e holo; vermelho #d4432a na zebra; nos demais, preto se a pintura for clara e branco se for escura.
- Zebra: listras até a barriga. Iwashi: pintas irregulares só depois do texto. Keimura (luz normal): dorso
  azul-lavanda, meio claro e metade de baixo violeta com divisa ondulada (foto keimura-1.webp).
- Glow e zebra: botão "Apagar a luz" (cena escura e o jig brilha, a barriga do glow mais forte).
  Keimura: botão "Simular luz UV" (cena violeta, brilho lilás). Com a luz acesa, glow, zebra e keimura têm
  uma aura suave em volta, que some ao apagar a luz.
- Giro só no eixo vertical; arrastar gira; troca de cor ou molde com meia volta; com prefers-reduced-motion,
  nada gira e a troca é instantânea.
- O jig inteiro sempre cabe na largura do palco (celular de 390 px e desktop), com folga para as argolas.
- Não usar aviso de "ilustração" na página.

FORMATO DA ENTREGA (para o Claude encaixar no site sem mexer no resto)
- Um módulo JavaScript ES (jig3d.js) com a MESMA interface do atual:
    export function montarJig(THREE, palco, { reduz }) -> { pinta(slug), molde('longo'|'curto'), escuro(bool), temLuz(slug) }
  e export const PINTURAS (ou equivalente) com as 22 receitas.
- Usar three.js 0.149 (o site já usa essa versão; tem MeshPhysicalMaterial com iridescence). Se propuser
  outra versão, explique o ganho e o custo.
- Sem arquivos de modelo 3D externos, a menos que o ganho seja grande; se usar, no máximo um .glb pequeno
  (menos de 150 KB) e diga por quê.
- Um demo.html que abre direto no navegador com o dial das 22 cores, os 2 moldes, os botões de luz e as
  3 fotos reais de cada cor ao lado, para comparar.
- Um LEIA-PRIMEIRO.md com: o que mudou e por quê, o peso (KB) e o tempo de carga medido, o que não deu
  para fazer, e uma tabela das 22 cores com como cada uma foi feita.
- Entregue tudo num ZIP. Não invente dados; quando algo for escolha estética sua, diga.
```

## Antes de enviar
- O prompt ainda não foi testado no GPT.
- O retorno passa pelo Claude: teste no celular e no desktop, comparação com a versão atual e prévia do site antes do merge.
