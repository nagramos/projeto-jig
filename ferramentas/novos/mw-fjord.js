// China: M&W Fishing Tackle (Zhoushan) e Fjord (Weihai). Lido nas páginas oficiais em 2026-11-11.
// Regras: MW só pesos ≤ 40 g (pedido do dono); Fjord só pesos ≤ 60 g, só nas 22 páginas que o dono indicou; só jigs metálicos.
// MW: as fichas (pesos, cores) estão em imagens do site; lidas à mão. Sem comprimentos e sem nomes de cor (só #n).
// Fjord: catálogo OEM sem nome de modelo; cada página (SKU) vira um modelo com nome descritivo. Pesos e cores = opções da página.
//   Comprimentos só onde o título traz mm na mesma quantidade dos pesos. Ficaram de fora (só 80 g ou 100 g): SKU 1601735424508 e 1601733934377.
//   Os pesos 80 g das outras páginas foram descartados (> 60 g).
// Rodar:  node ferramentas/novos/mw-fjord.js   (pode ser repetido; baixa as fotos e logos que faltam)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, PUBLIC, baixar, lerJson, gravarJson } from '../lib/comum.js';

const ajusta = (fab, slug, fn) => { const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };
async function marca(m) {
  gravarFabricante({ id: m.id, name: m.name, nameJa: null, country: 'CN', website: m.site, summary: m.summary, history: '' });
  const a = path.join(DATA, 'manufacturers', m.id + '.json'); const d = lerJson(a);
  const destino = path.join(PUBLIC, 'images/manufacturers', m.id, 'logo.png');
  if (m.logoUrl && !fs.existsSync(destino)) {
    try {
      const buf = await baixar(m.logoUrl, { binario: true });
      fs.mkdirSync(path.dirname(destino), { recursive: true });
      await sharp(buf).resize({ width: 600, height: 600, fit: 'inside', withoutEnlargement: true }).png().toFile(destino);
    } catch (e) { console.log(`   ! logo ${m.id}: ${e.message}`); }
  }
  Object.assign(d, { country: 'CN', countrySource: 'declarada', manufacturingCountry: null, headquarters: m.sede,
    logo: fs.existsSync(destino) ? `/images/manufacturers/${m.id}/logo.png` : (d.logo || null), logoBg: m.logoBg,
    logoSource: fs.existsSync(destino) ? 'Site oficial da marca' : null, links: { website: m.site } });
  gravarJson(a, d);
}
const pesos = lista => lista.map(([weightG, lengthMm]) => ({ weightG, lengthMm: lengthMm ?? null }));

// ================= M&W =================
await marca({ id: 'mw', name: 'M&W', site: 'https://www.mwjigging.com/', sede: 'Zhoushan, Zhejiang, China', logoBg: 'light', logoUrl: 'https://www.mwjigging.com/template/default/images/logo.png',
  summary: 'M&W Fishing Tackle Co., Ltd., de Zhoushan (Zhejiang, China): fabricante de jigs, varas, carretilhas e anzóis para jigging. O catálogo de jigs vai de micro jigs de 7 g a jigs de mais de 400 g; aqui entram só os modelos com pesos de até 40 g.' });
const MWB = 'https://www.mwjigging.com';
const MWU = 'https://www.mwjigging.com/data/upload/image/';
const cores = (ini, n) => Array.from({ length: n }, (_, i) => ({ code: String(ini + i), name: `#${ini + i}`, image: null }));
const mw = [
  { slug: 'dragon-bone-micro-jig', name: 'Dragon Bone Micro Jig', id: 89, w: [[10], [20], [40]], cor: cores(1, 10), img: '20230525/1684995555994561.jpg',
    d: 'Micro jig metálico com desenho de "osso de dragão" e versões que brilham no escuro. A família vai de 10 a 100 g; aqui estão 10, 20 e 40 g. 10 cores (#1 a #10). A página não traz comprimentos.' },
  { slug: 'xiaoqiang-ii-micro-jig', name: 'Xiaoqiang II Micro Jig', id: 104, w: [[7], [10], [15], [20], [30], [40]], cor: cores(1, 10), img: '20221201/1669884247568708.jpg',
    d: 'Micro jig metálico com versões luminosas. A família vai de 7 a 80 g; aqui estão 7, 10, 15, 20, 30 e 40 g. 10 cores (#1 a #10). A página não traz comprimentos.' },
  { slug: 'eif-micro-jig', name: 'EIF Micro Jig', id: 330, w: [[15], [20], [30], [40]], cor: cores(1, 6), img: '20230718/1689650559194634.jpg',
    d: 'Micro jig metálico em forma de peixe, com tassel no anzol. A família vai de 15 a 80 g; aqui estão 15, 20, 30 e 40 g. 6 cores (#1 a #6). A página não traz comprimentos.' },
  { slug: 'dragon-bone-jig', name: 'Dragon Bone Jig', id: 88, w: [[20], [40]], cor: cores(1, 13), img: '20190916/1568618551577419.jpg',
    d: 'Jig metálico de slow jigging. A família vai de 20 a 250 g; aqui estão 20 e 40 g. 13 cores (#1 a #13). A página não traz comprimentos.' },
  { slug: 'short-dragon-bone-jig', name: 'Short Dragon Bone Jig', id: 101, w: [[20], [40]], cor: cores(1, 13), img: '20190916/1568620151252613.jpg',
    d: 'Versão curta do Dragon Bone para slow jigging. A família vai de 20 a 250 g; aqui estão 20 e 40 g. 13 cores (#1 a #13). A página não traz comprimentos.' },
  { slug: 'long-dragon-bone-jig', name: 'Long Dragon Bone Jig', id: 98, w: [[40]], cor: cores(1, 13), img: '20190916/1568619585467955.jpg',
    d: 'Versão longa do Dragon Bone para slow jigging. A família vai de 40 a 400 g; aqui está só o de 40 g. 13 cores (#1 a #13). A página não traz comprimentos.' },
  { slug: 'leaf-jig', name: 'Leaf Jig', id: 97, w: [[10], [15], [20], [40]], cor: cores(41, 9), img: '20190916/1568619466539219.jpg',
    d: 'Jig metálico em forma de folha para slow jigging. A família vai de 10 a 250 g; aqui estão 10, 15, 20 e 40 g. 9 cores (#41 a #49). A página não traz comprimentos.' },
];
for (const m of mw) {
  const url = `${MWB}/index.php?id=${m.id}`;
  await gravarModelo({ fab: 'mw', slug: m.slug, name: m.name, url, sizes: pesos(m.w), description: '', features: [], galeria: [MWU + m.img],
    colors: m.cor.map(c => ({ ...c, fonte: url })) });
  ajusta('mw', m.slug, j => { j.description.pt = m.d; });
}

// ================= FJORD =================
await marca({ id: 'fjord', name: 'Fjord', site: 'https://fjordcn.com/', sede: 'Weihai, Shandong, China', logoBg: 'light', logoUrl: 'https://fjordcn.com/uploads/logo/logo.png',
  summary: 'Weihai Fjord Fishing Tackle Co., Ltd., fabricante OEM/ODM de iscas, jigs, varas e carretilhas em Weihai (Shandong, China), fundada em 2010. O site é um catálogo para atacado (pedido mínimo de 100 peças) e não dá nome de modelo: cada página de produto aparece aqui como um modelo com nome descritivo.' });
const FU = 'https://fjordcn.com/uploads/products/';
const L = 'Chumbo/liga de metal.';
// [sku, slug, nome, página, pesos(≤60), comprimentos|null, cores(prefixo, qtd) | letras, observação]
const fj = [
  ['1601780247463', 'long-range-casting', 'Long Range Casting', 'fjord-40g-60g-80g-long-range-casting-shiny-artificial-hard-bait-hooks', [[40], [60]], 7, 'n', 'Título cita 80 g, descartado (> 60 g).'],
  ['1601758555077', 'rattle-slice-printed', 'Rattle Sound Slice Printed', 'fjord-saltwater-sea-fishing-lure-rattle-sound-metal-jig-slice-printed-40g-60g', [[40], [60]], 10, 'n', 'Com rattle (som). A página lista também 80 g, descartado (> 60 g).'],
  ['1601741790116', 'slow-pitch-lead-hard-bait', 'Slow Pitch Lead', 'fjord-sea-slow-pitch-jigging-fishing-tackle-lure-jig-40g-60g-lead-hard-bait', [[60]], 10, 'n', 'Só o de 60 g está nas opções da página (o título cita 40 g e 60 g).'],
  ['1601735459419', 'printed-slow-pitch-sinker', 'Printed Slow Pitch Sinker', 'fjord-lead-metal-sinker-40g-60g-printed-slow-pitch-sinking-slice-jig-lure', [[60]], 8, 'n', 'Só o de 60 g está nas opções da página (o título cita 40 g e 60 g).'],
  ['1601731023621', 'slow-pitch-vertical', 'Slow Pitch Vertical', 'fjord-slow-pitch-jigging-lure-vertical-40g-artificial-sea-water-metal-lead-jig', [[40]], 10, 'n', ''],
  ['10000021931418', 'uv-stock-jig', 'UV Stock Jig', 'fjord-uv-jig-lure-metal-freshwater-fishing-40g-60g-tuna-salmon-river', [[40], [60]], 10, 'n', 'Jig UV para água doce e salgada.'],
  ['1601085447311', 'long-casting-uv-glow', 'Long Casting UV Glow', 'fjord-jigging-lure-40g-60g-80g-saltwater-fishing-long-casting-uv-jig-glowing-2', [[40], [60]], 9, 'n', 'Com brilho UV/glow. Título cita 80 g, descartado (> 60 g).'],
  ['1600991492351', 'epoxy-pitch-jig-a', 'Epoxy Pitch Jig A', 'fjord-30g-40g-60g-pitch-jigging-lure-metal-saltwater-fishing-jig-epoxy-resin-2', [[30], [40], [60]], 6, 'a', 'Acabamento em resina epóxi. Mesma família da página "epoxy-resin-3", com outro SKU.'],
  ['1600989728653', 'epoxy-pitch-jig-b', 'Epoxy Pitch Jig B', 'fjord-30g-40g-60g-pitch-jigging-lure-metal-saltwater-fishing-jig-epoxy-resin-3', [[30], [40], [60]], 6, 'a', 'Acabamento em resina epóxi. Mesma família da página "epoxy-resin-2", com outro SKU.'],
  ['1600987971572', 'chase-jig-3d-eyes', 'Chase Jig 3D Eyes', 'fjord-30g-40g-60g-jigging-lure-hooks-chase-jig-lead-fish-metal-fishing-3d-eyes', [[30], [40], [60]], 6, 'a', 'Com olhos 3D e anzóis.'],
  ['1600988510258', 'vercial', 'Vercial', 'fjord-vercial-jigging-lure-40g-60g-95mm-110mm-saltwater-fishing-metal-jig', [[40, 95], [60, 110]], 7, 'a', 'Comprimentos 95 e 110 mm do título da página, na ordem dos pesos.'],
  ['1600987242101', 'uv-glowing-rattle', 'UV Glowing Rattle', 'fjord-fishing-jig-saltwater-40g-60g-80g-uv-glowing-rattle-jigging-lure', [[40], [60]], 9, 'n', 'Com rattle e brilho UV/glow. Título cita 80 g, descartado (> 60 g).'],
  ['1600974232937', 'metal-jigging-15-60', 'Metal Jigging 15-60 g', 'fjord-fishing-lure-jig-metal-jigging-15g-20g-30g-40g-60g-53mm-59mm-67mm-75mm', [[15], [20], [30], [40], [60]], 8, 'a', 'O título traz 4 comprimentos (53, 59, 67 e 75 mm) para 5 pesos; sem correspondência segura, ficaram sem comprimento.'],
  ['1600974279501', 'micro-lure-10-15', 'Micro Lure 10-15 g', 'fjord-micro-lure-10g-15g-metal-jig-hooks-slow-freshwater', [[10], [15]], 8, 'A', 'Micro jig para água doce; a página oferece cada peso com e sem anzol.'],
  ['1600974390053', 'long-casting-3d', 'Long Casting 3D', 'fjord-20g-40g-60g-jigging-lure-saltwater-metal-jig-long-casting-3d-2', [[20], [40], [60]], 10, 'n', ''],
  ['1600755758067', 'slow-jig-10-15', 'Slow Jig 10-15 g', 'fjord-fishing-lure-lead-slow-jig-molds-10g15g', [[10], [15]], 8, 'a', 'Micro slow jig de chumbo.'],
  ['1600762831574', 'luminous-boat-jig', 'Luminous Boat Jig', 'fjord-metal-jig-40g-60g-80g-luminous-jigging-lure-lead-fishing-boat', [[40], [60]], 6, 'a', 'Luminoso. Título cita 80 g, descartado (> 60 g).'],
  ['1600747613868', 'saltwater-bass-jig', 'Saltwater Bass Jig', 'fjord-fish-lure-fishing-bait-jig-saltwater-40g-60g-85mm-100mm-metal-bass', [[40, 85], [60, 100]], 8, 'a', 'Comprimentos 85 e 100 mm do título da página, na ordem dos pesos.'],
  ['1600746079903', 'river-lake-jig', 'River Lake Jig', 'fjord-metal-jig-fishing-lure-30g-40g-60g-54mm-64mm-74mm-river-lake-stream', [[30, 54], [40, 64], [60, 74]], 6, 'a', 'Comprimentos 54, 64 e 74 mm do título da página, na ordem dos pesos.'],
  ['1600745144119', 'kit-jig-10-15', 'Kit Jig 10-15 g', 'fjord-jig-lure-saltwater-fishing-kit-metal-10g-15g-40mm-47mm-river-lake', [[10, 40], [15, 47]], 8, 'a', 'Comprimentos 40 e 47 mm do título da página, na ordem dos pesos.'],
];
const LET = 'ABCDEFGH';
for (const [sku, slug, nome, pagina, w, nc, tipo, obs] of fj) {
  const url = `https://fjordcn.com/products/${pagina}`;
  const colors = Array.from({ length: nc }, (_, i) => {
    const rot = (tipo === 'n') ? String(i + 1) : LET[i];
    return { code: rot, name: `Color ${rot}`, image: `${FU}${sku}-c${i + 1}.jpg`, fonte: url };
  });
  await gravarModelo({ fab: 'fjord', slug, name: nome, url, sizes: pesos(w), description: '', features: [], galeria: [`${FU}${sku}.jpg`], colors });
  ajusta('fjord', slug, j => { j.description.pt = `Jig metálico (${L.replace('.', '')}) do catálogo OEM da Fjord (SKU ${sku}). Pesos de até 60 g conforme as opções da página; ${nc} cores sem nome (Color ${tipo === 'n' ? '1' : 'A'} em diante). ${obs} ${w.some(x => x[1]) ? '' : 'A página não traz comprimentos.'}`.replace(/\s+/g, ' ').trim(); });
}
console.log('MW e Fjord gravados.');
