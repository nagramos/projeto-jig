// Bassday: cada peso tem página própria; aqui viram 4 modelos (Bungy Shot, Range Metal ES, Range Vib ES, Range Vib TG).
import fs from 'node:fs';
import { gravarModelo, gravarFabricante } from './montar.js';
import { texto } from './texto.js';
gravarFabricante({ id: 'bassday', name: 'Bassday', nameJa: 'バスデイ', website: 'https://www.bassday.co.jp/' });
const URL = s => `https://www.bassday.co.jp/saltwater/${s}/`;
function ler(s) {
  const h = fs.readFileSync(`${process.env.NOVOS_RAW}/bassday--${s}`, 'utf8');
  const L = texto(h, { img: true }).split('\n').map(x => x.trim().replace(/(?<=[^\x00-\x7F]) (?=[^\x00-\x7F])/g, '')).filter(Boolean);
  const iP = L.findIndex(l => /^価格.?[¥￥]/.test(l));
  const preco = +(L[iP].match(/税抜[¥￥]([\d,]+)/) || L[iP].match(/[¥￥]([\d,]+)/))[1].replace(/,/g, '');
  let iF = L.indexOf('製品特徴', iP); const iFim = L.findIndex((l, k) => k > iP && /^(「レンジバイブ|Spec$)/.test(l));
  const desc = L.slice(iP + 1, iF > 0 && iF < iFim ? iF : iFim).filter(l => !l.startsWith('※')).join('\n');
  const feats = [];
  for (let k = iF + 1; iF > 0 && k < L.length && L[k].startsWith('■'); k++) feats.push(L[k].slice(1).replace(/\s+/g, ' ').trim());
  const extra = !feats.length && iF > 0 ? '\n' + L.slice(iF + 1, L.findIndex((l, k) => k > iF && /^(「レンジバイブ|Spec$)/.test(l))).join('\n') : '';
  const iS = L.indexOf('Spec');
  const spec = L.slice(iS + 1, iS + 8).join(' ');
  const mm = +(spec.match(/サイズ：([\d.]+)/) || [])[1] || null, w = +(spec.match(/ウェイト：([\d.]+)/) || [])[1];
  const iC = L.indexOf('Color chart'), iE = L.findIndex((l, k) => k > iC && /^掲載画像/.test(l));
  const cores = [];
  for (let k = iC; k < iE; k++) {
    const m = L[k].match(/^\[IMG (\S+)\]$/);
    if (!m || !/^[A-Z]{1,3}-\d+/.test(L[k + 1] || '')) continue;
    const nome = []; let j = k + 2;
    while (j < iE && !L[j].startsWith('[IMG')) nome.push(L[j++]);
    cores.push({ code: L[k + 1], nameJa: nome.join(''), image: m[1] });
  }
  const videos = [...new Set([...h.matchAll(/youtube(?:-nocookie)?\.com\/embed\/([\w-]{11})/g)].map(m => m[1]))];
  return { preco, desc: desc + extra, feats, mm, w, cores, videos, nameJa: L[L.lastIndexOf('ソルトウォーター') - 1]?.replace(/\s*\d+.*$/, '') };
}
async function modelo(slug, name, paginas) {
  const sizes = [], cores = new Map(); let base, videos = [];
  for (const p of paginas) {
    const d = ler(p); base ??= d; videos.push(...d.videos);
    sizes.push({ weightG: d.w, lengthMm: d.mm, priceJpy: d.preco });
    for (const c of d.cores) { const a = cores.get(c.code) || { ...c, weightsG: [] }; a.weightsG.push(d.w); cores.set(c.code, a); }
  }
  await gravarModelo({ fab: 'bassday', slug, name, nameJa: base.nameJa, url: URL(paginas[0]), urls: paginas.slice(1).map(URL),
    sizes: sizes.sort((a, b) => a.weightG - b.weightG), colors: [...cores.values()], description: base.desc, features: base.feats, videos: [...new Set(videos)] });
}
await modelo('bungy-shot', 'Bungy Shot', ['bungy-shot-20', 'bungy-shot-30', 'bungy-shot-40', 'bungy-shot-50']);
await modelo('range-metal-55es', 'Range Metal 55ES', ['range-metal-55es']);
await modelo('range-vib-es', 'Range Vib ES', ['range-vib-45es-2', 'range-vib-70es-2', 'range-vib-80es', 'range-vib-90es-2']);
await modelo('range-vib-tg', 'Range Vib TG', ['range-vib-55tg', 'range-vib-70tg']);
