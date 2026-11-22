// Little Jack (Fukuoka): revisão completa em 22/11/2026, lida direto das páginas oficiais (https://www.little-jack-lure.com/?page_id=<id>).
// Cada página tem "Price & Spec" (peso, comprimento, preço sem imposto), uma ou mais "COLOR CHART for <pesos>" (foto + código + nome de cada cor) e a tabela "JAN CODE".
// Escopo: só pesos até 60 g (os maiores ficam na observação da fonte). Fora do catálogo: ABS/jig head/egi/acessórios e os pendentes de tipo (ver PR).
// Rodar:  NODE_USE_ENV_PROXY=1 node ferramentas/novos/little-jack-revisao.js          (DRY=1 só mostra o que leu)
import fs from 'node:fs';
import path from 'node:path';
import { DATA, PUBLIC, lerJson, gravarJson, baixar, pausa } from '../lib/comum.js';
import { gravarModelo } from './montar.js';
import { traduzirCor } from '../lib/cores.js';

const FAB = 'little-jack', BASE = 'https://www.little-jack-lure.com/', MAX_G = 60, DRY = !!process.env.DRY;
const MODELOS = [
  { id: 4627, slug: 'exalis-01', name: 'EXALIS-01' }, { id: 2933, slug: 'metal-adict-05', name: 'METAL ADICT 05' },
  { id: 3151, slug: 'metal-adict-type03', name: 'METAL ADICT type03' }, { id: 3050, slug: 'micro-adict-asymmetry', name: 'MICRO ADICT AsymmetrY' },
  { id: 3066, slug: 'micro-adict', name: 'MICRO ADICT' },
  { id: 3002, slug: 'metal-adict-typezero', name: 'METAL ADICT typeZERO' }, { id: 4059, slug: 'metal-adict-typezero-5g-7g-10g', name: 'METAL ADICT typeZERO 5g/7g/10g' },
  { id: 3182, slug: 'metal-adict-type01', name: 'METAL ADICT type01' }, { id: 2920, slug: 'metal-adict-06', name: 'METAL ADICT 06' },
  { id: 3464, slug: 'metal-adict-07', name: 'METAL ADICT 07' }, { id: 3549, slug: 'morekeen-01', name: 'MoreKeen-01' },
  { id: 3697, slug: 'morekeen-02', name: 'MoreKeen-02' }, { id: 3743, slug: 'segrock', name: 'Segrock' },
];
const dec = s => s.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const linhas = html => {
  let t = html.slice(html.indexOf('<body')).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '');
  t = t.replace(/<img[^>]*?src="([^"]+)"[^>]*>/g, '\n[IMG $1]\n').replace(/<[^>]+>/g, '\n');
  return dec(t).split('\n').map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
};
const ePeso = s => /^[\d.]+g$/.test(s), pesoDe = s => parseFloat(s);

function spec(L) {
  const i0 = L.findIndex(l => l.startsWith('Price')); const i1 = L.findIndex((l, i) => i > i0 && (l.startsWith('COLOR CHART') || l.startsWith('JAN')));
  const S = L.slice(i0 + 1, i1 < 0 ? i0 + 80 : i1); const out = [];
  if (S.indexOf('Weight') >= 0 && S[S.indexOf('Weight') + 1] === 'Length' || (S.includes('Weight') && S.includes('Length') && S.some(x => /^JPY \(tax/.test(x)) && !S.includes('Type'))) {
    // vertical: peso, comprimento, preço em sequência
    for (let i = 0; i < S.length; i++) if (ePeso(S[i]) && /^[\d.]+mm$/.test(S[i + 1] || '')) out.push({ weightG: pesoDe(S[i]), lengthMm: parseFloat(S[i + 1]), priceJpy: parseInt((S[i + 2] || '').replace(/\D/g, ''), 10) || null });
    return out;
  }
  let b = { W: [], L: [], P: [] }; const blocos = [b]; let cur = null;
  for (const x of S) {
    const lab = x === 'Weight' ? 'W' : /^(Length|Size)$/.test(x) ? 'L' : /^JPY\s*\(?(tax|$)|^JPY$|^JPY ?\(tax/i.test(x) && !/\d/.test(x) ? 'P' : null;
    if (lab) { if (b[lab].length) { b = { W: [], L: [], P: [] }; blocos.push(b); } cur = lab; continue; }
    if (x === 'Type' || x === 'Product name') { cur = null; continue; }
    if (cur === 'W' && ePeso(x)) b.W.push(pesoDe(x));
    else if (cur === 'L' && /^[\d.]*mm$/.test(x)) b.L.push(x === 'mm' ? null : parseFloat(x));
    else if (/^JPY\s*[\d,]+$/.test(x)) b.P.push(parseInt(x.replace(/\D/g, ''), 10));
  }
  for (const k of blocos) k.W.forEach((w, i) => out.push({ weightG: w, lengthMm: k.L[i] ?? null, priceJpy: k.P[i] ?? null }));
  return out;
}
const CODIGO = /^#\s*([A-Za-z]*\d+)\s*(.*)$/;
function jans(L, sizes) {
  const i0 = L.findIndex(l => l.startsWith('JAN')); const r = { mapa: {}, ordem: [], nomes: {} }; if (i0 < 0) return r;
  const peso = l => { const g = l.match(/([\d.]+)\s*g$/); if (g) return parseFloat(g[1]); const mm = l.match(/^([\d.]+)\s*mm$/); return mm ? sizes.find(s => s.lengthMm === parseFloat(mm[1]))?.weightG ?? null : null; };
  let ws = [], estado = 'cab', cod = null, js = [];
  for (const l of L.slice(i0 + 1)) {
    if (/^(CONTACT|ANGLER|HOME)/.test(l)) break;
    const c = l.match(CODIGO);
    if (c) { estado = 'jan'; cod = c[1].toUpperCase(); js = []; if (!r.ordem.includes(cod)) r.ordem.push(cod); if (c[2] && !r.nomes[cod]) r.nomes[cod] = c[2]; }
    else if (/^\d{13}$/.test(l) && cod) { js.push(l); if (js.length === ws.length) js.forEach((j, k) => ((r.mapa[cod] ||= {})[ws[k]] = j)); }
    else if (peso(l) != null || /g$|mm$/.test(l)) { if (estado === 'jan') { ws = []; estado = 'cab'; } ws.push(peso(l)); }
  }
  return r;
}
function charts(L, todos, J) {
  const out = []; let ch = null;
  for (const l of L) {
    if (l.startsWith('JAN')) break;
    if (l.startsWith('COLOR CHART')) { const ws = [...l.matchAll(/([\d.]+)\s*g/g)].map(m => parseFloat(m[1])); ch = { pesos: ws.length ? ws : todos, itens: [] }; out.push(ch); continue; }
    if (!ch) continue;
    const im = l.match(/^\[IMG (.+)\]$/);
    if (im) { if (/uploads/.test(im[1])) ch.itens.push({ foto: im[1], cod: null, nome: null }); continue; }
    const c = l.match(CODIGO);
    if (c) { const u = ch.itens.at(-1); if (u && !u.cod) { u.cod = c[1].toUpperCase(); u.nome = c[2].trim(); } else ch.itens.push({ foto: null, cod: c[1].toUpperCase(), nome: c[2].trim() }); }
  }
  // fotos sem nome na página: o código vem da ordem da tabela JAN
  for (const ch2 of out) ch2.itens.forEach((it, i) => { if (!it.cod) it.cod = J.ordem[i] || String(i + 1).padStart(2, '0'); if (!it.nome) it.nome = J.nomes[it.cod] || ''; });
  return out;
}
const japones = s => /[぀-ヿ㐀-鿿]/.test(s);
function textos(L) {
  const i0 = L.indexOf('ABOUT US'), i1 = L.findIndex((l, i) => i > i0 && l === 'Details');
  const T = L.slice(i0 + 1, i1 < 0 ? i0 + 40 : i1).filter(l => !l.startsWith('[IMG') && japones(l) && !/^METAL.?ADICT/i.test(l));
  const fim = L.findIndex((l, i) => i > i1 && l.startsWith('ANGLER'));
  const fotos = i1 < 0 ? [] : L.slice(i1, fim < 0 ? i1 + 30 : fim).map(l => l.match(/^\[IMG (https?:\S+uploads\S+)\]$/)?.[1]).filter(Boolean);
  return { conceito: T[0] || '', descricao: T.join('\n'), fotos: [...new Set(fotos)] };
}
const original = u => u.replace(/-\d+x\d+(\.\w+)$/, '$1');
async function existe(u) { try { const r = await fetch(u, { method: 'HEAD' }); return r.ok && /image/.test(r.headers.get('content-type') || ''); } catch { return false; } }

const antigos = {};
for (const m of MODELOS) {
  if (process.env.SO && !process.env.SO.split(',').includes(m.slug)) continue;
  const url = BASE + '?page_id=' + m.id;
  const L = linhas(await baixar(url)); await pausa(1200);
  const todosSz = spec(L).sort((a, b) => a.weightG - b.weightG);
  const sizes = todosSz.filter(s => s.weightG <= MAX_G), acima = todosSz.filter(s => s.weightG > MAX_G).map(s => s.weightG);
  const noEscopo = new Set(sizes.map(s => s.weightG));
  const J = jans(L, todosSz); const snap = w => { if (noEscopo.has(w) || todosSz.some(s => s.weightG === w)) return w; const q = [...noEscopo].find(x => Math.abs(x - w) <= 2); return q ?? w; };
  for (const mp of Object.values(J.mapa)) for (const w of Object.keys(mp)) { const s = snap(+w); if (s !== +w) { mp[s] = mp[w]; delete mp[w]; } }
  const chs = charts(L, todosSz.map(s => s.weightG), J), jmap = J.mapa, tx = textos(L);
  const cores = new Map();
  for (const ch of chs) for (const it of ch.itens) {
    const k = it.cod; const ws = ch.pesos.filter(w => noEscopo.has(w)); if (!ws.length) continue;
    const c = cores.get(k) || { n: k, nome: it.nome, pesos: new Set(), foto: null };
    ws.forEach(w => c.pesos.add(w)); if (!c.foto && it.foto) c.foto = it.foto; cores.set(k, c);
  }
  const ord = c => { const i = J.ordem.indexOf(c.n); return i < 0 ? 999 : i; };
  const lista = [...cores.values()].sort((a, b) => ord(a) - ord(b) || String(a.n).localeCompare(String(b.n)));
  for (const c of lista) { const o = c.foto && original(c.foto); c.fotoUrl = o && o !== c.foto && await existe(o) ? o : c.foto; await pausa(100); }
  console.log(`${m.slug}: ${sizes.map(s => `${s.weightG}g/${s.lengthMm ?? '?'}mm/¥${s.priceJpy ?? '?'}`).join(' ')}${acima.length ? ` (acima de ${MAX_G} g: ${acima.join('/')})` : ''} | ${lista.length} cores, ${lista.filter(c => c.fotoUrl && c.fotoUrl !== c.foto).length} fotos grandes, JAN ${Object.keys(jmap).length} cores | galeria ${tx.fotos.length}`);
  if (DRY) { if (process.env.DRY === '2') lista.forEach(c => console.log('   ', c.n, c.nome, [...c.pesos].join('/'), c.fotoUrl)); continue; }
  const arq = path.join(DATA, 'jigs', FAB, m.slug + '.json'); const velho = lerJson(arq);
  antigos[m.slug] = velho; fs.rmSync(path.join(PUBLIC, 'images/jigs', FAB, m.slug), { recursive: true, force: true });
  await gravarModelo({
    fab: FAB, slug: m.slug, name: m.name, nameJa: null, url, sizes,
    colors: lista.map(c => ({ code: c.n, nameJa: japones(c.nome) ? c.nome : null, name: japones(c.nome) ? traduzirCor(c.nome) : c.nome, weightsG: [...c.pesos], image: c.fotoUrl, fonte: c.foto })),
    description: tx.descricao, features: [], galeria: tx.fotos.slice(0, 10),
  });
  const j = lerJson(arq);
  j.colors.forEach((c, i) => { const mp = jmap[lista[i].n]; if (!mp) return; const js = c.weightsG.map(w => mp[w]); if (js.every(Boolean)) c.jan = js; });
  j.status = 'extracted';
  j.source = { ...j.source, reader: 'novos/little-jack-revisao', note: `Pesos, comprimentos, preços (sem imposto), cores, JAN e fotos copiados da página oficial.${acima.length ? ` A linha tem também ${acima.join('/')} g (fora do catálogo, que só traz até ${MAX_G} g).` : ''}${m.slug === 'morekeen-02' ? ' A tabela JAN da página oficial chama o peso de 38 g de 40 g; os JAN foram ligados ao 38 g.' : ''}` };
  gravarJson(arq, j);
}
