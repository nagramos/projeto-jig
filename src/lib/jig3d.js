// Provador de cores 3D da Jigpedia — versão recriada (PBR 2 camadas, estúdio HDR procedural, texturas procedurais).
// Compatível com three.js r149 (WebGL 1 e WebGL 2).
import PERFIS from './jig3d-perfis.json';

const PADRAO = {
  liso: 0,
  iwashi: 1,
  zebra: 2,
  keimura: 3,
  candy: 4,
  katakuchi: 5,
  aji: 6,
  kibinago: 7,
  cabeca: 8,
  saba: 9,
  glow: 10,
};

// Receita de pintura no formato de PINTURAS:
// cores: [dorso, ombro, flanco, ventre] em sRGB hex (6 dígitos)
// metal: 0..1 | rugosidade: 0.02..0.5 | pelicula: 0..1 | po: 0..1
// extras: padrao, luz ('glow'|'uv'), aura (hex), tinta (hex), exposicao, reflexoMetalico,
//         verniz (força do clearcoat 0..1), tramaHolo (0=lente vertical, 1=escamas holográficas, 2=flash mirror-ball)
function receita(cores, metal, rugosidade, pelicula, po, extras = {}) {
  return { cores, metal, rugosidade, pelicula, po, ...extras };
}

export const PINTURAS = {
  glow: receita(['96a693', 'c7d3b6', 'dde5cd', 'edf2e1'], .04, .28, 0, .06,
    { padrao: PADRAO.glow, luz: 'glow', aura: 'b9f2ad', tinta: '161a21', exposicao: .92, verniz: .92 }),
  iwashi: receita(['043c72', '0892be', 'bdd4e2', 'edf2f6'], .86, .13, .36, .30,
    { padrao: PADRAO.iwashi, tinta: '161a21', exposicao: 1.02, verniz: .95 }),
  gold: receita(['6a3b04', 'ba7b0a', 'e3a51a', 'f7d558'], .98, .085, .34, .46,
    { tinta: 'ffffff', reflexoMetalico: .88, exposicao: 1.03, verniz: .96 }),
  pink: receita(['aa0854', 'f01680', 'ff59a7', 'f8cde0'], .48, .17, .24, .24,
    { tinta: '161a21', exposicao: .98, verniz: .95 }),
  zebra: receita(['b9c7b4', 'd1dcc9', 'e2ead9', 'eef4e6'], .74, .16, .40, .18,
    { padrao: PADRAO.zebra, luz: 'glow', aura: 'a8f0a8', tinta: 'd4432a', exposicao: .96, verniz: .92 }),
  silver: receita(['72808e', 'b3c0cc', 'dbe3ec', 'f1f5f8'], .99, .062, .50, .30,
    { tinta: 'ffffff', tramaHolo: 1, reflexoMetalico: .96, exposicao: 1.02, verniz: .96 }),
  akakin: receita(['82070c', 'd61b12', 'e39a16', 'f7cf54'], .91, .12, .30, .40,
    { tinta: 'ffffff', reflexoMetalico: .45, exposicao: 1.04, verniz: .96 }),
  'blue-pink': receita(['093486', '0b80d4', 'c6dbe8', 'f03686'], .84, .13, .34, .28,
    { exposicao: 1.02, verniz: .95 }),
  'green-gold': receita(['073e1b', '12863a', 'd89c10', 'f2c642'], .92, .105, .52, .34,
    { tinta: '161a21', tramaHolo: 1, reflexoMetalico: .44, exposicao: 1.04, verniz: .96 }),
  keimura: receita(['5d64c2', 'a4b9f2', 'e0ecff', '6b62c6'], .22, .24, .22, .12,
    { padrao: PADRAO.keimura, luz: 'uv', aura: 'ae96ff', tinta: '161a21', exposicao: .96, verniz: .98 }),
  chartreuse: receita(['7da808', 'c0e60e', 'e0f420', 'f2f966'], .38, .17, .52, .14,
    { tinta: '161a21', tramaHolo: 1, exposicao: .96, verniz: .96 }),
  holo: receita(['506070', '8897a6', 'b4c0cc', 'd8e0e8'], .96, .072, 1.0, .18,
    { tinta: 'ffffff', tramaHolo: 1, reflexoMetalico: .48, exposicao: .98, verniz: .98 }),
  purple: receita(['1e074e', '4c16a2', '7a34ca', 'b496df'], .72, .14, .32, .30,
    { tinta: '161a21', exposicao: 1.04, verniz: .96 }),
  candy: receita(['e43c7e', 'f2a8c2', 'efe0c6', 'ebd074'], .74, .14, .44, .26,
    { padrao: PADRAO.candy, exposicao: 1.01, verniz: .96 }),
  back: receita(['c61c69', 'f0589a', 'cfd7e0', 'eef2f6'], .84, .12, .28, .26,
    { exposicao: 1.02, verniz: .96 }),
  katakuchi: receita(['161f36', '3b5070', 'bcc6d2', 'eaeef3'], .90, .11, .36, .26,
    { padrao: PADRAO.katakuchi, exposicao: 1.03, verniz: .96 }),
  aji: receita(['4a431d', '7d7933', 'bcb988', 'ebe9d6'], .86, .13, .28, .34,
    { padrao: PADRAO.aji, exposicao: 1.02, verniz: .95 }),
  flash: receita(['7e8ea0', 'bcc8d4', 'e3eaf2', 'f5f8fc'], .99, .048, .34, .88,
    { reflexoMetalico: 1.35, tramaHolo: 2, exposicao: 1.02, verniz: .98 }),
  kibinago: receita(['1a2d44', '466582', 'b6ccd9', 'edf2f4'], .90, .11, .34, .26,
    { padrao: PADRAO.kibinago, exposicao: 1.03, verniz: .96 }),
  'red-head': receita(['9ba7b4', 'cad5df', 'e9eff4', 'f7f8f5'], .76, .15, .48, .22,
    { padrao: PADRAO.cabeca, exposicao: 1.01, verniz: .98 }),
  mirror: receita(['c2cbd4', 'dde4ec', 'eef2f7', 'e8edf4'], 1.0, .024, .26, 0,
    { reflexoMetalico: .45, tramaHolo: 1, exposicao: 1.02, verniz: .88 }),
  saba: receita(['0c2b40', '1e798c', 'b8ccd6', 'edf2f6'], .86, .12, .30, .28,
    { padrao: PADRAO.saba, exposicao: 1.02, verniz: .96 }),
};

// Dois moldes: longo (3.4) e curto (2.4); as argolas têm o mesmo tamanho nos dois moldes.
const COMPRIMENTOS = { longo: 3.4, curto: 2.4 };

// Seção transversal refinada com maior densidade de vértices nos biséis (elimina facetamento no mirror).
const PERFIL_LATERAL = [
  [-1.000, .000], [-.994, .210], [-.980, .395], [-.956, .565], [-.922, .715],
  [-.876, .835], [-.818, .922], [-.746, .968], [-.640, .986], [-.460, .994],
  [-.240, .998], [.000, 1.000], [.240, .998], [.460, .994], [.640, .986],
  [.746, .968], [.818, .922], [.876, .835], [.922, .715], [.956, .565],
  [.980, .395], [.994, .210], [1.000, .000],
];
const SECAO = PERFIL_LATERAL.concat(
  PERFIL_LATERAL.slice(1, -1).reverse().map(([altura, flanco]) => [altura, -flanco]),
);
const ANEIS_DA_PONTA = [.0012, .0038, .008, .014, .022, .032, .042];
const ANEIS = [
  ...ANEIS_DA_PONTA,
  ...Array.from({ length: 65 }, (_, i) => .054 + .892 * i / 64),
  ...ANEIS_DA_PONTA.map(t => 1 - t).reverse(),
];

const VOLTA = Math.PI * 2;
const MEIA_VOLTA_MS = 460;
const GIRO_AUTOMATICO = .00030; // rad/ms (uma volta em ~21 s)
const VOLTA_DO_GIRO_MS = 3500;
const RAMPA_DO_GIRO_MS = 1200;
const INCLINACAO_MAX = 30 * Math.PI / 180;
const INCLINACAO_POR_PX = INCLINACAO_MAX / 130;

const limitar = (v, min, max) => Math.max(min, Math.min(max, v));
const interpolar = (a, b, f) => a + (b - a) * f;
const suavizar = f => f * f * (3 - 2 * f);

function componenteSRGB(hex, offset) {
  return parseInt(hex.slice(offset, offset + 2), 16) / 255;
}

function corLinearDaReceita(hex) {
  return [0, 2, 4].map(offset => {
    const v = componenteSRGB(hex, offset);
    return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
  });
}

function corLinear(THREE, hex) {
  return new THREE.Vector3(...corLinearDaReceita(hex));
}

function corDaTinta(pintura) {
  if (pintura.tinta) return pintura.tinta;
  const f = suavizar(.12 / .47);
  const cor0 = corLinearDaReceita(pintura.cores[2]);
  const cor1 = corLinearDaReceita(pintura.cores[1]);
  const canais = cor0.map((v, i) => {
    const lin = interpolar(v, cor1[i], f);
    return lin <= .0031308 ? 12.92 * lin : 1.055 * lin ** (1 / 2.4) - .055;
  });
  const lum = canais[0] * .2126 + canais[1] * .7152 + canais[2] * .0722;
  return lum > .55 ? '161a21' : 'ffffff';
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
    const borda = Math.min(1, t / .036, (1 - t) / .029);
    const ponta = Math.sqrt(1 - (1 - borda) ** 2);
    const ombroCabeca = suavizar(limitar((t - .79) / .18, 0, 1));
    return {
      centro,
      meiaAltura: altura * .5 * ponta,
      meiaEspessura: altura * .15 * ponta * (1 - .14 * ombroCabeca),
    };
  }

  const vertices = [];
  const coordenadas = [];
  const indices = [];
  const lados = SECAO.length;

  function vertice(t, altura, flanco, dim) {
    const y = altura * dim.meiaAltura;
    vertices.push((t - .5) * comprimento, dim.centro + y, flanco * dim.meiaEspessura);
    coordenadas.push(t, altura, flanco, y);
  }

  vertice(0, 0, 0, medidas(0));
  for (const t of ANEIS) {
    const dim = medidas(t);
    for (const [altura, flanco] of SECAO) vertice(t, altura, flanco, dim);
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
  return { geometria, medidas, triangulos: indices.length / 3 };
}

function criarArgola(THREE, raio, arame, segRadial = 12, segTubular = 32) {
  const geometria = new THREE.TorusGeometry(raio, arame, segRadial, segTubular);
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
  ctx.translate(512, 131);
  ctx.scale(.75, .75);
  ctx.fillText('Jigpedia 26g', 0, 0, 992);
  const textura = new THREE.CanvasTexture(tela);
  textura.anisotropy = 8;
  return textura;
}

const VERTICE = /* glsl */ `
attribute vec4 paintCoord; // t (0..1), altura norm (-1..1), flanco (-1..1), y local
varying vec4 vPaint;
varying vec3 vNormalMundo;
varying vec3 vPosicaoMundo;
varying vec3 vEixoX;
varying vec3 vEixoY;
void main() {
  vec4 pos = modelMatrix * vec4(position, 1.0);
  vPaint = paintCoord;
  mat3 m3 = mat3(modelMatrix);
  vNormalMundo = normalize(m3 * normal);
  vEixoX = normalize(m3 * vec3(1.0, 0.0, 0.0));
  vEixoY = normalize(m3 * vec3(0.0, 1.0, 0.0));
  vPosicaoMundo = pos.xyz;
  gl_Position = projectionMatrix * viewMatrix * pos;
}
`;

const FRAGMENTO = /* glsl */ `
uniform vec3 pigmentos[4];
uniform vec4 acabamento; // x: metal, y: rugosidade, z: pelicula, w: po
uniform vec4 extras;     // x: reflexoMetalico, y: verniz, z: tramaHolo, w: qualidade (0..1)
uniform vec3 tinta;
uniform vec3 olho;       // x: tOlho, y: desvio y local, z: raio
uniform float comprimento;
uniform float exposicao;
uniform int padrao;
uniform int modoLuz;     // 0 estúdio, 1 glow escuro, 2 UV
uniform sampler2D etiqueta;

varying vec4 vPaint;
varying vec3 vNormalMundo;
varying vec3 vPosicaoMundo;
varying vec3 vEixoX;
varying vec3 vEixoY;

// ---------- Utilidades matemáticas e ruídos procedurais ----------
float faixa(float x, float meio, float raio, float borda) {
  return 1.0 - smoothstep(raio, raio + borda, abs(x - meio));
}

float hash21(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// Gradiente suave de value noise para perturbação de normal (orange peel do verniz).
vec2 gradNoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec2 du = 6.0 * f * (1.0 - f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  float k1 = b - a;
  float k2 = c - a;
  float k3 = a - b - c + d;
  return du * vec2(k1 + k3 * u.y, k2 + k3 * u.x);
}

// Espectro físico suave (difração / thin-film).
vec3 espectro(float fase) {
  vec3 c = .50 + .50 * cos(6.2831853 * (fase + vec3(0.00, .3333, .6667)));
  return pow(clamp(c, 0.0, 1.0), vec3(1.15));
}

// ---------- Estúdio Fotográfico HDR Procedural ----------
// Projetado para fotografia de joalheria/metal jigs: softbox superior, régua fina cortante,
// banda negativa de horizonte (essencial para cromo/mirror real), rebatedor branco inferior,
// contornos frios laterais e painéis de transição para giros em 45°–75°.
vec3 estudioHDR(vec3 r, float rug) {
  float b = .018 + .38 * rug * rug + .14 * rug;
  float ener = 1.0 / (1.0 + 3.2 * rug * rug);
  float frente = smoothstep(.10, .62, abs(r.z));

  // Ambiente base com gradiente teto -> horizonte escuro (negative fill) -> rebatedor mesa
  float horizonteEscuro = faixa(r.y, -.03, .055, .075 + b * .65);
  vec3 base = mix(vec3(.09, .12, .16), vec3(.24, .29, .36), smoothstep(-.25, .65, r.y));
  base = mix(base, vec3(.022, .030, .048), horizonteEscuro * (.78 - .45 * rug));

  // Softbox principal superior (teto de estúdio largo, quente-neutro)
  float softboxTop = faixa(r.y, .42, .075, .09 + b * 1.15) * faixa(r.x, -.08, .68, .22 + b * .5);
  // Régua superior cortante (tube light — desenha o risco brilhante característico no ombro do jig)
  float reguaAlta = faixa(r.y, .21, .014, .018 + b * .85) * faixa(r.x, -.04, .76, .16 + b * .4);
  // Rebatedor branco da mesa inferior (ilumina o ventre como nas fotos de catálogo)
  float mesaInf = faixa(r.y, -.38, .09, .14 + b * 1.2) * faixa(r.x, .04, .78, .24 + b * .5);
  // Régua fina inferior (corte frio na curva do ventre)
  float reguaBaixa = faixa(r.y, -.22, .012, .022 + b * .8) * faixa(r.x, .08, .72, .18);

  // Dois painéis de contorno vertical (recortam o jig contra o fundo índigo)
  float rimEsq = faixa(r.x, -.89, .035, .06 + b * .9) * faixa(r.y, .08, .55, .24);
  float rimDir = faixa(r.x, .89, .035, .06 + b * .9) * faixa(r.y, .08, .55, .24);

  // Painéis laterais para giro em 45°–75° (evita que o flanco morra quando gira de lado)
  float lado = (1.0 - frente) * smoothstep(.42, .90, abs(r.x));
  float painelLat = lado * (
    faixa(r.y, .20, .14, .14 + b) * 1.15 +
    faixa(r.y, -.26, .020, .030 + b) * 1.35
  );

  vec3 luz = base;
  luz += frente * (
    softboxTop * vec3(1.95, 1.90, 1.82) * (.55 + .55 * ener) +
    reguaAlta  * vec3(2.85, 2.88, 2.95) * (.32 + .95 * ener) +
    mesaInf    * vec3(.98, 1.05, 1.16)  * (.62 + .38 * ener) +
    reguaBaixa * vec3(1.15, 1.28, 1.44) * (.35 + .75 * ener)
  );
  luz += painelLat * vec3(1.05, 1.07, 1.10) * (.50 + .55 * ener);
  luz += rimEsq * vec3(.78, .94, 1.18) + rimDir * vec3(.88, 1.00, 1.20);
  return luz;
}

// Irradiância difusa suave de estúdio (para tintas opacas / semi-metálicas)
vec3 irradianciaEstudio(vec3 n) {
  vec3 up = vec3(1.04, 1.03, 1.01);
  vec3 down = vec3(.58, .64, .74);
  vec3 env = mix(down, up, .5 + .5 * n.y);
  float key = max(0.0, dot(n, normalize(vec3(-.18, .72, .66 * (n.z >= 0.0 ? 1.0 : -1.0)))));
  float fill = max(0.0, dot(n, normalize(vec3(.55, -.25, .62 * (n.z >= 0.0 ? 1.0 : -1.0)))));
  return env * .48 + vec3(1.02, .99, .95) * key * .54 + vec3(.76, .88, 1.02) * fill * .22;
}

// ---------- Texturas Procedurais: Orange Peel, Micro-Arranhões, Pó Metálico ----------
vec2 orangePeelGrad(vec2 posFisica, float escala) {
  vec2 p1 = posFisica * 26.0;
  vec2 p2 = posFisica * 54.0 + vec2(17.3, 9.1);
  float aa = 1.0 - smoothstep(.35, 1.15, max(fwidth(p1.x), fwidth(p1.y)));
  vec2 g = gradNoise2(p1) * .65 + gradNoise2(p2) * .35;
  return g * escala * aa;
}

float microArranhoes(vec2 posFisica) {
  // Três famílias de micro-riscos anisotrópicos de polimento/manuseio
  vec2 pA = vec2(posFisica.x * 7.5, posFisica.y * 165.0);
  vec2 pB = vec2((posFisica.x * .94 + posFisica.y * .34) * 9.0, (-posFisica.x * .34 + posFisica.y * .94) * 145.0);
  vec2 pC = vec2((posFisica.x * .92 - posFisica.y * .39) * 8.0, (posFisica.x * .39 + posFisica.y * .92) * 140.0);
  float aa = 1.0 - smoothstep(.45, 1.4, max(fwidth(pA.y), fwidth(pB.y)));
  float sA = pow(noise2(pA), 7.0);
  float sB = pow(noise2(pB + 11.4), 8.0);
  float sC = pow(noise2(pC + 27.1), 8.0);
  return clamp((sA + sB * .85 + sC * .85) * 1.4, 0.0, 1.0) * aa;
}

// Pó metálico em duas escalas com resposta direcional (sparkle dependente do ângulo de visão)
float poMetalico(vec2 posFisica, vec3 n, vec3 v, float forca, float qualidade) {
  if (forca <= 0.001) return 0.0;
  vec2 gFino = posFisica * 195.0;
  float aaF = 1.0 - smoothstep(.55, 1.65, max(fwidth(gFino.x), fwidth(gFino.y)));
  vec2 rndF = hash22(floor(gFino));
  vec3 dirLuz = normalize(vec3(-.15, .62, .77 * (n.z >= 0.0 ? 1.0 : -1.0)));
  vec3 h = normalize(v + dirLuz);
  vec3 microNF = normalize(n + (rndF.x - .5) * .38 * vEixoX + (rndF.y - .5) * .38 * vEixoY);
  float glintF = pow(max(0.0, dot(microNF, h)), 28.0) * smoothstep(.58, .98, hash21(floor(gFino) + 5.7));
  float outPo = glintF * aaF * .65;

  if (qualidade > .45 && forca > .32) {
    vec2 gGrosso = posFisica * 72.0;
    float aaG = 1.0 - smoothstep(.50, 1.45, max(fwidth(gGrosso.x), fwidth(gGrosso.y)));
    vec2 celG = floor(gGrosso);
    vec2 fracG = fract(gGrosso) - .5;
    vec2 rndG = hash22(celG + 19.3);
    float disco = 1.0 - smoothstep(.18, .36, length(fracG - (rndG - .5) * .32));
    vec3 microNG = normalize(n + (rndG.x - .5) * .62 * vEixoX + (rndG.y - .5) * .62 * vEixoY);
    float glintG = pow(max(0.0, dot(microNG, h)), 42.0) * disco * smoothstep(.70, .99, hash21(celG + 41.2));
    outPo += glintG * aaG * 1.45 * smoothstep(.32, .72, forca);
  }
  return outPo * forca;
}

// Tone mapping filmic com preservação de saturação cromática (não lava chartreuse/pink/gold)
vec3 tonemapFilmic(vec3 cor) {
  vec3 x = max(cor, vec3(0.0));
  float lum = dot(x, vec3(.2126, .7152, .0722));
  // Curva ACES-inspired suave aplicada primeiro à luminância (mantém matiz e saturação)
  float lumMapeada = (lum * (2.25 * lum + .12)) / (lum * (2.15 * lum + .68) + .06);
  vec3 porLum = lum > 1e-4 ? x * (lumMapeada / lum) : vec3(0.0);
  // Mistura leve com curva por canal para altas luzes especulares chegarem limpas ao branco
  vec3 porCanal = (x * (2.25 * x + .12)) / (x * (2.15 * x + .68) + .06);
  float brancoAlto = smoothstep(.78, 2.4, max(x.r, max(x.g, x.b)));
  return clamp(mix(porLum, porCanal, .22 + .58 * brancoAlto), 0.0, 1.0);
}

void main() {
  vec3 n = normalize(vNormalMundo);
  vec3 v = normalize(cameraPosition - vPosicaoMundo);
  // Base tangente ortogonalizada no mundo (funciona em 360° e qualquer inclinação)
  vec3 T = normalize(vEixoX - n * dot(vEixoX, n));
  vec3 B = normalize(cross(n, T));
  if (dot(B, vEixoY) < 0.0) B = -B;

  float NdotV = max(0.001, dot(n, v));
  vec3 r = reflect(-v, n);

  // ---------- Argolas de aço inoxidável polido ----------
  if (vPaint.x < -1.0) {
    float fAco = .64 + .36 * pow(1.0 - NdotV, 5.0);
    vec3 envAco = estudioHDR(r, .065);
    vec3 aco = vec3(.045, .052, .062) + envAco * vec3(.78, .82, .86) * fAco * .82;
    float luz = modoLuz == 0 ? 1.0 : (modoLuz == 2 ? .28 : .14);
    vec3 tintLuz = modoLuz == 2 ? vec3(.72, .55, 1.15) : vec3(1.0);
    gl_FragColor = vec4(tonemapFilmic(aco * luz * tintLuz), 1.0);
    #include <encodings_fragment>
    return;
  }

  // ---------- Coordenadas de pintura do corpo ----------
  float t = vPaint.x;
  float s = vPaint.y;
  float face = smoothstep(.55, .94, abs(vPaint.z));
  vec2 posFisica = vec2(t * comprimento, vPaint.w);

  float metal = acabamento.x;
  float rugosidade = acabamento.y;
  float pelicula = acabamento.z;
  float forcaPo = acabamento.w;
  float reflexoMetalico = extras.x;
  float forcaVerniz = extras.y;
  float tramaHolo = extras.z;
  float qualidade = extras.w;

  float listras = 0.0;
  float mascararFoil = 1.0;

  // Gradiente base dorso -> ombro -> flanco -> ventre
  vec3 c = mix(pigmentos[3], pigmentos[2], smoothstep(-.95, -.14, s));
  c = mix(c, pigmentos[1], smoothstep(-.14, .34, s));
  c = mix(c, pigmentos[0], smoothstep(.34, .92, s));

  // ---------- Padrões de pintura (sem relevo) ----------
  if (padrao == 1) {
    // Iwashi: linha lateral metálica turquesa + pintas irregulares de sardinha após t=0.42
    c = mix(c, vec3(.05, .28, .40), .42 * faixa(s, .12, .009, .026));
    float celula = floor(t * 15.0);
    float a = hash21(vec2(celula, 8.0));
    float b = hash21(vec2(celula, 6.0));
    vec2 p = vec2((fract(t * 15.0) - .50 + .18 * (a - .5)) * 1.18,
                  (s - .16 - .15 * b) * (2.35 + .95 * b));
    float mancha = (1.0 - smoothstep(.10 + .095 * a, .15 + .11 * a, length(p) + .6 * p.x * p.y))
      * smoothstep(.42, .445, t) * (1.0 - smoothstep(.80, .835, t));
    c = mix(c, vec3(.008, .018, .032), mancha * .92);
    mascararFoil = 1.0 - mancha * .85;
  } else if (padrao == 2) {
    // Zebra: listras transversais até a barriga (fósforo marfim x prata-grafite metálico holográfico)
    float faseZ = 44.0 * t + .78 * s + .24 * s * s + .18;
    float bordaZ = clamp(fwidth(faseZ) * .5, .04, .18);
    listras = smoothstep(.10 - bordaZ, .10 + bordaZ, sin(faseZ));
    float sobTexto = faixa(t, .24, .135, .05) * faixa(vPaint.w / comprimento, -.016, .036, .024);
    listras *= 1.0 - .64 * sobTexto;
    vec3 faixaMetal = mix(vec3(.20, .23, .27), vec3(.34, .38, .42), smoothstep(-.3, .85, s));
    c = mix(c, faixaMetal, listras);
    metal = mix(.04, metal, listras);
    rugosidade = mix(.27, rugosidade, listras);
    mascararFoil = listras;
  } else if (padrao == 3) {
    // Keimura (luz normal): dorso lavanda, metade superior prata metálica UV, metade inferior violeta ondulada
    float limite = -.06 + .064 * sin(t * 21.0) + .026 * sin(t * 58.0);
    vec3 superior = mix(pigmentos[2], pigmentos[1], smoothstep(.26, .74, s));
    superior = mix(superior, pigmentos[0], smoothstep(.70, .98, s));
    float aaK = clamp(fwidth(s) * 1.4, .012, .035);
    float claro = smoothstep(limite - aaK, limite + aaK, s);
    c = mix(pigmentos[3] * (1.0 + .12 * (limite - s)), superior, claro);
    metal = mix(.22, .80, claro);
    rugosidade = mix(.24, .12, claro);
    mascararFoil = mix(.30, 1.0, claro);
  } else if (padrao == 4) {
    // Candy: faixas vivas rosa / ciano / amarelo sobre base metálica clara
    float posC = t * 5.8 + .22 * s + .08;
    vec3 fRosa = vec3(.95, .14, .46) * faixa(mod(posC + 1.5, 3.0), 1.5, .18, .55);
    vec3 fCiano = vec3(.05, .64, .92) * faixa(mod(posC + .5, 3.0), 1.5, .18, .55);
    vec3 fOuro = vec3(.96, .74, .10) * faixa(mod(posC - .5, 3.0), 1.5, .18, .55);
    vec3 faixas = fRosa + fCiano + fOuro;
    c = mix(faixas + vec3(.14), c, smoothstep(.42, .94, abs(s)) * .66 + .16);
  } else if (padrao == 5) {
    // Katakuchi: filete azul-aço estreito
    c = mix(c, vec3(.05, .18, .38), .58 * faixa(s, .22, .022, .048));
  } else if (padrao == 6) {
    // Aji: linha lateral dourada suavemente curvada
    c = mix(c, vec3(.86, .56, .06), .82 * faixa(s, .09 + .040 * sin(t * 6.0), .018, .038));
  } else if (padrao == 7) {
    // Kibinago: faixa azul elétrica nítida + filete dourado fino sobre prata
    float ond = .015 * sin(t * 10.0) + .009 * sin(t * 23.0);
    float cont = .74 + .26 * faixa(t, .50, .35, .14);
    float ombroK = faixa(s, .42 + ond, .075, .12);
    float azulK = faixa(s, .13 + ond, .040, .044) * cont;
    float ouroK = faixa(s, .235 + ond, .012, .018) * cont;
    c = mix(c, vec3(.02, .10, .20), ombroK * .45);
    c = mix(c, vec3(.02, .30, .70), azulK * .95);
    c = mix(c, vec3(.78, .56, .14), ouroK * .86);
  } else if (padrao == 8) {
    // Red head: cabeça vermelho carmesim vivo laqueado + transição suave para corpo branco-pérola/prata
    float limRH = t + .028 * s + .008 * sin(s * 4.0);
    float cab = smoothstep(.71, .84, limRH);
    vec3 verm = mix(vec3(.72, .018, .030), vec3(.34, .008, .016), smoothstep(.10, 1.0, s));
    c = mix(c, verm, cab);
    metal = mix(metal, .18, cab);
    rugosidade = mix(rugosidade, .18, cab);
    mascararFoil = 1.0 - smoothstep(.70, .82, limRH);
  } else if (padrao == 9) {
    // Saba: barras onduladas orgânicas de cavala sobre prata-petróleo
    float ondas = t * 13.5 + .34 * sin(t * 18.0) + .11 * sin(t * 55.0);
    ondas += .36 * sin(s * 7.2 + .85 * sin(t * 13.0)) + .24 * s;
    float term = .24 + .12 * sin(t * 41.0) + .06 * sin(t * 85.0);
    float larg = .21 + .05 * sin(t * 29.0);
    float bd = clamp(fwidth(ondas), .025, .16);
    float barras = (1.0 - smoothstep(larg, larg + bd, abs(fract(ondas) - .5)))
      * smoothstep(term, term + .10, s)
      * smoothstep(.02, .10, t) * (1.0 - smoothstep(.88, .98, t));
    c = mix(c, vec3(.006, .022, .042), barras * .94);
    mascararFoil = 1.0 - barras * .88;
  }

  // ---------- Camada 1: PBR Base (Metal / Tinta Translúcida + Película + Pó Metálico) ----------
  vec3 irr = irradianciaEstudio(n);
  vec3 F0 = mix(vec3(.04), c, metal);
  vec3 Fbase = F0 + (1.0 - F0) * pow(1.0 - NdotV, 5.0);
  vec3 envBase = estudioHDR(r, rugosidade);

  // Difuso conservador de energia (zero em metal puro como mirror/silver/gold!)
  vec3 difuso = (1.0 - metal) * (1.0 - Fbase) * c * irr;
  // Especular metálico (em candy paint sobre metal, a cor pigmenta o reflexo com profundidade)
  vec3 especular = envBase * Fbase * mix(1.0, 1.12, metal);

  // Micro-arranhões finos (acendem discretamente sob picos especulares)
  float arr = qualidade > .25 ? microArranhoes(posFisica) : 0.0;

  // Pó metálico cintilante direcional
  float glintPo = (modoLuz == 0 && forcaPo > 0.0) ? poMetalico(posFisica, n, v, forcaPo, qualidade) : 0.0;
  vec3 cor = difuso + especular + mix(c, vec3(1.0), .35) * glintPo * (.55 + .55 * metal);

  // Fitas extras de reflexo metálico móvel (Gold, Silver, Akakin, Flash, Mirror)
  if (reflexoMetalico > 0.0 && modoLuz == 0) {
    float eixo = r.y + .22 * r.x + .16 * (t - .5);
    float fita1 = faixa(eixo, -.17, .018, .048 + rugosidade * .25);
    float fita2 = faixa(eixo, .27, .022, .062 + rugosidade * .25);
    float recorte = faixa(eixo, .05, .048, .055);
    vec3 tomFita = mix(c, vec3(1.0, .99, .97), tramaHolo > 1.5 ? .55 : .22);
    cor = cor * (1.0 - .34 * recorte * min(reflexoMetalico, 1.15))
      + tomFita * (fita1 * .56 + fita2 * .40) * reflexoMetalico;
  }

  // ---------- Trama Holográfica Procedural (0=Lente Vertical, 1=Escamas Holográficas, 2=Flash) ----------
  if (pelicula > 0.0 && modoLuz == 0) {
    float angulo = .85 * r.x + .62 * r.y + .20 * (NdotV - .5);

    if (tramaHolo > 1.5) {
      // MODO 2 — FLASH: prata cromada de reflexo forte e concentrado ("piscada") + micro-espelhos mirror-ball
      // e iridescência discreta (claramente distinto das escamas arco-íris do Holo).
      vec2 gf = posFisica * 34.0;
      float aaFl = 1.0 - smoothstep(.38, 1.15, max(fwidth(gf.x), fwidth(gf.y)));
      vec2 celFl = floor(gf);
      vec2 fFl = fract(gf) - .5;
      vec2 rFl = hash22(celFl + 9.3);
      float rFl2 = hash21(celFl + 31.7);
      // Micro-espelhos quadrados/facetados estilo "Flash Mirror Ball" (foto real 2)
      vec2 tiltFl = (rFl - .5) * .62 * aaFl;
      vec3 nFl = normalize(n + T * tiltFl.x + B * tiltFl.y);
      vec3 envFl = estudioHDR(reflect(-v, nFl), .032);
      float lumFl = dot(envFl, vec3(.299, .587, .114));
      float picoFl = smoothstep(.78, 2.05, lumFl) * smoothstep(.42, .96, rFl2);
      float bordaFl = smoothstep(.42, .50, max(abs(fFl.x), abs(fFl.y))) * aaFl;
      // Iridescência discreta apenas nos halos de luz (prata fria dominante!)
      vec3 iridDiscreta = mix(vec3(.88, .94, 1.0), espectro(angulo * 1.1 + .35 * t + .18 * rFl.x), .38);
      vec3 corFlash = cor * (.86 + .20 * (1.0 - bordaFl))
        + envFl * iridDiscreta * (.28 + .62 * picoFl) * (.42 + .58 * face) * aaFl;
      // Clarão especular concentrado extra que varre o flanco conforme o giro
      float strobe = faixa(r.y + .18 * r.x, .16, .016, .055) + faixa(r.y - .15 * r.x, -.24, .014, .048) * .7;
      corFlash += vec3(.95, .98, 1.0) * strobe * .48 * face;
      cor = mix(cor, corFlash, clamp(pelicula * 1.85, 0.0, .90) * mascararFoil);
    } else if (tramaHolo > .5) {
      // MODO 1 — ESCAMAS HOLOGRÁFICAS (Scale Holo / Uroko Holo)
      // Escamas semicirculares sobrepostas da cabeça (+x) para a cauda (-x), puramente na película óptica
      // (corpo permanece 100% liso, sem relevo geométrico).
      vec2 pEsc = posFisica * vec2(12.0, 17.0);
      float aaEsc = 1.0 - smoothstep(.35, 1.15, max(fwidth(pEsc.x), fwidth(pEsc.y)));
      float col0 = floor(pEsc.x * 2.0);
      vec2 bestLocal = vec2(0.0);
      float bestD = 2.0;
      vec2 bestId = vec2(0.0);

      // Testa 3 colunas da cabeça para a cauda; a primeira que cobre o ponto é a escama da frente.
      for (int k = 0; k < 3; k++) {
        float col = col0 + 1.0 - float(k);
        float cx = (col + .5) * .5;
        float offY = mod(abs(col), 2.0) * .5;
        float row = floor(pEsc.y - offY + .5);
        float cy = row + offY;
        vec2 loc = (pEsc - vec2(cx, cy)) / vec2(.58, .56);
        float d = length(loc);
        if (d < 1.0 && bestD > 1.5) {
          bestLocal = loc;
          bestD = d;
          bestId = vec2(col, row);
        }
      }
      bestD = clamp(bestD, 0.0, 1.0);
      float rndEsc = hash21(bestId + 7.3);
      float rndEsc2 = hash21(bestId + 23.1);

      // Micro-curvatura óptica suave dentro de cada escama + contorno fino do arco
      vec2 tiltEsc = (bestLocal * .26 + (vec2(rndEsc, rndEsc2) - .5) * .12) * aaEsc;
      vec3 nEsc = normalize(n + T * tiltEsc.x + B * tiltEsc.y);
      vec3 rEsc = reflect(-v, nEsc);
      vec3 envEsc = estudioHDR(rEsc, max(.042, rugosidade * .62));
      float lumEsc = dot(envEsc, vec3(.299, .587, .114));

      // Iridescência típica coerente (ondas suaves de arco-íris fluindo entre escamas vizinhas)
      float faseEsc = angulo * 1.42 + .52 * t + .24 * s + .22 * bestLocal.x + .14 * bestLocal.y + .16 * (rndEsc - .5);
      vec3 arcoEsc = pow(espectro(faseEsc), vec3(1.25)) * 1.26;

      // Arco de borda de cada escama (fio escuro sutil + filete especular interno em meia-lua)
      float arcoLinha = smoothstep(.82, .96, bestD) * (1.0 - smoothstep(.96, 1.0, bestD)) * aaEsc;
      float meiaLua = smoothstep(.42, .84, bestD) * (1.0 - smoothstep(.84, .98, bestD))
        * smoothstep(-.45, .55, -bestLocal.x) * aaEsc;

      float ehHolo = smoothstep(.82, .98, pelicula);
      float ehMirror = (1.0 - smoothstep(.026, .045, rugosidade)) * metal;

      // Nas cores pigmentadas (green-gold, chartreuse, silver), a película respeita o pigmento base
      // mantendo a iridescência típica claramente visível nas escamas sem invadir com magenta excessivo!
      vec3 pigmentoNorm = normalize(max(c, vec3(.06))) * 1.18;
      vec3 tintEsc = mix(pigmentoNorm, vec3(1.0), ehHolo * .90 + ehMirror * .85);
      vec3 corIridescente = mix(arcoEsc * tintEsc, arcoEsc, .24 + .68 * ehHolo + .18 * ehMirror);

      // Contraste claro/escuro de película metálica em cada escama (limpo e legível!)
      vec3 baseEsc = mix(c * (.32 + .68 * envEsc), envEsc * mix(c, vec3(.78, .84, .92), ehHolo), .55);
      vec3 escamaFinal = mix(baseEsc, (.16 + .76 * envEsc) * corIridescente, .38 + .52 * smoothstep(.18, 1.25, lumEsc));
      escamaFinal += corIridescente * meiaLua * (.26 + .32 * ehHolo) * (.45 + .55 * smoothstep(.15, 1.1, lumEsc));
      escamaFinal *= (1.0 - (.26 + .10 * ehHolo) * arcoLinha * (1.0 - .55 * ehMirror));

      // Em Mirror (pelicula baixa ~0.26), o efeito holográfico é suave e aparece nas zonas iluminadas do cromo
      float forcaEsc = pow(pelicula, mix(1.15, .95, ehHolo)) * mascararFoil * (.36 + .64 * face);
      if (ehMirror > .5) {
        float luzMirror = smoothstep(.16, 1.35, dot(envBase, vec3(.299, .587, .114)));
        forcaEsc *= (.42 + .78 * luzMirror);
      }
      // Em Chartreuse (metal menor ~0.38), mistura preserva o amarelo-limão vivo com escamas iridescentes nítidas
      float pesoEsc = clamp(forcaEsc * mix(.76, .94, ehHolo), 0.0, .94);
      cor = mix(cor, escamaFinal, pesoEsc);
    } else {
      // MODO 0 — Lente vertical / fita holográfica contínua (demais cores metálicas)
      float forcaFoil = pow(pelicula, 1.38) * mascararFoil * (.35 + .65 * face);
      float coluna = posFisica.x * 19.0 + .35 * s;
      float aaL = 1.0 - smoothstep(.45, 1.35, fwidth(coluna));
      float fracL = fract(coluna) - .5;
      float idL = floor(coluna);
      float rndL = hash21(vec2(idL, 3.7));
      vec3 nLente = normalize(n + T * (fracL * .28 * aaL) + B * ((rndL - .5) * .05 * aaL));
      vec3 rLente = reflect(-v, nLente);
      vec3 envLente = estudioHDR(rLente, max(.065, rugosidade * .85));
      float faseL = angulo * 1.15 + .35 * t + .24 * fracL + .22 * rndL;
      vec3 arcoLente = espectro(faseL);
      vec3 tintFoil = mix(vec3(1.0), normalize(max(c, vec3(.08))) * 1.25, .62);
      vec3 foilLente = envLente * mix(c, arcoLente * tintFoil, .48);
      cor = mix(cor, foilLente, clamp(forcaFoil * .46, 0.0, .88));
    }
  }

  // Keimura (luz normal): brilho violeta UV nas bordas (Fresnel) + clareamento perolado na metade superior
  if (padrao == 3 && modoLuz == 0) {
    float fresUV = pow(1.0 - NdotV, 2.2);
    cor += fresUV * vec3(.36, .24, .96) * 1.18 + vec3(.06, .08, .14) * smoothstep(-.05, .35, s);
  }

  // ---------- Modos de Emissão (Glow aceso, Glow/Zebra escuro, Keimura UV) ----------
  if (modoLuz == 0 && padrao == 10) {
    float fosforoDia = 1.0 - smoothstep(-.65, .60, s);
    cor += mix(vec3(.014, .048, .020), vec3(.065, .175, .052), fosforoDia);
  }
  if (modoLuz == 1) {
    // Micro-granulação mineral do pigmento fosforescente (estrôncio-aluminato) com volume 3D
    float graoGlow = .93 + .14 * noise2(posFisica * 95.0);
    float volume = .72 + .28 * pow(NdotV, .65);
    float contornoNoturno = pow(1.0 - NdotV, 3.0) * .14;
    if (padrao == 2) {
      float emissaoZ = (1.0 - listras) * mix(.62, .96, 1.0 - smoothstep(-.62, .48, s)) * graoGlow * volume;
      vec3 metalNoturno = estudioHDR(r, .14) * vec3(.045, .075, .115) * listras;
      cor = metalNoturno + vec3(.12, .88, .32) * emissaoZ + vec3(.06, .24, .16) * contornoNoturno;
    } else {
      float emissaoG = mix(.22, .92, 1.0 - smoothstep(-.62, .48, s)) * graoGlow * volume;
      cor = cor * .04 + vec3(.13, .90, .33) * emissaoG + vec3(.08, .28, .18) * contornoNoturno;
    }
  } else if (modoLuz == 2) {
    // Simulação de luz negra UV para Keimura: núcleo índigo-violeta profundo + fluorescência azul-violeta nas bordas
    float bordaUV = pow(1.0 - NdotV, 1.85);
    float ondaUV = .5 + .5 * sin(t * 7.0 + s * 3.2);
    float fluo = .32 + .68 * bordaUV + .24 * smoothstep(.30, .92, abs(s)) + .08 * ondaUV;
    vec3 reflexoUV = estudioHDR(r, .10) * vec3(.24, .14, .64) * .32;
    cor = cor * vec3(.10, .05, .24) + vec3(.28, .14, .96) * fluo + vec3(.22, .20, .55) * bordaUV * .55 + reflexoUV;
  }

  // ---------- Texto "Jigpedia 26g" (lido FORA de if para evitar erro de mipmap; fica SOB o verniz!) ----------
  {
    float xTxt = (t - .10) / .28;
    float yTxt = vPaint.w / (.069 * comprimento) + .72;
    float dentro = step(.10, t) * step(t, .38) * step(0.0, yTxt) * step(yTxt, 1.0) * step(.04, face);
    float alfa = texture2D(etiqueta, vec2(vPaint.z > 0.0 ? xTxt : 1.0 - xTxt, clamp(yTxt, 0.0, 1.0))).a * dentro;
    // Contraste natural gradual na metade da cauda quando a serigrafia é branca (gold, silver, akakin, holo)
    if (tinta.r > .90 && modoLuz == 0) {
      cor *= mix(.62, 1.0, smoothstep(.10, .66, t));
    }
    vec3 corTinta = tinta * (tinta.r > .90 ? 1.18 : (.52 + .28 * dot(irr, vec3(.333))));
    if (modoLuz == 1) corTinta = vec3(.012, .016, .022);
    else if (modoLuz == 2) corTinta = tinta * vec3(.26, .16, .44);
    cor = mix(cor, corTinta, alfa * face);
  }

  // ---------- Camada 2: Verniz Epóxi Clearcoat (Orange Peel + Micro-Arranhões + Fresnel) ----------
  if (modoLuz == 0 && forcaVerniz > 0.0) {
    vec2 gPeel = qualidade > .25 ? orangePeelGrad(posFisica, .019) : vec2(0.0);
    vec3 nCoat = normalize(n + T * gPeel.x + B * gPeel.y);
    float NdotVc = max(0.001, dot(nCoat, v));
    vec3 rCoat = reflect(-v, nCoat);
    float fCoat = .04 + .96 * pow(1.0 - NdotVc, 5.0);
    float rugCoat = .038 + .045 * arr;
    vec3 envCoat = estudioHDR(rCoat, rugCoat);
    float pesoCoat = forcaVerniz * (1.0 - .35 * (1.0 - smoothstep(.03, .08, rugosidade)) * metal);
    cor = cor * (1.0 - fCoat * pesoCoat * .32) + envCoat * (fCoat * 1.12 + arr * .035) * pesoCoat;
  }

  // ---------- Olho de Resina 3D (preto, ponto grande voltado p/ cauda, ponto menor do outro lado) ----------
  vec2 e = vec2((t - olho.x) * comprimento, vPaint.w - olho.y) / olho.z;
  float dist = length(e);
  if (dist < 1.18 && face > .05) {
    // Sombra sutil de encaixe na pintura ao redor do olho
    float aoAnel = (1.0 - smoothstep(.96, 1.16, dist)) * smoothstep(.85, .98, dist) * face;
    cor *= 1.0 - .28 * aoAnel;

    if (dist < 1.04) {
      float bd = max(.016, fwidth(dist));
      float masc = (1.0 - smoothstep(1.0 - bd, 1.0 + bd, dist)) * face;

      // Pupila preta profunda com leve gradiente de resina escura na borda
      vec3 iris = mix(vec3(.002, .003, .005), vec3(.024, .032, .045), smoothstep(.66, .98, dist));
      // Ponto branco grande voltado para a cauda (e.x < 0) + ponto menor do outro lado
      float pGrande = 1.0 - smoothstep(.22, .27, length(e - vec2(-.30, .24)));
      float pMenor = 1.0 - smoothstep(.065, .10, length(e - vec2(.32, -.30)));
      vec3 olhoCor = mix(iris, vec3(.96, .98, 1.0), max(pGrande, pMenor * .44));

      // Domo convexo de verniz transparente em espaço tangente real (T, B, n):
      // reflexo de estúdio concentrado na borda da lente de resina (preserva o preto da pupila!)
      float zDomo = sqrt(max(.10, 1.0 - min(dist * dist, .90)));
      vec3 nOlho = normalize(T * (e.x * .54) + B * (e.y * .54) + n * zDomo);
      float fOlho = .04 + .96 * pow(1.0 - max(0.0, dot(nOlho, v)), 4.0);
      vec3 envOlho = estudioHDR(reflect(-v, nOlho), .045);
      float anelResina = smoothstep(.42, .94, dist);

      olhoCor += envOlho * (.018 + .17 * fOlho * anelResina) * (modoLuz == 0 ? 1.0 : .15);
      olhoCor += vec3(.14, .19, .27) * smoothstep(.68, .96, dist) * .10 * (modoLuz == 0 ? 1.0 : .12);

      if (modoLuz == 1) olhoCor *= .28;
      else if (modoLuz == 2) olhoCor = olhoCor * vec3(.42, .34, .62) + vec3(.04, .02, .10) * fOlho * anelResina;

      cor = mix(cor, olhoCor, masc);
    }
  }

  gl_FragColor = vec4(tonemapFilmic(cor * exposicao), 1.0);
  #include <encodings_fragment>
}
`;

function criarAura(THREE) {
  const material = new THREE.ShaderMaterial({
    uniforms: { cor: { value: new THREE.Vector3() }, forca: { value: 0 } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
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
        float r = length(vec2(ponto.x * .92, ponto.y * 1.08));
        float luz = (1.0 - smoothstep(.05, 1.0, r)) * forca;
        gl_FragColor = vec4(cor * luz, luz * luz);
        #include <encodings_fragment>
      }
    `,
  });
  return new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
}

export function montarJig(THREE, palco, { reduz = false, aoMudarLuz, qualidade = 'auto' } = {}) {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.setSize(1, 1, false);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.domElement.style.touchAction = 'pan-y';
  palco.prepend(renderer.domElement);

  // Detecta perfil de qualidade (celular fraco ou override manual)
  const mem = navigator.deviceMemory || 4;
  const cores = navigator.hardwareConcurrency || 4;
  const nivelQualidade = qualidade === 'baixa' ? .2
    : qualidade === 'media' ? .6
    : qualidade === 'alta' ? 1.0
    : (mem <= 2 && cores <= 2) ? .35 : 1.0;

  const cena = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(22, 2, .1, 100);
  const movimento = window.matchMedia('(prefers-reduced-motion: reduce)');

  const uniforms = {
    pigmentos: { value: [] },
    acabamento: { value: new THREE.Vector4() },
    extras: { value: new THREE.Vector4(0, .95, 0, nivelQualidade) },
    tinta: { value: new THREE.Vector3() },
    olho: { value: new THREE.Vector3() },
    comprimento: { value: COMPRIMENTOS.longo },
    exposicao: { value: 1 },
    padrao: { value: 0 },
    modoLuz: { value: 0 },
    etiqueta: { value: mascaraDoTexto(THREE) },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VERTICE,
    fragmentShader: FRAGMENTO,
    toneMapped: false,
    extensions: { derivatives: true },
  });

  const segR = nivelQualidade < .5 ? 8 : 12;
  const segT = nivelQualidade < .5 ? 24 : 32;
  const argolaCabeca = criarArgola(THREE, .085, .019, segR, segT);
  const argolaCauda = criarArgola(THREE, .075, .016, segR, segT);
  const modelos = Object.create(null);

  const aura = criarAura(THREE);
  aura.position.z = -.49;
  cena.add(aura);

  function modelo(nome) {
    if (modelos[nome]) return modelos[nome];
    const comprimento = COMPRIMENTOS[nome];
    const { geometria, medidas, triangulos } = criarCorpo(THREE, PERFIS[nome], comprimento);
    const grupo = new THREE.Group();
    grupo.rotation.order = 'YXZ';
    const cabeca = new THREE.Mesh(argolaCabeca, material);
    const cauda = new THREE.Mesh(argolaCauda, material);
    cabeca.position.set(comprimento / 2 + .062, medidas(1).centro, 0);
    cauda.position.set(-comprimento / 2 - .055, medidas(0).centro, 0);
    grupo.add(new THREE.Mesh(geometria, material), cabeca, cauda);
    const localDoOlho = medidas(.86);
    const olho = new THREE.Vector3(.86, localDoOlho.meiaAltura * .12, localDoOlho.meiaAltura * .49);
    const triArgolas = (argolaCabeca.index.count + argolaCauda.index.count) / 3;
    modelos[nome] = { grupo, comprimento, olho, triangulos: triangulos + triArgolas };
    return modelos[nome];
  }

  const paletas = new Map(Object.entries(PINTURAS).map(([slug, p]) => [slug, {
    cores: p.cores.map(c => corLinear(THREE, c)),
    tinta: corLinear(THREE, corDaTinta(p)),
    acabamento: new THREE.Vector4(p.metal, p.rugosidade, p.pelicula, p.po),
    extras: new THREE.Vector4(p.reflexoMetalico ?? 0, p.verniz ?? .95, p.tramaHolo ?? 0, nivelQualidade),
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
  let velocidade = 0;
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
    uniforms.extras.value.copy(paleta.extras);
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
      const espera = (agora - ultimoToque - VOLTA_DO_GIRO_MS) / RAMPA_DO_GIRO_MS;
      angulo = (angulo + dt * (velocidade + GIRO_AUTOMATICO * suavizar(limitar(espera, 0, 1)))) % VOLTA;
    }

    if (!arrasto && velocidade) {
      if (transicao) transicao.base += velocidade * dt;
      velocidade *= Math.exp(-dt / 320);
      if (Math.abs(velocidade) < 2e-6) velocidade = 0;
    }

    inclinacao += (inclinacaoAlvo - inclinacao) * (1 - Math.exp(-dt / (arrasto ? 70 : 150)));
    if (Math.abs(inclinacao) < 1e-4 && !inclinacaoAlvo) inclinacao = 0;

    ativo.grupo.rotation.x = inclinacao;
    ativo.grupo.rotation.y = angulo;
    estadoDaLuz();

    if (aura.visible) {
      aura.scale.set(
        ativo.comprimento * Math.max(.18, Math.abs(Math.cos(angulo))) + .56,
        ativo.comprimento * .25 + .24,
        1
      );
      const forcaAura = corAtual === 'glow' ? .46 : .36;
      aura.material.uniforms.forca.value = forcaAura + (semMovimento() ? 0 : .045 * Math.sin(agora / 730));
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
    const maxPx = nivelQualidade < .5 ? 240000 : 420000;
    const maxDpr = nivelQualidade < .5 ? 1.25 : 1.75;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr, Math.sqrt(maxPx / (width * height)));
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const semiCampo = Math.tan(camera.fov * Math.PI / 360);
    const distancia = Math.max(2.06 / (semiCampo * camera.aspect), .48 / semiCampo) + .24;
    camera.position.set(0, distancia * .11, distancia);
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
    if (e.timeStamp - arrasto.t > 80) velocidade = 0;
    arrasto = null;
    inclinacaoAlvo = 0;
    agenda();
  }
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(ev, soltar);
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
    estatisticas() {
      return {
        triangulos: ativo.triangulos,
        passes: 1,
        drawCalls: aura.visible ? 4 : 3,
        qualidade: nivelQualidade,
      };
    },
  };
}
