// Aquawave (Vivanet): lê as páginas salvas em NOVOS_RAW (aqua--<slug>) e grava os modelos.
import fs from 'node:fs';
import { gravarModelo, gravarFabricante } from './montar.js';
import { texto } from './texto.js';
gravarFabricante({ id: 'aquawave', name: 'Aquawave', nameJa: 'アクアウェーブ', website: 'https://vivanet.co.jp/aquawave/' });
const MODELOS = [['metalmagic-mini', 'MetalMagic Mini'], ['metalmagic-hybrid', 'MetalMagic Hybrid'], ['metalmagic-shore', 'MetalMagic Shore'],
  ['metalmagic-slim', 'MetalMagic Slim'], ['metalmagic-tg', 'MetalMagic TG'], ['metalmagic-slow', 'MetalMagic Slow Edition'], ['carurear', 'CaruREAR']];
for (const [slug, name] of MODELOS) {
  const h = fs.readFileSync(`${process.env.NOVOS_RAW}/aqua--${slug}`, 'utf8');
  const L = texto(h, { img: true }).split('\n').map(s => s.trim()).filter(Boolean);
  const i0 = L.findIndex(l => /（.+）/.test(l) && /[A-Za-z]/.test(l) && !/\|/.test(l));
  const nameJa = (L[i0].match(/（(.+?)）/) || [])[1] || null;
  const parado = /生産休止|生産終了/.test(L[i0]);
  let i = i0 + 1; const tam = [];
  while (/[¥￥]/.test(L[i])) { for (const m of L[i].matchAll(/(\d+(?:\.\d+)?)g\s*\/\s*[¥￥]\s*([\d,]+)/g)) tam.push({ weightG: +m[1], priceJpy: +m[2].replace(/,/g, '') }); i++; }
  const iDet = L.findIndex((l, k) => k > i && /^Product Details/.test(l));
  const description = L.slice(i, iDet > 0 ? iDet : i + 1).join('\n');
  const iCor = L.findIndex(l => /^Color Chart/.test(l));
  const features = L.slice(iDet + 1, iCor).filter(l => /^\[IMG/.test(l)).map(l => l.replace(/^\[IMG \S+\]\s*/, '')).filter(Boolean);
  const cores = new Map(); let pesosAtuais = tam.map(t => t.weightG);
  for (let k = iCor + 1; k < L.length; k++) {
    const l = L[k];
    if (/^(\d+(?:\.\d+)?g[、,・\s]*)+$/.test(l)) { pesosAtuais = [...l.matchAll(/(\d+(?:\.\d+)?)g/g)].map(m => +m[1]); continue; }
    const m = l.match(/^#?\s*([A-Z]{0,2}\d+[A-Z]?)(?:\s+(.+))?$/);
    const kImg = [1, 2, 3].map(d => k - d).find(j => /^\[IMG/.test(L[j] || ''));
    if (m && kImg != null && !/^#?\s*[A-Z]{0,2}\d+/.test(L[k - 1])) {
      const img = (L[kImg].match(/^\[IMG (\S+)\]/) || [])[1];
      const nome = (m[2] || L[k + 1]).replace(/【.*$/, '').trim();
      const c = cores.get(m[1]) || { code: m[1], nameJa: nome, image: img, weightsG: [] };
      for (const w of pesosAtuais) if (!c.weightsG.includes(w)) c.weightsG.push(w);
      if (!c.image && img) c.image = img;
      cores.set(m[1], c);
    }
    if (/^(関連商品|RELATED|Related|お問い合わせ)/.test(l)) break;
  }
  const videos = [...new Set([...h.matchAll(/youtube(?:-nocookie)?\.com\/embed\/([\w-]{11})/g)].map(m => m[1]))];
  await gravarModelo({ fab: 'aquawave', slug, name, nameJa, url: `https://vivanet.co.jp/aquawave/${slug}/`, sizes: tam, colors: [...cores.values()], description, features, videos, discontinued: parado });
  if (parado) console.log('   (página diz: produção suspensa)');
}
