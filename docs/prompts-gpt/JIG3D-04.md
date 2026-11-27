# JIG3D-04: aplicar o modelo 3D do GPT ao jig 3D do site (pintura, luz e efeitos do Jigpedia)

Como usar: abra no ChatGPT a **mesma conversa em que está o modelo 3D**, no modo mais forte da sua assinatura (raciocínio estendido e execução de código). Anexe o ZIP `anexos/pacote-jig3d-04.zip`, cole o bloco abaixo e envie. Quando o GPT devolver o ZIP, mande para o Claude testar antes de qualquer mudança no site.

O pacote tem:
- `demo-atual.html`: o jig como está hoje, que abre direto no navegador. Tem as 22 cores, os 2 moldes, os botões de luz, o controle de ângulo e as 3 fotos reais de cada cor;
- `CONTRATO-MALHA.md`: o que o shader exige de uma malha (eixos, escala e o atributo `paintCoord`);
- `MANUAL-jig3d.md`: a skill do jig 3D, com todas as regras aprovadas pelo dono;
- `codigo/`: `jig3d.js` (módulo inteiro: geometria, 22 receitas, shader, olho, texto, aura), `jig3d-perfis.json`, `ProvadorCores.astro`, `estilos-provador.css` e `extrair-perfil.py`;
- `dados/cores-termos.json` e `fotos-reais/` (3 fotos por cor);
- `referencia-forma/`: as 4 fotos de forma enviadas pelo dono, o perfil medido, a comparação com o molde atual, os closes e um vídeo de uma volta completa.

```text
VOCÊ É O DIRETOR TÉCNICO DE 3D DO JIGPEDIA (jigpedia.com), uma enciclopédia de metal jigs de pesca, sem loja.
Nesta conversa você já tem um MODELO 3D de jig. Agora o objetivo é usar ESSE modelo como corpo do jig 3D do
site, mantendo TODA a pintura, a luz e os efeitos que já temos. Anexei o pacote completo da versão atual.

LEIA PRIMEIRO, NESTA ORDEM
1. CONTRATO-MALHA.md: o shader não usa UV nem textura de cor; ele lê, vértice a vértice, um atributo
   vec4 "paintCoord" = (t ao longo do comprimento, s do ventre ao dorso, flanco com sinal do lado, y local).
2. MANUAL-jig3d.md: regras aprovadas pelo dono.
3. codigo/jig3d.js: criarCorpo(), medidas(t), criarArgola(), o shader FRAGMENTO e montarJig().
4. Abra demo-atual.html e gire o jig em várias cores, com e sem luz.
5. referencia-forma/: fotos do jig de referência (só para proporção) e renders do molde atual.

TAREFA
1. Preparar o seu modelo para o contrato: cabeça em +X, dorso em +Y, flancos em ±Z, comprimento 3,4
   (x de -1,7 a +1,7), centrado na origem; só o corpo (as argolas podem continuar geradas no código).
   Corpo liso, sem relevo de escamas. No máximo ~8.000 triângulos.
2. Gerar paintCoord para cada vértice como no item 4 do contrato, e a tabela medidas(t) (64 fatias:
   centro, meiaAltura, meiaEspessura). A face plana do flanco deve ter |flanco| >= 0,97; o texto e o
   olho só aparecem onde |flanco| > 0,65.
3. Ligar o modelo ao módulo: ele SUBSTITUI o molde "longo". O molde "curto" continua gerado em código,
   como hoje. A pintura (22 receitas em PINTURAS), o shader, a luz de estúdio, o glow, a luz UV da keimura,
   a aura, o olho e o texto NÃO mudam; só muda de onde vem a geometria do longo.
   Se para ficar bom for preciso ajustar o olho (t, desvio, raio) ou a posição das argolas, ajuste e diga.
4. Conferir no demo, em pelo menos: iwashi, gold, holo, mirror, chartreuse, zebra, glow com e sem luz,
   keimura com e sem UV, e o molde curto. Gire uma volta inteira: sem buracos, sem costuras visíveis, sem
   faixas de sombra erradas, texto legível dos dois lados.

O QUE NÃO PODE MUDAR (regras do dono)
- É um jig fictício: nada de marca, logo, texto ou desenho do modelo real usado como referência.
- Olho preto, com ponto branco grande voltado para a cauda e lente de verniz; texto "Jigpedia 26g" perto da
  cauda, nos dois lados, sem borda, com as cores definidas no manual.
- Giro só no eixo vertical; arrastar gira; troca de cor ou molde com meia volta; com prefers-reduced-motion,
  nada gira e a troca é instantânea. O jig inteiro cabe na largura do palco (celular de 390 px e desktop).
- A interface do módulo continua a mesma:
    export function montarJig(THREE, palco, { reduz }) -> { pinta(slug), molde('longo'|'curto'), escuro(bool),
      temLuz(slug), luzApagada(), girar(radianos) }
    export const PINTURAS
- three.js 0.149 (o site já usa). Se carregar arquivo .glb, use GLTFLoader da própria three 0.149
  (three/examples/jsm/loaders/GLTFLoader.js) e diga quanto pesa; atributos próprios no glTF começam com
  "_" (por exemplo _PAINTCOORD) e o GLTFLoader os entrega em minúsculas: renomeie para "paintCoord" ao
  carregar. Alternativa aceita: posições e índices quantizados num .bin ou embutidos no JS.
- Peso: o modelo do longo deve ficar abaixo de 150 KB (de preferência abaixo de 80 KB). Meta de carga:
  abrir em menos de 1 s num celular médio e manter 60 quadros por segundo.
- Se o modelo não carregar, o site precisa continuar funcionando (o molde longo atual, gerado em código,
  serve de reserva).

FORMATO DA ENTREGA (para o Claude encaixar no site sem mexer no resto)
- codigo/jig3d.js atualizado (mesma interface) e o arquivo do modelo (.glb ou .bin), com paintCoord pronto;
- codigo/jig3d-perfis.json (ou um JSON novo) com medidas(t) do modelo;
- se a geração de paintCoord for offline, o script usado (Python ou Node), para o Claude refazer depois;
- demo.html que abre direto no navegador, igual ao demo-atual.html mas com o seu modelo no molde longo;
- capturas: o longo em iwashi de lado, a 45°, quase de frente e quase de trás; glow com a luz apagada;
  keimura em UV;
- SKILL-atualizacao.md: o texto novo para as seções 0 (arquivos), 1 (tecnologia) e 2 (moldes) do
  MANUAL-jig3d.md, explicando de onde vem o modelo, como gerar paintCoord e como trocar o modelo no futuro;
- LEIA-PRIMEIRO.md: o que mudou e por quê, peso (KB) e triângulos, tempo de carga medido, o que não deu
  para fazer, e o que foi escolha estética sua.
- Entregue tudo num ZIP. Não invente medidas; quando algo for estimado, diga.
```

## Antes de enviar
- O prompt ainda não foi testado no GPT.
- O retorno passa pelo Claude: teste no celular e no desktop, comparação lado a lado com o molde atual e com as fotos, e prévia do site antes do merge. Depois, atualizar a skill `jigpedia-jig-3d` com o `SKILL-atualizacao.md` revisado.
