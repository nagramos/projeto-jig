// Real Fisher: fotos oficiais melhores do Ebi Jig e do Ebi Raba (uma foto recortada por cor, em vez da tabela de cores inteira).
// Fonte: https://real-fisher.com/lure.html
import path from 'node:path';
import sharp from 'sharp';
import { DATA, PUBLIC, lerJson, gravarJson, baixar, pausa } from '../lib/comum.js';
const B = 'https://real-fisher.com/lure/';
const jogos = {
  'ebi-jig': ['image19.jpg', 'image201.jpg', 'image211.jpg', 'image221.jpg', 'image251.jpg', 'image26.jpg', 'image27.jpg', 'image28.jpg'],
  'ebi-raba': ['IMG_1277 (1).JPG', 'IMG_1278 (1).JPG', 'IMG_1279 (1).JPG', 'IMG_1274 (1).JPG', 'IMG_1275 (1).JPG', 'IMG_1276 (1).JPG', 'image5.jpg', 'image23.jpg', 'image31.jpg', 'image51.jpg', 'image62.jpg', 'image82.jpg'],
};
for (const [slug, fotos] of Object.entries(jogos)) {
  const arq = path.join(DATA, 'jigs/real-fisher', slug + '.json');
  const j = lerJson(arq);
  if (j.colors.length !== fotos.length) throw new Error(slug + ': número de cores diferente do de fotos');
  const pasta = path.join(PUBLIC, 'images/jigs/real-fisher', slug);
  for (const [i, c] of j.colors.entries()) {
    const url = B + encodeURIComponent(fotos[i]);
    const nome = String(i + 1).padStart(3, '0') + '.webp';
    const buf = await baixar(url, { binario: true });
    await sharp(buf).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 85 }).toFile(path.join(pasta, nome));
    c.sourceImage = url; c.image = `/images/jigs/real-fisher/${slug}/${nome}`;
    await pausa(150);
  }
  j.images.main = j.colors[0].image;
  gravarJson(arq, j);
  console.log(slug, 'ok', j.colors.length);
}
