// JP-22 (marcas não chilenas vistas nas lojas do Chile). Ragot (França, grupo Rapala VMC): Rag Jig (5–60 g) e Fat Jig (15/25/40 g), dados e fotos por cor da loja francesa JK Fisher
// (Shopify). ALLBLUE (China, site oficial): Drager Micro, Drager Cast, Wahoo e Slower Long. Fora: Silstar (só varas e carretilhas), Yokozuna (sem site oficial acessível), Strike Pro (site não abriu),
// Marine Sports Streamer Jig (bucktail), Mebao e Lemigo (sem jig), Lureholic (identidade ambígua).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, PUBLIC, RAIZ, lerJson, gravarJson, baixar } from '../lib/comum.js';
const patch = (fab, slug, fn) => { const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };

// ---------- Ragot ----------
gravarFabricante({ id: 'ragot', name: 'Ragot', nameJa: null, country: 'FR', founded: 1931, headquarters: 'Loudéac, Bretanha', website: 'https://en.b2b.rapalavmc.com/marques/ragot', summary: 'Marca francesa de iscas e equipamentos de pesca, fundada em 1931 em Loudéac (Bretanha) e hoje parte do grupo Rapala VMC. Aqui entram os jigs Rag Jig e Fat Jig.' });
{ const dest = path.join(PUBLIC, 'images/manufacturers/ragot/logo.png'); fs.mkdirSync(path.dirname(dest), { recursive: true });
  await sharp(path.join(RAIZ, 'ferramentas/brutos/jp22/bandeau-ragot.png')).extract({ left: 700, top: 15, width: 520, height: 195 }).trim().resize({ width: 500 }).png().toFile(dest);
  const a = path.join(DATA, 'manufacturers/ragot.json'); const d = lerJson(a); Object.assign(d, { parent: 'rapala', logo: '/images/manufacturers/ragot/logo.png', logoBg: 'light', logoSource: 'https://en.b2b.rapalavmc.com/media/catalog/category_list_top_image/4000x220/Bandeau-RAGOT-.png', countrySource: 'declarada', manufacturingCountry: null }); gravarJson(a, d); }
const JK = 'https://jkfisher.fr';
const prods = []; for (let pg = 1; pg < 30; pg++) { const j = JSON.parse(await baixar(`${JK}/products.json?limit=250&page=${pg}`)).products; if (!j.length) break; prods.push(...j); }
const P = Object.fromEntries(prods.map(p => [p.handle, p]));
const cor = (p, lista) => { const m = new Map(); for (const v of p.variants) { const c = v.title.trim(); if (lista && !lista(c)) continue; m.set(c, v.featured_image?.src?.replace(/\?v=\d+$/, '') || null); } return m; };
{ // Rag Jig
  const hs = [5, 7, 15, 20, 30, 40, 60].map(w => [w, `rag-jig-${w}g`]);
  const cores = new Map(); for (const [w, h] of hs) { const p = P[h]; if (!p) { console.log('! sem', h); continue; } for (const v of p.variants) { const c = v.title.trim(); const x = cores.get(c) || { code: String(cores.size + 1).padStart(2, '0'), nameJa: null, name: c, image: v.featured_image?.src?.replace(/\?v=\d+$/, '') || null, weightsG: [] }; if (!x.weightsG.includes(w)) x.weightsG.push(w); cores.set(c, x); } }
  await gravarModelo({ fab: 'ragot', slug: 'rag-jig', name: 'Rag Jig', nameJa: null, url: `${JK}/products/rag-jig-5g`, urls: hs.slice(1).map(([, h]) => `${JK}/products/${h}`), sizes: hs.map(([w]) => ({ weightG: w })), colors: [...cores.values()].map(c => ({ ...c, weightsG: c.weightsG.sort((a, b) => a - b) })), galeria: [], videos: [], description: '', features: [] });
  patch('ragot', 'rag-jig', j => { j.description.pt = 'Metal jig de silhueta de peixe e perfil arqueado, que dá uma ação de nado bem característica. Cobre de 5 a 60 g (5, 7, 15, 20, 30, 40 e 60 g), com 8 cores de efeito metálico, e vem montado com triplo VMC. Para casting de costa e jigging vertical de barco, em muitas espécies de mar e, nos pesos pequenos, também em água doce (perca, sandre, lúcio). Os dados e as fotos vêm da loja francesa JK Fisher; os códigos de cor (AYU, BM, CHM, MB, PM, RB, CM e SM) são os da marca.'; j.images.main = j.colors.find(c => c.image)?.image || j.images.main; j.status = 'extracted'; }); }
{ // Fat Jig
  const hs = [[15, 5.0], [25, 5.0], [40, 5.8]].map(([w, l]) => [w, l, `casting-jig-ragot-fat-jig-${w}g`]);
  const cores = new Map(); for (const [w, , h] of hs) { const p = P[h]; if (!p) { console.log('! sem', h); continue; } for (const v of p.variants) { const AL = { RAIMBOW: 'RAINBOW', RHM: 'RH METAL', BM: 'BLUE METAL', CHM: 'CH METAL', CM: 'COPPER METAL', BS: 'BLUE SARDINE' }; const c0 = v.title.trim().toUpperCase(); const c = AL[c0] || c0; const x = cores.get(c) || { code: String(cores.size + 1).padStart(2, '0'), nameJa: null, name: c, image: v.featured_image?.src?.replace(/\?v=\d+$/, '') || null, weightsG: [] }; if (!x.weightsG.includes(w)) x.weightsG.push(w); cores.set(c, x); } }
  await gravarModelo({ fab: 'ragot', slug: 'fat-jig', name: 'Fat Jig', nameJa: null, url: `${JK}/products/casting-jig-ragot-fat-jig-15g`, urls: hs.slice(1).map(([, , h]) => `${JK}/products/${h}`), sizes: hs.map(([w, l]) => ({ weightG: w, lengthMm: l * 10 })), colors: [...cores.values()].map(c => ({ ...c, weightsG: c.weightsG.sort((a, b) => a - b) })), galeria: [], videos: [], description: '', features: [] });
  patch('ragot', 'fat-jig', j => { j.description.pt = 'Casting jig compacto e denso da Ragot (5 cm em 15 e 25 g; 5,8 cm em 40 g), pensado para lançamentos de grande distância e queda rápida a boas profundidades, com assist hook e anzol simples in-line. Em testes funcionou bem para pollack (lieu) e robalo (bar) e outros predadores marinhos. 15, 25 e 40 g, em até 15 cores (a de 15 g tem 10). Dados e fotos da loja francesa JK Fisher; a linha tem também pesos acima de 60 g que não entram.'; j.images.main = j.colors.find(c => c.image)?.image || j.images.main; j.status = 'extracted'; }); }

// ---------- ALLBLUE (China, site oficial allblue-fishing.com) ----------
gravarFabricante({ id: 'allblue', name: 'ALLBLUE', nameJa: null, country: 'CN', headquarters: 'Weihai, Shandong', website: 'https://allblue-fishing.com/', summary: 'Fabricante chinês de iscas e acessórios de pesca (Weihai Allblue Fishing Tackle), com linhas de metal lures, hard lures, soft lures e anzóis, vendidas pelo mundo. Não confundir com um possível artesão chileno de nome parecido "All Blue".' });
{ const dest = path.join(PUBLIC, 'images/manufacturers/allblue/logo.png'); fs.mkdirSync(path.dirname(dest), { recursive: true });
  const url = 'https://allblue-fishing.com/wp-content/uploads/2026/07/allblue-logo.webp'; await sharp(await baixar(url, { binario: true })).trim().resize({ width: 500, withoutEnlargement: true }).png().toFile(dest);
  const a = path.join(DATA, 'manufacturers/allblue.json'); const d = lerJson(a); Object.assign(d, { logo: '/images/manufacturers/allblue/logo.png', logoBg: 'dark', logoSource: url, countrySource: 'declarada', manufacturingCountry: null }); gravarJson(a, d); }
const AB = JSON.parse(await baixar('https://allblue-fishing.com/wp-json/wc/store/v1/products?per_page=100'));
const ab = [
  ['drager-micro', 'Drager Micro Metal Jig', '2019-drager-micro-metal-jig-3g', [3, 5, 7, 10], 'Micro metal jig fundido em liga densa, para pesca leve de costa, molhe e margens de rio: 3, 5, 7 e 10 g. O corpo martelado reflete a luz em várias direções na queda, e o olhal do nariz aceita assist hook simples ou duplo.'],
  ['drager-cast', 'Drager Metal Cast Jig', 'new-drager-metal-cast-jig-spoon', [15, 30], 'Metal jig de casting de corpo aerodinâmico, de 15 e 30 g, que dá um balanço firme em recolhidas rápidas, para robalo e shore jigging. Acabamento de alto brilho que imita o flanco de um peixe-isca em fuga. O título do fabricante usa "jig spoon", mas o produto é um metal jig maciço.'],
  ['wahoo', 'Wahoo Metal Jig', 'new-wahoo-metal-jig-jigging-spoon', [20, 30], 'Metal jig de casting para costa, de 20 e 30 g, com corpo aerodinâmico e acabamento holográfico (reativo a UV), para robalo e predadores de surf. O título do fabricante usa "jigging spoon", mas é um metal jig maciço.'],
  ['slower-long', 'Slower Long Metal Jig', 'slower-long-metal-jig-fishing-lure', [20, 30, 40, 60], 'Metal jig longo de queda lenta (slow fall), de 20, 30, 40 e 60 g: centro de gravidade deslocado que faz um planeio lateral na queda, para peixes de fundo e de meia-água, de costa e de barco. Acabamento banhado em várias camadas.'],
];
for (const [slug, name, handle, pesos, pt] of ab) {
  const p = AB.find(x => x.permalink.split('/').filter(Boolean).pop() === handle); if (!p) { console.log('! sem produto', handle); continue; }
  const imgs = p.images.map(i => i.src);
  await gravarModelo({ fab: 'allblue', slug, name, nameJa: null, url: p.permalink, sizes: pesos.map(w => ({ weightG: w })), colors: [], galeria: imgs.slice(0, 4), videos: [], description: '', features: [] });
  patch('allblue', slug, j => { j.images.main = j.images.gallery[0] || j.images.main; j.description.pt = pt + ' As fotos são as do site oficial da ALLBLUE; o site não lista cores nem comprimentos por peso.'; j.status = 'extracted'; });
}
