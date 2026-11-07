// O.S.P: páginas em WordPress (salvas em NOVOS_RAW como osp-<nome>); cada cor tem foto própria.
// Uso: NOVOS_RAW=<pasta> node ferramentas/novos/osp.js
import fs from 'node:fs';
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { texto } from './texto.js';
const RAW = process.env.NOVOS_RAW;
gravarFabricante({ id: 'osp', name: 'O.S.P', nameJa: 'オーエスピー', website: 'https://www.o-s-p.net/' });
const P = (...xs) => xs.map(([w, p, len]) => ({ weightG: w, priceJpy: p, lengthMm: len ?? null }));
const MODELOS = [
  ['bonneville', 'bonneville', 'bonneville', 'Bonneville', 'ボンネビル', P([45, 1200])],
  ['fakie-tachi', 'fakie_tachi', 'fakie-tachi', 'Fakie Tachi', 'フェイキー タチウオ', P([100, 1100], [130, 1210], [160, 1320])],
  ['fakie', 'fakie', 'fakie', 'Fakie', 'フェイキー', P([45, 1078], [60, 1100], [80, 1199])],
  ['delgado-14-18', 'delgado-14g18g', 'delgado-14g-18g', 'Delgado 14g/18g', 'デルガド 14g・18g', P([14, 1100, 58], [18, 1100, 64])],
  ['delgado', 'delgado', 'delgado', 'Delgado', 'デルガド', P([32, 1100, 110])],
  ['alici', 'alici', 'alici', 'Alici', 'アリーチ', P([45, 1078], [60, 1100], [80, 1199])],
];
for (const [arq, caminho, slug, name, nameJa, sizes] of MODELOS) {
  const html = fs.readFileSync(path.join(RAW, 'osp-' + arq), 'utf8');
  const L = texto(html, { img: true }).normalize('NFKC').split('\n').map(s => s.trim()).filter(Boolean);
  const iMain = L.findIndex(l => /^\[IMG \S*uploads\/\S*main\S*\]$/.test(l));
  const iData = L.findIndex((l, k) => k > iMain && /^発売年月/.test(l));
  const iDet = L.findIndex((l, k) => k > iMain && l === 'DETAIL');
  const spec = L.slice(iMain + 1, iData);
  const features = spec.filter(l => /^(Length|Hook|Ring|Count|Color)\b/.test(l) || /^\d+g .*(フロント|リア)/.test(l)).map(l => l.replace(/^Count /, '入数：').replace(/^Length /, '全長：').replace(/^Hook /, 'フック：').replace(/^Ring /, 'リング：').replace(/^Color /, 'カラー数：')).concat([L[iData], '価格は税込']);
  const desc = L.slice(iData + 1, iDet).join('\n');
  const iCor = L.findIndex((l, k) => k > iDet && l === 'COLOR');
  const colors = []; for (const l of L.slice(iCor)) { const m = l.match(/^\[IMG (\S+\/img_\w+\.jpg)\] (.+) ([A-Z]{1,3}\d+)$/); if (m && !colors.some(c => c.code === m[3])) colors.push({ code: m[3], nameJa: m[2], image: m[1], weightsG: sizes.map(s => s.weightG) }); }
  const galeria = [L[iMain].match(/^\[IMG (\S+)\]$/)[1], ...L.slice(iDet, iCor).map(l => (l.match(/^\[IMG (\S+uploads\S+)\]$/) || [])[1]).filter(Boolean)];
  const videos = [...new Set([...html.matchAll(/youtube(?:-nocookie)?\.com\/embed\/([\w-]{11})/g)].map(m => m[1]))];
  await gravarModelo({ fab: 'osp', slug, name, nameJa, url: `https://www.o-s-p.net/products/${caminho}/`, sizes, colors, description: desc, features, videos, galeria });
}
