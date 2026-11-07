// Buddy Works: páginas salvas em NOVOS_RAW (buddy--<slug>).
import fs from 'node:fs';
import { gravarModelo, gravarFabricante } from './montar.js';
import { texto } from './texto.js';
gravarFabricante({ id: 'buddy-works', name: 'Buddy Works', nameJa: 'バディーワークス', website: 'https://www.buddyworks.jp/' });
// hilackhirame (HILACK) é uma sinking pencil, não um jig: fica de fora.
const MODELOS = { offbait: 'flat', offcon: 'flat', offspin: 'flat', onbait: 'flat', sandalon: 'flat', shallowstar: 'flat', slimpeas: 'flat', sunamaru: 'flat', henchman: 'bluerunner', right8: 'bluerunner' };
for (const [slug, cat] of Object.entries(MODELOS)) {
  const url = `https://www.buddyworks.jp/product/${cat}/${slug}.html`;
  const h = fs.readFileSync(`${process.env.NOVOS_RAW}/buddy--${slug}`, 'utf8');
  const L = texto(h, { img: true }).split('\n').map(s => s.trim()).filter(Boolean);
  const iSpec = L.indexOf('SPEC');
  const name = L[iSpec - 2], nameJa = L[iSpec - 1];
  // cada bloco começa com "NOME 30g"; dentro, pares chave/valor ("ウェイト" + linha seguinte, ou "全長｜53mm")
  const sizes = []; let bloco = null;
  for (let k = iSpec + 1; k < L.length && !/^\[IMG/.test(L[k]); k++) {
    const [chave, valor] = L[k].includes('｜') ? L[k].split('｜') : [L[k], L[k + 1]];
    if (!L[k].includes('｜') && /^\S.*\d+(?:\.\d+)?g(\s|$)/.test(L[k]) && /[A-Za-zァ-ン一-龠]/.test(L[k]) && !/^(ウェイト|サイズ|全長|価格)$/.test(L[k - 1])) { bloco = {}; sizes.push(bloco); continue; }
    if (!bloco) { bloco = {}; sizes.push(bloco); }
    if (chave === 'ウェイト') { const ws = [...String(valor).matchAll(/(\d+(?:\.\d+)?)g/g)].map(m => +m[1]); bloco.weightG = ws[0]; for (const w of ws.slice(1)) sizes.push({ ...bloco, weightG: w, _copia: true }); }
    if (/^(サイズ|全長)$/.test(chave)) for (const b of sizes.filter(x => x === bloco || x._copia)) b.lengthMm = parseFloat(valor) || null;
    if (chave === '価格') for (const b of sizes.filter(x => x._copia)) b.priceJpy = +((valor || '').match(/([\d,]+)円/) || [, ''])[1].replace(/,/g, '') || null;
    if (chave === '価格') bloco.priceJpy = +((valor || '').match(/([\d,]+)円/) || [, ''])[1].replace(/,/g, '') || null;
  }
  const uniq = [...new Map(sizes.filter(s => s.weightG).map(({ _copia, ...s }) => [s.weightG, s])).values()].sort((a, b) => a.weightG - b.weightG);
  const iFeat = L.indexOf('FEATURE'), iCor = L.indexOf('Color Chart');
  const iDesc = L.findIndex((l, k) => k > iSpec && /^(準備中|バディーワークス公式チャンネル)$/.test(l));
  const iD0 = L[iDesc] === 'バディーワークス公式チャンネル' ? iDesc + 2 : iDesc + 1;
  const description = L.slice(iD0, iFeat > 0 ? iFeat : iCor).filter(l => !/^\[IMG/.test(l) && l !== '準備中' && !/^,?http/.test(l)).join('\n');
  const features = iFeat > 0 ? L.slice(iFeat + 1, iCor).filter(l => !/^\[IMG/.test(l)) : [];
  const colors = []; let novo = false;
  for (let k = iCor; k < L.length; k++) {
    const m = L[k].match(/^\[IMG (\S+)\]$/);
    if (!m) continue;
    if (/new\.png/.test(m[1])) { novo = true; continue; }
    const c = (L[k + 1] || '').match(/^([A-Z0-9#]{2,6}?)\s*([^A-Za-z0-9\s].*)$/);
    if (!c) { novo = false; continue; }
    let nome = c[2], j = k + 2;
    while (j < L.length && !/^\d+(?:\.\d+)?g｜/.test(L[j]) && !/^\[IMG/.test(L[j]) && !/[｜|]|^\d{8,}$/.test(L[j]) && L[j].length < 30) nome += L[j++];
    const extra = []; while (j < L.length && /^[^\d\[][^｜]*｜/.test(L[j])) extra.push(L[j++].replace('｜', '：'));
    const pesos = []; while (j < L.length && /^\d+(?:\.\d+)?g｜/.test(L[j])) pesos.push(parseFloat(L[j++]));
    colors.push({ code: c[1], nameJa: nome.trim() + (extra.length ? '（' + extra.join('、') + '）' : ''), image: new URL(m[1], url).href, isNew: novo, weightsG: pesos });
    novo = false;
  }
  const videos = [...new Set([...h.matchAll(/(?:youtube(?:-nocookie)?\.com\/embed\/|youtube\.com\/feeds\/api\/videos\/|youtu\.be\/)([\w-]{11})/g)].map(m => m[1]))];
  await gravarModelo({ fab: 'buddy-works', slug, name, nameJa, url, sizes: uniq, colors, description, features, videos,
    galeria: colors.length ? [] : [new URL((h.match(/src="([^"]*_img\.jpg[^"]*)"/) || [])[1] || '', url).href].filter(u => /_img/.test(u)) });
}
