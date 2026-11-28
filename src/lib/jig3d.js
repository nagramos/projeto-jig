// Provador de cores da Jigpedia. Compatível com three.js r149.
import PERFIS from './jig3d-perfis.json';

const PADRAO = {
  liso: 0, iwashi: 1, zebra: 2, keimura: 3, candy: 4, katakuchi: 5,
  aji: 6, kibinago: 7, cabeca: 8, saba: 9, glow: 10,
};

// Pigmentos em sRGB, na ordem dorso, ombro, flanco e ventre.
// A película e o pó atuam apenas na resposta à luz.
function receita(cores, metal, rugosidade, pelicula, po, extras = {}) {
  return { cores, metal, rugosidade, pelicula, po, ...extras };
}

export const PINTURAS = {
  glow: receita(['849189', 'b5c29e', 'd3dbc3', 'e4e9d4'], .03, .36, 0, 0,
    { padrao: PADRAO.glow, luz: 'glow', aura: 'b9edab', tinta: '161a21', exposicao: .85 }),
  iwashi: receita(['073e69', '087fa6', '84bfce', 'ebedf0'], .66, .21, .34, .28,
    { padrao: PADRAO.iwashi, tinta: '161a21' }),
  gold: receita(['875213', 'c28724', 'dfaa37', 'eccc6e'], .98, .090, .68, .48,
    { tinta: 'ffffff', reflexoMetalico: 1 }),
  pink: receita(['a70b52', 'eb1679', 'f54c9d', 'f2bace'], .32, .23, .20, .20,
    { tinta: '161a21' }),
  zebra: receita(['a5b4a2', 'c3ceba', 'd8e0d2', 'e3ebd9'], .52, .24, .35, .12,
    { padrao: PADRAO.zebra, luz: 'glow', aura: 'a6eea7', tinta: 'd4432a', exposicao: .91 }),
  silver: receita(['647486', 'a9b7c3', 'd3dce4', 'e6ecf0'], .99, .072, .77, .51,
    { tinta: 'ffffff', reflexoMetalico: 1.12 }),
  akakin: receita(['811b16', 'c23220', 'd99427', 'ecc45f'], .85, .18, .25, .37,
    { tinta: 'ffffff' }),
  'blue-pink': receita(['12387d', '1275be', 'adcadb', 'e64f91'], .66, .20, .33, .26),
  'green-gold': receita(['134b2e', '27864e', 'c59927', 'e3b44e'], .82, .18, .27, .32,
    { tinta: '161a21' }),
  keimura: receita(['53529d', '8d9ed9', 'cddbf1', '6864b8'], .24, .27, .20, .10,
    { padrao: PADRAO.keimura, luz: 'uv', aura: 'ad98fb', tinta: '161a21', exposicao: .89 }),
  chartreuse: receita(['7b9c0c', 'b0d310', 'daeb26', 'e9f05f'], .12, .29, 0, .09,
    { tinta: '161a21', exposicao: .93 }),
  holo: receita(['536779', '8f9eac', 'bcc7d0', 'e0e6ea'], .89, .15, 1, .24,
    { tinta: 'ffffff' }),
  purple: receita(['30136e', '5925a7', '8750cd', 'a488d7'], .45, .22, .26, .23,
    { tinta: '161a21' }),
  candy: receita(['df4b82', 'ecadbf', 'eedec4', 'e9ce78'], .42, .23, .44, .22,
    { padrao: PADRAO.candy }),
  back: receita(['b62964', 'df6495', 'c7c4cb', 'ebebed'], .60, .21, .18, .24),
  katakuchi: receita(['171d32', '394b69', 'a8afba', 'e0e3e8'], .79, .17, .39, .23,
    { padrao: PADRAO.katakuchi }),
  aji: receita(['4f4826', '817c3d', 'b1ad78', 'e4e1cb'], .73, .21, .23, .32,
    { padrao: PADRAO.aji }),
  flash: receita(['718294', 'a3b3c2', 'd2dce5', 'e9edf2'], .94, .10, .54, .49),
  kibinago: receita(['1b2c40', '44617a', '98b9cb', 'eaeeed'], .81, .17, .35, .24,
    { padrao: PADRAO.kibinago }),
  'red-head': receita(['8794a5', 'b8c6cf', 'e7edf2', 'f3f4ee'], .70, .20, .63, .24,
    { padrao: PADRAO.cabeca }),
  mirror: receita(['9aa4af', 'cbd2db', 'e3e7ec', 'e2e6ed'], 1, .035, 0, 0),
  saba: receita(['102a3b', '35777e', '9bb8bf', 'e5e9ed'], .72, .20, .27, .26,
    { padrao: PADRAO.saba }),
};

// O curto fica um pouco maior que a escala exata para não sumir no palco; as argolas não mudam.
const COMPRIMENTOS = { longo: 3.4, curto: 2.4 };
const PERFIL_LATERAL = [
  [-1, 0], [-.985, .35], [-.94, .62], [-.85, .85], [-.73, .960],
  [-.50, .986], [-.25, .997], [0, 1], [.25, .997], [.50, .986], [.73, .960],
  [.85, .85], [.94, .62], [.985, .35], [1, 0],
];
const SECAO = PERFIL_LATERAL.concat(
  PERFIL_LATERAL.slice(1, -1).reverse().map(([altura, flanco]) => [altura, -flanco]),
);
const ANEIS_DA_PONTA = [.0015, .0045, .009, .016, .026, .036];
const ANEIS = [
  ...ANEIS_DA_PONTA,
  ...Array.from({ length: 63 }, (_, i) => .05 + .90 * i / 62),
  ...ANEIS_DA_PONTA.map(t => 1 - t).reverse(),
];
const VOLTA = Math.PI * 2;
const MEIA_VOLTA_MS = 470;
const GIRO_AUTOMATICO = .00030; // rad/ms (uma volta em ~21 s)
const VOLTA_DO_GIRO_MS = 3500; // parado esse tempo depois do toque, o giro automático volta
const RAMPA_DO_GIRO_MS = 1200;
const INCLINACAO_MAX = 30 * Math.PI / 180;
const INCLINACAO_POR_PX = INCLINACAO_MAX / 130;
const limitar = (valor, min, max) => Math.max(min, Math.min(max, valor));
const interpolar = (a, b, f) => a + (b - a) * f;
const suavizar = f => f * f * (3 - 2 * f);

function componenteSRGB(hex, offset) {
  return parseInt(hex.slice(offset, offset + 2), 16) / 255;
}

function corLinearDaReceita(hex) {
  return [0, 2, 4].map(offset => {
    const valor = componenteSRGB(hex, offset);
    return valor <= .04045 ? valor / 12.92 : ((valor + .055) / 1.055) ** 2.4;
  });
}

function corLinear(THREE, hex) {
  return new THREE.Vector3(...corLinearDaReceita(hex));
}

function corDaTinta(pintura) {
  if (pintura.tinta) return pintura.tinta;
  // Usa o gradiente no flanco como referência de contraste (s=0).
  // As faixas claras da Candy mantêm a mesma escolha de tinta nesse ponto.
  const f = suavizar(.12 / .47);
  const cor0 = corLinearDaReceita(pintura.cores[2]);
  const cor1 = corLinearDaReceita(pintura.cores[1]);
  const canais = cor0.map((valor, i) => {
    const linear = interpolar(valor, cor1[i], f);
    return linear <= .0031308 ? 12.92 * linear : 1.055 * linear ** (1 / 2.4) - .055;
  });
  const luminancia = canais[0] * .2126 + canais[1] * .7152 + canais[2] * .0722;
  return luminancia > .55 ? '161a21' : 'ffffff';
}

function amostrar(v, t) {
  const i = t * (v.length - 1);
  const k = Math.min(Math.floor(i), v.length - 2);
  return interpolar(v[k], v[k + 1], i - k);
}

function criarCorpo(THREE, perfil, comprimento) {
  function medidas(t) {
    const dorso = amostrar(perfil.top, t);
    const ventre = amostrar(perfil.bot, t);
    const altura = (dorso - ventre) * comprimento;
    const centro = (dorso + ventre) * .5 * comprimento;
    // Fecha as pontas dentro das curvas medidas. Preserva as alturas do
    // arquivo ao longo do corpo e o raio de espessura de 15% da altura.
    const borda = Math.min(1, t / .036, (1 - t) / .029);
    const ponta = Math.sqrt(1 - (1 - borda) ** 2);
    const ombroCabeca = suavizar(limitar((t - .79) / .18, 0, 1));
    return { centro, meiaAltura: altura * .5 * ponta,
      meiaEspessura: altura * .15 * ponta * (1 - .14 * ombroCabeca) };
  }

  const vertices = [];
  const coordenadas = [];
  const indices = [];
  const lados = SECAO.length;
  function vertice(t, altura, flanco, dimensoes) {
    const y = altura * dimensoes.meiaAltura;
    vertices.push((t - .5) * comprimento, dimensoes.centro + y, flanco * dimensoes.meiaEspessura);
    coordenadas.push(t, altura, flanco, y);
  }

  vertice(0, 0, 0, medidas(0));
  for (const t of ANEIS) {
    const dimensoes = medidas(t);
    for (const [altura, flanco] of SECAO) vertice(t, altura, flanco, dimensoes);
  }
  const pontaCabeca = vertices.length / 3;
  vertice(1, 0, 0, medidas(1));

  const ultimoAnel = 1 + (ANEIS.length - 1) * lados;
  for (let j = 0; j < lados; j++) {
    const proximo = (j + 1) % lados;
    indices.push(0, 1 + j, 1 + proximo);
    for (let i = 0; i < ANEIS.length - 1; i++) {
      const a = 1 + i * lados;
      const b = a + lados;
      indices.push(a + j, b + j, a + proximo, b + j, b + proximo, a + proximo);
    }
    indices.push(ultimoAnel + j, pontaCabeca, ultimoAnel + proximo);
  }

  const geometria = new THREE.BufferGeometry();
  geometria.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometria.setAttribute('paintCoord', new THREE.Float32BufferAttribute(coordenadas, 4));
  geometria.setIndex(indices);
  geometria.computeVertexNormals();
  return { geometria, medidas };
}

function criarArgola(THREE, raio, arame) {
  const geometria = new THREE.TorusGeometry(raio, arame, 8, 28);
  const coordenadas = new Float32Array(geometria.attributes.position.count * 4);
  for (let i = 0; i < coordenadas.length; i += 4) coordenadas[i] = -2;
  geometria.setAttribute('paintCoord', new THREE.BufferAttribute(coordenadas, 4));
  return geometria;
}

function mascaraDoTexto(THREE) {
  const tela = document.createElement('canvas');
  tela.width = 1024;
  tela.height = 256;
  const ctx = tela.getContext('2d');
  ctx.font = '900 181px Verdana, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fff';
  // Mantém a mesma ancoragem ao reduzir a inscrição nos dois eixos.
  ctx.translate(512, 131);
  ctx.scale(.75, .75);
  ctx.fillText('Jigpedia 26g', 0, 0, 992);
  const textura = new THREE.CanvasTexture(tela);
  textura.anisotropy = 8; // three limita ao máximo da placa
  return textura;
}

const VERTICE = /* glsl */ `
attribute vec4 paintCoord; // comprimento, altura normalizada, lado, altura local
varying vec4 vPaint;
varying vec3 vNormalMundo;
varying vec3 vPosicaoMundo;
void main() {
  vec4 posicao = modelMatrix * vec4(position, 1.0);
  vPaint = paintCoord;
  vNormalMundo = mat3(modelMatrix) * normal;
  vPosicaoMundo = posicao.xyz;
  gl_Position = projectionMatrix * viewMatrix * posicao;
}
`;

const FRAGMENTO = /* glsl */ `
uniform vec3 pigmentos[4];
uniform vec4 acabamento;
uniform float reflexoMetalico;
uniform vec3 tinta;
uniform vec3 olho; // posição x no corpo, desvio vertical e raio
uniform float comprimento;
uniform float exposicao;
uniform int padrao;
uniform int modoLuz; // 0 estúdio, 1 glow, 2 UV
uniform sampler2D etiqueta;
varying vec4 vPaint;
varying vec3 vNormalMundo;
varying vec3 vPosicaoMundo;

float faixa(float x, float meio, float raio, float borda) {
  return 1.0 - smoothstep(raio, raio + borda, abs(x - meio));
}

float aleatorio(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

vec3 espectro(float fase) {
  return .49 + .45 * cos(6.2831853 * (fase + vec3(0.0, .66667, .33333)));
}

vec3 estudio(vec3 r, float rugosidade) {
  float desfoque = .032 + .34 * rugosidade;
  float frente = smoothstep(.15, .64, abs(r.z));
  float teto = faixa(r.y, .32, .020, desfoque) * faixa(r.x, -.13, .70, .16);
  float regua = faixa(r.y, -.32, .016, desfoque) * faixa(r.x, .03, .76, .17);
  float painel = faixa(r.y, .085, .085, .12 + desfoque) * faixa(r.x, -.29, .31, .26);
  float painelFrio = faixa(r.y, .06, .22, .15) * faixa(r.x, .49, .19, .35);
  float contornoA = faixa(r.x, -.88, .032, .065 + desfoque) * faixa(r.y, .10, .52, .19);
  float contornoB = faixa(r.x, .88, .032, .065 + desfoque) * faixa(r.y, .10, .52, .19);
  // Painéis laterais: quando o jig gira perto de 45°, o reflexo aponta para o lado
  // e as luzes da frente somem; aqui um painel largo e uma régua fina assumem.
  float lado = (1.0 - frente) * smoothstep(.50, .92, abs(r.x));
  float lateral = lado * (faixa(r.y, .10, .17, .16 + desfoque) * .78 + faixa(r.y, -.27, .018, desfoque) * .95);
  return vec3(.10, .125, .16) + lateral * vec3(.96, .95, .92) + frente * (
    teto * vec3(1.35, 1.29, 1.20) + regua * vec3(.73, .83, .92) +
    painel * vec3(.78, .73, .64) + painelFrio * vec3(.48, .56, .67)) +
    contornoA * vec3(.66, .81, 1.03) + contornoB * vec3(.76, .88, 1.05);
}

vec3 verniz(vec3 pigmento, vec3 reflexo, float metal, float incidencia, float po, float rugosidade) {
  // Preserva a cor do pigmento nas altas luzes e mantém as faixas neutras
  // do verniz visíveis no dourado e em tintas saturadas.
  vec3 difuso = pigmento * (.60 + .42 * incidencia);
  vec3 refletido = pigmento * (.39 + reflexo * (1.02 + po));
  float intensidade = max(max(reflexo.r, reflexo.g), reflexo.b);
  float lustre = smoothstep(.58, 1.52, intensidade) * (.25 - rugosidade * .27);
  return mix(difuso, refletido, metal) + lustre * mix(vec3(.77, .86, 1.0), pigmento, .35);
}

vec3 acabamentoClaro(vec3 cor) {
  // Compressão suave só nas altas luzes, com escala comum para RGB.
  float pico = max(max(cor.r, cor.g), cor.b);
  float excesso = max(pico - .63, 0.0);
  return pico <= .63 ? cor : cor * ((.63 + excesso / (1.0 + 2.0 * excesso)) / pico);
}

void main() {
  vec3 n = normalize(vNormalMundo);
  vec3 v = normalize(cameraPosition - vPosicaoMundo);
  float incidencia = .33 + .67 * max(0.0, dot(n, normalize(vec3(.12, .78, .57) * vec3(1.0, 1.0, sign(n.z)))));
  vec3 r = reflect(-v, n);

  if (vPaint.x < -1.0) {
    vec3 aco = mix(vec3(.17, .21, .25), estudio(r, .095) * vec3(.74, .81, .88), .76);
    float luz = modoLuz == 0 ? 1.0 : .20;
    gl_FragColor = vec4(acabamentoClaro(aco * luz), 1.0);
  } else {
    float t = vPaint.x;
    float s = vPaint.y;
    float face = smoothstep(.65, .97, abs(vPaint.z));
    float listras = 0.0;
    float mascararFoil = 1.0;
    float metal = acabamento.x;
    float rugosidade = acabamento.y;
    vec3 c = mix(pigmentos[3], pigmentos[2], smoothstep(-.96, -.12, s));
    c = mix(c, pigmentos[1], smoothstep(-.12, .35, s));
    c = mix(c, pigmentos[0], smoothstep(.35, .94, s));

    if (padrao == 1) {
      c = mix(c, vec3(.10, .24, .32), .43 * faixa(s, .11, .008, .025));
      float celula = floor(t * 16.0);
      float a = aleatorio(vec2(celula, 8.0));
      float b = aleatorio(vec2(celula, 6.0));
      vec2 p = vec2((fract(t * 16.0) - .49 + .20 * (a - .5)) * 1.2,
                    (s - .15 - .14 * b) * (2.5 + b));
      float mancha = (1.0 - smoothstep(.095 + .10 * a, .143 + .12 * a, length(p) + p.x * p.y))
        * smoothstep(.42, .44, t) * (1.0 - smoothstep(.81, .84, t));
      c = mix(c, vec3(.008, .014, .020), mancha);
      mascararFoil = 1.0 - mancha;
    } else if (padrao == 2) {
      listras = smoothstep(.12, .27, sin(45.0 * t + .80 * s + .27 * s * s + .20));
      // Onde passa o texto vermelho a listra escura fica mais rala, para a letra ler.
      float sobTexto = faixa(t, .24, .13, .05) * faixa(vPaint.w / comprimento, -.015, .036, .022);
      listras *= 1.0 - .62 * sobTexto;
      vec3 faixaEscura = mix(vec3(.073, .082, .091), vec3(.17, .20, .21), smoothstep(.45, .98, s));
      c = mix(c, faixaEscura, listras);
      metal = mix(.04, metal, listras);
      mascararFoil = listras;
      rugosidade = mix(.34, rugosidade, listras);
    } else if (padrao == 3) {
      float limite = -.07 + .068 * sin(t * 22.0) + .029 * sin(t * 60.0);
      vec3 meio = mix(pigmentos[2], pigmentos[1], smoothstep(.28, .77, s));
      meio = mix(meio, pigmentos[0], smoothstep(.72, .98, s));
      float claro = smoothstep(limite - .021, limite + .025, s);
      c = mix(pigmentos[3] * (1.0 + .13 * (limite - s)), meio, claro);
      // Verniz UV sobre base prateada: a metade clara é metálica, a violeta fica tinta.
      metal = mix(metal, .72, claro);
      rugosidade = mix(rugosidade, .16, claro);
    } else if (padrao == 4) {
      float posicao = t * 6.0 + .23 * s + .09;
      vec3 faixas = vec3(.80, .14, .37) * faixa(mod(posicao + 1.5, 3.0), 1.5, .17, .57);
      faixas += vec3(.06, .56, .81) * faixa(mod(posicao + .5, 3.0), 1.5, .17, .57);
      faixas += vec3(.84, .65, .12) * faixa(mod(posicao - .5, 3.0), 1.5, .17, .57);
      c = mix(faixas + vec3(.10), c, smoothstep(.40, .93, abs(s)) * .69 + .17);
    } else if (padrao == 5) {
      c = mix(c, vec3(.043, .145, .29), .52 * faixa(s, .22, .021, .047));
    } else if (padrao == 6) {
      c = mix(c, vec3(.78, .48, .055), .76 * faixa(s, .09 + .038 * sin(t * 6.0), .018, .037));
    } else if (padrao == 7) {
      // Kibinago: linha azul fina sobre o flanco prateado.
      float ondulacao = .016 * sin(t * 10.0) + .010 * sin(t * 23.0);
      float continuidade = .70 + .30 * faixa(t, .49, .34, .14);
      float ombro = faixa(s, .41 + ondulacao, .075, .13);
      float azul = faixa(s, .13 + ondulacao, .039, .047) * continuidade;
      float dourado = faixa(s, .23 + ondulacao, .012, .019) * continuidade;
      c = mix(c, vec3(.026, .090, .168), ombro * .48);
      c = mix(c, vec3(.018, .23, .50), azul * .94);
      c = mix(c, vec3(.60, .43, .12), dourado * .81);
    } else if (padrao == 8) {
      float limite = t + .030 * s + .008 * sin(s * 4.0);
      float cabeca = smoothstep(.705, .855, limite);
      vec3 vermelho = mix(vec3(.61, .020, .032), vec3(.32, .010, .018), smoothstep(.1, 1.0, s));
      c = mix(c, vermelho, cabeca);
      metal = mix(metal, .25, cabeca);
      mascararFoil = 1.0 - smoothstep(.70, .83, limite);
    } else if (padrao == 9) {
      // Barras de cavala com espaçamento e comprimento irregulares.
      float ondas = t * 13.7 + .34 * sin(t * 18.0) + .11 * sin(t * 56.0);
      ondas += .35 * sin(s * 7.2 + .85 * sin(t * 13.0)) + .24 * s;
      float terminos = .255 + .12 * sin(t * 41.0) + .06 * sin(t * 85.0);
      float largura = .20 + .05 * sin(t * 29.0);
      float borda = clamp(fwidth(ondas), .025, .16);
      float barras = (1.0 - smoothstep(largura, largura + borda, abs(fract(ondas) - .5)))
        * smoothstep(terminos, terminos + .11, s)
        * smoothstep(.02, .11, t) * (1.0 - smoothstep(.88, .98, t));
      c = mix(c, vec3(.005, .023, .040), barras * .92);
      mascararFoil = 1.0 - barras * .86;
    }

    vec3 bsdf = estudio(r, rugosidade);
    float brilhoPo = 0.0;
    if (acabamento.w > 0.0 && modoLuz == 0) {
      vec2 grao = vec2(t * comprimento * 218.0, s * 74.0);
      float cobertura = 1.0 - smoothstep(.65, 1.8, max(fwidth(grao.x), fwidth(grao.y)));
      float amostra = aleatorio(floor(grao));
      brilhoPo = cobertura * acabamento.w * (smoothstep(.81, .99, amostra) * .47 - .042);
    }
    vec3 cor = verniz(c, bsdf, metal, incidencia, brilhoPo, rugosidade);
    if (padrao == 3 && modoLuz == 0) {
      // O verniz UV acende violeta nas bordas, onde a superfície foge da câmera.
      cor += pow(1.0 - max(0.0, dot(n, v)), 2.6) * vec3(.32, .18, .75) * .95;
    }

    if (reflexoMetalico > 0.0 && modoLuz == 0) {
      // As duas fitas de estúdio deslizam sobre o metal conforme o ângulo.
      // Entre elas, um recorte escuro separa o reflexo do pigmento de base.
      float encontro = r.y + .24 * r.x + .20 * (t - .5);
      float principal = faixa(encontro, -.205, .024, .067);
      float secundaria = faixa(encontro, .26, .030, .083);
      float recorte = faixa(encontro, .10, .049, .065);
      float reflexoFaixa = principal * .84 + secundaria * .66;
      vec3 brilho = mix(c, vec3(.96, .98, 1.0), .30);
      cor = cor * (1.0 - .47 * recorte) + brilho * reflexoFaixa * reflexoMetalico;

      // Pontos de luz largos o bastante para aparecer no celular.
      vec2 grao = vec2(t * 127.0, s * 37.0);
      float contraste = 1.0 - smoothstep(.68, 1.5, max(fwidth(grao.x), fwidth(grao.y)));
      float sorte = aleatorio(floor(grao));
      float pontos = smoothstep(.90, .99, sorte) * contraste;
      cor += brilho * pontos * (.07 + reflexoFaixa * .31) * reflexoMetalico;
    }

    if (acabamento.z > 0.0 && modoLuz == 0) {
      // Película lisa. A direção refletida desloca o espectro de uma trama
      // óptica fina; a trama não muda o normal, a espessura nem o contorno.
      float forca = pow(acabamento.z, 1.72) * mascararFoil * (.40 + .60 * face);
      float altura = s * 4.5;
      float trilha = t * 32.0 + s * 1.8 + .39 * sin(altura * 2.7 + t * 11.0);
      float detalhe = 1.0 - smoothstep(.54, 1.3, max(fwidth(trilha), fwidth(altura)));
      vec2 celula = vec2(floor(trilha), floor(altura));
      float deslocamento = aleatorio(celula);
      float angulo = .75 * r.x + .53 * r.y;
      float fase = angulo + .48 * t + .11 * s;
      float abertura = .48 + .52 * cos(6.28318 * (angulo * .71 + .13 * deslocamento + t * .73));
      vec3 difracao = espectro(fase + detalhe * (.21 * deslocamento + .22 * fract(trilha)));
      float holo = smoothstep(.71, .98, acabamento.z);
      if (holo > 0.0) {
        // Holo: facetas em losango, cada uma um espelhinho com inclinação própria.
        vec2 q = vec2(t * comprimento, vPaint.w) * 34.0;
        vec2 d = vec2(q.x + q.y, q.x - q.y) * .7071;
        vec2 celulaF = floor(d);
        float sorteF = aleatorio(celulaF + 3.0);
        float sorteG = aleatorio(celulaF + 11.0);
        float nitidez = 1.0 - smoothstep(.30, .85, max(fwidth(d.x), fwidth(d.y)));
        // Vizinhas com tons próximos que correm juntos com o ângulo, como chapa prismática.
        vec3 difracaoF = espectro(fase + .38 * (sorteF - .5) + .55 * angulo * sorteG);
        float aberturaF = .45 + .55 * pow(.5 + .5 * cos(6.28318 * (angulo * 1.1 + 1.7 * sorteF)), 2.0);
        vec2 f = abs(fract(d) - .5);
        float aresta = smoothstep(.43, .5, max(f.x, f.y)) * nitidez;
        difracao = mix(difracao, mix(espectro(fase), difracaoF, nitidez), holo);
        abertura = mix(abertura, mix(.7, aberturaF, nitidez) * (1.0 - .35 * aresta), holo);
      }
      float luzFoil = smoothstep(.28, 1.04, max(bsdf.r, max(bsdf.g, bsdf.b)));
      float leitura = forca * mix(.32 + .68 * luzFoil, .58 + .42 * luzFoil, holo)
        * mix(.44 + .56 * abertura, .64 + .36 * abertura, holo);
      // Os pigmentos do dourado e do prateado continuam visíveis sob a película.
      // No Holo, a saturação e a intensidade ficam inteiramente com a película.
      leitura *= 1.0 + reflexoMetalico * .36;
      vec3 pelicula = cor * (.58 + .86 * difracao) + difracao * mix(.30, .52, holo);
      cor = mix(cor, pelicula, clamp(leitura * (1.0 + .46 * holo), 0.0, .94));
    }

    // A versão espelhada mantém um recorte escuro entre os painéis.
    float espelho = (1.0 - smoothstep(.038, .085, rugosidade)) * metal;
    float recorte = faixa(r.y, .085 - r.x * .13, .060, .033) * (.48 + .52 * smoothstep(-.93, .18, r.x));
    cor *= 1.0 - .70 * espelho * recorte;
    if (tinta.r > .90) cor *= mix(.58, 1.0, smoothstep(.10, .67, t));

    if (modoLuz == 0 && padrao == 10) {
      // Fosforescência perceptível à luz normal, com reforço no ventre.
      float fosforoVisivel = 1.0 - smoothstep(-.62, .62, s);
      cor += mix(vec3(.018, .056, .023), vec3(.090, .215, .065), fosforoVisivel);
    }
    if (modoLuz == 1) {
      float fosforo = padrao == 2 ? (1.0 - listras) * .85 : mix(.25, .92, 1.0 - smoothstep(-.62, .38, s));
      cor = cor * .056 + vec3(.13, .82, .29) * fosforo;
    } else if (modoLuz == 2) {
      float fluorescencia = .43 + .36 * smoothstep(.36, .95, abs(s))
        + .12 * sin(t * 6.0 + s * 3.0);
      cor = cor * vec3(.14, .06, .23) + vec3(.38, .16, .83) * fluorescencia;
    }

    {
      // A textura é lida sempre (fora de if) para o mipmap não errar na borda da faixa.
      float x = (t - .10) / .28;
      float y = vPaint.w / (.069 * comprimento) + .72;
      float dentro = step(.10, t) * step(t, .38) * step(0.0, y) * step(y, 1.0) * step(.04, face);
      float alfa = texture2D(etiqueta, vec2(vPaint.z > 0.0 ? x : 1.0 - x, clamp(y, 0.0, 1.0))).a * dentro;
      float brilhoDaTinta = tinta.r > .90 ? .96 : .64 + .23 * incidencia;
      vec3 corTinta = tinta * brilhoDaTinta;
      // No escuro a serigrafia bloqueia o fósforo: letra escura sobre a luz.
      if (modoLuz == 1) corTinta = vec3(.020, .024, .030);
      else if (modoLuz != 0) corTinta *= .42;
      cor = mix(cor, corTinta, alfa * face);
    }

    vec2 e = vec2((t - olho.x) * comprimento, vPaint.w - olho.y) / olho.z;
    float distancia = length(e);
    if (distancia < 1.05 && face > .05) {
      float borda = max(.017, fwidth(distancia));
      float mascara = (1.0 - smoothstep(1.0 - borda, 1.0 + borda, distancia)) * face;
      float ponto = 1.0 - smoothstep(.23, .27, length(e - vec2(-.30, .24)));
      float pontoMenor = 1.0 - smoothstep(.067, .10, length(e - vec2(.32, -.30)));
      vec3 preto = mix(vec3(.005, .006, .010), vec3(.023, .030, .041), smoothstep(.68, 1.0, distancia));
      vec3 pupila = mix(preto, vec3(.89, .92, .97), max(ponto, pontoMenor * .38));
      // Lente convexa de verniz sobre a íris, calculada só dentro do olho.
      vec3 lente = normalize(n + vec3(e.x * .26, e.y * .26, 0.0));
      vec3 brilho = estudio(reflect(-v, lente), .055);
      pupila += brilho * .085 * faixa(distancia, .68, .14, .15);
      if (modoLuz != 0) pupila *= .41;
      cor = mix(cor, pupila, mascara);
    }

    gl_FragColor = vec4(acabamentoClaro(cor * exposicao), 1.0);
  }
  #include <encodings_fragment>
}
`;

function criarAura(THREE) {
  const material = new THREE.ShaderMaterial({
    uniforms: { cor: { value: new THREE.Vector3() }, forca: { value: 0 } },
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec2 ponto;
      void main() {
        ponto = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 ponto;
      uniform vec3 cor;
      uniform float forca;
      void main() {
        float raio = length(vec2(ponto.x * .94, ponto.y));
        float luz = (1.0 - smoothstep(0.04, 1.0, raio)) * forca;
        gl_FragColor = vec4(cor, luz * luz);
        #include <encodings_fragment>
      }
    `,
  });
  return new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
}

export function montarJig(THREE, palco, { reduz = false, aoMudarLuz } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.setSize(1, 1, false);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.domElement.style.touchAction = 'pan-y';
  palco.prepend(renderer.domElement);

  const cena = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(22, 2, .1, 100);
  const movimento = window.matchMedia('(prefers-reduced-motion: reduce)');
  const uniforms = {
    pigmentos: { value: [] },
    acabamento: { value: new THREE.Vector4() },
    reflexoMetalico: { value: 0 },
    tinta: { value: new THREE.Vector3() },
    olho: { value: new THREE.Vector3() },
    comprimento: { value: COMPRIMENTOS.longo },
    exposicao: { value: 1 },
    padrao: { value: 0 },
    modoLuz: { value: 0 },
    etiqueta: { value: mascaraDoTexto(THREE) },
  };
  const material = new THREE.ShaderMaterial({
    uniforms, vertexShader: VERTICE, fragmentShader: FRAGMENTO, toneMapped: false,
    extensions: { derivatives: true },
  });
  const argolaCabeca = criarArgola(THREE, .085, .019);
  const argolaCauda = criarArgola(THREE, .075, .016);
  const modelos = Object.create(null);
  const aura = criarAura(THREE);
  aura.position.z = -.49;
  cena.add(aura);

  function modelo(nome) {
    if (modelos[nome]) return modelos[nome];
    const comprimento = COMPRIMENTOS[nome];
    const { geometria, medidas } = criarCorpo(THREE, PERFIS[nome], comprimento);
    const grupo = new THREE.Group();
    // Primeiro inclina em torno do próprio comprimento (mostra dorso ou ventre), depois gira na vertical.
    grupo.rotation.order = 'YXZ';
    const cabeca = new THREE.Mesh(argolaCabeca, material);
    const cauda = new THREE.Mesh(argolaCauda, material);
    cabeca.position.set(comprimento / 2 + .062, medidas(1).centro, 0);
    cauda.position.set(-comprimento / 2 - .055, medidas(0).centro, 0);
    grupo.add(new THREE.Mesh(geometria, material), cabeca, cauda);
    const localDoOlho = medidas(.86);
    const olho = new THREE.Vector3(.86, localDoOlho.meiaAltura * .12, localDoOlho.meiaAltura * .49);
    modelos[nome] = { grupo, comprimento, olho };
    return modelos[nome];
  }

  const paletas = new Map(Object.entries(PINTURAS).map(([slug, p]) => [slug, {
    cores: p.cores.map(c => corLinear(THREE, c)),
    tinta: corLinear(THREE, corDaTinta(p)),
    acabamento: new THREE.Vector4(p.metal, p.rugosidade, p.pelicula, p.po),
    aura: p.aura ? corLinear(THREE, p.aura) : null,
  }]));

  let corAtual = 'glow';
  let corPedida = corAtual;
  let formaAtual = 'longo';
  let formaPedida = formaAtual;
  let ativo = modelo(formaAtual);
  let escurecer = corPedida === 'keimura';
  let luzApagadaAtual = escurecer;
  let angulo = -.26;
  let transicao = null;
  let telaVisivel = !('IntersectionObserver' in window);
  let temArea = false;
  let quadro = null;
  let anterior;
  let arrasto = null;
  let contextoDisponivel = true;
  let ultimoToque = -Infinity;
  let velocidade = 0; // rad/ms, inércia depois de soltar
  let inclinacao = 0;
  let inclinacaoAlvo = 0;
  let tipoDaLuz = '';

  const semMovimento = () => reduz || movimento.matches;
  const precisaTrocar = () => corAtual !== corPedida || formaAtual !== formaPedida;
  const podeRenderizar = () => telaVisivel && temArea && !document.hidden && contextoDisponivel;
  cena.add(ativo.grupo);
  uniforms.olho.value.copy(ativo.olho);
  aplicarPintura();

  function aplicarPintura() {
    const pintura = PINTURAS[corAtual];
    const paleta = paletas.get(corAtual);
    uniforms.pigmentos.value = paleta.cores;
    uniforms.tinta.value.copy(paleta.tinta);
    uniforms.acabamento.value.copy(paleta.acabamento);
    uniforms.reflexoMetalico.value = pintura.reflexoMetalico ?? 0;
    uniforms.exposicao.value = pintura.exposicao ?? 1;
    uniforms.padrao.value = pintura.padrao ?? PADRAO.liso;
    if (paleta.aura) aura.material.uniforms.cor.value.copy(paleta.aura);
  }

  function aplicarPedida() {
    if (corAtual !== corPedida) {
      corAtual = corPedida;
      luzApagadaAtual = escurecer;
      aplicarPintura();
    }
    if (formaAtual !== formaPedida) {
      cena.remove(ativo.grupo);
      formaAtual = formaPedida;
      ativo = modelo(formaAtual);
      uniforms.olho.value.copy(ativo.olho);
      uniforms.comprimento.value = ativo.comprimento;
      cena.add(ativo.grupo);
    }
  }

  function estadoDaLuz() {
    const pintura = PINTURAS[corAtual];
    const tipo = luzApagadaAtual ? pintura.luz : '';
    // Avisa a página no mesmo quadro em que a cena escurece (a cor troca no meio do giro).
    if (tipo !== tipoDaLuz) {
      tipoDaLuz = tipo;
      aoMudarLuz?.(tipo);
    }
    uniforms.modoLuz.value = tipo === 'uv' ? 2 : tipo === 'glow' ? 1 : 0;
    aura.visible = Boolean(pintura.aura && !tipo);
  }

  function agenda() {
    if (quadro === null && podeRenderizar()) quadro = requestAnimationFrame(renderizar);
  }

  function pausar() {
    if (quadro !== null) cancelAnimationFrame(quadro);
    quadro = null;
    anterior = undefined;
  }

  function atualizar() {
    if (semMovimento() || !podeRenderizar()) {
      transicao = null;
      aplicarPedida();
    } else if (!transicao && precisaTrocar()) {
      transicao = { base: angulo, tempo: 0 };
    }
    agenda();
  }

  function renderizar(agora) {
    quadro = null;
    if (!podeRenderizar()) return;
    const dt = anterior === undefined ? 0 : Math.min(50, agora - anterior);
    anterior = agora;

    if (transicao) {
      const antiga = transicao.tempo;
      transicao.tempo = Math.min(MEIA_VOLTA_MS, antiga + dt);
      const progresso = transicao.tempo / MEIA_VOLTA_MS;
      angulo = transicao.base + Math.PI * suavizar(progresso);
      if (antiga < MEIA_VOLTA_MS / 2 && progresso >= .5) aplicarPedida();
      if (progresso === 1) {
        angulo %= VOLTA;
        transicao = precisaTrocar() ? { base: angulo, tempo: 0 } : null;
      }
    } else if (!semMovimento() && !arrasto) {
      // Inércia do arrasto e, depois de um tempo parado, o giro automático volta devagar.
      const espera = (agora - ultimoToque - VOLTA_DO_GIRO_MS) / RAMPA_DO_GIRO_MS;
      angulo = (angulo + dt * (velocidade + GIRO_AUTOMATICO * suavizar(limitar(espera, 0, 1)))) % VOLTA;
    }
    if (!arrasto && velocidade) {
      if (transicao) transicao.base += velocidade * dt;
      velocidade *= Math.exp(-dt / 320);
      if (Math.abs(velocidade) < 2e-6) velocidade = 0;
    }
    // Inclinação só enquanto arrasta; ao soltar, volta para a vertical como uma mola macia.
    inclinacao += (inclinacaoAlvo - inclinacao) * (1 - Math.exp(-dt / (arrasto ? 70 : 150)));
    if (Math.abs(inclinacao) < 1e-4 && !inclinacaoAlvo) inclinacao = 0;

    ativo.grupo.rotation.x = inclinacao;
    ativo.grupo.rotation.y = angulo;
    estadoDaLuz();
    if (aura.visible) {
      aura.scale.set(ativo.comprimento * Math.max(.17, Math.abs(Math.cos(angulo))) + .52,
        ativo.comprimento * .24 + .22, 1);
      const forcaAura = corAtual === 'glow' ? .53 : .42;
      aura.material.uniforms.forca.value = forcaAura + (semMovimento() ? 0 : .042 * Math.sin(agora / 730));
    }
    renderer.render(cena, camera);

    if (!semMovimento()) agenda();
    else anterior = undefined;
  }

  function tamanho() {
    const { width, height } = palco.getBoundingClientRect();
    temArea = width > 0 && height > 0;
    if (!temArea) {
      pausar();
      return;
    }
    // Limite de preenchimento para telas de alta densidade. A geometria é
    // enquadrada pela largura, sempre com espaço para as duas argolas.
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(380000 / (width * height)));
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const semiCampo = Math.tan(camera.fov * Math.PI / 360);
    const distancia = Math.max(2.08 / (semiCampo * camera.aspect), .48 / semiCampo) + .25;
    camera.position.set(0, distancia * .115, distancia);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    agenda();
  }

  if ('ResizeObserver' in window) new ResizeObserver(tamanho).observe(palco);
  else window.addEventListener('resize', tamanho);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entrada]) => {
      telaVisivel = entrada.isIntersecting;
      if (telaVisivel) agenda();
      else pausar();
    }).observe(palco);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pausar();
    else agenda();
  });
  movimento.addEventListener?.('change', atualizar);

  const canvas = renderer.domElement;
  canvas.addEventListener('webglcontextlost', e => {
    e.preventDefault();
    contextoDisponivel = false;
    pausar();
  });
  canvas.addEventListener('webglcontextrestored', () => {
    contextoDisponivel = true;
    agenda();
  });
  canvas.addEventListener('pointerdown', e => {
    if (semMovimento() || arrasto || e.button !== 0) return;
    arrasto = { id: e.pointerId, x: e.clientX, y0: e.clientY, t: e.timeStamp };
    velocidade = 0;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', e => {
    if (!arrasto || e.pointerId !== arrasto.id || semMovimento()) return;
    const delta = (e.clientX - arrasto.x) * .012;
    const passo = Math.max(1, e.timeStamp - arrasto.t);
    arrasto.x = e.clientX;
    arrasto.t = e.timeStamp;
    velocidade = interpolar(velocidade, limitar(delta / passo, -.02, .02), .5);
    inclinacaoAlvo = limitar((e.clientY - arrasto.y0) * INCLINACAO_POR_PX, -INCLINACAO_MAX, INCLINACAO_MAX);
    if (transicao) transicao.base += delta;
    angulo = (angulo + delta) % VOLTA;
    ultimoToque = performance.now();
    agenda();
  });
  function soltar(e) {
    if (arrasto?.id !== e.pointerId) return;
    // Soltou parado: sem inércia. Toque sem arrasto (ou rolagem da página) não pausa o giro.
    if (e.timeStamp - arrasto.t > 80) velocidade = 0;
    arrasto = null;
    inclinacaoAlvo = 0;
    agenda();
  }
  for (const evento of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(evento, soltar);
  }
  tamanho();

  return {
    pinta(slug) {
      const proxima = paletas.has(slug) ? slug : 'silver';
      if (corPedida === proxima) return;
      corPedida = proxima;
      escurecer = proxima === 'keimura';
      if (corAtual === proxima) luzApagadaAtual = escurecer;
      atualizar();
    },
    molde(nome) {
      if (!Object.hasOwn(COMPRIMENTOS, nome) || formaPedida === nome) return;
      formaPedida = nome;
      atualizar();
    },
    escuro(on) {
      escurecer = Boolean(on) && Boolean(PINTURAS[corPedida].luz);
      if (corAtual === corPedida) luzApagadaAtual = escurecer;
      agenda();
    },
    luzApagada() {
      return escurecer;
    },
    temLuz(slug) {
      return paletas.has(slug) ? PINTURAS[slug].luz ?? '' : '';
    },
  };
}
