// DAISO (ダイソー): importa a tabela de ferramentas/brutos/catalogo_metal_jigs_daiso_japao.html (única fonte de dados).
// Uma ficha por forma física; pesos, cores, JAN, link e grau de confirmação ficam dentro da ficha.
// Foto = og:image da página oficial da própria variante (jp.daisonet.com / jpbulk.daisonet.com). Sem foto onde não há página oficial.
import fs from 'node:fs';
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { baixar, pausa, DATA, lerJson, gravarJson } from '../lib/comum.js';

const HTML = fs.readFileSync(new URL('../brutos/catalogo_metal_jigs_daiso_japao.html', import.meta.url), 'utf8');
const txt = s => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim();
const linhas = [...HTML.matchAll(/<tr data-search[^>]*data-family="([^"]*)"><td>([\s\S]*?)<\/tr>/g)].map(m => {
  const td = [...m[0].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(x => x[1]);
  const peso = parseInt(txt(td[1]), 10), cor = txt(td[2]), jan = txt(td[3]);
  return { familia: m[1], ja: txt(td[0].match(/class="jp"[^>]*>([\s\S]*?)<\/span>/)[1]), peso,
    cor: cor === '—' ? '' : cor, jan: jan === '—' ? '' : jan, conf: txt(td[4]), obs: txt(td[5]) === '—' ? '' : txt(td[5]),
    url: (td[6].match(/href="([^"]+)"/) || [])[1] || '' };
});
if (linhas.length !== 64) throw new Error('esperava 64 linhas, vieram ' + linhas.length);

// família do HTML -> ficha + versão
const FICHAS = {
  'jig-bait': { name: 'Jig Bait', nameJa: 'ジグベイト', fam: { 'Jig Bait': ['Jig Bait'] } },
  'jig-rock': { name: 'Jig Rock', nameJa: 'ジグロック', fam: { 'Jig Rock': ['Jig Rock'] } },
  'metal-jig': { name: 'Metal Jig', nameJa: 'メタルジグ', fam: { 'Metal Jig — original': ['original', 'Original'], 'Metal Jig Slim — 2026': ['slim-2026', 'Slim 2026'], 'Metal Jig Real Print': ['real-print', 'Real Print'] } },
  'metal-jig-flat': { name: 'Metal Jig Flat', nameJa: 'メタルジグ（フラット）', fam: { 'Metal Jig Flat — original': ['original', 'Original'], 'Metal Jig Flat — 2026': ['2026', 'Flat 2026'], 'Metal Jig Flat Real Print': ['real-print', 'Real Print'] } },
  'metal-jig-slim-pesado': { name: 'Metal Jig Slim (pesado)', nameJa: 'メタルジグ（スリム）', fam: { 'Metal Jig Slim — pesado': ['Metal Jig Slim (pesado)'] } },
  'metal-jig-flat-pesado': { name: 'Metal Jig Flat (pesado)', nameJa: 'メタルジグ（フラット）', fam: { 'Metal Jig Flat — pesado': ['Metal Jig Flat (pesado)'] } },
  'metal-jig-micro': { name: 'Metal Jig Micro', nameJa: 'メタルジグマイクロ', fam: { 'Micro — 1ª edição': ['1a-edicao', '1ª edição'], 'Micro — assort 1': ['assort-1', 'Assort 1'], 'Micro — assort 2': ['assort-2', 'Assort 2'], 'Micro — 7/10 g': ['7-10g', '7 g e 10 g'] } },
  'metal-jig-micro-flat': { name: 'Metal Jig Micro Flat', nameJa: 'メタルジグマイクロ（フラット）', fam: { 'Micro Flat': ['Micro Flat'] } },
  'metal-jig-micro-sharp-shape': { name: 'Metal Jig Micro Sharp Shape', nameJa: 'メタルジグマイクロ（シャープシェイプ）', fam: { 'Micro Sharp Shape': ['Micro Sharp Shape'] } },
  'metal-jig-rb': { name: 'Metal Jig RB', nameJa: 'メタルジグＲＢ', fam: { 'Metal Jig RB — rear balance': ['RB'] } },
  'metal-jig-blade': { name: 'Metal Jig com Blade', nameJa: 'メタルジグ（ブレード付き）', fam: { 'Metal Jig com Blade': ['Blade'] } },
  'spin-tail-jig': { name: 'Spin Tail Jig', nameJa: 'スピンテールジグ', fam: { 'Spin Tail Jig — especial': ['Spin Tail Jig'] } },
};
const SITE = 'https://jp.daisonet.com/collections/fishing0101';
const NOTA = { 'Oficial DAISO': 'página oficial DAISO', 'Catálogo de terceiros': 'catálogo de terceiros (não conferido na página oficial)', 'Histórico documentado': 'histórico documentado', 'Relato especializado': 'relato especializado' };
const CACHE = path.join(DATA, '..', 'ferramentas', 'brutos', 'daiso-fotos.json');
const cache = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, 'utf8')) : {};

async function foto(l) {
  if (l.conf !== 'Oficial DAISO' || !l.jan) return null;
  if (l.jan in cache) return cache[l.jan];
  let r = null;
  try {
    const h = await baixar(l.url);
    const og = (h.match(/<meta property="og:image" content="([^"]+)"/) || [])[1];
    const titulo = (h.match(/<meta property="og:title" content="([^"]*)"/) || [])[1] || '';
    if (og && /\/cdn\/shop\//.test(og)) r = { img: og.replace(/^http:/, 'https:').replace(/&amp;/g, '&'), titulo };
  } catch (e) { console.log(`   ! página ${l.jan}: ${e.message}`); }
  cache[l.jan] = r; fs.writeFileSync(CACHE, JSON.stringify(cache, null, 1));
  await pausa(300);
  return r;
}

gravarFabricante({ id: 'daiso', name: 'DAISO', nameJa: 'ダイソー', country: 'JP', website: SITE,
  summary: 'Rede japonesa de lojas de varejo (ダイソー). Os metal jigs são vendidos sob a marca DAISO; a rede é uma varejista e este cadastro não afirma onde os jigs são fabricados. Os dados vêm de um levantamento por peso, acabamento e código JAN, com a fonte e o grau de confirmação de cada registro.',
  history: 'Linhas históricas (Jig Bait, Jig Rock, primeiras gerações do Metal Jig) convivem com as atuais (Flat, Micro, Slim 2026, RB, Real Print). Gerações e moldes ainda estão sendo confirmados; versões de cores diferentes podem usar o mesmo molde.' });

for (const [slug, f] of Object.entries(FICHAS)) {
  const rows = linhas.filter(l => f.fam[l.familia]);
  const colors = [], variants = [], versoes = new Map();
  for (const l of rows) {
    const [vid, vnome] = f.fam[l.familia].length === 2 ? f.fam[l.familia] : [null, null];
    const p = await foto(l);
    const codigo = l.jan || null;
    variants.push({ weightG: l.peso, color: l.cor || null, jan: l.jan || null, group: l.familia, version: vnome, confirmation: l.conf, note: l.obs || null, source: l.url });
    if (l.jan && (l.cor || p)) {
      colors.push({ code: l.jan, nameJa: null, name: l.cor, image: p?.img || null, weightsG: [l.peso], fonte: p?.img || l.url, versao: vid });
    }
    if (vid) { if (!versoes.has(vid)) versoes.set(vid, { id: vid, name: vnome, rows: [] }); versoes.get(vid).rows.push(l); }
  }
  const urls = [...new Set(rows.map(r => r.url).filter(Boolean))];
  const pesos = [...new Set(rows.map(r => r.peso))].sort((a, b) => a - b);
  const confs = [...new Set(rows.map(r => r.conf))].map(c => NOTA[c]);
  const descPt = `${f.name} (${f.nameJa}) da DAISO. Pesos: ${pesos.join(', ')} g. Origem dos dados: ${confs.join('; ')}. Cada cor é o conteúdo do código JAN indicado; em kits (assort), a cor listada não garante um item individual.`;
  await gravarModelo({ fab: 'daiso', slug, name: f.name, nameJa: f.nameJa, url: SITE, urls, sizes: pesos.map(w => ({ weightG: w })), colors, description: '', features: [], variants });
  const arq = path.join(DATA, 'jigs', 'daiso', slug + '.json');
  const j = lerJson(arq);
  j.description = { ja: '', pt: descPt };
  j.discontinued = false;
  j.links.manufacturer = SITE;
  // O gravarModelo troca os códigos por nomes de arquivo; mapeia por JAN
  if (versoes.size) {
    j.versions = [...versoes.values()].map(v => {
      const jans = new Set(v.rows.map(r => r.jan).filter(Boolean));
      const cs = j.colors.filter(c => jans.has(c.code));
      const ps = [...new Set(v.rows.map(r => r.peso))].sort((a, b) => a - b);
      return { id: v.id, name: v.name, nameJa: null, isNew: false, image: cs.find(c => c.image)?.image || null, sourceImage: null, url: null,
        sizes: ps.map(w => ({ weightG: w, lengthMm: null, widthMm: null, priceJpy: null })), colors: cs };
    });
  }
  for (const c of j.colors) { const p = cache[c.code]; c.jan = [c.code]; c.sourceNote = p?.titulo || null; }
  gravarJson(arq, j);
}
