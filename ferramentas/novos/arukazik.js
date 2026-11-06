// Arukazik: Shore Glider e Shore Glider Jr. (páginas salvas em NOVOS_RAW: aruka--<slug>).
import fs from 'node:fs';
import { gravarModelo, gravarFabricante } from './montar.js';
import { texto } from './texto.js';
gravarFabricante({ id: 'arukazik', name: 'Arukazik', nameJa: 'アルカジックジャパン', website: 'https://arukazik.com/' });
for (const [slug, name, nameJa] of [['shoreglider', 'Shore Glider', 'ショアグライダー'], ['shoreglider_jr', 'Shore Glider Jr.', 'ショアグライダーJr.']]) {
  const L = texto(fs.readFileSync(`${process.env.NOVOS_RAW}/aruka--${slug}`, 'utf8'), { img: true }).split('\n').map(s => s.trim()).filter(Boolean);
  const iF = L.findIndex(l => l.startsWith('●'));
  const iD = L.slice(0, iF).findLastIndex(l => /ショアグライダー|メタルジグ/.test(l) && l.length > 40);
  const description = L.slice(iD, iF).filter(l => !l.startsWith('[IMG')).join('\n');
  const features = L.slice(iF).filter((l, i, a) => l.startsWith('●') && a.slice(0, i).every(x => x.startsWith('●') || x.startsWith('[IMG'))).map(l => l.slice(1));
  const iP = L.findIndex(l => /^■ショアグライダー/.test(l));
  const precos = {};
  for (const l of L.slice(iP, iP + 4)) { const m = l.match(/([\d.\s/g]+)?希望本体価格\s*￥([\d,]+)/); if (m) (m[1] ? [...m[1].matchAll(/(\d+(?:\.\d+)?)g/g)].map(x => +x[1]) : ['*']).forEach(w => precos[w] = +m[2].replace(/,/g, '')); }
  const iT = L.findIndex(l => /^重量\(g\)/.test(l));
  const colors = [];
  for (let k = iP; k < iT; k++) { const m = L[k].match(/^(\d\d)\.(.+)$/); const img = (L[k - 1].match(/^\[IMG (\S+)\]/) || [])[1]; if (m && img) colors.push({ code: m[1], nameJa: m[2].trim(), image: img }); }
  const sizes = [];
  for (const l of L.slice(iT)) { const m = l.match(/^(\d+(?:\.\d+)?)g\s+(\d+(?:\.\d+)?)/); if (m) sizes.push({ weightG: +m[1], lengthMm: +m[2], priceJpy: precos[+m[1]] ?? precos['*'] ?? null }); if (/^ロッド$/.test(l)) break; }
  await gravarModelo({ fab: 'arukazik', slug: slug.replace('_', '-'), name, nameJa, url: `https://arukazik.com/${slug}/`, sizes, colors, description, features });
}
