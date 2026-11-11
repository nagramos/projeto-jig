// Pacote 3 do ChatGPT (Drive "Claude aqui": HR, SI, PT, ES, ID, PH, MY, SG), conferido página a página.
// Só jigs com peso <= 60 g confirmado na página. Foto = imagem principal da própria página.
// Fora: HART (Cloudflare), JLC Lures (falha de TLS), Akami Dentex (sem peso na página), Senses Sardinia e Fishus (já no catálogo).
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const FAB = [
  { id: 'dtd', name: 'DTD', country: 'HR', site: 'https://dtd.hr/en/', fonte: 'declarada', summary: 'Fabricante croata (DTD d.o.o., Dugi Rat) de iscas e jigs, conhecida pelos jigs de lula. Os metal jigs têm ficha própria no site.' },
  { id: 'don-pufa-fishing', name: 'don PUFA Fishing', country: 'SI', site: 'https://www.donpufafishing.com/', fonte: 'declarada', summary: 'Marca eslovena de pesca, operada pela loja don PUFA Fishing (Eslovênia, segundo os termos da loja).' },
  { id: 'barros-fishing', name: 'Barros Fishing', country: 'PT', site: 'https://www.barrosfishing.com/', fonte: 'declarada', summary: 'Empresa portuguesa de artigos de pesca, de Santarém, com linhas de jigging vertical e casting jigs.' },
  { id: 'spanishlures', name: 'SpanishLures', country: 'ES', site: 'https://www.spanishlures.com/', fonte: 'declarada', summary: 'Marca espanhola de iscas (Wayfish World Group, Molina de Segura, Múrcia).' },
  { id: 'relix-nusantara', name: 'Relix Nusantara', country: 'ID', site: 'https://relixnusantara.com/', fonte: 'declarada', summary: 'Marca indonésia de pesca (CV. Solusi Mancing Asyik, Jacarta), com linha própria de metal jigs.' },
  { id: 'goodcatch', name: 'GoodCatch', country: 'PH', site: 'https://goodcatchfish.com/', fonte: 'declarada_sem_prova', summary: 'Marca própria de uma loja de pesca online das Filipinas. O país PH foi definido pelo dono do catálogo; não há página institucional que confirme a origem.' },
  { id: 'cts-cebu-tackle-shop', name: 'CTS (Cebu Tackle Shop)', country: 'PH', site: 'https://www.cebutackleshop.com/', fonte: 'declarada_sem_prova', summary: 'Marca própria da loja Cebu Tackle Shop. O país PH foi definido pelo dono do catálogo; não há página institucional que confirme a origem.' },
  { id: 'zerek-innovation', name: 'Zerek Innovation', country: 'SG', site: 'https://www.zerek-inv.com/', fonte: 'declarada', summary: 'Marca de Singapura, ligada à SureCatch World Pte Ltd (Ubi Avenue 3), com jigs das linhas Speed Slider e Chilli Padi.' },
  { id: 'jabbers-fishing', name: 'Jabbers Fishing', country: 'SG', site: 'https://jabbers-fishing.com/', fonte: 'declarada', summary: 'Marca de Singapura (Ming Lane, Midview City) de varas, iscas e acessórios.' },
];
for (const f of FAB) {
  gravarFabricante({ id: f.id, name: f.name, nameJa: null, country: f.country || 'JP', website: f.site, summary: f.summary, history: '' });
  const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a);
  d.country = f.country; d.countrySource = f.fonte; d.manufacturingCountry = null; gravarJson(a, d);
}
const B = 'https://www.barrosfishing.com/source/produtos/amostras/';
const m = (w, l) => ({ weightG: w, lengthMm: l ?? null });
const ws = a => a.map(w => m(w));
// [fab, slug, nome, [páginas], tamanhos, foto('og'|'woo'|url), nomeLoja]
const FAM = [
  ['dtd', 'predator-jig', 'Predator Jig', ['https://dtd.hr/en/product/lures/predator-jig-181'], ws([20, 30, 40]), 'og'],
  ['dtd', 'natural-jig', 'Natural Jig', ['https://dtd.hr/en/product/lures/natural-jig-182'], ws([21, 30, 50]), 'og'],
  ['dtd', 'realistic-jig', 'Realistic Jig', ['https://dtd.hr/en/product/lures/realistic-jig-183'], ws([40, 60]), 'og'],
  ['dtd', 'little-tuna-jig', 'Little Tuna Jig', ['https://dtd.hr/en/product/lures/little-tuna-jig-184'], ws([30, 40, 60]), 'og'],
  ['dtd', 'calamari-jig', 'Calamari Jig', ['https://dtd.hr/en/product/lures/calamari-jig-185'], ws([40, 60]), 'og'],
  ['dtd', 'micro-jig', 'Micro Jig', ['https://dtd.hr/en/product/lures/micro-jig-186'], ws([3, 5, 8]), 'og'],
  ['don-pufa-fishing', 'needle-jig-solta-hunter', 'Needle Jig Šolta Hunter', ['https://www.donpufafishing.com/product/don-pufa-fishing-needle-jig-solta-hunter/'], ws([60]), 'og'],
  ['barros-fishing', 'wavy-jig', 'Wavy Jig', ['https://www.barrosfishing.com/pt/produtos/amostras/jigging-vertical/wavy-jig/'], ws([20, 30, 40, 50, 60]), B + 'wavy-jig---imagem.jpg'],
  ['barros-fishing', 'alvori', 'Alvori', ['https://www.barrosfishing.com/pt/produtos/amostras/casting-jigs/alvori/'], ws([20, 30, 40, 60]), B + 'alvori-px-copiar.jpg'],
  ['barros-fishing', 'jurel', 'Jurel', ['https://www.barrosfishing.com/pt/produtos/amostras/casting-jigs/jurel/'], ws([40, 60]), B + 'jurel---jne-copiar.jpg'],
  ['spanishlures', 'iman', 'Imán', ['https://www.spanishlures.com/product/iman/'], ws([20, 30, 40, 60]), 'og'],
  ['spanishlures', 'caion', 'Caión', ['https://www.spanishlures.com/product/caion/'], ws([25, 40, 50]), 'og'],
  ['relix-nusantara', 'centil-metal-jig', 'Centil Metal Jig', ['https://relixnusantara.com/product/metal-jig-centil/'], ws([12, 20, 30]), 'https://relixnusantara.com/wp-content/uploads/2020/02/Centil-3.png'],
  ['goodcatch', 'pinch', 'Pinch', ['https://goodcatchfish.com/goodcatch-pinch-7g-14g-25g-45g-metal-jig-lure/'], ws([7, 14, 25, 45]), 'woo'],
  ['goodcatch', 'leaf', 'Leaf', ['https://goodcatchfish.com/product/goodcatch-leaf-10g-20g-30g-40g-metal-jig-lure/'], ws([10, 20, 30, 40]), 'woo'],
  ['goodcatch', 'uno', 'Uno', ['https://goodcatchfish.com/goodcatch-uno-15g-51mm-metal-jig-lure-fishing-buddy/'], [m(15, 51)], 'woo'],
  ['goodcatch', 'short-shot', 'Short Shot', ['https://goodcatchfish.com/goodcatch-short-shot-20g-60g-metal-jig-lure-fishing-buddy/'], ws([20, 60]), 'woo'],
  ['goodcatch', 'petmalu', 'Petmalu', ['https://goodcatchfish.com/goodcatch-petmalu-60g-80g-100g-150g-200g-250g-300g-350g-450g-550g-metal-jig-lure/'], ws([60]), 'woo'],
  ['goodcatch', 'skippy', 'Skippy', ['https://goodcatchfish.com/product/goodcatch-skippy-metal-jig-lure-7g-14g-20g/'], ws([7, 14, 20]), 'woo'],
  ['goodcatch', 'laser', 'Laser', ['https://goodcatchfish.com/product/goodcatch-laser-metal-jig-lure-20g-30g-45g/'], ws([20, 30, 45]), 'woo'],
  ['goodcatch', 'lodi', 'Lodi', ['https://goodcatchfish.com/product/goodcatch-lodi-metal-jig-lure-30g-40g-60g/'], ws([10, 15, 20, 30, 40, 60]), 'woo'],
  ['goodcatch', 'bee', 'Bee', ['https://goodcatchfish.com/product/gc-bee-jig-30g-40g-60g/'], ws([30, 40, 60]), 'woo'],
  ['cts-cebu-tackle-shop', 'koika', 'Koika', ['https://www.cebutackleshop.com/products/cts-koika-20g'], ws([20]), 'og'],
  ['eupro-international', 'power-jig-pj-55', 'Power Jig PJ55', ['https://euprointernational.com/pj55-power-jig/'], [m(60, 110)], 'og'],
  ['eupro-international', 'surebaits-sb-65', 'SureBaits SB65', ['https://euprointernational.com/sb65-surebaits/'], [m(45, 67), m(60, 75)], 'og'],
  ['eupro-international', 'surebaits-sb-16', 'SureBaits SB16', ['https://euprointernational.com/sb-sure-baits/'], [m(40, 70), m(60, 78)], 'og'],
  ['zerek-innovation', 'speed-slider', 'Speed Slider', ['https://www.zerek-inv.com/products/speed-slider-5g-7-g-12g', 'https://www.zerek-inv.com/products/speed-slider-20g-30g-40g', 'https://www.zerek-inv.com/products/speed-slider-50g-60g-70g-80g'],
    [m(5, 30), m(7, 35), m(12, 40), m(20, 48), m(30, 55), m(40, 60), m(50, 65), m(60, 69)], 'og', [[5, 7, 12], [20, 30, 40], [50, 60]]],
  ['zerek-innovation', 'chilli-padi-tungsten-metal-jig', 'Chilli Padi Tungsten Metal Jig', ['https://www.zerek-inv.com/products/chilli-padi-tungsten-metal-jig'],
    [m(10, 43), m(18, 52), m(28, 59), m(36, 64), m(45, 68), m(60, 73)], 'og'],
  ['jabbers-fishing', 'moxie-metal-jig', 'Moxie Metal Jig', ['https://jabbers-fishing.com/product/jabbers-moxie-metal-jig/'], ws([7, 14, 20, 28, 40, 60]), 'og'],
];
const LOJA = { dtd: 'da DTD', 'don-pufa-fishing': 'da don PUFA Fishing', 'barros-fishing': 'da Barros Fishing', spanishlures: 'da SpanishLures', 'relix-nusantara': 'da Relix Nusantara', goodcatch: 'da loja GoodCatch', 'cts-cebu-tackle-shop': 'da Cebu Tackle Shop', 'eupro-international': 'da Eupro International', 'zerek-innovation': 'da Zerek Innovation', 'jabbers-fishing': 'da Jabbers Fishing' };
const https = u => u.replace(/^http:/, 'https:').replace(/&amp;/g, '&');
async function foto(url, tipo) {
  if (tipo.startsWith('http')) return tipo;
  const h = await baixar(url);
  if (tipo === 'woo') { const x = h.match(/data-large_image="([^"]+)"/); return x ? https(x[1]) : null; }
  const o = h.match(/og:image['"] content=['"]([^'"]+)['"]/i) || h.match(/content=['"]([^'"]+)['"][^>]*property=['"]og:image['"]/i);
  return o ? new URL(https(o[1]), url).href : null;
}
const fmt = w => String(w).replace('.', ',');
for (const [fab, slug, name, urls, sizes, tipo, grupos] of FAM) {
  const imgs = [];
  for (const u of urls) { const i = await foto(u, tipo).catch(() => null); if (i && !imgs.includes(i)) imgs.push(i); await pausa(500); }
  if (!imgs.length) { console.log(`   ! sem foto: ${fab}/${slug} (não cadastrado)`); continue; }
  const pesos = sizes.map(s => s.weightG);
  const comp = sizes.some(s => s.lengthMm) ? ' Comprimentos conforme a página.' : '';
  await gravarModelo({ fab, slug, name, nameJa: null, url: urls[0], urls, sizes, colors: [], galeria: imgs, description: '', features: [] });
  const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: `${name}: ${pesos.map(fmt).join(', ')} g. Dados e foto ${LOJA[fab]}; as cores não foram cadastradas.${comp}` };
  j.discontinued = false;
  if (grupos) j.versions = grupos.map((g, i) => ({ id: `v${i + 1}`, name: g.map(fmt).join(' / ') + ' g', nameJa: null, isNew: false, image: j.images.gallery[i] || null, sourceImage: imgs[i] || null, url: urls[i],
    sizes: sizes.filter(s => g.includes(s.weightG)).map(s => ({ weightG: s.weightG, lengthMm: s.lengthMm, widthMm: null, priceJpy: null })), colors: [] }));
  gravarJson(a, j);
}
