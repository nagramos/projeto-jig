// Mc Works': páginas em WordPress (salvas em NOVOS_RAW como mc-<id>). Cores só em texto (sem foto por cor);
// as fotos da página (principal, fotos de uso e tabela de cores) vão para a galeria.
// Uso: NOVOS_RAW=<pasta> node ferramentas/novos/mcworks.js
import fs from 'node:fs';
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { texto } from './texto.js';
const RAW = process.env.NOVOS_RAW;
const IDS = [1461, 2687, 1458, 2532, 1454, 1457, 7682, 6293, 5313, 1452, 1451, 1448, 7125, 1445, 1442, 4728];
gravarFabricante({ id: 'mc-works', name: "Mc Works'", nameJa: null, website: 'https://www.mcworks.jp/' });
const slug = s => s.toLowerCase().replace(/\(new\)|\(\d\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
async function melhor(u) { // troca miniatura (-300x200) pelo original, se existir
  u = u.replace('http://mcworks-dev.miat.co.jp', 'https://www.mcworks.jp');
  const orig = u.replace(/-\d+x\d+(\.\w+)$/, '$1');
  if (orig !== u) { try { const r = await fetch(orig, { method: 'HEAD' }); if (r.ok) return orig; } catch {} }
  return u;
}
for (const id of IDS) {
  const bruto = texto(fs.readFileSync(path.join(RAW, 'mc-' + id), 'utf8'), { img: true }).split('\n').map(s => s.trim()).filter(Boolean);
  const L = bruto.map(s => s.normalize('NFKC')); // NFKC só no texto: nos endereços de imagem "Ⅵ" tem de ficar como está
  const i0 = L.findIndex(l => /^\[IMG \S*\/uploads\//.test(l));
  const iFim = L.findIndex((l, k) => k > i0 && l === 'HOME');
  const B = L.slice(i0, iFim), BR = bruto.slice(i0, iFim);
  const nome = B.find((l, k) => k > 0 && !l.startsWith('[IMG'));
  const iNome = B.indexOf(nome), iCor = B.findIndex(l => /^COLOR:/.test(l));
  const desc = B.slice(iNome + 1, iCor).join('\n');
  // cores: resto da linha COLOR: + linhas seguintes até a primeira imagem
  const brutas = [B[iCor].replace(/^COLOR:/, '')];
  for (let k = iCor + 1; !brutas[0].trim() && k < B.length && !B[k].startsWith('[IMG') && !/^\d+g$/.test(B[k]) && !/^※/.test(B[k]); k++) brutas.push(B[k]);
  const nota = B.slice(iCor + 1).find(l => /^※/.test(l));
  let cores = [];
  for (const b of brutas) {
    if (/、/.test(b) || !/ /.test(b.trim())) cores.push(...b.split('、').map(s => s.trim().replace(/,?\s*etc,?$/i, '')).filter(Boolean).map(c => [c, c]));
    else { const m = b.trim().match(/^(\S+) (.+)$/); if (m) cores.push([m[1], m[2]]); }
  }
  const sizes = []; B.forEach((l, k) => { const m = l.match(/^(\d+)g$/); if (m) { const p = (B[k + 1] || '').match(/¥([\d,]+)-\(税抜\)/); sizes.push({ weightG: +m[1], priceJpy: p ? +p[1].replace(/,/g, '') : null }); } });
  const imgs = [...new Set(BR.map(l => (l.match(/^\[IMG (\S+)\]/g) || [])).flat().map(x => x.slice(5, -1)).filter(u => /uploads/.test(u)))];
  const galeria = []; for (const u of imgs) galeria.push(await melhor(u));
  const nm = nome.replace(/\s*\(NEW\)/, '').replace(/\s*\(\d\)$/, '');
  await gravarModelo({ fab: 'mc-works', slug: slug(nome), name: nm, nameJa: null, url: `https://www.mcworks.jp/products/${id}`,
    sizes, colors: cores.map(([code, ja], i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: ja === code ? code : `${code} ${ja}`, name: ja === code ? code : `${code} ${ja}` })),
    description: desc, features: [...(nota ? [nota] : []), '価格は本体価格（税抜）', ...(/\(NEW\)/.test(nome) ? ['新製品'] : [])], galeria });
}
