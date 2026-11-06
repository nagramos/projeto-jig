// Boostup: loja Shopify (JSON dos produtos salvo em NOVOS_RAW: boost--<slug>.js; HTML em boost--<slug>).
import fs from 'node:fs';
import { gravarModelo, gravarFabricante } from './montar.js';
const R = process.env.NOVOS_RAW;
const json = s => JSON.parse(fs.readFileSync(`${R}/boost--${s}.js`, 'utf8'));
const meta = s => (fs.readFileSync(`${R}/boost--${s}`, 'utf8').match(/name="description" content="([^"]*)"/) || [])[1]?.replace(/&amp;/g, '&') || '';
gravarFabricante({ id: 'boostup', name: 'Boostup', nameJa: 'ブーストアップ', website: 'https://boostup.co.jp/' });
const img = v => v.featured_image?.src ? (v.featured_image.src.startsWith('//') ? 'https:' + v.featured_image.src : v.featured_image.src) : null;
function cores(variantes, iCor, iPeso) {
  const m = new Map();
  for (const v of variantes) {
    const o = v.title.split(' / '); const nome = o[iCor], w = parseFloat(o[iPeso]);
    const c = m.get(nome) || { code: String(m.size + 1).padStart(2, '0'), nameJa: nome, image: img(v), weightsG: [] };
    if (!c.weightsG.includes(w)) c.weightsG.push(w); m.set(nome, c);
  }
  return [...m.values()];
}
let d = json('susbone-mam');
await gravarModelo({ fab: 'boostup', slug: 'susbone-mam', name: 'Susbone-MAM', nameJa: 'サスボンマム', url: 'https://boostup.co.jp/products/susbone-mam',
  sizes: [{ weightG: 40, lengthMm: 106, priceJpy: 880 }, { weightG: 60, lengthMm: 120, priceJpy: 990 }], colors: cores(d.variants, 1, 0), description: meta('susbone-mam') });
d = json('metasca');
const MAT = [['〈Z〉', 'metasca-z', 'Metasca Z', '亜鉛合金', { 24: 84, 38: 99 }], ['〈L〉', 'metasca-l', 'Metasca L', '鉛', { 38: 84, 62: 99 }], ['〈TG〉', 'metasca-tg', 'Metasca TG', 'タングステン', { 38: 74, 60: 84 }]];
for (const [tag, slug, name, mat, mm] of MAT) {
  const vs = d.variants.filter(v => v.title.includes(tag) && / 有$/.test(v.title));
  const sizes = Object.entries(mm).map(([w, l]) => ({ weightG: +w, lengthMm: l, priceJpy: Math.min(...vs.filter(v => parseFloat(v.title.split(tag)[1]) === +w).map(v => v.price / 100)) }));
  await gravarModelo({ fab: 'boostup', slug, name, nameJa: 'メタスケ（' + mat + '）', url: 'https://boostup.co.jp/products/metasca',
    sizes, colors: cores(vs.map(v => ({ ...v, title: v.title.replace(/^.*?〉/, '') })), 1, 0), description: meta('metasca'), variants: ['アシストフック付き', 'アシストフックなし'] });
}
d = json('dai-vib');
await gravarModelo({ fab: 'boostup', slug: 'dai-vib', name: 'Dai-Vib', nameJa: 'ダイバイブ', url: 'https://boostup.co.jp/products/dai-vib',
  sizes: [{ weightG: 60, lengthMm: 100, priceJpy: 880 }], colors: cores(d.variants, 1, 0), description: meta('dai-vib'), variants: ['フックなし（スプリットリング前後付）', 'トリプルフック付き'] });
