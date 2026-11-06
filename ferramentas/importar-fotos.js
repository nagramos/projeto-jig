// Importa fotos de cores que você salvou pelo navegador (quando o site do fabricante não
// deixa baixar as fotos por script, como a Shimano).
//   npm run importar:fotos -- shimano "C:\Users\voce\Downloads\fotos-shimano"
// Para cada cor, procura na pasta um arquivo cujo nome contenha o código da foto original
// (ex.: "SKU_5VJWA28U00" em colors[].sourceImage) ou chamado "MODELO-COM-HIFENS_<código>.jpg". Converte para WebP 800 px e grava em
// public/images/jigs/<fabricante>/<modelo>/NNN.webp, preenchendo colors[].image.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { DATA, PUBLIC, lerJson, gravarJson } from './lib/comum.js';

const [FAB, pastaFotos] = process.argv.slice(2);
if (!FAB || !pastaFotos || !fs.existsSync(pastaFotos)) {
  console.log('Uso: npm run importar:fotos -- <fabricante> <pasta-com-as-fotos>');
  process.exit(1);
}
const arquivos = fs.readdirSync(pastaFotos).filter(f => /\.(jpe?g|png|webp)$/i.test(f));
// código da foto: "SKU_5VJWA28U00" na Shimano; senão, o nome do arquivo original sem extensão
const codigoDe = url => {
  const u = decodeURIComponent(url || '');
  return (u.match(/SKU_[A-Z0-9]+/i) || [])[0] || path.basename(u.split('/jcr:content')[0]).replace(/\.\w+$/, '');
};

let total = 0, achadas = 0;
const faltando = [];
for (const arq of fs.readdirSync(path.join(DATA, 'jigs', FAB)).filter(f => f.endsWith('.json'))) {
  const caminho = path.join(DATA, 'jigs', FAB, arq);
  const jig = lerJson(caminho);
  let mudou = false;
  for (const [i, c] of jig.colors.entries()) {
    total++;
    if (c.image) { achadas++; continue; }
    // 1º pelo código da foto original (SKU_...); 2º pelo nome "MODELO-COM-HIFENS_<código da cor>.jpg"
    const cod = c.sourceImage ? codigoDe(c.sourceImage) : null;
    const porModelo = `${jig.name.toUpperCase().replace(/[^A-Z0-9]+/g, '-').replace(/^-|-$/g, '')}_${c.code}`.toUpperCase();
    const foto = (cod && arquivos.find(f => f.toUpperCase().includes(cod.toUpperCase())))
      || arquivos.find(f => f.toUpperCase().replace(/\.\w+$/, '') === porModelo);
    if (!foto) { faltando.push(`${jig.slug} #${c.code} ${c.nameJa}`); continue; }
    const nome = `${String(i + 1).padStart(3, '0')}.webp`;
    const destino = path.join(PUBLIC, 'images/jigs', FAB, jig.slug, nome);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    await sharp(path.join(pastaFotos, foto)).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(destino);
    c.image = `/images/jigs/${FAB}/${jig.slug}/${nome}`;
    achadas++; mudou = true;
  }
  if (mudou) {
    jig.images = { ...jig.images, main: jig.images?.main || jig.colors.find(c => c.image)?.image || null };
    gravarJson(caminho, jig);
  }
}
console.log(`${achadas} de ${total} cores com foto.`);
if (faltando.length) console.log(`Faltam ${faltando.length}:\n  ` + faltando.slice(0, 30).join('\n  ') + (faltando.length > 30 ? '\n  …' : ''));
