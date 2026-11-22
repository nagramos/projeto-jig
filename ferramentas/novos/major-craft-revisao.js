// Major Craft: revisão completa em 22/11/2026, lida direto das páginas oficiais (https://www.majorcraft.co.jp/lure/<codigo>/).
// Cada página tem a tabela SPEC (peso, preço de tabela ou "オープン価格"), o LINEUP de cores (código, nome, foto original, grupos de peso em que a cor existe)
// e o link "JAN" para um PDF (lido por major-craft-jan.py; só entram JAN de modelos cujo PDF foi lido sem dúvida).
// Comprimentos: a página não traz (só Jigpara Blade e Crossride Blade); os que já tínhamos são mantidos.
// Rodar:  NODE_USE_ENV_PROXY=1 node ferramentas/novos/major-craft-revisao.js     (DRY=1 só mostra o que leu; SO=slug,slug roda só alguns)
import fs from 'node:fs';
import path from 'node:path';
import { DATA, PUBLIC, lerJson, gravarJson, baixar, pausa } from '../lib/comum.js';
import { gravarModelo } from './montar.js';
import { traduzirCor } from '../lib/cores.js';

const FAB = 'major-craft', BASE = 'https://www.majorcraft.co.jp/lure/', DRY = !!process.env.DRY;
const MAPA = fs.readFileSync(process.env.MAPA || '/tmp/mcmap.txt', 'utf8').trim().split(/\s+/).map(p => { const [slug, f] = p.split('='); return { slug, cod: f.replace('.html', '') }; });
const NOVOS = { 'jigpara-blade': { name: 'Jigpara Blade', series: 'Jigpara', discontinued: true }, 'black-porgy-chinu-blade': { name: 'BLACK PORGY Chinu Blade', series: 'Black Porgy' } };
const JAN = lerJson(path.join(import.meta.dirname, '../brutos/major-craft/jan.json')) || {};
const dec = s => s.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const txt = s => dec(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const nums = s => [...s.matchAll(/(\d+(?:\.\d+)?)\s*g/g)].map(m => parseFloat(m[1]));

function especificacoes(h) {
  const out = [];
  for (const bl of h.split('products_sec__spec_table_block').slice(1)) {
    const t = bl.match(/<table[\s\S]*?<\/table>/)?.[0]; if (!t) continue;
    const cab = [...t.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map(m => txt(m[1]));
    const pend = cab.map(() => ({ n: 0, v: '' }));
    for (const tr of t.match(/<tr>[\s\S]*?<\/tr>/g) || []) {
      const cel = [...tr.matchAll(/<td([^>]*)>([\s\S]*?)<\/td>/g)].map(m => ({ rs: +(m[1].match(/rowspan="(\d+)"/)?.[1] || 1), v: txt(m[2]) }));
      if (!cel.length) continue;
      const lin = []; let k = 0;
      cab.forEach((_, c) => { if (pend[c].n > 0) { lin[c] = pend[c].v; pend[c].n--; } else { const x = cel[k++]; lin[c] = x?.v ?? ''; if (x && x.rs > 1) pend[c] = { n: x.rs - 1, v: x.v }; } });
      const iS = cab.findIndex(x => /SIZE/i.test(x)), iW = cab.findIndex(x => /WEIGHT/i.test(x)), iP = cab.findIndex(x => /PRICE/i.test(x));
      const mm = parseFloat((lin[iS] || '').match(/(\d+(?:\.\d+)?)\s*mm/)?.[1]);
      const ws = nums(iW >= 0 ? lin[iW] : lin[iS] || '');
      const pr = (lin[iP] || '').replace(/,/g, '').match(/[¥￥]\s*(\d+)/)?.[1];
      ws.forEach(w => out.push({ weightG: w, lengthMm: Number.isFinite(mm) ? mm : null, priceJpy: pr ? +pr : null }));
    }
  }
  const m = new Map(); for (const s of out) if (!m.has(s.weightG)) m.set(s.weightG, s);
  return [...m.values()].sort((a, b) => a.weightG - b.weightG);
}
function cores(h, todos) {
  const lista = []; const grupos = {};
  const todosNum = s => [...s.matchAll(/(\d+(?:\.\d+)?)/g)].map(x => parseFloat(x[1]));
  for (const m of h.matchAll(/lure-color_chart__size_list_item[^>]*data-size="([^"]*)"/g)) { const d = dec(m[1]); if (d !== 'all') grupos[d] = todosNum(d); }
  for (const li of h.split('lure-color_chart__color_list_item').slice(1)) {
    const ds = dec(li.match(/data-size="([^"]*)"/)?.[1] || '');
    const spans = [...li.matchAll(/<span>([\s\S]*?)<\/span>/g)].map(m => txt(m[1])).filter(Boolean);
    const m = (spans[0] || '').match(/^#\s*(\d+)\s*(.*)$/); if (!m) continue;
    const href = li.match(/<a href="([^"]+)" class="js-popup_img"/)?.[1]; const src = li.match(/<img[^>]*src="([^"]+)"/)?.[1];
    const ws = new Set(); for (const g of ds.split(',').map(x => x.trim()).filter(Boolean)) (grupos[g] || todosNum(g)).forEach(w => ws.add(w));
    // o site às vezes erra o peso no filtro de cores (Jigpara TG: tabela 32 g, filtro 30 g): peso fora da tabela, a até 2 g de um peso da tabela que nenhum grupo cita, vale esse peso
    const citados = new Set(Object.values(grupos).flat());
    const pesos = [...new Set([...ws].map(w => todos.includes(w) ? w : (todos.find(s => !citados.has(s) && Math.abs(s - w) <= 2) ?? w)))].filter(w => todos.includes(w));
    lista.push({ cod: m[1].replace(/^0+(?=\d)/, '').padStart(2, '0'), n: +m[1], nome: m[2].trim(), foto: href || (src && src.replace(/-\d+x\d+(\.\w+)$/, '$1')), thumb: src, pesos: pesos.length ? pesos : todos, etiqueta: spans.slice(1).join(' / '), novo: /NEW/i.test(spans.slice(1).join(' ')) });
  }
  return lista;
}
const linhas = html => { let t = html.slice(html.indexOf('<body')).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, ''); t = t.replace(/<img[^>]*?src="([^"]+)"[^>]*>/g, '\n[IMG $1]\n').replace(/<[^>]+>/g, '\n'); return dec(t).split('\n').map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean); };
const japones = s => /[぀-ヿ㐀-鿿]/.test(s);
function textosEFotos(h) {
  const L = linhas(h); const iS = L.indexOf('SPEC');
  const iH = L.findIndex(l => /^\[IMG .*uploads\/.*-1024x1024/.test(l));
  const T = (iH >= 0 && iS > iH ? L.slice(iH, iS) : []).filter(l => !l.startsWith('[IMG') && japones(l) && l.length > 6);
  const fotos = [...new Set((h.slice(0, h.indexOf('products_sec__spec_block')).match(/uploads\/[^"' )]+-1024x1024\.(?:png|jpg)/g) || []).map(u => 'https://www.majorcraft.co.jp/wp-content/' + u.replace(/-1024x1024(\.\w+)$/, '$1')))];
  return { descricao: T.join('\n').slice(0, 2500), fotos: fotos.slice(0, 6), fora: /生産終了/.test(h.slice(h.indexOf('<main'), h.indexOf('lure-color_chart'))) };
}

for (const m of MAPA) {
  if (process.env.SO && !process.env.SO.split(',').includes(m.slug)) continue;
  const url = BASE + m.cod + '/'; const h = await baixar(url); await pausa(1000);
  const sz = especificacoes(h); const todos = sz.map(s => s.weightG);
  const lista = cores(h, todos); const tx = textosEFotos(h);
  const arq = path.join(DATA, 'jigs', FAB, m.slug + '.json'); const velho = lerJson(arq);
  const cods = lista.map(c => c.cod); const dup = cods.filter((c, i) => cods.indexOf(c) !== i);
  console.log(`${m.slug}: ${sz.map(s => `${s.weightG}g${s.lengthMm ? '/' + s.lengthMm + 'mm' : ''}${s.priceJpy ? '/¥' + s.priceJpy : ''}`).join(' ')} | ${lista.length} cores${dup.length ? ' (códigos repetidos: ' + [...new Set(dup)].join(',') + ')' : ''}, galeria ${tx.fotos.length}${tx.fora ? ', FORA DE LINHA' : ''}${velho ? ` | antes: ${velho.sizes.length} pesos, ${velho.colors.length} cores` : ' | NOVO'}`);
  if (DRY) { if (process.env.DRY === '2') lista.forEach(c => console.log('   ', c.cod, c.nome, c.pesos.join('/'), c.etiqueta, c.foto)); continue; }
  if (!sz.length) { console.log('   ! sem tamanhos: não gravado'); continue; }
  const nome = velho?.name || NOVOS[m.slug]?.name;
  const compr = Object.fromEntries((velho?.sizes || []).filter(s => s.lengthMm).map(s => [s.weightG, s.lengthMm]));
  const sizes = sz.map(s => ({ weightG: s.weightG, lengthMm: s.lengthMm ?? compr[s.weightG] ?? null, priceJpy: s.priceJpy }));
  fs.rmSync(path.join(PUBLIC, 'images/jigs', FAB, m.slug), { recursive: true, force: true });
  await gravarModelo({
    fab: FAB, slug: m.slug, name: nome, nameJa: velho?.nameJa || null, url, sizes,
    colors: lista.map((c, i) => ({ code: dup.includes(c.cod) ? `${c.cod}-${lista.slice(0, i).filter(x => x.cod === c.cod).length + 1}` : c.cod, nameJa: c.nome, name: traduzirCor(c.nome), weightsG: c.pesos, image: c.foto, fonte: c.foto, isNew: c.novo, tags: c.etiqueta ? [c.etiqueta] : [] })),
    description: tx.descricao, features: [], galeria: tx.fotos,
  });
  const j = lerJson(arq);
  j.series = velho?.series ?? NOVOS[m.slug]?.series ?? null;
  j.discontinued = tx.fora || velho?.discontinued || !!NOVOS[m.slug]?.discontinued;
  const jn = JAN[m.slug];
  let janOk = false;
  if (jn) {
    const conf = lista.every(c => c.pesos.every(w => jn[w]?.[String(c.n)]));
    if (conf) { j.colors.forEach((c, i) => { c.jan = lista[i].pesos.map(w => jn[w][String(lista[i].n)]); }); janOk = true; }
  }
  j.status = 'extracted';
  j.source = { ...j.source, reader: 'novos/major-craft-revisao', note: `Pesos, preços de tabela (sem imposto; "オープン価格" fica sem preço), cores com código e nome, peso de cada cor e fotos originais copiados da página oficial.${janOk ? ' JAN lidos do PDF oficial do modelo.' : ' JAN não importados (PDF oficial com formato que não deu para ler com segurança).'} Comprimentos só onde já os tínhamos ou a página traz.` };
  gravarJson(arq, j);
}
