// Shimano: põe no catálogo as fotos de cor salvas à mão pelo dono (o servidor de fotos recusa download automático).
// Aceita JPG, PNG, WEBP e AVIF (o Chrome salva AVIF). Duas formas de identificar a cor:
//  A) arquivos soltos na pasta com o nome SKU_xxx.jpg (nome do código da foto, conforme Shimano_fotos_pendentes.md);
//  B) uma SUBPASTA por modelo, nomeada 1, 2, 3... (a numeração do arquivo Shimano_fotos_pendentes.md), com as fotos salvas na MESMA ORDEM das cores
//     da página (o Chrome nomeia todas "cq5dam.web.962.962.avif", "...(1).avif" etc.; vale a ordem de salvamento).
// Rodar:  node ferramentas/novos/shimano-fotos.js /pasta --conferir     (gera conferencia.png com cada foto e o nome da cor; não grava nada)
//         node ferramentas/novos/shimano-fotos.js /pasta                 (grava)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { DATA, PUBLIC, lerJson, gravarJson } from '../lib/comum.js';

const pasta = process.argv[2], CONFERIR = process.argv.includes('--conferir');
if (!pasta || !fs.existsSync(pasta)) { console.log('Uso: node ferramentas/novos/shimano-fotos.js <pasta> [--conferir]'); process.exit(1); }
const EXT = /\.(jpe?g|png|webp|avif)$/i;
const dirJigs = path.join(DATA, 'jigs', 'shimano');
const modelos = fs.readdirSync(dirJigs).map(f => ({ f, j: lerJson(path.join(dirJigs, f)) })).filter(({ j }) => j.colors.some(c => !c.image && c.sourceImage)).sort((a, b) => a.j.slug.localeCompare(b.j.slug));
const soltas = Object.fromEntries(fs.readdirSync(pasta).filter(f => EXT.test(f)).map(f => [f.toLowerCase().replace(/\.(jpe?g|png|webp|avif)$/, '').replace(/ ?\(\d+\)$/, ''), path.join(pasta, f)]));
const ordenadas = dir => fs.readdirSync(dir).filter(f => EXT.test(f)).map(f => ({ f, t: fs.statSync(path.join(dir, f)).mtimeMs })).sort((a, b) => a.t - b.t || a.f.localeCompare(b.f, undefined, { numeric: true })).map(x => path.join(dir, x.f));

const plano = []; // { modelo, cor, arquivo }
modelos.forEach(({ f, j }, i) => {
  const faltam = j.colors.filter(c => !c.image && c.sourceImage);
  const sub = path.join(pasta, String(i + 1));
  if (fs.existsSync(sub) && fs.statSync(sub).isDirectory()) {
    const arqs = ordenadas(sub);
    if (arqs.length !== faltam.length) { console.log(`! pasta ${i + 1} (${j.slug}): ${arqs.length} fotos para ${faltam.length} cores; confira. Pulado.`); return; }
    faltam.forEach((c, k) => plano.push({ f, j, c, arq: arqs[k] }));
  } else for (const c of faltam) { const sku = (c.sourceImage.match(/(SKU_[A-Za-z0-9]+)\.jpg/) || [])[1]; const arq = sku && soltas[sku.toLowerCase()]; if (arq) plano.push({ f, j, c, arq }); }
});
console.log(`${plano.length} fotos casadas com cores (de ${modelos.reduce((n, { j }) => n + j.colors.filter(c => !c.image && c.sourceImage).length, 0)} pendentes).`);

if (CONFERIR) {
  const T = 190, cols = 6, tiles = [];
  for (const [i, p] of plano.entries()) {
    const img = await sharp(p.arq).resize(T, T, { fit: 'contain', background: '#fff' }).flatten({ background: '#fff' }).png().toBuffer();
    const rot = `${p.j.slug.slice(0, 24)} ${p.c.code} ${p.c.name}`.replace(/[^\x20-\x7e]/g, '?').replace(/&/g, '&amp;').slice(0, 34);
    const leg = Buffer.from(`<svg width="${T}" height="26" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#0e1f40"/><text x="4" y="17" font-size="11" fill="#fff" font-family="sans-serif">${rot}</text></svg>`);
    tiles.push({ input: await sharp({ create: { width: T, height: T + 26, channels: 3, background: '#fff' } }).composite([{ input: img, top: 0, left: 0 }, { input: leg, top: T, left: 0 }]).png().toBuffer(), left: (i % cols) * (T + 6), top: Math.floor(i / cols) * (T + 32) });
  }
  const linhas = Math.ceil(plano.length / cols);
  await sharp({ create: { width: cols * (T + 6), height: linhas * (T + 32), channels: 3, background: '#e8ecf0' } }).composite(tiles).png().toFile(path.join(pasta, 'conferencia.png'));
  console.log('conferencia.png gerada (nada foi gravado).'); process.exit(0);
}
const porArquivo = new Map();
for (const p of plano) {
  const nome = p.c.code.padStart(3, '0') + '.webp';
  const dest = path.join(PUBLIC, 'images/jigs/shimano', p.j.slug, nome);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  await sharp(p.arq).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).flatten({ background: '#fff' }).webp({ quality: 82 }).toFile(dest);
  p.c.image = `/images/jigs/shimano/${p.j.slug}/${nome}`; porArquivo.set(p.f, p.j);
}
for (const [f, j] of porArquivo) { j.images = { ...j.images, main: j.images?.main || j.colors.find(c => c.image)?.image || null }; gravarJson(path.join(dirJigs, f), j); }
console.log(`ok: ${plano.length} fotos ligadas em ${porArquivo.size} modelos.`);
