// Completa os jigs de um fabricante lendo o site oficial.
//   npm run ler -- daiwa                   -> todos os modelos da Daiwa
//   npm run ler -- daiwa amber-jig tg-bait -> só esses modelos
//
// Cada fabricante tem o seu leitor em ferramentas/leitores/<fabricante>.js,
// que recebe o HTML da página e devolve pesos, medidas, cores, fotos e textos.
// Este script baixa a página, chama o leitor, baixa as fotos de cada cor
// (WebP, 800 px) para public/images/jigs/<fabricante>/<modelo>/ e grava o JSON.
// Os dados ficam marcados como "extracted" até você conferir.
//
// Opcional: LER_CACHE=<pasta> usa <pasta>/<modelo>.html em vez de baixar a página.
//           LER_SEM_FOTOS=1 não baixa as fotos (o endereço fica em colors[].sourceImage).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { createRequire } from 'node:module';
const { contarVersoesHtml } = createRequire(import.meta.url)('./lib/coletar-versoes.cjs');
import { DATA, PUBLIC, lerJson, gravarJson, hoje, baixar, pausa, decodificarHtml } from './lib/comum.js';

const [FAB, ...filtro] = process.argv.slice(2);
const leitores = fs.readdirSync(path.join(import.meta.dirname, 'leitores')).map(f => f.replace('.js', ''));
if (!FAB || !leitores.includes(FAB)) {
  console.log(`Uso: npm run ler -- <fabricante> [modelo ...]\nLeitores disponíveis: ${leitores.join(', ')}`);
  process.exit(1);
}
const { lerPagina } = await import(`./leitores/${FAB}.js`);
const pasta = path.join(DATA, 'jigs', FAB);
const arquivos = fs.readdirSync(pasta).filter(f => f.endsWith('.json'))
  .filter(f => !filtro.length || filtro.includes(f.replace('.json', '')));

async function salvarImagem(url, destino) {
  if (fs.existsSync(destino)) return;
  const buf = await baixar(url, { binario: true });
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  await sharp(buf).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(destino);
}

async function pagina(slug, url) {
  const cache = process.env.LER_CACHE && path.join(process.env.LER_CACHE, slug + '.html');
  if (cache && fs.existsSync(cache)) return decodificarHtml(fs.readFileSync(cache));
  const html = await baixar(url);
  if (cache) { fs.mkdirSync(path.dirname(cache), { recursive: true }); fs.writeFileSync(cache, html); }
  return html;
}

let ok = 0, falhas = 0;
for (const arq of arquivos) {
  const caminho = path.join(pasta, arq);
  const jig = lerJson(caminho);
  const url = jig.links?.manufacturer;
  if (!url) { console.log('— sem link do fabricante:', jig.name); continue; }
  // modelos com várias versões na mesma página são lidos versão por versão (senão as cores se misturam)
  if (jig.versions?.length) { console.log(`— ${jig.name}: tem versões; use  npm run ler:versoes -- ${FAB}/${jig.slug}`); continue; }
  try {
    const html = await pagina(jig.slug, url);
    const nVersoes = contarVersoesHtml(html, url);
    if (nVersoes > 1) {
      // não lê "achatado": as cores e medidas de cada versão ficariam misturadas
      console.log(`⚠ ${jig.name}: a página tem ${nVersoes} versões. Rode:  npm run ler:versoes -- ${FAB}/${jig.slug}`);
      continue;
    }
    const d = lerPagina(html, url, jig);
    for (const c of d.colors) if (c.sourceImage) c.sourceImage = new URL(c.sourceImage.replace(/&amp;/g, '&'), url).href.replace(/^http:/, 'https:');
    if (!d.colors.length && !d.sizes.length && !d.galeria?.length) throw new Error('nada encontrado na página');

    const pastaImg = path.join(PUBLIC, 'images/jigs', FAB, jig.slug);
    let baixadas = 0;
    for (const c of d.colors) {
      if (!c.sourceImage || process.env.LER_SEM_FOTOS) continue;
      const nome = c.code.padStart(3, '0') + '.webp';
      try {
        await salvarImagem(c.sourceImage, path.join(pastaImg, nome));
        c.image = `/images/jigs/${FAB}/${jig.slug}/${nome}`;
        baixadas++;
      } catch (e) { console.log(`   ! foto da cor ${c.code}: ${e.message}`); }
      await pausa(150);
    }

    // galeria: imagens do fabricante que mostram várias cores juntas (g01.webp, g02.webp...)
    const galeria = [];
    for (const [i, src] of (process.env.LER_SEM_FOTOS ? [] : d.galeria || []).entries()) {
      const nome = `g${String(i + 1).padStart(2, '0')}.webp`;
      try {
        await salvarImagem(new URL(src.replace(/&amp;/g, '&'), url).href, path.join(pastaImg, nome));
        galeria.push(`/images/jigs/${FAB}/${jig.slug}/${nome}`);
      } catch (e) { console.log(`   ! foto ${nome}: ${e.message}`); }
      await pausa(150);
    }

    // mantém os nomes de cor que você já revisou
    const revisadas = Object.fromEntries((jig.colors || []).filter(c => c.nameReviewed).map(c => [c.nameJa || c.code, c]));
    const colors = d.colors.map(c => {
      const r = revisadas[c.nameJa] || revisadas[c.code];
      return r ? { ...c, name: r.name, nameReviewed: true } : c;
    });

    const novo = {
      ...jig,
      nameJa: d.nameJa || jig.nameJa,
      discontinued: d.discontinued,
      status: jig.status === 'reviewed' ? 'reviewed' : 'extracted',
      sizes: d.sizes.length ? d.sizes : jig.sizes,
      colors,
      features: d.features,
      description: { ja: d.description, pt: jig.description?.pt || '' },
      images: { main: colors.find(c => c.image)?.image || galeria[0] || jig.images?.main || null, gallery: galeria.length ? galeria : jig.images?.gallery || [] },
      videos: jig.videos?.length ? jig.videos : d.videos,
      links: { ...jig.links, ...(d.janPdf ? { janPdf: d.janPdf } : {}) },
      addedAt: jig.status === 'basic' ? hoje() : jig.addedAt,
      source: { ...jig.source, reader: FAB, url, fetchedAt: hoje(), reviewedAt: jig.source?.reviewedAt || null },
    };
    gravarJson(caminho, novo);
    ok++;
    const pesos = novo.sizes.map(s => s.weightG);
    const medidas = novo.sizes.filter(s => s.lengthMm).length;
    console.log(`✓ ${jig.name.padEnd(30)} | ${pesos.length ? pesos[0] + '–' + pesos.at(-1) + ' g' : 'sem pesos'} (${medidas}/${pesos.length} c/ medida) | ${colors.length} cores, ${baixadas} fotos${d.videos.length ? ' | ' + d.videos.length + ' vídeo(s)' : ''}`);
  } catch (e) {
    falhas++;
    console.log(`✗ ${jig.name}: ${e.message}`);
  }
  if (!process.env.LER_CACHE) await pausa(800);
}
console.log(`\nConcluído: ${ok} modelos completos, ${falhas} falhas.`);
