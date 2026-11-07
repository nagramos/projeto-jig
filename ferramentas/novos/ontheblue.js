// ON THE BLUE: um minissite por produto (hitomimaru.com / ontheblue.jp), salvos em NOVOS_RAW como otb-<sigla>.
// Cada cor tem foto própria (exceto Jigggy, cuja página só traz o texto). Preços: usa o valor sem imposto ("税抜").
// Uso: NOVOS_RAW=<pasta> node ferramentas/novos/ontheblue.js
import fs from 'node:fs';
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { texto } from './texto.js';
const RAW = process.env.NOVOS_RAW;
gravarFabricante({ id: 'on-the-blue', name: 'ON THE BLUE', nameJa: 'オンザブルー', website: 'https://ontheblue.jp/' });
const SITES = [
  ['ge', 'https://ge.hitomimaru.com/', 'glow-emperor', 'Glow Emperor', 'グローエンペラー'],
  ['jigggy', 'https://jigggy.hitomimaru.com/product/', 'jigggy', 'Jigggy', 'ジギー'],
  ['tp', 'https://tp.hitomimaru.com/', 'tairaba-plus', 'Tairaba PLUS', 'タイラバPLUS'],
  ['hj', 'https://hj.hitomimaru.com/', 'hirejig', 'Hirejig', 'ヒレジグ'],
  ['tgp', 'https://tgp.ontheblue.jp/', 'tg-potential', 'TG Potential', 'TGポテンシャル'],
  ['ml', 'https://ml.hitomimaru.com/', 'madai-logic', 'Madai Logic', '真鯛ロジック'],
  ['le', 'https://le.ontheblue.jp/', 'live-emperor', 'Live Emperor', 'ライブエンペラー'],
  ['sr', 'https://sr.ontheblue.jp/', 'search-rocket', 'Search Rocket', 'サーチロケット'],
  ['sm', 'https://sm.ontheblue.jp/', 'slow-mark', 'Slow Mark', 'スローマーク'],
];
const meta = h => { const m = h.match(/<meta[^>]*(?:name="description"|property="og:description")[^>]*content="([^"]*)"/i) || h.match(/<meta[^>]*content="([^"]*)"[^>]*(?:name="description"|property="og:description")/i); return m ? m[1] : ''; };
const abs = (u, base) => new URL(u, base).href;
for (const [sigla, base, slug, name, nameJa] of SITES) {
  const html = fs.readFileSync(path.join(RAW, sigla === 'jigggy' ? 'otb-jigggy-p' : 'otb-' + sigla), 'utf8');
  const L = texto(html, { img: true }).normalize('NFKC').split('\n').map(s => s.trim()).filter(Boolean);
  // preços (sem imposto) e pesos
  const sizes = [];
  L.forEach((l, k) => { const m = l.match(/^(\d+)g$/) || l.match(/^\d+mm\/(\d+)g$/); const p = (L[k + 1] || '').match(/税抜:([\d,]+)円/); if (m && p) sizes.push({ weightG: +m[1], lengthMm: (l.match(/^(\d+)mm/) || [])[1] ? +l.match(/^(\d+)mm/)[1] : null, priceJpy: +p[1].replace(/,/g, '') }); });
  // cores
  const colors = []; const iCor = L.findIndex(l => /^color$/i.test(l));
  const fim = L.findIndex((l, k) => k > iCor && /^(Information|価格|GALLERY|Gallery|ギャラリー)$/.test(l));
  if (iCor >= 0) { const R2 = L.slice(iCor, fim < 0 ? L.length : fim);
    R2.forEach((l, k) => { const m = l.match(/^\[IMG (\S*color\S*\.(?:png|jpg|webp))\]$/); if (!m || /_intro|intro_/.test(m[1])) return;
      let code = null, nome = null; const ant = R2[k - 1] || '', prox = R2[k + 1] || '';
      if (/^#\d+$/.test(ant)) { code = ant.slice(1); nome = prox; }
      else { const c = prox.match(/^#(\d+)(?: (.+))?$/); if (c) { code = c[1]; nome = c[2] || R2[k + 2]; } else nome = prox; }
      if (!nome || /^\[IMG|^JAN/.test(nome)) return;
      const jan = (R2.slice(k + 1, k + 6).find(x => /^JANコード/.test(x)) || '').replace(/\D/g, '');
      colors.push({ code: code || String(colors.length + 1).padStart(2, '0'), nameJa: nome, image: abs(m[1], base), jan }); }); }
  // jigggy: cores só em texto
  if (sigla === 'jigggy') { sizes.length = 0; sizes.push({ weightG: 30, priceJpy: 1450 }, { weightG: 60, priceJpy: 1715 }, { weightG: 100, priceJpy: 1950 });
    for (const l of L) { const m = l.match(/^#(\d+) (.+)$/); if (m && !colors.some(c => c.code === m[1])) colors.push({ code: m[1], nameJa: m[2] }); } }
  if (sigla === 'ge') { // linha Jerk (180–300 g) tem cartela própria
    for (const c of colors) c.weightsG = sizes.filter(x => x.weightG <= 150).map(x => x.weightG);
    L.forEach((l, k) => { const m = l.match(/^\[IMG (img\/jerk_\d+\.jpg)\]$/); const c = (L[k + 1] || '').match(/^#(\d+) (.+)$/); if (m && c) colors.push({ code: 'J' + c[1], nameJa: c[2], image: abs(m[1], base), weightsG: [180, 210, 250, 300], tags: ['Jerk'] }); }); }
  if (sigla === 'tp') sizes.push({ weightG: 1, priceJpy: 980 });
  // descrição: meta + parágrafos do conceito
  const desc = [meta(html).replace(/&amp;/g, '&')].filter(Boolean).join('\n');
  const info = L.findIndex(l => l === '使い方'); const uso = info >= 0 ? L.slice(info + 1, L.findIndex((l, k) => k > info && l === '参考 タックル')).filter(l => !/^\[IMG/.test(l)) : [];
  const tackle = (() => { const i = L.findIndex(l => l === '参考 タックル'); return i < 0 ? [] : L.slice(i + 1, L.findIndex((l, k) => k > i && l === '価格')).filter(l => !/^\[IMG/.test(l)); })();
  const features = [...(uso.length ? ['使い方：' + uso.join(' ')] : []), ...(tackle.length ? ['参考タックル：' + tackle.join(' ')] : []), '価格は本体価格（税抜）'];
  const videos = [...new Set([...html.matchAll(/youtube(?:-nocookie)?\.com\/embed\/([\w-]{11})/g)].map(m => m[1]))];
  const galeria = [...new Set(L.map(l => (l.match(/^\[IMG (\S*(?:gallery|main|intro)\S*\.(?:png|jpg|webp))\]$/) || [])[1]).filter(Boolean).map(u => abs(u, base)))].slice(0, 8);
  await gravarModelo({ fab: 'on-the-blue', slug, name, nameJa, url: base, sizes, colors: colors.map(c => ({ ...c, weightsG: c.weightsG || sizes.map(s => s.weightG) })), description: desc, features, videos, galeria });
}
