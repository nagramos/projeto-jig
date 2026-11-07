// DAMIKI JAPAN: páginas do site antigo (damiki-japan.com), salvas em NOVOS_RAW (damiki--<slug>).
import fs from 'node:fs';
import { gravarModelo, gravarFabricante } from './montar.js';
import { texto } from './texto.js';
gravarFabricante({ id: 'damiki-japan', name: 'DAMIKI JAPAN', nameJa: 'ダミキジャパン', website: 'https://www.damiki-japan.jp/' });
const B = 'https://www.damiki-japan.com/01_damiki/';
const MODELOS = [['toukon_core', '1806_lure', 'toukon-jig-core', 'Toukon Jig Core', '闘魂ジグCore'], ['core_jr', '1806_lure', 'core-jr', 'Core Jr', 'Core jr'],
  ['backdrop', '02_toukon', 'back-drop', 'Back Drop', 'BACK DROP'], ['suplex', '02_toukon', 'suplex', 'Suplex', 'スープレックス'],
  ['tachigui', '02_toukon', 'tachigui', 'Tachigui', '太刀喰'], ['v2', '02_toukon', 'toukon-jig-v2', 'Toukon Jig V2', '闘魂ジグ V2']];
for (const [arq, pasta, slug, name, nameJa] of MODELOS) {
  const url = `${B}${pasta}/${arq}.html`;
  const h = fs.readFileSync(`${process.env.NOVOS_RAW}/damiki--${arq}`, 'utf8');
  const L = texto(h, { img: true }).normalize('NFKC').split('\n').map(s => s.trim()).filter(Boolean);
  const i0 = L.findIndex(l => /header_(shore|offshore)\.jpg/.test(l));
  const i1 = L.findIndex((l, k) => k > i0 && /gototop/.test(l));
  const corpo = L.slice(i0 + 1, i1);
  const sizes = [];
  for (const l of corpo) for (const m of l.matchAll(/\[Weight\]\s*([\d.]+)g\s*\[Price\]\s*([\d,]+)円/g)) if (!sizes.some(x => x.weightG === +m[1])) sizes.push({ weightG: +m[1], priceJpy: +m[2].replace(/,/g, '') });
  for (const l of corpo) { const m = l.match(/\[Length\]\s*([\d.]+)\s*mm/i); if (m) for (const s of sizes) s.lengthMm ??= +m[1]; }
  const cores = new Map();
  corpo.forEach((l, k) => {
    const im = l.match(/^\[IMG (\S+)\]$/); const c = (corpo[k + 1] || '').match(/^#\s*(\d+)\s+(.+)$/);
    if (im && c && !cores.has(c[1])) cores.set(c[1], { code: c[1], nameJa: c[2].trim(), image: new URL(im[1], url).href });
  });
  const nomesCor = new Set([...cores.values()].map(c => c.nameJa));
  const desc = corpo.filter(l => !/^\[IMG|^■|^#\s*\d|^\[|\[Weight\]/.test(l) && l.length > 1 && !nomesCor.has(l));
  const videos = [...new Set([...h.matchAll(/youtube(?:-nocookie)?\.com\/embed\/([\w-]{11})/g)].map(m => m[1]))];
  const principal = corpo.map(l => (l.match(/^\[IMG (\S+(?:main|logo)\S*)\]$/) || [])[1]).find(Boolean);
  await gravarModelo({ fab: 'damiki-japan', slug, name, nameJa, url, colors: [...cores.values()], description: desc.join('\n'), videos,
    sizes: sizes.sort((a, b) => a.weightG - b.weightG), galeria: cores.size ? [] : [principal && new URL(principal, url).href].filter(Boolean) });
}
