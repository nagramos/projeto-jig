// Zero Nana Hook (mazume): Dotera Maru. A loja é Shopify: https://mazume.co.jp/products/<handle>.json
// As 6 páginas (uma por peso) viram 2 modelos: Dotera Maru (85/105/125/155 g) e Glow Bite Marker (85/105 g).
import { gravarModelo, gravarFabricante } from './montar.js';
import { baixar } from '../lib/comum.js';
const BASE = 'https://mazume.co.jp/';
const NOMES = { 'オールグロー': 'All Glow', 'シルバーグロー': 'Silver Glow', 'ピンクシルバー': 'Pink Silver', '赤金': 'Red Gold', 'イワシ': 'Sardine', 'ミドキン': 'Green Gold', 'アジ': 'Horse Mackerel',
  'ブラック×グロー': 'Black × Glow', 'パープル×グロー': 'Purple × Glow', 'ピンク×オレンジ': 'Pink × Orange', 'オレンジ×ピンク': 'Orange × Pink', '赤金BM': 'Red Gold BM' };
const texto = h => h.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|h\d|li)>/gi, '\n').replace(/<img[^>]*>/gi, '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/[ \t　]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();

gravarFabricante({ id: 'zero-nana-hook', name: 'Zero Nana Hook', nameJa: 'ゼロナナフック', website: BASE });
const GRUPOS = [
  { slug: 'dotera-maru', name: 'Dotera Maru', nameJa: 'ドテラマル', handles: ['07jg-85g', '07jg-105g', '07jg-125g', '07jg-155g'] },
  { slug: 'dotera-maru-glow-bite-marker', name: 'Dotera Maru Glow Bite Marker', nameJa: 'ドテラマル(夜光バイトマーカー仕様)', handles: ['07jg-85g-light', '07jg-105g-light'] },
];
for (const g of GRUPOS) {
  const sizes = []; const cores = new Map(); let desc = '';
  for (const h of g.handles) {
    const p = JSON.parse(await baixar(`${BASE}products/${h}.json`)).product;
    const w = parseInt((p.title.normalize('NFKC').match(/(\d+)\s*g/i) || [])[1], 10);
    sizes.push({ weightG: w, priceJpy: Math.round(parseInt(p.variants[0].price, 10) / 1.1), jan: p.variants.map(v => v.sku) });
    for (const v of p.variants) {
      const ja = v.title; const img = p.images.find(i => i.id === v.image_id)?.src;
      const c = cores.get(ja) || { code: String(cores.size + 1).padStart(2, '0'), nameJa: ja, name: NOMES[ja] || ja, image: img ? img.split('?')[0] : null, weightsG: [] };
      c.weightsG.push(w); cores.set(ja, c);
    }
    if (!desc || w === sizes[0].weightG) desc = texto(p.body_html).split('\n').slice(1).join('\n');
  }
  await gravarModelo({ fab: 'zero-nana-hook', slug: g.slug, name: g.name, nameJa: g.nameJa, url: `${BASE}products/${g.handles[0]}`, urls: g.handles.slice(1).map(h => `${BASE}products/${h}`),
    sizes: sizes.sort((a, b) => a.weightG - b.weightG), colors: [...cores.values()], description: desc, features: [] });
}
