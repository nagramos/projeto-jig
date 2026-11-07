// Xpeed Full Boost (Cross Two): a cartela do site traz as 12 cores numa imagem só (3 colunas × 4 linhas).
// Corta cada cor e liga à sua ficha; a cartela inteira sai da galeria.
// Uso: node ferramentas/novos/corrigir-xpeed-full-boost.js <cartela.jpg>   (cartela = .../img/common/full_boost_04.jpg do site x2jp.co.jp)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
const arq = process.argv[2];
const dir = 'public/images/jigs/cross-two/xpeed-full-boost';
const j = 'data/jigs/cross-two/xpeed-full-boost.json';
const d = JSON.parse(fs.readFileSync(j, 'utf8'));
const m = await sharp(arq).metadata(); const w = Math.floor(m.width / 3), h = Math.floor(m.height / 4);
for (const [i, c] of d.colors.entries()) {
  const nome = String(c.code).padStart(3, '0') + '.webp';
  await sharp(arq).extract({ left: (i % 3) * w, top: Math.floor(i / 3) * h, width: w, height: h }).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(dir, nome));
  c.image = `/images/jigs/cross-two/xpeed-full-boost/${nome}`;
  c.sourceImage = 'https://x2jp.co.jp/user_data/packages/JAMtpl/img/common/full_boost_04.jpg';
}
fs.rmSync(path.join(dir, 'g01.webp'), { force: true });
d.images = { main: d.colors[0].image, gallery: ['/images/jigs/cross-two/xpeed-full-boost/g02.webp'] };
fs.writeFileSync(j, JSON.stringify(d, null, 2) + '\n');
console.log('✓', d.colors.length, 'cores com foto');
