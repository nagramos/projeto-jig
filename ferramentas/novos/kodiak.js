// P-Line Kodiak Jig (a página mostra verificação anti-bot ao importador): dados e fotos enviados pelo dono do catálogo
// (captura da página: pesos 9, 11 e 14 oz; 4 cores). Os tamanhos passam de 60 g: incluído por pedido do dono.
// Uso: node ferramentas/novos/kodiak.js <pasta com 22.webp 24.webp 25.webp 26.webp>
import path from 'node:path';
import fs from 'node:fs';
import sharp from 'sharp';
import { gravarModelo } from './montar.js';
import { DATA, PUBLIC, lerJson, gravarJson } from '../lib/comum.js';

const dir = process.argv[2];
const g = oz => Math.round(oz * 28.349523125 * 100) / 100;
const url = 'https://p-line.com/product/kodiak-jig/';
const cores = [['Pearl White', '22.webp'], ['Pink Chrome', '24.webp'], ['Chrome Blue Pink', '25.webp'], ['Chartreuse Blue Chrome', '26.webp']];
await gravarModelo({ fab: 'p-line', slug: 'kodiak-jig', name: 'Kodiak Jig', nameJa: null, url, urls: [url], sizes: [9, 11, 14].map(o => ({ weightG: g(o) })), colors: cores.map(([n], i) => ({ code: String(i + 1).padStart(2, '0'), name: n, nameJa: null })), galeria: [], description: '', features: [] });
const a = path.join(DATA, 'jigs', 'p-line', 'kodiak-jig.json'); const j = lerJson(a);
const pasta = path.join(PUBLIC, 'images/jigs/p-line/kodiak-jig'); fs.mkdirSync(pasta, { recursive: true });

for (const [i, [n, arq]] of cores.entries()) {
  const nome = String(i + 1).padStart(3, '0') + '.webp';
  const buf = await sharp(path.join(dir, arq)).trim({ background: '#ffffff', threshold: 12 }).toBuffer();
  await sharp(buf).resize({ width: 800, height: 800, fit: 'inside' }).extend({ top: 20, bottom: 20, left: 20, right: 20, background: '#ffffff' }).webp({ quality: 82 }).toFile(path.join(pasta, nome));
  j.colors[i].image = `/images/jigs/p-line/kodiak-jig/${nome}`;
}
j.images = { main: j.colors[0].image, gallery: [j.colors[0].image] };
j.description = { ja: '', en: '', pt: 'Kodiak Jig: 9, 11 e 14 oz (255, 312 e 397 g), em 4 cores. Os tamanhos passam de 60 g: incluído por pedido do dono do catálogo. A página da P-Line mostra uma verificação anti-bot ao importador, então os dados e as fotos vieram de uma captura da página feita pelo dono.' };
j.discontinued = false; gravarJson(a, j);
