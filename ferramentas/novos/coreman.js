// Coreman: cada peso tem página própria (ex.: PB-13, PB-20, PB-28); aqui viram um modelo por família.
import fs from 'node:fs';
import { gravarModelo, gravarFabricante } from './montar.js';
import { texto } from './texto.js';
gravarFabricante({ id: 'coreman', name: 'Coreman', nameJa: 'コアマン', website: 'https://www.coreman.jp/' });
const U = 'https://www.coreman.jp/product_lure/';
const NOMES_JA = { powerblade: 'パワーブレード', 'ironplate-sc': 'アイアンプレート SC', 'ironplate-high-low': 'アイアンプレート ハイアンドロー', 'ironplate-high-low-sc': 'アイアンプレート ハイアンドロー SC', backchatter: 'バックチャッター', zettai: 'ゼッタイ', 'vibration-jighead': 'バイブレーションジグヘッド', 'rolling-jighead': 'ローリングジグヘッド', 'iron-jighead': 'アイアンジグヘッド' };
const FAMILIAS = [
  ['powerblade', 'PowerBlade', { 'pb-13': 'pb-13-powerblade%e2%91%a1', 'pb-20': 'pb-20-powerblade', 'pb-28': 'pb-28-powerblade' }],
  ['ironplate-sc', 'IronPlate SC', { 'ip-13': 'ip-13-ironplate-sc' }],
  ['ironplate-high-low', 'IronPlate High&Low', { 'ip-10': 'ip-10-ironplate-highlow', 'ip-16': 'ip-16-ironplate-highlow' }],
  ['ironplate-high-low-sc', 'IronPlate High&Low SC', { 'ip-25': 'ip-25-ironplate-highlow-sc', 'ip-35': 'ip-35-ironplate-highlow-sc' }],
  ['backchatter', 'BackChatter', { 'bc-10': 'bc-10-backchatter', 'bc-16': 'bc-16-backchatter', 'bc-26': 'bc-26-backchatter' }],
  ['zettai', 'Zettai', { 'cz-30': 'cz-30-zettai-2', 'cz-45': 'cz-45-zettai' }],
  ['vibration-jighead', 'Vibration JigHead', { 'vj-10': 'vj-10-vibrationjighead', 'vj-16': 'vj-16-vibration-jighead', 'vj-22': 'vj-22-vibration-jighead', 'vj-36': 'vj-36-vibration-jighead' }],
  ['rolling-jighead', 'Rolling JigHead', { 'rj-10': 'rj-10-rollingjighead', 'rj-16': 'rj-16-rollingjighead' }],
  ['iron-jighead', 'Iron JigHead', { test1: 'test%e2%91%a0', 'ij-22': 'ij-22-ironjighead' }],
];
const grande = u => u.replace(/-\d+x\d+(\.\w+)$/, '$1');
function ler(arq) {
  const h = fs.readFileSync(`${process.env.NOVOS_RAW}/core--${arq}`, 'utf8');
  const t = texto(h, { img: true });
  const L = t.split('\n').map(s => s.trim()).filter(Boolean);
  const titulo = (h.match(/<title>([^|<]+)/) || [])[1].trim();
  const iT = L.findIndex(l => l.startsWith(titulo.split(' ')[0] + ' ') && /[ァ-ン]/.test(l) && !/[|»]/.test(l));
  const nameJa = iT >= 0 ? L[iT].replace(/^\S+\s*/, '') : null;
  const chamadas = iT < 0 ? [] : L.slice(iT + 1, iT + 4).filter(l => !l.startsWith('[IMG') && !/■/.test(l));
  const feat = (t.match(/■ FEATURE ■\s*([\s\S]*?)(?:\[IMG|■ LURE SPEC)/) || [, ''])[1].trim();
  const spec = (t.match(/■ LURE SPEC ■([\s\S]*?)(?:\[IMG|全\d+色|■ COLOR)/) || [, ''])[1];
  // a página pode ter mais de uma ficha (ex.: IP-25 e IP-35 juntas): cada "WEIGHT" é um tamanho
  const fichas = t.split(/(?=■ LURE SPEC ■)/).slice(1).flatMap(b => b.split(/(?=LURE\s*[:：])/)).filter(b => /WEIGHT/i.test(b));
  const tams = fichas.map(b => ({ weightG: +(b.match(/WEIGHT\s*[:：]\s*([\d.]+)/i) || [])[1], lengthMm: +(b.match(/LENGTH\s*[:：]\s*([\d.]+)/i) || [])[1] || null,
    priceJpy: +(b.match(/PRICE\s*[:：]\s*([\d,]+)/i) || [, ''])[1].replace(/,/g, '') || null }));
  const wTit = +(titulo.match(/-(\d+)/) || [])[1];
  const meu = tams.find(x => x.weightG === wTit) || tams[0] || {};
  const mm = meu.lengthMm ?? null, w = meu.weightG || wTit, preco = meu.priceJpy ?? null;
  const outros = spec.split('\n').map(s => s.trim()).filter(s => s && !/^(LENGTH|WEIGHT|PRICE)/i.test(s));
  const cores = [];
  const lin = t.slice(t.indexOf('COLOR LINEUP'));
  for (const m of lin.matchAll(/\[IMG (\S+)\]\s*#(\d+)\s+([^\[\n]+?)(?=\s*\[IMG|\n|$)/g)) cores.push({ code: m[2], nameJa: m[3].trim(), image: grande(m[1]) });
  if (!cores.length) { // nomes primeiro, fotos depois (na mesma ordem)
    const nomes = [...lin.matchAll(/^#(\d+)\s+(.+)$/gm)].map(m => ({ code: m[1], nameJa: m[2].trim() }));
    const fim = lin.search(/\n\s*News\s*\n/);
    const imgs = [...lin.slice(0, fim > 0 ? fim : undefined).matchAll(/\[IMG (\S+)\]/g)].map(m => grande(m[1]));
    nomes.forEach((c, i) => cores.push({ ...c, image: imgs.length === nomes.length ? imgs[i] : null }));
  }
  const videos = [...new Set([...h.matchAll(/youtube(?:-nocookie)?\.com\/embed\/([\w-]{11})/g)].map(m => m[1]))];
  return { titulo, nameJa, chamadas, feat, mm, w, preco, outros, cores, videos };
}
for (const [slug, name, paginas] of FAMILIAS) {
  const sizes = [], cores = new Map(); let base, nomeJa = null, videos = [], modelos = [];
  for (const [arq, caminho] of Object.entries(paginas)) {
    const d = ler(arq); if (!base || d.feat.length > base.feat.length) base = d; videos.push(...d.videos); modelos.push(d.titulo);
    sizes.push({ weightG: d.w, lengthMm: d.mm, priceJpy: d.preco });
    for (const c of d.cores) { const a = cores.get(c.code) || { ...c, weightsG: [] }; if (!a.weightsG.includes(d.w)) a.weightsG.push(d.w); cores.set(c.code, a); }
  }
  const urls = Object.values(paginas).map(c => U + c + '/');
  // páginas "em construção" (只今工事中) não têm texto de descrição
  const desc = /工事中/.test(base.nameJa || '') ? '' : [...base.chamadas, base.feat].join('\n');
  await gravarModelo({ fab: 'coreman', slug, name, nameJa: NOMES_JA[slug], url: urls[0], urls: urls.slice(1),
    sizes: sizes.sort((a, b) => a.weightG - b.weightG), colors: [...cores.values()].sort((a, b) => +a.code - +b.code),
    description: desc, features: base.outros, videos: [...new Set(videos)], variants: modelos });
}
