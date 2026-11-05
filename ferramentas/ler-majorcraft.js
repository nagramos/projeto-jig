// Completa os jigs da Major Craft lendo o site oficial.
//   npm run ler:majorcraft                 -> todos os modelos da Major Craft
//   npm run ler:majorcraft -- jigpara-short -> só um modelo
//
// Para cada modelo: baixa a página, extrai cores/pesos/medidas/vídeos,
// baixa as fotos de cada cor, converte para WebP (800 px) e grava em
// public/images/jigs/major-craft/<modelo>/. Os dados ficam marcados como
// "extraídos automaticamente" até você conferir (reviewedAt).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { DATA, PUBLIC, lerJson, gravarJson, hoje, baixar, pausa } from './lib/comum.js';
import { lerPagina } from './leitores/majorcraft.js';

const FAB = 'major-craft';
const pasta = path.join(DATA, 'jigs', FAB);
const filtro = process.argv.slice(2);
const arquivos = fs.readdirSync(pasta).filter(f => f.endsWith('.json'))
  .filter(f => !filtro.length || filtro.includes(f.replace('.json', '')));

async function salvarImagem(url, destino) {
  if (fs.existsSync(destino)) return true;
  const buf = await baixar(url, { binario: true });
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  await sharp(buf).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(destino);
  return true;
}

let ok = 0, falhas = 0;
for (const arq of arquivos) {
  const caminho = path.join(pasta, arq);
  const jig = lerJson(caminho);
  const url = jig.links?.manufacturer;
  if (!url || !url.includes('majorcraft.co.jp')) { console.log('— sem link Major Craft:', jig.name); continue; }
  try {
    const html = await baixar(url);
    const d = lerPagina(html);
    if (!d.colors.length && !d.sizes.length) throw new Error('nada encontrado na página');

    const pastaImg = path.join(PUBLIC, 'images/jigs', FAB, jig.slug);
    let baixadas = 0;
    for (const c of d.colors) {
      if (!c.sourceImage) continue;
      const nome = c.code.padStart(3, '0') + '.webp';
      try {
        await salvarImagem(c.sourceImage, path.join(pastaImg, nome));
        c.image = `/images/jigs/${FAB}/${jig.slug}/${nome}`;
        baixadas++;
      } catch (e) { console.log(`   ! imagem da cor ${c.code}: ${e.message}`); }
      await pausa(150);
    }

    // mantém nomes de cor que você já revisou
    const revisadas = Object.fromEntries((jig.colors || []).filter(c => c.nameReviewed).map(c => [c.code, c]));
    const colors = d.colors.map(c => revisadas[c.code] ? { ...c, name: revisadas[c.code].name, nameReviewed: true } : c);

    const novo = {
      ...jig,
      nameJa: d.nameJa || jig.nameJa,
      discontinued: d.discontinued,
      status: 'extracted',
      sizes: d.sizes.length ? d.sizes : jig.sizes,
      colors,
      features: d.features,
      description: { ja: d.description, pt: jig.description?.pt || '' },
      images: { main: colors.find(c => c.image)?.image || jig.images?.main || null, gallery: jig.images?.gallery || [] },
      videos: jig.videos?.length ? jig.videos : d.videos,
      links: { ...jig.links, janPdf: d.janPdf },
      addedAt: jig.status === 'basic' ? hoje() : jig.addedAt,
      source: { ...jig.source, reader: 'majorcraft', url, fetchedAt: hoje(), reviewedAt: jig.source?.reviewedAt || null },
    };
    gravarJson(caminho, novo);
    ok++;
    const pesos = novo.sizes.map(s => s.weightG);
    console.log(`✓ ${jig.name.padEnd(28)} ${d.nameJa || ''} | ${pesos.length ? pesos[0] + '–' + pesos.at(-1) + ' g' : 'sem pesos'} | ${colors.length} cores (${baixadas} fotos)${d.videos.length ? ' | ' + d.videos.length + ' vídeo(s)' : ''}`);
  } catch (e) {
    falhas++;
    console.log(`✗ ${jig.name}: ${e.message}`);
  }
  await pausa(800);
}
console.log(`\nConcluído: ${ok} modelos completos, ${falhas} falhas.`);
