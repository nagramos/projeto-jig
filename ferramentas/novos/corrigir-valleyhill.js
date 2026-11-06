// Corrige as fotos das cores da Valleyhill (Blue Beak, Blue Beak TG e Blue Lancer).
// O leitor antigo pegou um ícone genérico do site ("lure-color.png") como foto de uma cor,
// incluiu um banner como cor ("LOVE BLUE") e deixou lixo de HTML num nome.
// Aqui cada cor recebe a imagem que vem logo antes do seu "#NN nome" na página.
// Uso: node ferramentas/novos/corrigir-valleyhill.js <pasta com vh-<modelo>.html>
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { baixar } from '../lib/comum.js';
const PASTA = process.argv[2];
const PESOS = { 'blue-beak': [30, 40], 'blue-beak-tg': [30, 40, 60], bluelancer: [300, 400] };
for (const [slug, pesos] of Object.entries(PESOS)) {
  const h = fs.readFileSync(path.join(PASTA, `vh-${slug}.html`), 'utf8');
  const itens = [...h.matchAll(/<img src="([^"]+)"[^>]*>\s*<\/a>\s*<p>\s*#?(\d+)\s*(?:<br\s*\/?>)?\s*([^<]+)<\/p>/g)]
    .map(m => ({ src: m[1], code: String(+m[2]), nome: m[3].trim() }));
  const arq = `data/jigs/valleyhill/${slug}.json`;
  const j = JSON.parse(fs.readFileSync(arq, 'utf8'));
  const dir = `public/images/jigs/valleyhill/${slug}`;
  const cores = [];
  for (const it of itens) {
    const velho = j.colors.find(c => c.code === it.code) || {};
    const nome = it.code.padStart(3, '0') + '.webp';
    const buf = await baixar(it.src, { binario: true });
    await sharp(buf).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(dir, nome));
    cores.push({ ...velho, code: it.code, nameJa: it.nome, name: velho.nameReviewed ? velho.name : (velho.name && !/<div/.test(velho.name) ? velho.name : it.nome),
      weightsG: pesos, image: `/images/jigs/valleyhill/${slug}/${nome}`, sourceImage: it.src });
  }
  for (const f of fs.readdirSync(dir)) if (!cores.some(c => c.image.endsWith('/' + f)) && /^\d+\.webp$/.test(f)) fs.unlinkSync(path.join(dir, f));
  j.colors = cores;
  j.sizes = pesos.map(w => j.sizes.find(s => s.weightG === w) || { weightG: w, lengthMm: null, widthMm: null, priceJpy: null });
  j.images = { ...j.images, main: cores[0].image };
  fs.writeFileSync(arq, JSON.stringify(j, null, 2) + '\n');
  console.log('✓', slug, cores.length, 'cores', pesos.join('/'), 'g');
}
