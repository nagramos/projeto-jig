// TICT (ティクト): https://tict-net.com/product/<modelo>.html  (páginas em Shift_JIS/CP932)
// Cada modelo: lista de fotos (1ª coluna <ul class="color">) + nomes (<li class="name">) na mesma ordem; preços com imposto (10%).
import { gravarModelo, gravarFabricante } from './montar.js';
import { baixar } from '../lib/comum.js';
const BASE = 'https://tict-net.com/product/';
const NOMES = { 'UVイワシブルー': 'UV Sardine Blue', 'UVアカキン': 'UV Red-Gold', 'ゼブラグローシラス': 'Zebra Glow Whitebait', 'UVピンクパールBMG': 'UV Pink Pearl BMG', 'ピンクパールBMG': 'UV Pink Pearl BMG',
  'UV鯵神スターリーナイトBMG': 'UV Ajigami Starry Night BMG', 'UV鯵神スターリーナイト': 'UV Ajigami Starry Night BMG', 'フルゴールド': 'Full Gold', 'フルシルバー': 'Full Silver',
  'UVベイビーメバル': 'UV Baby Rockfish', 'チャートタイガー': 'Chartreuse Tiger', 'UVピンクタイガー': 'UV Pink Tiger',
  'ケイムラ銀ラメ': 'Keimura (UV) Silver Glitter', 'ケイムラ赤ラメ': 'Keimura (UV) Red Glitter', 'ブルー銀ラメ': 'Blue Silver Glitter', 'レッド金ラメ': 'Red Gold Glitter',
  'ピンクグロー赤ラメ': 'Pink Glow Red Glitter', 'チャート金ラメ': 'Chartreuse Gold Glitter', 'グロークリア': 'Glow Clear', 'ギラギラ': 'Glitter Flash' };
const MODELOS = [
  { p: 'cooljig', slug: 'cool-jig', name: 'Cool Jig', nameJa: 'クールジグ', sizes: [[3, 35, 500], [6.5, 45, 500], [11, 55, 600], [17, 65, 600]] },
  { p: 'spinbowy', slug: 'spinbowy', name: 'Spinbowy', nameJa: 'スピンボウイ', sizes: [[4, null, 750], [7, null, 800]] },
  { p: 'plapan', slug: 'plapan', name: 'Plapan', nameJa: 'プラパン', sizes: [[2, null, 850], [4, null, 850]] },
];
gravarFabricante({ id: 'tict', name: 'TICT', nameJa: 'ティクト', website: 'https://tict-net.com/' });
for (const m of MODELOS) {
  const url = `${BASE}${m.p}.html`;
  const html = await baixar(url);
  const ul = (html.match(/<ul class="color">([\s\S]*?)<\/ul>/) || [])[1] || '';
  const fotos = [...ul.matchAll(/<li><a href="([^"]+\.jpg)"/g)].map(x => BASE + x[1]);
  const nomes = [...ul.matchAll(/<li[^>]*class="name">([^<]+)/g)].map(x => x[1].trim());
  const colors = nomes.map((n, i) => { const mm = n.match(/^([A-Z]{0,2}-?\d+)\s+(.*)$/); const code = mm[1], ja = mm[2];
    return { code, nameJa: ja, name: NOMES[ja] || ja, image: fotos[i] || null }; });
  const desc = (html.match(/id="product_syousai">([\s\S]*?)<\/div>/) || [])[1]?.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/[ \t\r\n]+/g, ' ').trim() || '';
  await gravarModelo({ fab: 'tict', slug: m.slug, name: m.name, nameJa: m.nameJa, url, sizes: m.sizes.map(([w, mm, p]) => ({ weightG: w, lengthMm: mm, priceJpy: p })), colors, description: desc, features: [] });
}
