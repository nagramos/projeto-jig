// Shimano: revisão em 22/11/2026 a partir das páginas oficiais salvas pelo navegador do dono (o site bloqueia servidores):
// o script ferramentas/console-paginas-shimano.js gera shimano_paginas_N.json ({ url, status, html }).
//  - modelos que já temos: relê a página com o leitor da Shimano e, se mudou algo (cores, pesos, JAN, medidas, preços), atualiza o cadastro SEM perder as fotos e os nomes revisados;
//  - modelos novos: EXSENCE SALVAGE BLADE HI APPEAL (página ja-JP) e SOARE METAL SHOT TG (página global, só em inglês, sem medida nem preço).
// Rodar:  SHIMANO_PAGINAS=/pasta/com/os/json  node ferramentas/novos/shimano-revisao.js     (DRY=1 só mostra)
import fs from 'node:fs';
import path from 'node:path';
import { DATA, lerJson, gravarJson, hoje } from '../lib/comum.js';
import { lerPagina } from '../leitores/shimano.js';
import { gravarModelo } from './montar.js';

const FAB = 'shimano', DRY = !!process.env.DRY, PASTA = process.env.SHIMANO_PAGINAS;
const pg = {};
for (const f of fs.readdirSync(PASTA).filter(f => /shimano_paginas_\d+\.json$/.test(f))) for (const e of JSON.parse(fs.readFileSync(path.join(PASTA, f), 'utf8'))) if (e.status === 200) pg[e.url] = e.html;
const dirJigs = path.join(DATA, 'jigs', FAB);
const SO = process.env.SO ? process.env.SO.split(',') : null; // SO=slug,slug: relê só esses modelos (não mexe nos novos)
const sig = (c) => `${c.code}|${c.nameJa}|${(c.jan || []).join(',')}|${(c.weightsG || []).join(',')}`;

// ---------- 1) modelos que já temos
for (const f of fs.readdirSync(dirJigs)) {
  const jig = lerJson(path.join(dirJigs, f)); const url = jig.links?.manufacturer?.split('#')[0];
  if (!pg[url] || (SO && !SO.includes(jig.slug)) || jig.source?.reader === 'novos/shimano-revisao') continue; // os novos (outras páginas/idioma) não são relidos aqui
  const d = lerPagina(pg[url], url, jig);
  const mudou = d.sizes.map(s => `${s.weightG}/${s.lengthMm}/${s.priceJpy}`).join() !== jig.sizes.map(s => `${s.weightG}/${s.lengthMm}/${s.priceJpy}`).join()
    || d.colors.map(sig).join() !== jig.colors.map(sig).join() || !!d.discontinued !== !!jig.discontinued;
  if (!mudou) continue;
  // casa a cor pelo nome em japonês (o código às vezes muda de "001" para "01"); se o nome se repete no modelo, pelo código
  const nomes = jig.colors.map(c => c.nameJa); const unico = n => nomes.filter(x => x === n).length === 1;
  const antigas = Object.fromEntries(jig.colors.map(c => [unico(c.nameJa) ? 'n|' + c.nameJa : `c|${c.code}|${c.nameJa}`, c]));
  const colors = d.colors.map(c => {
    if (c.sourceImage) c.sourceImage = new URL(c.sourceImage.replace(/&amp;/g, '&'), url).href.replace(/^http:/, 'https:');
    const a = antigas['n|' + c.nameJa] || antigas[`c|${c.code}|${c.nameJa}`];
    return a ? { ...c, image: a.image ?? c.image ?? null, ...(a.nameReviewed ? { name: a.name, nameReviewed: true } : {}) } : { ...c, image: null };
  });
  const novas = colors.filter(c => !c.image).length;
  console.log(`~ ${jig.slug}: pesos ${d.sizes.map(s => s.weightG).join('/')} | ${colors.length} cores (${novas} sem foto local)`);
  if (DRY) continue;
  gravarJson(path.join(dirJigs, f), { ...jig, sizes: d.sizes.length ? d.sizes : jig.sizes, colors, discontinued: d.discontinued, features: d.features?.length ? d.features : jig.features,
    description: { ja: d.description || jig.description?.ja || '', pt: jig.description?.pt || '' },
    images: { main: colors.find(c => c.image)?.image || jig.images?.main || null, gallery: jig.images?.gallery || [] },
    source: { ...jig.source, fetchedAt: hoje(), note: 'Relido em 22/11/2026 da página oficial salva pelo navegador do dono.' } });
}

// ---------- 2) EXSENCE SALVAGE BLADE HI APPEAL 13g~25g (página ja-JP)
{
  const url = 'https://fish.shimano.com/ja-JP/product/lure/seabass/vibration_blade/a155f00000enhciqap.html';
  if (pg[url] && !SO && !fs.existsSync(path.join(dirJigs, 'exsence-salvage-blade-hi-appeal-13g-25g.json'))) {
    const d = lerPagina(pg[url], url, { slug: 'x', name: 'x', colors: [], sizes: [] });
    const cs = d.colors.map(c => ({ code: c.code, nameJa: c.nameJa, name: c.name, weightsG: c.weightsG, jan: c.jan, fonte: c.sourceImage && new URL(c.sourceImage.replace(/&amp;/g, '&'), url).href }));
    console.log(`+ exsence-salvage-blade-hi-appeal-13g-25g: ${d.sizes.map(s => `${s.weightG}g/${s.lengthMm}mm/¥${s.priceJpy}`).join(' ')} | ${cs.length} cores`);
    if (!DRY) { await gravarModelo({ fab: FAB, slug: 'exsence-salvage-blade-hi-appeal-13g-25g', name: 'EXSENCE SALVAGE BLADE HI APPEAL 13g~25g', nameJa: 'エクスセンス サルベージ ブレード ハイアピール 13g~25g', url,
      sizes: d.sizes, colors: cs, description: d.description || '', features: [], galeria: [] });
      const a = path.join(dirJigs, 'exsence-salvage-blade-hi-appeal-13g-25g.json'); const j = lerJson(a);
      j.colors.forEach((c, i) => { c.jan = cs[i].jan || []; }); j.status = 'extracted'; j.source = { ...j.source, reader: 'novos/shimano-revisao', note: 'Página oficial ja-JP salva pelo navegador do dono (22/11/2026). Foto: ainda não baixada.' }; gravarJson(a, j); }
  }
}

// ---------- 3) SOARE METAL SHOT TG (página global en-SG: nome de cor em inglês, sem medida e sem preço; códigos JDM de 6 dígitos NÃO são JAN)
{
  const url = Object.keys(pg).find(u => /en-SG\/.*a155f00000c5cuaqav_p\.html/.test(u));
  if (url && !SO && !fs.existsSync(path.join(dirJigs, 'soare-metal-shot-tg.json'))) {
    const h = pg[url];
    const linhas = h.replace(/<img[^>]*?src="([^"]+)"[^>]*>/g, '\n[IMG $1]\n').replace(/<[^>]+>/g, '\n').replace(/&nbsp;/g, ' ').split('\n').map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
    const cores = new Map(); // codigo -> { nome, foto }
    for (let i = 0; i < linhas.length; i++) { const m = linhas[i].match(/^JJ-T\d+U (\d+)g (\d{3}) (.+)$/); if (m && !cores.has(m[2])) cores.set(m[2], { nome: m[3], foto: (linhas[i + 1] || '').replace(/^\[IMG |\]$/g, '') }); }
    const i0 = linhas.indexOf('JDM CODE'); const pesosPorCor = {}; const pesos = new Set();
    for (let i = i0 + 1; i + 3 < linhas.length; i += 4) { if (!/^JJ-T\d+U$/.test(linhas[i])) break; const w = +linhas[i + 2]; pesos.add(w); (pesosPorCor[linhas[i + 1]] ||= []).push(w); }
    const sizes = [...pesos].sort((a, b) => a - b).map(w => ({ weightG: w, lengthMm: null, priceJpy: null }));
    console.log(`+ soare-metal-shot-tg: pesos ${sizes.map(s => s.weightG).join('/')} | ${cores.size} cores: ${[...cores.values()].map(c => c.nome).join(', ')}`);
    if (!DRY) { await gravarModelo({ fab: FAB, slug: 'soare-metal-shot-tg', name: 'SOARE METAL SHOT TG', nameJa: null, url, sizes,
      colors: [...cores].map(([cod, c]) => ({ code: cod, nameJa: null, name: c.nome, weightsG: pesosPorCor[cod] || [...pesos], fonte: c.foto })), description: '', features: [], galeria: [] });
      const a = path.join(dirJigs, 'soare-metal-shot-tg.json'); const j = lerJson(a); j.status = 'extracted';
      j.source = { ...j.source, reader: 'novos/shimano-revisao', note: 'Página global (en-SG) salva pelo navegador do dono (22/11/2026): pesos e cores; sem medida e sem preço; códigos JDM de 6 dígitos (não são JAN). Foto: ainda não baixada.' }; gravarJson(a, j); }
  }
}

// ---------- 4) 三型投式 30g (jig de surf; a Shimano só dá o nome em japonês, então o nome fica igual ao da página)
{
  const url = 'https://fish.shimano.com/ja-JP/product/lure/surf/jig_spoon/a155f00000c5cwmqaf_p.html';
  const arq = path.join(dirJigs, 'sangata-nageshiki-30g.json');
  if (pg[url] && !SO && !fs.existsSync(arq)) {
    const d = lerPagina(pg[url], url, { slug: 'x', name: 'x', colors: [], sizes: [] });
    const cs = d.colors.map(c => ({ code: c.code, nameJa: c.nameJa, name: c.name, weightsG: c.weightsG, jan: c.jan, fonte: c.sourceImage && new URL(c.sourceImage.replace(/&amp;/g, '&'), url).href }));
    console.log(`+ sangata-nageshiki-30g: ${d.sizes.map(s => `${s.weightG}g/${s.lengthMm ?? '?'}mm/¥${s.priceJpy}`).join(' ')} | ${cs.length} cores`);
    if (!DRY) { await gravarModelo({ fab: FAB, slug: 'sangata-nageshiki-30g', name: '三型投式 30g', nameJa: '三型投式 30g', url, sizes: d.sizes, colors: cs, description: d.description || '', features: [], galeria: [] });
      const j = lerJson(arq); j.colors.forEach((c, i) => { c.jan = cs[i].jan || []; }); j.status = 'extracted';
      j.source = { ...j.source, reader: 'novos/shimano-revisao', note: 'Página ja-JP salva pelo navegador do dono (22/11/2026). O nome em inglês não consta na página; o nome é o da própria Shimano, em japonês. Fotos: ainda não baixadas.' }; gravarJson(arq, j); }
  }
}
console.log(DRY ? '(simulação)' : 'ok');
