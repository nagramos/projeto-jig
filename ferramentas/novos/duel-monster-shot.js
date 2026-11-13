// DUEL Hardcore Monster Shot (S) (pid 1618): cria a ficha a partir da página oficial (modelo: duel-fichas.js; cores repetidas por tamanho são unificadas).
// Original: DUEL / YO-ZURI: atualiza e completa as fichas a partir das páginas oficiais (duel.co.jp/products/detail.php?pid=N).
// Traz: textos (japonês + português), características com foto, fotos de uso, vídeos, cores com foto e JAN, tamanhos com anzol e argola.
// Uso: node ferramentas/novos/duel-fichas.js
import path from 'node:path';
import fs from 'node:fs';
import sharp from 'sharp';
import { gravarFabricante } from './montar.js';
import { DATA, PUBLIC, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';
import { lerDuel } from '../lib/duel.js';

const FICHAS = [
  { pid: 1618, fab: 'duel', slug: 'hardcore-monster-shot-s', name: 'HARDCORE® MONSTER SHOT® (S)', nameJa: 'ハードコア® モンスターショット®（S）', pesoMax: 60,
    pt: 'Jig minnow (isca híbrida jig × plug): junta a distância de lançamento de um jig (mais de 100 m nos testes da DUEL) com o apelo de nado de um plug. Corpo de parede grossa com arame passante, para costão e offshore. Cai na horizontal, rolando, como isca fraca, e a cabeça que "pega" a água com o peso muito baixo permite recolhida lenta ou rápida, jerk de um passo e skipping. A própria DUEL e a imprensa japonesa também o chamam de heavy sinking pencil, porque a fronteira entre as duas categorias é difusa. Aqui constam os tamanhos de 65 a 125 mm (25 a 60 g); o de 140 mm/100 g fica de fora.',
    feats: ['Corpo grosso de alta resistência com arame passante, para costão e offshore.', 'Cai na horizontal, rolando e balançando, imitando uma isca fraca e quase sem vida.', 'Cabeça que pega a água e peso muito baixo: serve para recolhida rápida ou lenta, jerk de um passo e skipping.'],
    titulosPt: ['Corpo grosso com arame passante', 'Queda rolando na horizontal', 'Ação versátil'] },
];
const salvar = async (url, dest) => {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const buf = await baixar(url, { binario: true });
  await sharp(buf).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(dest);
};
const web = p => '/' + path.relative(PUBLIC, p).split(path.sep).join('/');

for (const F of FICHAS) {
  const url = `https://www.duel.co.jp/products/detail.php?pid=${F.pid}`;
  const r = lerDuel(await baixar(url)); await pausa(600);
  const a = path.join(DATA, 'jigs', F.fab, F.slug + '.json');
  const novo = !fs.existsSync(a);
  const j = novo ? { id: `${F.fab}/${F.slug}`, slug: F.slug, manufacturer: F.fab, name: F.name, nameJa: null, series: null, category: 'metal-jig', status: 'reviewed', sizes: [], variants: [], colors: [], images: { main: null, gallery: [] }, videos: [], links: { manufacturer: url, additional: [], whereToBuy: [] }, howToFish: { pt: '' }, addedAt: new Date().toISOString().slice(0, 10), discontinued: false, features: [], description: { ja: '', pt: '' } } : lerJson(a);
  j.nameJa = F.nameJa; j.links = { ...(j.links || {}), manufacturer: url };
  const pasta = path.join(PUBLIC, 'images/jigs', F.fab, F.slug);
  if (!novo) fs.rmSync(pasta, { recursive: true, force: true });
  // tamanhos (só o limite de peso do pedido, quando houver)
  const lim = F.pesoMax || 1e9;
  const tam = r.tam.filter(t => t.weightG <= lim);
  j.sizes = tam.map(t => ({ weightG: t.weightG, lengthMm: t.lengthMm, widthMm: null, priceJpy: null, ...(t.hook ? { hook: t.hook } : {}), ...(t.ring ? { ring: t.ring } : {}), ...(t.type ? { type: t.type } : {}) }));
  const ws = new Set(tam.map(t => t.weightG)); const pesoDeOrdem = Object.fromEntries(r.tam.map(t => [t.order, t.weightG]));
  // cores
  j.colors = [];
  const vistas = new Set();
  for (const [i, c] of r.cores.entries()) {
    if (vistas.has(c.name)) continue; vistas.add(c.name); c.code = String(vistas.size).padStart(2, '0');
    const pesosC = [...new Set(r.jan.filter(x => x.color === c.name).map(x => pesoDeOrdem[x.order]).filter(w => ws.has(w)))].sort((x, y) => x - y);
    if (r.jan.length && !pesosC.length) continue;
    const nomeArq = String(c.code || i + 1).replace(/[^\w-]/g, '_').padStart(3, '0') + '.webp';
    let image = null;
    if (c.image) { try { await salvar(c.image, path.join(pasta, nomeArq)); image = web(path.join(pasta, nomeArq)); } catch (e) { console.log('   ! cor', c.name, e.message); } await pausa(200); }
    j.colors.push({ code: String(c.code || i + 1).padStart(2, '0'), nameJa: c.nameJa || null, name: c.name, nameReviewed: false, family: null, familyJa: null, isNew: false, glow: !!c.glow, weightsG: pesosC.length ? pesosC : [...ws], jan: r.jan.filter(x => x.color === c.name && ws.has(pesoDeOrdem[x.order])).map(x => x.jan), image, sourceImage: c.image });
  }
  // fotos do topo: a 1ª é do produto (galeria); as outras são fotos de uso, embalagem e pescarias
  const [h0, ...resto] = r.hero;
  const uso = [];
  if (h0 && F.fab === 'yo-zuri' && !j.colors.some(c => c.image)) { /* sem cor com foto: usa a do topo */ }
  const gal = [];
  if (h0) { const d = path.join(pasta, 'p00.webp'); try { await salvar(h0, d); gal.push(web(d)); } catch (e) { console.log('   ! foto', e.message); } }
  for (const [i, u] of resto.entries()) { const d = path.join(pasta, `u${String(i + 1).padStart(2, '0')}.webp`); try { await salvar(u, d); uso.push({ image: web(d), sourceImage: u }); } catch (e) { console.log('   ! uso', e.message); } await pausa(200); }
  j.images = { main: j.colors.find(c => c.image)?.image || gal[0] || null, gallery: gal };
  if (uso.length) j.usage = uso; else delete j.usage;
  // características
  const feats = [];
  for (const [i, f] of r.feats.entries()) {
    let image = null;
    if (f.image && !/^ajax-upload.*150/.test(f.image)) {
      const d = path.join(pasta, `f${String(i + 1).padStart(2, '0')}.webp`);
      try { await salvar(f.image, d); const m = await sharp(d).metadata(); if (m.width >= 300) image = web(d); else fs.rmSync(d, { force: true }); } catch (e) { console.log('   ! feat', e.message); }
      await pausa(200);
    }
    feats.push({ ja: [f.titleJa, f.textJa].filter(Boolean).join('：').replace(/\n+/g, ' '), pt: F.feats?.[i] ? `${F.titulosPt[i]}: ${F.feats[i]}` : '', title: F.titulosPt?.[i] || '', image, patent: f.patent || undefined });
  }
  j.features = feats.filter(f => f.pt);
  // texto geral e vídeos
  j.description = { ja: r.visao.replace(/\n+/g, ' ').replace(/\s*発売中\s*$/, ''), pt: F.pt };
  j.videos = r.videos.map(id => ({ youtubeId: id, title: `${j.name} · vídeo do fabricante` }));
  j.status = 'reviewed'; j.source = { ...(j.source || {}), reader: 'duel-ficha', url, fetchedAt: new Date().toISOString().slice(0, 10) };
  gravarJson(a, j);
  console.log(`✓ ${F.fab}/${F.slug}: ${j.sizes.length} pesos, ${j.colors.length} cores (${j.colors.filter(c => c.image).length} fotos), ${feats.length} caract., ${uso.length} fotos de uso, ${j.videos.length} vídeos`);
}
