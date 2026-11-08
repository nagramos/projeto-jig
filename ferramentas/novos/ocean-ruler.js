// Ocean Ruler (Tsuriken): Gungun Jig, lidos da loja oficial https://tsuriken.shop-pro.jp/?pid=<id>
// Tabela "サイズ(g) / カラー / JAN / 参考上代": uma linha por cor, com o peso e o preço de referência
// (sem imposto) agrupados por rowspan. A loja só tem foto geral do modelo (sem foto por cor).
// Os demais modelos da lista (oceanruler.jp / tsuriken.co.jp) estavam fora do ar (503) na leitura.
import { gravarModelo, gravarFabricante } from './montar.js';
import { baixar, lerJson, gravarJson, DATA } from '../lib/comum.js';
import { traduzirCor } from '../lib/cores.js';
import path from 'node:path';
const LOJA = 'https://tsuriken.shop-pro.jp/?pid=';
const MODELOS = [
  { pid: 170564155, slug: 'gungun-jig-bullet-bj', name: 'Gungun Jig Bullet BJ', nameJa: 'ガンガンジグ バレットBJ' },
  { pid: 166991671, slug: 'gungun-jig-bullet', name: 'Gungun Jig Bullet', nameJa: 'ガンガンジグ バレット' },
  { pid: 166993277, slug: 'gungun-jig-shot', name: 'Gungun Jig Shot', nameJa: 'ガンガンジグ ショット' },
  { pid: 167010305, slug: 'gungun-jig-slow', name: 'Gungun Jig Slow', nameJa: 'ガンガンジグ スロー' },
  { pid: 167010403, slug: 'gungun-jig-blade', name: 'Gungun Jig Blade', nameJa: 'ガンガンジグ ブレード' },
  { pid: 167010007, slug: 'gungun-jig-micro-slow', name: 'Gungun Jig Micro Slow', nameJa: 'ガンガンジグ マイクロスロー' },
  { pid: 167009968, slug: 'gungun-jig-micro-blade', name: 'Gungun Jig Micro Blade', nameJa: 'ガンガンジグ マイクロブレード' },
];
const NOMES = { '薩摩甘エビ': 'Satsuma Sweet Shrimp', 'ブルピン': 'Blue Pink', '金アジ': 'Gold Horse Mackerel', 'キビナゴシルバー': 'Kibinago Silver', 'イワシチェリー': 'Sardine Cherry', 'ピンクコットンキャンディ': 'Pink Cotton Candy' };
const nfkc = s => s.normalize('NFKC');
const nomeEn = ja => NOMES[nfkc(ja)] || traduzirCor(nfkc(ja)).replace(/UV/g, 'UV ').replace(/\s+/g, ' ').trim();
const limpar = s => s.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#\d+;/g, '').replace(/[ \t　]+/g, ' ').replace(/\n\s*/g, '\n').trim();

gravarFabricante({ id: 'ocean-ruler', name: 'Ocean Ruler', nameJa: 'オーシャンルーラー', website: 'https://www.oceanruler.jp/' });
for (const m of MODELOS) {
  const url = LOJA + m.pid;
  const html = await baixar(url);
  const tab = (html.match(/<table class="list_cmn_1">([\s\S]*?)<\/table>/) || [])[1] || '';
  const pesos = new Map(); const cores = new Map();
  let peso = null, preco = null, resta = 0;   // o preço pode ocupar vários pesos (rowspan)
  for (const tr of tab.split(/<\/tr>/)) {
    const tds = [...tr.matchAll(/<td([^>]*)>([\s\S]*?)<\/td>/g)].map(x => ({ at: x[1], t: limpar(x[2]) }));
    if (!tds.length) continue;
    let i = 0;
    if (/rowspan/.test(tds[0].at) && /^\d+(\.\d+)?$/.test(tds[0].t)) { peso = parseFloat(tds[0].t); pesos.set(peso, { weightG: peso, priceJpy: null }); i = 1; }
    const ult = tds.at(-1); const rs = parseInt((ult.at.match(/rowspan="(\d+)"/) || [])[1], 10);
    if (rs && /^\d+$/.test(ult.t) && tds.length > i + 2) { preco = parseInt(ult.t, 10); resta = rs; }
    if (resta > 0) { pesos.get(peso).priceJpy = preco; resta--; }
    const cor = nfkc(tds[i]?.t || ''); if (!cor) continue;
    const c = cores.get(cor) || { nameJa: nfkc(cor), weights: [] }; c.weights.push(peso); cores.set(cor, c);
  }
  const sizes = [...pesos.values()].sort((a, b) => a.weightG - b.weightG);
  const colors = [...cores.values()].map((c, k) => ({ code: String(k + 1).padStart(2, '0'), nameJa: c.nameJa, name: nomeEn(c.nameJa), weightsG: c.weights, image: null }));
  const desc = limpar((html.match(/<div class="product-exp[^>]*>([\s\S]*?)<table class="list_cmn_1">/) || [])[1] || '');
  const fotos = [...new Set([...html.matchAll(/https:\/\/img07\.shop-pro\.jp\/PA01433\/561\/product\/\d+(?:_o\d)?\.(?:jpg|png)/g)].map(x => x[0]))].filter(u => u.includes(String(m.pid)));
  await gravarModelo({ fab: 'ocean-ruler', slug: m.slug, name: m.name, nameJa: m.nameJa, url, sizes, colors, description: desc, features: [], galeria: fotos });
  const arq = path.join(DATA, 'jigs/ocean-ruler', m.slug + '.json'); const j = lerJson(arq); j.series = 'Gungun Jig'; gravarJson(arq, j);
}
