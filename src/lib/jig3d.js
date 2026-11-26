// Jig 3D ilustrativo do provador de cores (home). Manual: .claude/skills/jigpedia-jig-3d/SKILL.md.
// É ilustração, não produto: a página sempre mostra o aviso e as fotos reais da cor ao lado.
// Uso: const j = montarJig(THREE, palco, { aoGirar }); j.pinta('akakin'); j.molde('curto'); j.escuro(true)
import PERFIS from './jig3d-perfis.json';

const C = (r, g, b) => [r, g, b];
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const cl = v => Math.max(0, Math.min(1, v));
const ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const hsl = (h, s, l) => { h = ((h % 1) + 1) % 1; const a = s * Math.min(l, 1 - l), f = n => { const k = (n + h * 12) % 12; return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }; return [f(0), f(8), f(4)]; };
const noise = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
// degradê do dorso (s=+1) ao ventre (s=-1)
function grad(s, p) { if (s >= p[0][0]) return p[0][1]; for (let k = 1; k < p.length; k++) { if (s >= p[k][0]) { const a = p[k - 1], b = p[k]; return mix(b[1], a[1], ss(b[0], a[0], s)); } } return p[p.length - 1][1]; }
function pintas(t, s) { const i = Math.floor(t * 15), ti = (t * 15) % 1, r = noise(i, 7); if (t < .42 || t > .82 || r < .12) return 0; const cy = .2 + (noise(i, 3) - .5) * .08, rad = .16 + r * .14; return Math.hypot((ti - .5) * 1.1, (s - cy) * 4.2) < rad ? 1 : 0; }

// receitas: m = metal, r = rugosidade, ir = iridescência, fl = pó metálico, ex = exposição, aura = cor da aura
export const PINTURAS = {
  glow: { m: 0, r: .42, ir: 0, fl: 0, glow: 1, ex: .62, aura: 0xb8ffc8, f: (t, s) => grad(s, [[.9, C(.66, .8, .6)], [.2, C(.74, .86, .7)], [-.7, C(.82, .92, .78)]]), gl: (t, s) => s < -.1 ? 1 : .6 },
  iwashi: { m: .85, r: .18, ir: .45, fl: .12, f: (t, s) => { let c = grad(s, [[.85, C(.04, .26, .52)], [.5, C(.1, .48, .7)], [.28, C(.42, .7, .8)], [.05, C(.8, .86, .9)], [-.6, C(.95, .96, .97)]]); if (Math.abs(s - .04) < .012) c = mix(c, C(.2, .32, .5), .55); if (pintas(t, s)) c = C(.06, .07, .1); return c; } },
  gold: { m: 1, r: .16, ir: .25, fl: .18, f: (t, s) => grad(s, [[.85, C(.86, .64, .2)], [.3, C(.98, .8, .3)], [-.6, C(1, .9, .55)]]) },
  pink: { m: .45, r: .2, ir: .35, fl: .1, f: (t, s) => grad(s, [[.8, C(.9, .1, .46)], [.2, C(.98, .42, .66)], [-.5, C(.99, .86, .91)]]) },
  zebra: { m: .05, r: .4, ir: 0, fl: 0, glow: 1, ex: .75, aura: 0x9dffb0, f: (t, s) => Math.sin(t * 44 + s * 1.6) > .15 ? C(.12, .13, .18) : C(.84, .94, .82), gl: () => 1 },
  silver: { m: 1, r: .13, ir: .3, fl: .16, f: (t, s) => grad(s, [[.85, C(.56, .62, .7)], [.3, C(.86, .89, .93)], [-.6, C(.97, .97, .98)]]) },
  akakin: { m: .9, r: .17, ir: .3, fl: .16, f: (t, s) => grad(s, [[.85, C(.7, .06, .05)], [.5, C(.86, .24, .08)], [.2, C(.95, .6, .2)], [-.3, C(.98, .78, .3)], [-.8, C(1, .88, .52)]]) },
  'blue-pink': { m: .75, r: .18, ir: .4, fl: .12, f: (t, s) => grad(s, [[.8, C(.04, .32, .8)], [.4, C(.3, .6, .9)], [.05, C(.84, .88, .93)], [-.4, C(.96, .6, .76)], [-.8, C(.94, .3, .56)]]) },
  'green-gold': { m: .85, r: .17, ir: .35, fl: .16, f: (t, s) => grad(s, [[.85, C(.03, .3, .12)], [.45, C(.25, .5, .12)], [.1, C(.88, .68, .22)], [-.7, C(1, .86, .48)]]) },
  keimura: { m: .12, r: .2, ir: .45, fl: 0, uv: 1, ex: .8, aura: 0xb59bff, f: (t, s) => { const onda = -.04 + .08 * Math.sin(t * 22) + .03 * Math.sin(t * 61); let c = s > onda ? C(.84, .88, .98) : C(.4, .4, .8); if (s > .55) c = mix(c, C(.58, .63, .93), ss(.55, .9, s)); return mix(c, C(.7, .72, .95), ss(.05, 0, Math.abs(s - onda)) * .5); } },
  chartreuse: { m: .05, r: .35, ir: 0, fl: 0, f: (t, s) => grad(s, [[.85, C(.36, .62, 0)], [.3, C(.74, .95, .03)], [-.7, C(.92, 1, .48)]]) },
  holo: { m: .95, r: .1, ir: 1, fl: .2, f: (t, s) => hsl(t * 1.3 + s * .35, .6, .64) },
  purple: { m: .6, r: .18, ir: .5, fl: .12, f: (t, s) => grad(s, [[.85, C(.26, .06, .5)], [.35, C(.55, .32, .82)], [-.6, C(.9, .86, .97)]]) },
  candy: { m: .15, r: .3, ir: .2, fl: 0, f: (t, s) => { const x = t * 6 + s * .5, k = ((Math.floor(x) % 3) + 3) % 3, f = ss(.75, 1, x % 1), P3 = [C(.97, .48, .74), C(.42, .72, .97), C(.98, .9, .46)]; return mix(P3[k], P3[(k + 1) % 3], f); } },
  back: { m: .8, r: .17, ir: .35, fl: .14, f: (t, s) => grad(s, [[.8, C(.94, .14, .52)], [.35, C(.97, .5, .72)], [.1, C(.86, .89, .93)], [-.6, C(.97, .97, .98)]]) },
  katakuchi: { m: .85, r: .17, ir: .35, fl: .14, f: (t, s) => { let c = grad(s, [[.85, C(.04, .1, .22)], [.35, C(.16, .26, .42)], [.12, C(.68, .72, .78)], [-.6, C(.95, .96, .97)]]); if (Math.abs(s - .14) < .025) c = C(.26, .46, .86); return c; } },
  aji: { m: .75, r: .18, ir: .3, fl: .12, f: (t, s) => { let c = grad(s, [[.85, C(.36, .32, .12)], [.35, C(.6, .58, .36)], [.15, C(.8, .82, .74)], [-.6, C(.95, .95, .92)]]); if (Math.abs(s - .08 + .05 * Math.sin(t * 6)) < .03) c = C(.97, .8, .2); return c; } },
  flash: { m: 1, r: .07, ir: .25, fl: .25, f: (t, s) => mix(grad(s, [[.8, C(.7, .74, .82)], [-.6, C(.95, .96, .98)]]), C(1, 1, 1), ss(.35, .5, Math.sin(t * 18 + s * 3) * .5 + .5) * .25) },
  kibinago: { m: .9, r: .15, ir: .35, fl: .16, f: (t, s) => mix(grad(s, [[.85, C(.5, .56, .64)], [.3, C(.86, .89, .93)], [-.6, C(.97, .97, .98)]]), C(.1, .4, .92), ss(.09, .04, Math.abs(s - .12))) },
  'red-head': { m: .85, r: .15, ir: .3, fl: .14, f: (t, s) => mix(grad(s, [[.8, C(.8, .84, .9)], [-.6, C(.97, .97, .98)]]), C(.84, .06, .05), ss(.78, .84, t)) },
  mirror: { m: 1, r: .03, ir: 0, fl: 0, f: () => C(.95, .96, .98) },
  saba: { m: .75, r: .18, ir: .3, fl: .12, f: (t, s) => { let c = grad(s, [[.85, C(.12, .3, .38)], [.3, C(.42, .52, .58)], [-.6, C(.92, .93, .94)]]); if (s > .22 && Math.sin(t * 46 + Math.sin(s * 9) * 2.4) > .35) c = C(.05, .1, .14); return c; } },
};
// texto "Jigpedia 26g": cores fixadas pelo dono; nas demais, preto em pintura clara e branco em escura
const TEXTO = { glow: 'preto', iwashi: 'preto', pink: 'preto', 'green-gold': 'preto', keimura: 'preto', chartreuse: 'preto', purple: 'preto', gold: 'branco', silver: 'branco', akakin: 'branco', holo: 'branco', zebra: 'vermelho' };
const CORES_TEXTO = { preto: '#121722', branco: '#ffffff', vermelho: '#d4432a' };
const corTexto = (slug, p) => { if (TEXTO[slug]) return TEXTO[slug]; const c = p.f(.24, 0, .5); return (.2126 * c[0] + .7152 * c[1] + .0722 * c[2]) > .55 ? 'preto' : 'branco'; };

export function montarJig(THREE, palco, { reduz = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.LinearToneMapping; renderer.toneMappingExposure = .92;
  palco.prepend(renderer.domElement);
  const cena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(22, 2, .1, 100);

  // estúdio: fundo escuro, faixas longas (riscos no metal), luz quente na frente e fria atrás
  const est = new THREE.Scene();
  const fundo = new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true }));
  { const g = fundo.geometry, p = g.attributes.position, c = []; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 20, k = .07 + .3 * Math.max(0, y); c.push(k * .8, k * .88, k); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); }
  est.add(fundo);
  [[0, 8, 2, 22, 1.2, 1.6], [0, 6.5, 5, 22, .6, 1.2], [-11, 1, 4, 1, 14, 1.3, 0xdbe9ff], [11, 1, -2, 1, 14, 1.2, 0xdbe9ff], [6, 4, 9, 7, 5, 1.1, 0xfff1dc], [-3, 4, -10, 18, 2, 1, 0xa9d4ff], [0, -9, 2, 16, 2, .3], [0, .5, 12, 16, 6, .5], [0, -2, -12, 18, 5, .3, 0xcfe3ff]]
    .forEach(([x, y, z, w, h, k, cor]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(cor || 0xffffff).multiplyScalar(k * 3), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); est.add(m); });
  const pmrem = new THREE.PMREMGenerator(renderer); cena.environment = pmrem.fromScene(est, .02).texture; pmrem.dispose();
  const hemi = new THREE.HemisphereLight(0xdfe8ff, 0x1a2f57, .22); cena.add(hemi);
  const luz = (cor, x, y, z) => { const l = new THREE.DirectionalLight(cor, 1); l.position.set(x, y, z); cena.add(l); return l; };
  const k1 = luz(0xfff2e0, 3, 5, 6), k2 = luz(0xcfe3ff, -4, 3, -6), k3 = luz(0x9fd0ff, 5, 2, -6), k4 = luz(0xdfe8ff, -5, 1, 4);
  const BASE = { hemi: .22, k1: 3, k2: 2.2, k3: 1.6, k4: .7 };

  // geometria a partir do perfil medido (0 = cauda, 1 = cabeça)
  const amostra = (arr, u) => { const x = u * (arr.length - 1), i = Math.min(arr.length - 2, Math.floor(x)), f = x - i; return arr[i] * (1 - f) + arr[i + 1] * f; };
  const suav = (arr, r) => arr.map((_, i) => { let s = 0, n = 0; for (let k = -r; k <= r; k++) { s += arr[Math.max(0, Math.min(arr.length - 1, i + k))]; n++; } return s / n; });
  function geoMolde(p, comp) {
    const top = suav(p.top, 2), bot = suav(p.bot, 2), N = 200, M = 112, pos = [], uv = [], idx = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, pt = amostra(top, t), pb = amostra(bot, t), e1 = .045, e2 = .035;
      const ponta = t < e1 ? Math.sqrt(Math.max(0, 1 - (1 - t / e1) ** 2)) * .82 + .18 : (t > 1 - e2 ? Math.sqrt(Math.max(0, 1 - (1 - (1 - t) / e2) ** 2)) * .82 + .18 : 1);
      const c = (pt + pb) / 2, hh = (pt - pb) / 2 * ponta, hw = (pt - pb) * .15 * ponta;
      for (let j = 0; j <= M; j++) { const ph = j / M * Math.PI * 2, cy = -Math.cos(ph), sz = Math.sin(ph); pos.push((t - .5) * comp, (c + hh * Math.sign(cy) * Math.abs(cy) ** .85) * comp, hw * Math.sign(sz) * Math.abs(sz) ** .45 * comp); uv.push(j / M, t); }
    }
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + M + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const info = t => { const pt = amostra(top, t), pb = amostra(bot, t); return { c: (pt + pb) / 2 * comp, hh: (pt - pb) / 2 * comp, hw: (pt - pb) * .15 * comp }; };
    return { g, info, comp };
  }

  // pintura em canvas (x = volta do corpo, y = comprimento)
  const W = 1024, H = 512, canvas = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const cor = canvas(), emi = canvas(), cx = cor.getContext('2d'), ex = emi.getContext('2d');
  const tcor = new THREE.CanvasTexture(cor); tcor.encoding = THREE.sRGBEncoding; tcor.anisotropy = 8;
  const temi = new THREE.CanvasTexture(emi); temi.encoding = THREE.sRGBEncoding;
  const mat = new THREE.MeshPhysicalMaterial({ map: tcor, emissiveMap: temi, emissive: new THREE.Color(0xffffff), emissiveIntensity: 0, metalness: .8, roughness: .2, clearcoat: 1, clearcoatRoughness: .04, iridescence: .5, iridescenceIOR: 1.6, iridescenceThicknessRange: [180, 620], envMapIntensity: 1.4 });

  // aura (glow, zebra e keimura com a luz acesa)
  const aura = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.BackSide, uniforms: { cor: { value: new THREE.Color(0xb8ffc8) }, forca: { value: 0 } },
    vertexShader: 'varying vec3 vN;varying vec3 vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
    fragmentShader: 'uniform vec3 cor;uniform float forca;varying vec3 vN;varying vec3 vV;void main(){float f=pow(clamp(-dot(vN,vV),0.,1.),1.6)*.55;gl_FragColor=vec4(cor*f*forca,f*forca);}' });

  // olho: preto com ponto branco grande voltado para a cauda
  const oc = document.createElement('canvas'); oc.width = oc.height = 256;
  { const o = oc.getContext('2d'), g = o.createRadialGradient(128, 128, 40, 128, 128, 128); g.addColorStop(0, '#08080b'); g.addColorStop(.8, '#0c0c10'); g.addColorStop(1, '#2b2d36'); o.fillStyle = g; o.beginPath(); o.arc(128, 128, 126, 0, 7); o.fill(); o.fillStyle = '#fff'; o.beginPath(); o.arc(88, 106, 36, 0, 7); o.fill(); o.fillStyle = 'rgba(255,255,255,.5)'; o.beginPath(); o.arc(168, 170, 12, 0, 7); o.fill(); }
  const otex = new THREE.CanvasTexture(oc); otex.encoding = THREE.sRGBEncoding;
  const omat = new THREE.MeshPhysicalMaterial({ map: otex, metalness: 0, roughness: .35, clearcoat: .6, envMapIntensity: .4, side: THREE.DoubleSide });
  const lente = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0, clearcoat: 1, transparent: true, opacity: .07, envMapIntensity: 1.6 });
  const aco = new THREE.MeshStandardMaterial({ color: 0xdfe3ea, metalness: 1, roughness: .15 });

  // texto "Jigpedia 26g" (sem borda), numa faixa que segue a lateral perto da cauda
  const texTexto = {};
  const texto = nome => { if (texTexto[nome]) return texTexto[nome]; const c = document.createElement('canvas'); c.width = 1024; c.height = 160; const o = c.getContext('2d'); o.font = '900 112px Meiryo, Verdana, "Noto Sans JP", sans-serif'; o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillStyle = CORES_TEXTO[nome]; o.fillText('Jigpedia 26g', 512, 84); const tx = new THREE.CanvasTexture(c); tx.encoding = THREE.sRGBEncoding; tx.anisotropy = 8; return (texTexto[nome] = tx); };
  const tmat = new THREE.MeshStandardMaterial({ map: texto('preto'), transparent: true, metalness: 0, roughness: .45, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, side: THREE.DoubleSide });
  function etiqueta(info, comp, lado) {
    const t0 = .1, t1 = .38, N = 40, pos = [], uv = [], idx = [];
    for (let i = 0; i <= N; i++) { const tt = t0 + (t1 - t0) * i / N, io = info(tt), x = (tt - .5) * comp, alt = Math.min(io.hh * .62, (t1 - t0) * comp / 7.2); for (const v of [0, 1]) { pos.push(x, io.c - alt * .8 + alt * v, lado * (io.hw + .004)); uv.push(lado > 0 ? i / N : 1 - i / N, v); } }
    for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    return new THREE.Mesh(g, tmat);
  }

  // moldes: longo (proporção Yo-Zuri Blanka Special) e curto (proporção Major Craft Jigpara Short)
  const COMP = { longo: 3.4, curto: 2.0 }, jigs = {};
  for (const k of Object.keys(COMP)) {
    const { g, info, comp } = geoMolde(PERFIS[k], COMP[k]), grp = new THREE.Group();
    grp.add(new THREE.Mesh(g, mat));
    const au = new THREE.Mesh(g, aura); au.scale.set(1.08, 1.7, 3.2); au.renderOrder = -1; grp.add(au);
    grp.add(etiqueta(info, comp, 1), etiqueta(info, comp, -1));
    const tO = .86, io = info(tO), r = Math.min(.17, io.hh * .5), x = (tO - .5) * comp, y = io.c + io.hh * .12;
    for (const s of [1, -1]) { const o = new THREE.Mesh(new THREE.CircleGeometry(r, 64), omat); o.position.set(x, y, s * (io.hw + .003)); if (s < 0) { o.rotation.y = Math.PI; o.scale.x = -1; } const l = new THREE.Mesh(new THREE.SphereGeometry(r * 1.03, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), lente); l.scale.set(1, .45, 1); l.rotation.x = s > 0 ? Math.PI / 2 : -Math.PI / 2; l.position.copy(o.position); grp.add(o, l); }
    const a1 = new THREE.Mesh(new THREE.TorusGeometry(.085, .02, 16, 48), aco); a1.position.set(comp / 2 + .07, info(1).c, 0);
    const a2 = new THREE.Mesh(new THREE.TorusGeometry(.075, .018, 16, 48), aco); a2.position.set(-comp / 2 - .06, info(0).c, 0);
    grp.add(a1, a2); grp.visible = k === 'longo'; cena.add(grp); jigs[k] = grp;
  }

  let pal = PINTURAS.glow, slugAtual = 'glow', alvoE = 0, alvoL = 1, luzF = 1, uv = false;
  function pintaAgora(slug) {
    slugAtual = slug; pal = PINTURAS[slug] || PINTURAS.silver;
    const a = cx.createImageData(W, H), b = ex.createImageData(W, H);
    for (let py = 0; py < H; py++) { const t = 1 - py / H; for (let px = 0; px < W; px++) {
      const s = -Math.cos(px / W * Math.PI * 2), n = noise(px, py); let c = pal.f(t, s, n);
      if (pal.fl) { const g = 1 + (n - .5) * pal.fl; c = [c[0] * g, c[1] * g, c[2] * g]; }
      const k = (py * W + px) * 4; a.data[k] = cl(c[0]) * 255; a.data[k + 1] = cl(c[1]) * 255; a.data[k + 2] = cl(c[2]) * 255; a.data[k + 3] = 255;
      if (pal.glow) { const g = ((c[0] + c[1] + c[2]) / 3 > .6 ? 1 : 0) * (pal.gl ? pal.gl(t, s) : 1); b.data[k] = 150 * g; b.data[k + 1] = 255 * g; b.data[k + 2] = 170 * g; }
      else if (pal.uv) { const g = .7 + .3 * Math.sin(t * 7 + s * 3); b.data[k] = 150 * g; b.data[k + 1] = 110 * g; b.data[k + 2] = 255 * g; }
      b.data[k + 3] = 255; } }
    cx.putImageData(a, 0, 0); ex.putImageData(b, 0, 0); tcor.needsUpdate = true; temi.needsUpdate = true;
    if (pal.aura) aura.uniforms.cor.value.set(pal.aura);
    tmat.map = texto(corTexto(slug, pal)); tmat.needsUpdate = true;
    mat.metalness = pal.m; mat.roughness = pal.r; mat.iridescence = pal.ir; mat.clearcoatRoughness = pal.m > .5 ? .03 : .08;
    if (!pal.glow && !pal.uv) escuro(false);
  }
  function escuro(on) {
    alvoE = on ? (pal.uv ? .7 : 1.15) : 0; alvoL = on ? (pal.uv ? .22 : .07) : 1; uv = on && !!pal.uv;
    hemi.color.set(uv ? 0x7a5cff : 0xdfe8ff); k1.color.set(uv ? 0x8f6bff : 0xfff2e0); k2.color.set(uv ? 0x6b4dff : 0xcfe3ff); k3.color.set(uv ? 0x6b4dff : 0x9fd0ff); k4.color.set(uv ? 0x7a5cff : 0xdfe8ff);
  }

  function redim() { const r = palco.getBoundingClientRect(); if (!r.width) return; renderer.setSize(r.width, r.height, false); cam.aspect = r.width / r.height;
    const meiaL = COMP.longo / 2 + .35, meiaA = .6, vf = cam.fov * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * cam.aspect);
    const d = Math.max(meiaL / Math.tan(hf / 2), meiaA / Math.tan(vf / 2)) + .6; cam.position.set(0, .15, d); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix(); }
  addEventListener('resize', redim); if (window.ResizeObserver) new ResizeObserver(redim).observe(palco); redim();

  // giro só no eixo vertical; troca de cor ou molde com meia volta
  let rot = -.45, giro = 0, pend = null, pendM = null, arr = false, lx = 0, vel = 0, auto = !reduz, visivel = true, ult = performance.now();
  const el = renderer.domElement;
  el.addEventListener('pointerdown', e => { arr = true; lx = e.clientX; el.setPointerCapture(e.pointerId); auto = false; });
  el.addEventListener('pointermove', e => { if (!arr) return; const dx = e.clientX - lx; lx = e.clientX; rot += dx * .012; vel = dx * .012; });
  el.addEventListener('pointerup', () => { arr = false; });
  if (window.IntersectionObserver) new IntersectionObserver(es => { visivel = es[0].isIntersecting; if (visivel) { ult = performance.now(); requestAnimationFrame(quadro); } }).observe(palco);
  function quadro(agora) {
    if (!visivel) return; // pausa fora da tela
    const dt = Math.min(.05, (agora - ult) / 1000); ult = agora;
    if (giro > 0) { const antes = giro; giro = Math.max(0, giro - dt * 2.2); rot += dt * Math.PI * 3.5 * Math.sin(Math.PI * (1 - giro));
      if (antes > .5 && giro <= .5) { if (pend) { pintaAgora(pend); pend = null; } if (pendM) { for (const k in jigs) jigs[k].visible = k === pendM; pendM = null; } } }
    else if (!arr) { if (auto) rot += dt * .32; else { rot += vel; vel *= .92; } }
    for (const k in jigs) jigs[k].rotation.set(.08, rot, -.03);
    mat.emissiveIntensity += (alvoE - mat.emissiveIntensity) * Math.min(1, dt * 4);
    const alvoA = pal.aura && alvoE === 0 ? .9 + .15 * Math.sin(agora / 700) : 0; aura.uniforms.forca.value += (alvoA - aura.uniforms.forca.value) * Math.min(1, dt * 3);
    luzF += (alvoL - luzF) * Math.min(1, dt * 4);
    hemi.intensity = BASE.hemi * luzF + (alvoL < 1 ? .02 : 0); k1.intensity = BASE.k1 * luzF; k2.intensity = BASE.k2 * luzF; k3.intensity = BASE.k3 * luzF; k4.intensity = BASE.k4 * luzF;
    renderer.toneMappingExposure = .92 * (pal.ex || 1) * (.25 + .75 * luzF);
    renderer.render(cena, cam); requestAnimationFrame(quadro);
  }
  pintaAgora('glow'); requestAnimationFrame(quadro);

  return {
    pinta: slug => { if (reduz) pintaAgora(slug); else { pend = slug; giro = 1; } },
    molde: m => { if (reduz) { for (const k in jigs) jigs[k].visible = k === m; } else { pendM = m; giro = 1; } },
    escuro,
    temLuz: slug => { const p = PINTURAS[slug]; return p?.glow ? 'glow' : p?.uv ? 'uv' : ''; },
  };
}
