// Damiki Craft (Coreia do Sul, 다미끼크라프트): marca SEPARADA da DAMIKI JAPAN (decisão do dono).
// Fonte: loja oficial https://www.damiki.co.kr/ (cada variante peso+cor é uma página; lidas em ferramentas/brutos/damiki-craft-variantes.json).
import fs from 'node:fs';
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

const dados = JSON.parse(fs.readFileSync(new URL('../brutos/damiki-craft-variantes.json', import.meta.url), 'utf8'));
gravarFabricante({ id: 'damiki-craft', name: 'Damiki Craft', nameJa: null, country: 'KR', website: 'https://www.damiki.co.kr/',
  summary: 'Marca sul-coreana de iscas (다미끼크라프트), separada da DAMIKI JAPAN. As páginas oficiais dos jigs cadastrados indicam origem de produto "China" (원산지 중국).', history: '' });
{ const a = path.join(DATA, 'manufacturers', 'damiki-craft.json'); const d = lerJson(a); d.country = 'KR'; d.manufacturingCountry = null; d.nameKo = '다미끼크라프트'; gravarJson(a, d); }

const MODELOS = [
  ['2921', 'balhae', 'Balhae Metal Jig', '발해', 'Metal jig pequeno da Damiki Craft em 7, 14 e 20 g, com 5 cores por peso. Cada variante tem sua página e foto na loja oficial; preços em wons (₩5.000).'],
  ['19855', 'diagram', 'Diagram Metal Jig', '다이아그램', 'Metal jig Diagram em 20, 30 e 40 g, com 8 a 10 cores por peso. Cada variante tem sua página e foto na loja oficial; preços em wons (₩7.000).'],
  ['2521', 'back-drop-casting', 'Back Drop Casting Slow Jig', '백드롭 캐스팅', 'Jig de arremesso para slow jigging em 20, 30, 40 e 60 g, com 9 cores por peso. Cada variante tem sua página e foto na loja oficial; preços em wons (₩9.000 no 20 g).'],
];
const U = g => `https://www.damiki.co.kr/goods/goods_view.php?goodsNo=${g}`;
for (const [base, slug, name, ko, pt] of MODELOS) {
  const rows = dados[base];
  const pesos = [...new Set(rows.map(r => +r.w))].sort((a, b) => a - b);
  const colors = rows.map(r => { const m = r.c.match(/^(\S+)\s+(.*)$/); return { code: `${r.w}-${m[1]}`, name: m[2], nameJa: null, weightsG: [+r.w], image: r.main, fonte: U(r.g) }; });
  await gravarModelo({ fab: 'damiki-craft', slug, name, nameJa: null, url: U(base), urls: rows.map(r => U(r.g)), sizes: pesos.map(w => ({ weightG: w })), colors, description: '', features: [] });
  const a = path.join(DATA, 'jigs', 'damiki-craft', slug + '.json'); const j = lerJson(a);
  j.nameKo = ko; j.discontinued = false; j.manufacturingCountry = 'CN'; j.manufacturingCountrySource = 'Páginas oficiais (원산지 중국)';
  j.description = { ja: '', en: '', pt };
  j.versions = pesos.map(w => { const cs = j.colors.filter(c => c.weightsG[0] === w); const pr = rows.find(r => +r.w === w).price; return { id: `${w}g`, name: `${w} g`, nameJa: null, isNew: false, image: cs.find(c => c.image)?.image || null, sourceImage: null, url: U(rows.find(r => +r.w === w).g),
    sizes: [{ weightG: w, lengthMm: null, widthMm: null, priceJpy: null }], colors: cs }; });
  const por = new Map();
  for (const c of j.colors) { if (!por.has(c.name)) por.set(c.name, { ...c, weightsG: [] }); const u = por.get(c.name); u.weightsG.push(...c.weightsG); if (!u.image && c.image) u.image = c.image; }
  j.colors = [...por.values()].map(c => ({ ...c, weightsG: [...new Set(c.weightsG)].sort((x, y) => x - y) }));
  gravarJson(a, j);
}
