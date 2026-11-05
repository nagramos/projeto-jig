// Importa a planilha de modelos para a pasta data/.
//   npm run importar
//
// - Cria/atualiza data/manufacturers/<id>.json (1 por fabricante)
// - Cria/atualiza data/jigs/<fabricante>/<modelo>.json (1 por modelo)
// - Copia os logos de proposta/logos para public/images/manufacturers/<id>/
//
// Pode rodar quantas vezes quiser: em arquivos que já existem, só os campos
// que vêm da planilha são atualizados. O que você revisou à mão é mantido.
import fs from 'node:fs';
import path from 'node:path';
import { RAIZ, DATA, PUBLIC, slug, lerXlsx, lerJson, gravarJson, hoje, lerPeso } from './lib/comum.js';

const PLANILHA = path.join(RAIZ, 'Jigpedia_Links_por_Fabricante.xlsx');
const PLANILHA_SITES = path.join(RAIZ, 'Para_Buscar_Paginas_e_Jigs_Fabricantes_Sites_Oficiais.xlsx');
const LOGOS = lerJson(path.join(RAIZ, 'proposta/dados/fabricantes.json'), []);

// Séries conhecidas (prefixo do nome do modelo -> nome da série)
const SERIES = {
  'major-craft': [['jigpara', 'Jigpara'], ['first jig', 'First Jig'], ['maki jig', 'Maki Jig'], ['crossride', 'Crossride'],
    ['tachijigi dojo', 'Tachijigi Dojo'], ['giantkilling', 'Giantkilling'], ['metal dragon', 'Metal Dragon'], ['nano aji', 'Nano Aji Metaru']],
};

// ---------- 1. Ler planilhas ----------
const abas = lerXlsx(PLANILHA);
const linhas = Object.values(abas)[0].slice(1).filter(l => l.A && l.B);
const sites = {};
if (fs.existsSync(PLANILHA_SITES)) {
  for (const l of Object.values(lerXlsx(PLANILHA_SITES))[0].slice(1)) if (l.A && l.B) sites[l.A.trim().toUpperCase()] = l.B.trim();
}

// ---------- 2. Agrupar por fabricante + modelo ----------
const fabricantes = new Map();
for (const l of linhas) {
  const nomeFab = l.A.trim();
  const idFab = slug(nomeFab);
  if (!fabricantes.has(idFab)) fabricantes.set(idFab, { nome: nomeFab, modelos: new Map() });
  const fab = fabricantes.get(idFab);
  const nomeModelo = l.B.trim();
  const chave = nomeModelo.toLowerCase();
  if (!fab.modelos.has(chave)) fab.modelos.set(chave, { nome: nomeModelo, pesos: new Set(), variantes: new Set(), urls: [], ids: new Set() });
  const m = fab.modelos.get(chave);
  for (const parte of String(l.C || '').split('|').map(s => s.trim()).filter(Boolean)) {
    const p = lerPeso(parte);
    if (p != null) m.pesos.add(p);
    else if (parte.toLowerCase() !== chave) m.variantes.add(parte);
  }
  for (const u of String(l.E || '').split('|').map(s => s.trim()).filter(s => /^https?:\/\//.test(s))) if (!m.urls.includes(u)) m.urls.push(u);
  if (l.F) m.ids.add(l.F.trim());
}

// ---------- 3. Gravar ----------
let novosFab = 0, novosJig = 0, atualizados = 0;
for (const [idFab, fab] of fabricantes) {
  // logo
  const infoLogo = LOGOS.find(x => x.id === idFab);
  let logo = null;
  if (infoLogo?.logo) {
    const origem = path.join(RAIZ, 'proposta', infoLogo.logo);
    const nomeArq = 'logo' + path.extname(origem);
    const destino = path.join(PUBLIC, 'images/manufacturers', idFab, nomeArq);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.copyFileSync(origem, destino);
    logo = `/images/manufacturers/${idFab}/${nomeArq}`;
  }
  const arqFab = path.join(DATA, 'manufacturers', idFab + '.json');
  const antigo = lerJson(arqFab);
  if (!antigo) novosFab++;
  const primeiroLink = [...fab.modelos.values()].find(m => m.urls[0])?.urls[0];
  const site = sites[fab.nome.toUpperCase()] || (primeiroLink ? new URL(primeiroLink).origin + '/' : null);
  gravarJson(arqFab, {
    id: idFab,
    name: fab.nome,
    nameJa: null,
    country: 'JP',
    founded: null,
    headquarters: null,
    logo,
    logoBg: infoLogo?.logoBg || 'light',
    logoSource: infoLogo?.logoSource || null,
    summary: { pt: '' },
    history: { pt: '' },
    links: { website: site },
    videos: [],
    ...antigo, // o que já foi revisado vence
    // estes vêm sempre da planilha/logos:
    ...(logo ? { logo, logoBg: infoLogo.logoBg, logoSource: infoLogo.logoSource } : {}),
    links: { ...(antigo?.links || {}), website: antigo?.links?.website || site },
  });

  const usados = new Set();
  for (const m of fab.modelos.values()) {
    let s = slug(m.nome);
    while (usados.has(s)) s += '-2';
    usados.add(s);
    const arq = path.join(DATA, 'jigs', idFab, s + '.json');
    const velho = lerJson(arq);
    const pesos = [...m.pesos].sort((a, b) => a - b);
    const serie = (SERIES[idFab] || []).find(([pre]) => m.nome.toLowerCase().startsWith(pre))?.[1] || null;
    const base = {
      id: `${idFab}/${s}`,
      slug: s,
      manufacturer: idFab,
      name: m.nome,
      nameJa: null,
      series: serie,
      category: 'metal-jig',
      status: 'basic',
      sizes: pesos.map(w => ({ weightG: w, lengthMm: null, widthMm: null, priceJpy: null })),
      variants: [...m.variantes],
      colors: [],
      images: { main: null, gallery: [] },
      videos: [],
      links: { manufacturer: m.urls[0] || null, additional: m.urls.slice(1), whereToBuy: [] },
      howToFish: { pt: '' },
      addedAt: hoje(),
      source: { sheet: path.basename(PLANILHA), importIds: [...m.ids] },
    };
    if (!velho) { novosJig++; gravarJson(arq, base); continue; }
    atualizados++;
    gravarJson(arq, {
      ...velho,
      name: velho.name || base.name,
      series: velho.series || base.series,
      sizes: velho.sizes?.length ? velho.sizes : base.sizes,
      variants: velho.variants?.length ? velho.variants : base.variants,
      links: { ...base.links, ...velho.links, manufacturer: velho.links?.manufacturer || base.links.manufacturer, additional: base.links.additional },
      source: { ...velho.source, sheet: base.source.sheet, importIds: base.source.importIds },
    });
  }
}

// home.json só é criado se ainda não existir
const arqHome = path.join(DATA, 'home.json');
if (!fs.existsSync(arqHome)) {
  gravarJson(arqHome, {
    week: '2026-W45',
    featuredManufacturer: 'major-craft',
    featuredModels: ['jigpara-short', 'jigpara-jet', 'jigpara-tg', 'jigpara-ender-tg'],
    videos: [],
  });
}

const totalModelos = [...fabricantes.values()].reduce((s, f) => s + f.modelos.size, 0);
console.log(`Fabricantes: ${fabricantes.size} (novos: ${novosFab})`);
console.log(`Modelos: ${totalModelos} (novos: ${novosJig}, atualizados: ${atualizados})`);
