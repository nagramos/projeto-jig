// AJING-01: metal jigs japoneses para ajing (até 6 g), retorno do ChatGPT de 05/12/2026
// (docs/retornos-gpt/ajing-jp-2026-12-06/). 11 modelos novos + complementos de 5 fichas existentes.
// Dados de varejistas (BackLash, Naturum, Point, Caster House, Yodobashi, Rakuten, Yahoo!) quando o fabricante não tem ficha;
// onde há página oficial (TICT, Jackall, Damiki, Lumica) ela é o link do fabricante. Conferidos nas páginas oficiais: TICT MAETEL mini
// (pesos, JAN, ajing) e o artigo de lançamento do Jackall Chibi Meta (3 a 14 g, balanços, ajing). Sem descrição (nenhuma foi fornecida).
// Rodar:  NODE_USE_ENV_PROXY=1 node ferramentas/novos/ajing-jp-dez.js   (idempotente; repetir depois de liberar hosts de foto)
import fs from 'node:fs';
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

const PASTA = path.join(DATA, '..', 'docs/retornos-gpt/ajing-jp-2026-12-06');
const HOJE = '2026-12-06';
const NF = 'não encontrado';

function csv(arq) {
  const t = fs.readFileSync(path.join(PASTA, arq), 'utf8').replace(/^﻿/, '');
  const linhas = []; let l = [], c = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; }
    else if (ch === '"') q = true;
    else if (ch === ';') { l.push(c); c = ''; }
    else if (ch === '\n') { l.push(c.replace(/\r$/, '')); linhas.push(l); l = []; c = ''; }
    else c += ch;
  }
  if (c || l.length) { l.push(c); linhas.push(l); }
  const [cab, ...resto] = linhas;
  return resto.filter(r => r.length > 1).map(r => Object.fromEntries(cab.map((k, i) => [k, (r[i] || '').trim()])));
}
const ok = v => v && v !== NF && !/^não encontrado/.test(v);
const pesos = s => s.split('|').map(x => parseFloat(x)).filter(x => !isNaN(x)).sort((a, b) => a - b);

// slug e fabricante (id do Jigpedia) por modelo novo
const ID = {
  'Prial Casting Jig R': ['cormoran', 'prial-casting-jig-r'], 'Gekkabijin Prisoner CV': ['daiwa', 'gekkabijin-prisoner-cv'],
  'Gekkabijin Prisoner TG': ['daiwa', 'gekkabijin-prisoner-tg'], 'Toukon Jig Jr.': ['damiki-japan', 'toukon-jig-jr'],
  'Chibi Meta Type-I': ['jackall', 'chibi-meta-type-i'], 'Chibi Meta Type-II': ['jackall', 'chibi-meta-type-ii'],
  'Xtrada Metal Jacker Micro': ['lumica', 'xtrada-metal-jacker-micro'], 'Little Bit': ['maria', 'little-bit'],
  'TRH Micro Metal': ['runa-hisano', 'trh-micro-metal'], 'Shirasu Jig II': ['smith', 'shirasu-jig-ii'], 'MAETEL mini': ['tict', 'maetel-mini'],
};

function cores(d, ws) {
  const itens = d.cores.split(' || ').map(s => s.trim()).filter(Boolean).map(s => {
    const i = s.lastIndexOf('|'); const nome = s.slice(0, i).trim(); const img = s.slice(i + 1).trim();
    const m = nome.match(/^[#＃]?\s*([A-Z]{1,5}\d{0,3}|\d{1,3})\s+(.+)$/) || nome.match(/^([A-Z]{2,5})$/);
    return { code: m ? m[1] : null, nameJa: m ? (m[2] || '') : nome, image: /^https?:/.test(img) ? img : null };
  });
  const cont = {}; itens.forEach(c => { if (c.image) cont[c.image] = (cont[c.image] || 0) + 1; });
  const compart = new Set(Object.keys(cont).filter(u => cont[u] > 1)); // imagem coletiva: vai para a galeria, não para uma cor
  const janPor = {};
  for (const m of d.jan.matchAll(/([\d.]+)\s*g\s+([^=|]+?)=(\d{13})/g)) (janPor[m[2].trim()] ||= {})[parseFloat(m[1])] = m[3];
  const out = itens.map((c, i) => {
    const j = janPor[c.nameJa]; const jan = j && ws.every(w => j[w]) ? ws.map(w => j[w]) : [];
    return { code: c.code || String(i + 1).padStart(2, '0'), nameJa: c.nameJa, name: c.nameJa, weightsG: ws, image: c.image && !compart.has(c.image) ? c.image : null, jan };
  });
  return { out, coletivas: [...compart] };
}

async function novo(d) {
  const [fab, slug] = ID[d.nome_modelo]; const ws = pesos(d.pesos_g);
  const comp = {}; for (const m of d.comprimento_mm_por_peso.matchAll(/([\d.]+)\s*[=≈]\s*(\d+)/g)) comp[parseFloat(m[1])] = +m[2];
  const { out, coletivas } = cores(d, ws);
  const extras = (d.observacoes.split('Fontes adicionais:')[1] || '').match(/https?:\/\/[^\s|]+/g) || [];
  const oficial = /^https?:/.test(d.url_pagina_oficial) ? d.url_pagina_oficial : null;
  const principal = /^https?:/.test(d.url_foto_principal) ? d.url_foto_principal : null;
  const galeria = [...new Set([principal, ...coletivas].filter(Boolean))].filter(u => !out.some(c => c.image === u));
  await gravarModelo({
    fab, slug, name: d.nome_modelo, nameJa: ok(d.nome_ja) ? d.nome_ja : null, url: oficial, urls: [...new Set([...(oficial ? [] : []), ...extras])],
    sizes: ws.map(w => ({ weightG: w, lengthMm: comp[w] ?? null })), colors: out, galeria, description: '', features: [],
  });
  const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a);
  if (principal && galeria[0] === principal && j.images.gallery[0]?.endsWith('g01.webp')) { j.images.main = j.images.gallery[0]; j.images.gallery = j.images.gallery.slice(1); }
  j.source.reader = 'novos/ajing-jp-dez'; j.source.url = oficial || extras[0] || null;
  j.source.note = `AJING-01 (retorno do ChatGPT, 05/12/2026), nível de confiança ${d.nivel_confianca}. ` +
    (oficial ? 'Página oficial do fabricante como link principal. ' : 'Sem ficha oficial localizada: dados de varejistas identificados nos links adicionais. ') +
    'Pesos por cor não confirmados individualmente (todas as cores constam em todos os pesos). Sem descrição; a "situação" de produção não foi encontrada.' +
    (d.nome_modelo === 'Prial Casting Jig R' ? ' A página atual da Cormoran (Vivanet) não lista este modelo.' : '');
  gravarJson(a, j);
}

// ---- complementos de fichas já existentes (idempotentes)
function editar(id, fn) { const a = path.join(DATA, 'jigs', id + '.json'); const j = lerJson(a); if (!j) return console.log('? sem ficha', id); fn(j); gravarJson(a, j); console.log('~ complemento', id); }
const add = (j, ...u) => { j.links.additional = [...new Set([...(j.links.additional || []), ...u])]; };
function complementos() {
  editar('daiso/metal-jig-micro', j => { j.links.manufacturer = 'https://jp.daisonet.com/products/4550480291819'; j.manufacturingCountry = 'CN'; j.manufacturingCountrySource = 'Embalagens japonesas (AJING-01, retorno de 05/12/2026): fabricação na China'; });
  editar('daiso/metal-jig-micro-flat', j => { j.links.manufacturer = 'https://jp.daisonet.com/products/4550480281193'; j.manufacturingCountry = 'CN'; j.manufacturingCountrySource = 'Embalagens japonesas (AJING-01, retorno de 05/12/2026): fabricação na China'; });
  editar('daiwa/gekkabijin-prisoner', j => {
    if (!j.sizes.some(s => s.weightG === 1.5)) j.sizes.unshift({ weightG: 1.5, lengthMm: null, widthMm: null, priceJpy: null });
    const c = j.colors.find(x => x.nameJa === '夜光ピンクシラス'); if (c && !c.weightsG.includes(1.5)) { c.weightsG.unshift(1.5); c.jan.unshift('4550133220708'); }
    if (!j.colors.some(x => x.nameJa === 'ピンクイワシ')) j.colors.push({ code: String(j.colors.length + 1).padStart(2, '0'), nameJa: 'ピンクイワシ', name: 'ピンクイワシ', nameReviewed: false, tags: [], isNew: false, weightsG: [1.5], image: null, sourceImage: null, jan: ['4550133220746'] });
    add(j, 'https://tsuribitokan.com/?pid=165881648', 'https://item.rakuten.co.jp/fto-r/4550133220708/');
    j.notes = '1,5 g: edição de 2021 (sem garateia traseira) vendida por varejistas (Tsuribitokan Masuda, FTO) com JAN próprio; a ficha oficial atual da Daiwa começa em 3 g.';
  });
  editar('duo/tetra-works-tetrajig', j => {
    if (!j.sizes.some(s => s.weightG === 1.5)) j.sizes.unshift({ weightG: 1.5, lengthMm: 25, widthMm: null, priceJpy: null });
    const c = j.colors.find(x => x.code === 'PJA0101'); if (c && !c.weightsG.includes(1.5)) c.weightsG.unshift(1.5);
    add(j, 'https://item.rakuten.co.jp/fishing-you/4525918096854-a/', 'https://store.shopping.yahoo.co.jp/sector3/4525918096915.html');
    j.notes = '1,5 g (25 mm, ゼブラグロー, JAN 4525918096915): SKU localizado em varejistas (Fishing You, Setor); a ficha atual da DUO começa em 3 g.';
  });
  editar('maria/little-bit-ah', j => { add(j, 'https://www.yamaria.co.jp/maria/catch_blog/detail/1555', 'https://www.casterhouse.co.jp/shop/products/detail/50676'); j.notes = 'Relato oficial da Maria sobre o uso para aji (catch_blog 1555); o Caster House assinala o SKU de 5 g (MIH, JAN 4510001568899) como descontinuado.'; });
  editar('ocean-ruler/gungun-jig-mini-ii', j => { add(j, 'https://www.oceanruler.jp/Kreios/gun2jig_mini.html'); j.notes = 'Ficha histórica ガンガンジグmini (mesmos 21 JAN). As páginas oficiais retornaram 503 na pesquisa de 05/12/2026.'; });
}

const fabs = csv('fabricantes.csv');
const cm = fabs.find(f => f.nome === 'CORMORAN');
gravarFabricante({ id: 'cormoran', name: 'CORMORAN', nameJa: cm.nome_ja, country: 'JP', website: cm.site,
  summary: 'Marca japonesa de iscas e acessórios de pesca (linha Cormo Sonar, Dosan-ko e acessórios), operada pela Vivanet.', history: '' });
for (const d of csv('modelos.csv').filter(x => x.novo_ou_complemento === 'novo')) await novo(d);
complementos();
