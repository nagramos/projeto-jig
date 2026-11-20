// Monta o cadastro completo de um modelo a partir de dados já extraídos (usado para
// fabricantes cujos sites são lidos uma vez, sem leitor automático).
//   import { gravarModelo, gravarFabricante } from './montar.js';
// As fotos são baixadas e convertidas para WebP 800 px em public/images/jigs/<fab>/<modelo>/.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { DATA, PUBLIC, lerJson, gravarJson, hoje, baixar, pausa } from '../lib/comum.js';

async function salvarImagem(url, destino, aparar = false) {
  if (fs.existsSync(destino)) return true;
  // caminho local (ex.: recorte de uma tabela de cores) ou endereço na internet
  const buf = url.startsWith('/') ? fs.readFileSync(url) : await baixar(url, { binario: true });
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  let img = sharp(buf);
  if (aparar) {
    // fotos de estúdio em fundo claro: corta a margem em volta do jig e deixa 5% de respiro, para ele preencher o cartão
    const { data, info } = await sharp(buf).trim({ threshold: 14 }).toBuffer({ resolveWithObject: true });
    const pad = Math.round(Math.max(info.width, info.height) * 0.05);
    img = sharp(data).extend({ top: pad, bottom: pad, left: pad, right: pad, background: '#ffffff' });
  }
  await img.resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 84 }).toFile(destino);
  return true;
}

export function gravarFabricante(f) {
  const arq = path.join(DATA, 'manufacturers', f.id + '.json');
  const velho = lerJson(arq) || {};
  gravarJson(arq, {
    id: f.id, name: f.name, nameJa: f.nameJa || null, country: f.country || 'JP', founded: f.founded || null, headquarters: f.headquarters || null,
    logo: velho.logo || null, logoBg: velho.logoBg || 'light', logoSource: velho.logoSource || null,
    summary: { pt: velho.summary?.pt || f.summary || '' }, history: { pt: velho.history?.pt || f.history || '' },
    links: { website: f.website }, videos: velho.videos || [],
    ...velho, ...(velho.links ? {} : { links: { website: f.website } }),
  });
}

/**
 * m: { fab, slug, name, nameJa, url, urls?, aparar?, sizes:[{weightG,lengthMm,priceJpy}], colors:[{code,nameJa,name,image,weightsG,isNew,tags}],
 *      description, features:[], videos:[youtubeId], galeria:[url], variants:[] }
 */
export async function gravarModelo(m) {
  const arq = path.join(DATA, 'jigs', m.fab, m.slug + '.json');
  const velho = lerJson(arq);
  const pastaImg = path.join(PUBLIC, 'images/jigs', m.fab, m.slug);
  const todos = m.sizes.map(s => s.weightG);
  const colors = [];
  for (const [i, c] of (m.colors || []).entries()) {
    const code = String(c.code || String(i + 1).padStart(2, '0'));
    const nomeArq = code.replace(/[^\w-]/g, '_').padStart(3, '0') + '.webp';
    let image = null;
    if (c.image) {
      try { await salvarImagem(c.image, path.join(pastaImg, nomeArq), !!m.aparar); image = `/images/jigs/${m.fab}/${m.slug}/${nomeArq}`; }
      catch (e) { console.log(`   ! foto ${m.slug} ${code}: ${e.message}`); }
      await pausa(120);
    }
    colors.push({ code, nameJa: c.nameJa?.normalize('NFC') || null, name: c.name || c.nameJa, nameReviewed: false, tags: c.tags || [], isNew: !!c.isNew,
      weightsG: (c.weightsG?.length ? c.weightsG : todos).slice().sort((a, b) => a - b), image, sourceImage: c.fonte || c.image || null, jan: [] });
  }
  const galeria = [];
  for (const [i, src] of (m.galeria || []).entries()) {
    const nome = `g${String(i + 1).padStart(2, '0')}.webp`;
    try { await salvarImagem(src, path.join(pastaImg, nome)); galeria.push(`/images/jigs/${m.fab}/${m.slug}/${nome}`); }
    catch (e) { console.log(`   ! galeria ${m.slug} ${nome}: ${e.message}`); }
    await pausa(120);
  }
  const novo = {
    id: `${m.fab}/${m.slug}`, slug: m.slug, manufacturer: m.fab, name: m.name, nameJa: m.nameJa || null, series: null,
    category: 'metal-jig', status: velho?.status === 'reviewed' ? 'reviewed' : 'extracted',
    sizes: m.sizes.map(s => ({ weightG: s.weightG, lengthMm: s.lengthMm ?? null, widthMm: null, priceJpy: s.priceJpy ?? null })),
    variants: m.variants || [], colors,
    features: (m.features || []).map(ja => ({ ja: ja.normalize('NFC'), pt: '' })),
    description: { ja: (m.description || '').normalize('NFC'), pt: velho?.description?.pt || '' },
    images: { main: colors.find(c => c.image)?.image || galeria[0] || null, gallery: galeria },
    videos: (m.videos || []).map(id => ({ provider: 'youtube', youtubeId: id, title: '', scope: 'model', lang: 'ja' })),
    links: { manufacturer: m.url, additional: m.urls || [], whereToBuy: [] },
    howToFish: { pt: '' }, discontinued: !!m.discontinued,
    addedAt: velho?.addedAt || hoje(),
    addedTs: velho?.addedTs || new Date().toISOString(), // data e hora do cadastro (ordem de "Atualizações")
    source: { reader: 'novos/' + m.fab, url: m.url, fetchedAt: hoje(), reviewedAt: velho?.source?.reviewedAt || null },
  };
  gravarJson(arq, novo);
  console.log(`✓ ${m.fab}/${m.slug}: ${novo.sizes.length} pesos, ${colors.length} cores (${colors.filter(c => c.image).length} fotos), galeria ${galeria.length}`);
}
