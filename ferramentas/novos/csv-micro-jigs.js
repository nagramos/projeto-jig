// Importação do CSV "jigpedia-micro-jigs-completo" (nov/2026). Decisões do dono: sem colheres (spoons); baixa confiança entra; fotos oficiais e, na falta, de lojas;
// Jigging Rap numa ficha só (pesos oficiais do Japão + W11 dos EUA); Shimano Current Sniper (EUA) como modelo separado, com observação;
// marcas-filhas (Storm, Blue Fox) agrupadas sob a Rapala (campo "parent").
// Fora: Kastmaster, Hopkins Shorty Hammered, Harmaja, Nauvo, Count Sliper, Countdown Deeper, Crippled Herring (colheres); Point Wilson Dart e os 3 Gomoku (sem foto acessível: lojas bloqueiam ou não há página).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, PUBLIC, RAIZ, lerJson, gravarJson, baixar } from '../lib/comum.js';
const B = path.join(RAIZ, 'ferramentas/brutos/micro-jigs-csv') + '/';
const dj = (fab, slug) => path.join(DATA, 'jigs', fab, slug + '.json');
const patch = (fab, slug, fn) => { const a = dj(fab, slug); const j = lerJson(a); fn(j); gravarJson(a, j); };
const limpa = t => String(t || '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const https = u => (u.startsWith('//') ? 'https:' + u : u).replace(/\?v=\d+$/, '');
const get = async u => JSON.parse(await baixar(u));

// ---------- Rapala (marca-mãe) ----------
gravarFabricante({ id: 'rapala', name: 'Rapala', nameJa: 'ラパラ', country: 'FI', website: 'https://www.rapala.com/', founded: 1936, headquarters: 'Vantaa, Finlândia',
  summary: 'Grupo finlandês de iscas de pesca, criador do minnow Original Floater. Reúne marcas como Storm, Blue Fox e Luhr-Jensen; no Japão atua pela Rapala Japan. Aqui entram seus jigs e iscas de jigging (como a Jigging Rap).' });
{ const dest = path.join(PUBLIC, 'images/manufacturers/rapala/logo.png'); fs.mkdirSync(path.dirname(dest), { recursive: true });
  await sharp(fs.readFileSync(B + 'rapala-logo.png')).trim().resize({ width: 600, withoutEnlargement: true }).png().toFile(dest);
  patch0('manufacturers', 'rapala', d => Object.assign(d, { logo: '/images/manufacturers/rapala/logo.png', logoBg: 'light', logoSource: 'Site oficial da marca', countrySource: 'declarada', manufacturingCountry: null })); }
function patch0(dir, id, fn) { const a = path.join(DATA, dir, id + '.json'); const d = lerJson(a); fn(d); gravarJson(a, d); }
for (const id of ['storm', 'blue-fox']) patch0('manufacturers', id, d => { d.parent = 'rapala'; });

// ---------- Rapala Japão: leitor das páginas de cor ----------
function coresRapalaJP(html, base, pesoDeCm) {
  const out = [];
  const re = /<a href="([^"]+_src[^"?]+\.(?:jpg|png))[^"]*"[^>]*js-zoomImage[\s\S]*?js-photo_mouseover">([^<]*)<br>([^<]*)<\/p>[\s\S]*?c-small_headline c-left">([^<]*)<\/h4>(?:\s*<div class=" c-body c-left">\s*([^<]*?)\s*<\/div>)?/g;
  let m;
  while ((m = re.exec(html))) {
    const code = m[4].trim(); const cms = (m[5] || '').split('/').map(x => x.trim()).filter(Boolean);
    const pesos = pesoDeCm ? cms.map(c => pesoDeCm[c]).filter(Boolean) : null;
    out.push({ code, nameJa: m[3].trim(), name: code, image: new URL(m[1], base).href, pesos });
  }
  const vistos = new Set(); return out.filter(c => !vistos.has(c.code + c.image) && vistos.add(c.code + c.image));
}
const JP = 'https://rapala.co.jp/cn4/cn5/';
{ // Jigging Rap (JP oficial + W11 dos EUA)
  const html = await baixar(JP + 'jgr.html');
  const mapa = { 2: 4, 3: 6, 5: 9, 7: 18, 9: 26 };
  const cs = coresRapalaJP(html, JP, mapa).filter(c => c.pesos?.length);
  await gravarModelo({ fab: 'rapala', slug: 'jigging-rap', name: 'Jigging Rap', nameJa: 'ジギングラップ', url: JP + 'jgr.html', urls: ['https://www.rapala.com/us_en/blog/new-size-and-colors-jigging-rap-jigging-shadow-rap'],
    sizes: [{ weightG: 4, lengthMm: 20 }, { weightG: 6, lengthMm: 30 }, { weightG: 9, lengthMm: 50 }, { weightG: 18, lengthMm: 70 }, { weightG: 26, lengthMm: 90 }, { weightG: 28.3, lengthMm: 111 }],
    colors: cs.map((c, i) => ({ code: c.code, nameJa: c.nameJa, name: c.code, image: c.image, weightsG: c.pesos })), galeria: [], description: '', features: [] });
  patch('rapala', 'jigging-rap', j => {
    const hook = { 4: 'One No.14', 6: 'One No.12', 9: 'One No.10', 18: 'One No.7', 26: 'One No.6' }; const cod = { 4: 'JGR2 (W2)', 6: 'JGR3 (W3)', 9: 'W5', 18: 'W7', 26: 'W9', 28.3: 'W11 (EUA)' };
    for (const s of j.sizes) { if (hook[s.weightG]) s.hook = hook[s.weightG]; s.code = cod[s.weightG]; }
    j.description = { ja: '縦方向への操作で横方向へのトリッキーなアクションを演出するバランスドジギング。氷上での穴釣り（アイスジグ）にも使われ、スレバス・スモールマウス、真夏の深場のバス、ボートからのヒラメ・マゴチ、フィギュアエイトでの根魚など、あらゆる魚を狙える。', en: '',
      pt: 'Isca de jigging afundante de metal, conhecida como "ice jig" porque também é usada para pescar no gelo. Uma ação vertical (subir e deixar cair) vira um movimento lateral cheio de truques, no estilo "balanced jigging". Serve para bass e smallmouth de difícil, bass que se escondem no fundo no verão, linguado e marubá (maguro) de barco e peixes de pedra com o "figure eight". Aqui constam os pesos oficiais da Rapala Japão (W2 a W9) mais o W11 de 28,3 g (111 mm) do site americano; os valores em gramas divergem um pouco entre os mercados.' };
    j.status = 'extracted'; });
}
{ // WH Series
  const html = await baixar(JP + 'wh.html'); const mapa = { 3: 6, 5: 9, 7: 18 };
  const cs = coresRapalaJP(html, JP, mapa).filter(c => c.pesos?.length);
  await gravarModelo({ fab: 'rapala', slug: 'wh-series-jigging-rap', name: 'WH Series Jigging Rap', nameJa: 'WH シリーズ ジギングラップ', url: JP + 'wh.html',
    sizes: [{ weightG: 6, lengthMm: 30 }, { weightG: 9, lengthMm: 50 }, { weightG: 18, lengthMm: 70 }],
    colors: cs.map(c => ({ code: c.code, nameJa: c.nameJa, name: c.code, image: c.image, weightsG: c.pesos })), galeria: [B + '../.keep'].slice(0, 0), description: 'ジギングラップのレッドフィン＆タイガーアイフック搭載モデル', features: [] });
  patch('rapala', 'wh-series-jigging-rap', j => { const hk = { 6: 'One No.12', 9: 'One No.10', 18: 'One No.7' }; j.sizes.forEach(s => { s.hook = hk[s.weightG]; });
    j.description.pt = 'Versão do Jigging Rap com nadadeiras vermelhas (red fin) e anzol Tiger Eye. Três tamanhos (WH3, WH5 e WH7) e seis cores.'; j.status = 'extracted'; });
}
{ // Rap-V Perch Bladed Jig
  const html = await baixar(JP + 'rvabj.html'); const mapa = { 10: 10, 15: 15 };
  const cs = coresRapalaJP(html, JP, mapa).filter(c => c.pesos?.length);
  await gravarModelo({ fab: 'rapala', slug: 'rap-v-perch-bladed-jig', name: "Rap-V Perch Bladed Jig", nameJa: 'ラップ V パーチブレーデッドジグ', url: JP + 'rvabj.html',
    sizes: [{ weightG: 10, lengthMm: 80 }, { weightG: 15, lengthMm: 80 }],
    colors: cs.map(c => ({ code: c.code, nameJa: c.nameJa, name: c.code, image: c.image, weightsG: c.pesos })), galeria: [], description: 'ラパラ初！チャターブレードジグ。強めのバイブレーション、ワームストッパー付き3/0フック、シリコンスカート、3Dホログラフィックアイ、プリントブレード。', features: [] });
  patch('rapala', 'rap-v-perch-bladed-jig', j => { j.sizes.forEach(s => { s.hook = '3/0'; });
    j.description.pt = 'Primeiro chatter blade jig (jig com lâmina vibratória) da Rapala, para bass: vibração forte, anzol 3/0 com trava para trailer de worm, saia de silicone da cor da cabeça, olho holográfico 3D e lâmina estampada. Entrou por decisão do dono (jig com lâmina, fora do padrão de metal jig).'; j.status = 'extracted'; });
}
{ // Rippin' Blade 7
  const html = await baixar(JP + 'rpb7.html');
  const cs = coresRapalaJP(html, JP, null);
  await gravarModelo({ fab: 'rapala', slug: 'rippin-blade-7', name: "Rippin' Blade 7", nameJa: 'リッピンブレード', url: JP + 'rpb7.html',
    sizes: [{ weightG: 16, lengthMm: 70 }], colors: cs.map(c => ({ code: c.code, nameJa: c.nameJa, name: c.code, image: c.image, weightsG: [16] })), galeria: [], description: 'ディープレンジを手早く探れる鉄板バイブレーション。タングステンベリーウエイト、VMCラウンドスナップ標準装備、3ラインアイシステム。', features: [] });
  patch('rapala', 'rippin-blade-7', j => { j.description.pt = 'Metal vibration (blade bait) para varrer rápido as profundidades. Peso de tungstênio no ventre, snap redondo VMC de série e sistema de três olhais de linha, que permite ajustar a postura na queda e a ação de nado. Funciona com recolhida simples e com lift & fall. Entrou por decisão do dono (vibração, fora do padrão de metal jig).'; j.status = 'extracted'; });
}

// ---------- Rapala EUA: Nano Rap e Jigging Shadow Rap ----------
await gravarModelo({ fab: 'rapala', slug: 'nano-rap', name: 'Nano Rap', nameJa: null, url: 'https://www.rapala.com/us_en/nano-rap', sizes: [{ weightG: 1.8, lengthMm: 19 }],
  colors: ['CH', 'CHB', 'GHP', 'GHSP', 'GJLC', 'GL', 'GLPC', 'GMRBW', 'GT', 'GVDH', 'GYP', 'PNKD', 'PTU', 'WT'].map(c => ({ code: c, name: c === 'WT' ? 'Wonder Tiger' : c, weightsG: [1.8] })),
  galeria: [B + 'nano-rap.png'], description: 'The tiniest Rapala lure yet. With its micro profile and finesse rocking design, the new Nano Rap excels at vertical jigging, triggering more strikes. A weight-forward rattling design to create a subtle vibration on the rise and side-to-side action on the fall.', features: [] });
patch('rapala', 'nano-rap', j => { j.images.main = j.images.gallery[0]; j.images.gallery = []; j.sizes[0].hook = 'One No.14';
  j.description.pt = 'A menor isca já feita pela Rapala. Com perfil micro e ação de balanço delicada, funciona muito bem em jigging vertical (panfish): peso na frente, com guizo, para uma vibração sutil ao subir e movimento lado a lado ao cair. Afundante; 1,8 g e 19 mm (3/4 pol). Só a cor Wonder Tiger tem nome na página; as outras aparecem só pelo código.'; j.status = 'extracted'; });
await gravarModelo({ fab: 'rapala', slug: 'jigging-shadow-rap', name: 'Jigging Shadow Rap', nameJa: null, url: 'https://www.rapala.com/us_en/blog/new-size-and-colors-jigging-rap-jigging-shadow-rap', sizes: [{ weightG: 10.6, lengthMm: 70 }],
  colors: [['JLC', 'Juicy Lucy', 'shadow-rap-jlc.jpg'], ['PCH', 'Pure Chrome', 'shadow-rap-pch.jpg'], ['PRSH', 'Purple Shades', 'shadow-rap-prsh.jpg'], ['WT', 'Wonder Tiger', 'shadow-rap-wt.jpg']].map(([c, n, f]) => ({ code: c, name: n, image: B + f, weightsG: [10.6], tags: c === 'WT' ? ['glow'] : [] })),
  galeria: [B + 'shadow-rap-hero.jpg'], description: '', features: [] });
patch('rapala', 'jigging-shadow-rap', j => { j.images.main = j.images.gallery[0]; j.images.gallery = [];
  j.description.pt = 'Versão mais leve e achatada do Jigging Rap, para o mesmo jigging vertical em vários tipos de peixe. O tamanho 07 (cerca de 2-3/4 pol, 10,6 g) é novo no mercado americano, com quatro cores novas.'; j.status = 'extracted'; });

// ---------- Daiwa ----------
function coresShopify(prod, quais, pesos) { // [{name, image}] a partir das imagens do produto, procurando o nome da cor no arquivo
  return quais.map(([name, slug]) => { const im = prod.images.find(u => u.toLowerCase().includes(slug) && /\.(png|jpg)/.test(u) && !/with-hooks/.test(u)) || prod.images.find(u => u.toLowerCase().includes(slug)); return { name, image: im ? https(im) : null, weightsG: pesos }; });
}
{ const novo = await get('https://daiwa.us/products/zakana-jigs.js'); const extra = await get('https://daiwa.us/products/new-zakana-jigs.js');
  const v60 = n => { const v = novo.variants.find(x => x.title === `60g / ${n}`); return v?.featured_image ? https(v.featured_image.src) : null; };
  const jpg = slug => { const u = extra.images.find(x => x.toLowerCase().includes(slug) && /\.jpg/.test(x)) || extra.images.find(x => x.toLowerCase().includes(slug)); return u ? https(u) : null; };
  const base = [['Blue Pink', 'BLUE PINK'], ['Chrome', 'CHROME'], ['Katakuchi', 'KATAKUTCHI'], ['Maiwashi', 'MAIWASHI'], ['Pink', 'PINK'], ['Silver', 'SILVER'], ['Zebra Glow', 'ZEBRA GLOW'], ['Zebra Glow Green Gold', 'ZEBRA GLOW GREEN GOLD']].map(([name, v]) => ({ name, image: v60(v), weightsG: [20, 30, 40] }));
  const mais = [['Toothpaste', 'toothpaste'], ['Mint White', 'mint-white'], ['Blue White', 'blue-white'], ['Scrambled Egg', 'scrambled-egg'], ['Gold Mint', 'gold-mint'], ['Red Crab', 'red-crab'], ['Lemon Squash', 'lemon-squash'], ['Chewed Gum', 'chewed-gum'], ['Bone', 'bone']].map(([name, sl]) => ({ name, image: jpg(sl), weightsG: [20, 30, 40] }));
  const cores = [...base, ...mais];
  await gravarModelo({ fab: 'daiwa', slug: 'zakana-casting-jig', name: 'Zakana Casting Jig', nameJa: null, url: 'https://daiwa.us/products/zakana-jigs', urls: ['https://daiwa.us/products/new-zakana-jigs'],
    sizes: [{ weightG: 20, lengthMm: 76 }, { weightG: 30, lengthMm: 89 }, { weightG: 40, lengthMm: 97 }], colors: cores.map((c, i) => ({ code: String(i + 1).padStart(2, '0'), ...c })), galeria: [], description: 'The Zakana Casting Jigs come in a wide variety of colors and sizes with its recognizable large black eyes. Engineered to be both aerodynamic and hydrodynamic, this jig can be casted very long distances with little movement in the air with unmatched accuracy.', features: [] });
  patch('daiwa', 'zakana-casting-jig', j => { j.sizes.forEach(s => { s.hook = { 20: 'VMC 9620 #6', 30: 'VMC 9620 #4', 40: 'VMC 9620 #2' }[s.weightG]; });
    j.description.pt = 'Jig de arremesso da Daiwa EUA ("zakana" é gíria japonesa para peixe pequeno), com os grandes olhos pretos e corpo aerodinâmico e hidrodinâmico: lança longe e com precisão, e dentro da água nada de leve como um peixe pequeno indefeso. Arame passante (line-through) e anzóis VMC. Serve para arremessar, jiggar e, em alguns casos, trolling. Aqui constam os tamanhos de 20, 30 e 40 g (a linha vai até 130 g); as medidas em polegadas foram convertidas.'; j.status = 'extracted'; });
}
{ const d1 = await get('https://daiwa.us/products/2026-ko-zakana-copy.js'); const d0 = await get('https://daiwa.us/products/23-ko-zakana.js'); const todas = { images: [...d1.images, ...d0.images] };
  const cores = coresShopify(todas, [['Maiwashi', 'maiwashi'], ['Blue Pink', 'blue-pink'], ['Zebra Glow Green Gold', 'zebra-glow-green-gold'], ['Cotton Candy', 'cotton-candy']], [20, 30, 40]);
  cores.push({ name: 'Pink Zebra UV', image: null, weightsG: [20, 30, 40] }); // a foto desta cor não tem nome no arquivo
  await gravarModelo({ fab: 'daiwa', slug: 'zakana-ko-jig', name: 'KO Zakana Jig (SLJ)', nameJa: null, url: 'https://daiwa.us/products/2026-ko-zakana-copy', urls: ['https://daiwa.us/products/23-ko-zakana'],
    sizes: [{ weightG: 20 }, { weightG: 30 }, { weightG: 40 }], colors: cores.map((c, i) => ({ code: String(i + 1).padStart(2, '0'), ...c })), galeria: [], description: 'The Daiwa KO Zakana Super Light Jigging (SLJ) bait showcases gymnastic moves traveling both up and down in the water column and tumbling action on the fall. Tail-weighted.', features: [] });
  patch('daiwa', 'zakana-ko-jig', j => { const pk = j.colors.find(c => c.name === 'Pink Zebra UV'); if (pk) { const outra = j.colors.find(c => c.image); } 
    j.description.pt = 'Jig de super light jigging (SLJ) da Daiwa EUA com peso na cauda: o metal forma uma gota em uma das pontas, de modo que, na queda, a ponta mais pesada se solta e apanha a correnteza, num balanço e giro irregulares. Sobe e desce na coluna d\'água de forma acrobática. Anzóis de uso salgado com cauda de tinsel que imita o piscar da cauda de uma isca. Lançamento americano de 2023 (cores novas em 2026); aqui constam os pesos de 20, 30 e 40 g. A Daiwa EUA descreve os tamanhos em polegadas.'; j.status = 'extracted'; });
}
{ const skl = await get('https://discounttackle.com/products/daiwa-saltiga-sk-light-slow-jigging-metal-jig.js');
  const cores = []; const vistos = new Set();
  for (const v of skl.variants) { const nome = v.title.split(' / ')[0]; if (vistos.has(nome)) continue; vistos.add(nome); cores.push({ name: nome, image: v.featured_image ? https(v.featured_image.src) : null, weightsG: [20, 30, 40, 50] }); }
  await gravarModelo({ fab: 'daiwa', slug: 'saltiga-sk-light-slow-jig', name: 'Saltiga SK Light Slow Jig', nameJa: null, url: 'https://discounttackle.com/products/daiwa-saltiga-sk-light-slow-jigging-metal-jig',
    sizes: [20, 30, 40, 50].map(weightG => ({ weightG })), colors: cores.map((c, i) => ({ code: String(i + 1).padStart(2, '0'), ...c })), galeria: [], description: 'New lighter weight variants of the Saltiga SK Jigs. Big, exaggerated painted eyes. Unique spin and flutter action. Japanese slow jig design.', features: [] });
  patch('daiwa', 'saltiga-sk-light-slow-jig', j => { j.links.whereToBuy = []; j.description.pt = 'Versão mais leve do Saltiga SK, jig de slow pitch de desenho japonês, com grandes olhos pintados que chamam a atenção. Na queda faz um giro e balanço próprios. Linha de 20 a 50 g (o Saltiga SK original vai de 60 a 250 g), para peixes que comem iscas pequenas e para vertical jigging em água doce. Dados e fotos vêm de uma loja americana (a página oficial da Daiwa EUA não foi encontrada); os pesos de 30, 40 e 50 g constam da loja.'; j.status = 'extracted'; });
}

// ---------- Johnny Jigs (The Micro) ----------
for (const [slug, handle, nome] of [['the-micro-multi', 'the-micro-multi', 'The Micro Multi'], ['the-micro-shiner', 'the-micro-shiner', 'The Micro Shiner'], ['the-micro-yellow-greenie', 'the-micro-yellow-greenie', 'The Micro Yellow Greenie']]) {
  const p = await get(`https://johnnyjigs.com/products/${handle}.js`);
  await gravarModelo({ fab: 'johnny-jigs', slug, name: nome, nameJa: null, url: `https://johnnyjigs.com/products/${handle}`, sizes: [{ weightG: 20, lengthMm: null }, { weightG: 40 }], colors: [], galeria: p.images.map(https), description: limpa(p.description).slice(0, 700), features: [] });
  patch('johnny-jigs', slug, j => { j.description.en = j.description.ja; j.description.ja = '';
    j.description.pt = 'Jig de slow pitch da linha "The Micro", o menor da Johnny Jigs: perfil pequeno, ação grande, para pesca leve e rasa (snapper, seabass, bass de água doce e outras espécies). Dois pesos (20 e 40 g), com assist duplo 1/0 em cima e simples 1/0 embaixo. Cada cor é um produto próprio da linha.'; j.images.main = j.images.gallery[0]; j.images.gallery = j.images.gallery.slice(1); j.status = 'extracted'; });
}
patch('johnny-jigs', 'the-micro-runner', j => { const s = j.sizes.find(x => x.weightG === 20); if (s && !s.lengthMm) s.lengthMm = 38; });

// ---------- Shimano Current Sniper (EUA) e Stringer ----------
{ const p = await get('https://tackleexpress.com/products/shimano-current-sniper-jigs-2026-colors.js'); const cores = []; const vistos = new Set();
  for (const v of p.variants) { const nome = v.title.split(' / ').slice(1).join(' / ').replace(/^[SA] /, ''); if (vistos.has(nome)) continue; vistos.add(nome); cores.push({ name: nome, image: v.featured_image ? https(v.featured_image.src) : null, weightsG: [21, 28, 35] }); }
  await gravarModelo({ fab: 'shimano', slug: 'current-sniper-jig', name: 'Current Sniper Jig', nameJa: null, url: 'https://tackleexpress.com/products/shimano-current-sniper-jigs-2026-colors', sizes: [{ weightG: 21 }, { weightG: 28 }, { weightG: 35, lengthMm: 78 }],
    colors: cores.map((c, i) => ({ code: String(i + 1).padStart(2, '0'), ...c })), galeria: [], description: limpa(p.description).slice(0, 600), features: [] });
  patch('shimano', 'current-sniper-jig', j => { j.description.en = j.description.ja; j.description.ja = '';
    j.description.pt = 'Metal jig esguio e hidrodinâmico da Shimano para o mercado americano, feito para lançar longe e cair com um balanço apertado de lado a lado, como peixe ferido. Serve para yellowtail na kelp, atuns em ação e vertical jigging em estruturas. Observação: no Japão a linha se chama Coltsniper e, no site americano, este jig aparece como Current Sniper (nome antigo: Coltsniper); a equivalência exata com o modelo japonês não foi confirmada, por isso ele entra como ficha separada. Dados e fotos vêm de uma loja americana (a Shimano bloqueia o acesso do Jigpedia ao seu site). Aqui constam 21, 28 e 35 g (a linha vai a 120 g).'; j.status = 'extracted'; });
}
{ const p = await get('https://fishandtackle.com/products/stringer-fishing-mini-diamond-jigs.js');
  gravarFabricante({ id: 'stringer-fishing', name: 'Stringer Fishing', country: 'US', website: 'https://stringerfishing.com/', summary: 'Marca americana de iscas de metal feitas nos EUA. Dados vindos de uma loja parceira; a página do fabricante não foi conferida.' });
  await gravarModelo({ fab: 'stringer-fishing', slug: 'mini-diamond-jig', name: 'Mini Diamond Jig', nameJa: null, url: 'https://fishandtackle.com/products/stringer-fishing-mini-diamond-jigs', sizes: [{ weightG: 7.1 }], colors: [], galeria: p.images.map(https), description: limpa(p.description).slice(0, 500), features: [] });
  patch('stringer-fishing', 'mini-diamond-jig', j => { j.description.en = j.description.ja; j.description.ja = ''; j.images.main = j.images.gallery[0]; j.images.gallery = j.images.gallery.slice(1);
    j.description.pt = 'Diamond jig compacto de 1/4 oz (7,1 g), feito nos EUA, com perfil de diamante refletivo que brilha e vibra imitando peixes pequenos. Para pesca leve e ultraleve de costão, píer ou barco, em água rasa ou perto de estruturas. Vendido em pacote com 3 unidades. Dados e fotos vêm de uma loja parceira.'; j.status = 'extracted'; });
}

// ---------- Complementos de fichas existentes (comprimentos do CSV) ----------
patch('major-craft', 'jigpara-tg', j => { const s = j.sizes.find(x => x.weightG === 10); if (s && !s.lengthMm) s.lengthMm = 37; });
patch('major-craft', 'jigpara-spin', j => { for (const [g, l] of [[3, 20], [5, 23], [7, 27]]) { const s = j.sizes.find(x => x.weightG === g); if (s && !s.lengthMm) s.lengthMm = l; } });
console.log('fim');
