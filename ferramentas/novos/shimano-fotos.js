// Shimano: põe no catálogo as fotos de cor baixadas pelo navegador do dono (SKU_*.jpg, do script console-fotos-shimano-faltantes.js).
// Cada cor sem foto e com sourceImage (…/SKU_xxx.jpg/…) procura SKU_xxx.jpg na pasta, converte para WebP (800 px) e liga a foto à cor.
// Rodar:  node ferramentas/novos/shimano-fotos.js /pasta/com/as/fotos
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { DATA, PUBLIC, lerJson, gravarJson } from '../lib/comum.js';

const pasta = process.argv[2];
if (!pasta || !fs.existsSync(pasta)) { console.log('Uso: node ferramentas/novos/shimano-fotos.js <pasta com as SKU_*.jpg>'); process.exit(1); }
const arquivos = Object.fromEntries(fs.readdirSync(pasta).map(f => [f.toLowerCase().replace(/ \(\d+\)/, ''), path.join(pasta, f)]));
const dirJigs = path.join(DATA, 'jigs', 'shimano');
let ok = 0, falta = 0;
for (const f of fs.readdirSync(dirJigs)) {
  const j = lerJson(path.join(dirJigs, f)); let mudou = false;
  for (const c of j.colors) {
    if (c.image || !c.sourceImage) continue;
    const sku = (c.sourceImage.match(/(SKU_[A-Za-z0-9]+)\.jpg/) || [])[1];
    const src = sku && arquivos[sku.toLowerCase() + '.jpg'];
    if (!src) { falta++; console.log('sem arquivo:', j.slug, c.code, sku); continue; }
    const nome = c.code.padStart(3, '0') + '.webp';
    const dest = path.join(PUBLIC, 'images/jigs/shimano', j.slug, nome);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    await sharp(src).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(dest);
    c.image = `/images/jigs/shimano/${j.slug}/${nome}`; mudou = true; ok++;
  }
  if (mudou) { j.images = { ...j.images, main: j.images?.main || j.colors.find(c => c.image)?.image || null }; gravarJson(path.join(dirJigs, f), j); }
}
console.log(`ok: ${ok} fotos ligadas; sem arquivo: ${falta}`);
