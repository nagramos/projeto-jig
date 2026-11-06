// Apia: lê as páginas salvas em NOVOS_RAW (apia--<slug>) e grava os modelos.
import fs from 'node:fs';
import { gravarModelo, gravarFabricante } from './montar.js';
import { texto } from './texto.js';
gravarFabricante({ id: 'apia', name: 'Apia', nameJa: 'アピア', website: 'https://www.apiajapan.com/' });
const MODELOS = [['uprizing59', 'Uprizing 59'], ['luck-v-ghost', 'Luck-V Ghost'], ['bit-v12', 'bit-V12'], ['bit-v26', 'bit-V26'], ['seiryu-hyper', 'Seiryu Hyper'], ['seiryu-bits', 'Seiryu Bits']];
for (const [slug, name] of MODELOS) {
  const h = fs.readFileSync(`${process.env.NOVOS_RAW}/apia--${slug}`, 'utf8');
  const t = texto(h, { img: true });
  const L = t.split('\n').map(s => s.trim()).filter(Boolean);
  const i0 = L.findIndex(l => /^#\s?(バイブレーション|メタルジグ)/.test(l));
  const nomeLinha = L[i0 + 1];
  const nameJa = nomeLinha.split(/\s+\d/)[0].trim();
  const iImg = L.findIndex((l, i) => i > i0 && l.startsWith('[IMG'));
  const iOff = L.findIndex((l, i) => i > iImg && l.startsWith('OFFICIAL STORE'));
  const description = L.slice(iImg + 1, iOff).join('\n');
  const iFeat = L.findIndex((l, i) => i >= iOff && /OFFICIAL STORE Feature/.test(l));
  const iSpec = L.findIndex((l, i) => i > iOff && /Spec$/.test(l));
  const features = iFeat >= 0 ? L.slice(iFeat + 1, iSpec) : [];
  const spec = L.slice(iSpec + 1, iSpec + 8).join(' ');
  let sizes;
  const precos = [...nomeLinha.matchAll(/(\d+)g\s*・\s*[¥￥]([\d,]+)/g)];
  if (precos.length) sizes = precos.map(m => ({ weightG: +m[1], priceJpy: +m[2].replace(/,/g, '') }));
  else {
    const mm = +nomeLinha.match(/(\d+)mm/)[1], w = +nomeLinha.match(/(\d+)g/)[1];
    const preco = +(L[i0 + 2].match(/[¥￥]([\d,]+)/) || [, '0'])[1].replace(/,/g, '') || null;
    sizes = [{ weightG: w, lengthMm: mm, priceJpy: preco }];
  }
  const colors = [];
  for (const l of L) {
    const m = l.match(/^\[IMG (\S+\?w=600)\]\s*#?(\d+)\s+(.+?)​?$/);
    if (m && !colors.some(c => c.code === m[2])) colors.push({ code: m[2], nameJa: m[3].replace(/​/g, '').trim(), image: m[1].replace(/\?w=600$/, '') });
  }
  const videos = [...new Set([...h.matchAll(/youtube\.com\/embed\/([\w-]{11})/g)].map(m => m[1]))];
  await gravarModelo({ fab: 'apia', slug, name, nameJa, url: `https://www.apiajapan.com/product/lure/${slug}/`, sizes, colors, description, features: [...features, ...(spec ? [] : [])], videos });
}
