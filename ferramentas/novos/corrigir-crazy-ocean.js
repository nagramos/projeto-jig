// Corrige as cores dos modelos da Crazy Ocean cuja tabela "LINEUP & SPEC" foi lida errado
// (cores juntadas em pares, fotos trocadas, banner e ícone do Instagram como cores).
// A página tem grupos de pesos ("… 25g・40g"); em cada grupo, linhas de fotos seguidas das linhas
// "#NN nome" na mesma ordem; depois a tabela de JAN diz quais cores existem em cada peso.
// A numeração recomeça em cada grupo, por isso a cor é identificada pelo nome.
// Uso: node ferramentas/novos/corrigir-crazy-ocean.js <pasta com co-<modelo>.html>
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { baixar } from '../lib/comum.js';
const PASTA = process.argv[2];
const MODELOS = ['s-glide', 'flash-metabo-tg', 'ocean-flash-tg', 'ocean-flash-semi-long'];

function linhas(h) {
  const i = h.indexOf('LINEUP');
  let s = h.slice(i, h.indexOf('関連商品', i) > 0 ? h.indexOf('関連商品', i) : i + 60000);
  s = s.replace(/<noscript>[\s\S]*?<\/noscript>|<img[^>]*>/g, '').replace(/<a href="([^"]+\.(?:png|jpe?g|webp))"[^>]*>/gi, '\n[IMG $1]\n');
  return s.replace(/<[^>]+>/g, '\n').replace(/&nbsp;/g, ' ').split('\n').map(l => l.trim().normalize('NFKC')).filter(Boolean);
}

for (const slug of MODELOS) {
  const L = linhas(fs.readFileSync(path.join(PASTA, `co-${slug}.html`), 'utf8'));
  const cores = new Map(); // nome -> { image, weightsG }
  const tamanhos = new Map();
  let fila = [], pesoAtual = null;
  for (const l of L) {
    let m;
    if ((m = l.match(/^\[IMG (\S+)\]$/))) { fila.push(m[1]); continue; }
    if ((m = l.match(/^#(\d+)\s+(.+)$/))) {
      const nome = m[2].trim();
      if (pesoAtual == null) { // bloco de fotos: a 1ª foto da fila é desta cor
        const img = fila.shift();
        const c = cores.get(nome) || { nome, image: img, weightsG: [] };
        if (!c.image) c.image = img;
        cores.set(nome, c);
      } else { // tabela de JAN: esta cor existe neste peso
        const c = cores.get(nome) || { nome, image: null, weightsG: [] };
        if (!c.weightsG.includes(pesoAtual)) c.weightsG.push(pesoAtual);
        cores.set(nome, c);
      }
      continue;
    }
    if ((m = l.match(/^(\d+(?:\.\d+)?)g$/))) { pesoAtual = +m[1]; if (!tamanhos.has(pesoAtual)) tamanhos.set(pesoAtual, { weightG: pesoAtual, lengthMm: null, widthMm: null, priceJpy: null }); continue; }
    if ((m = l.match(/^([\d,]+)円$/)) && pesoAtual != null) { tamanhos.get(pesoAtual).priceJpy ??= +m[1].replace(/,/g, ''); continue; }
    if (/g・|g$/.test(l) && /[ァ-ンA-Za-z]/.test(l) && !/^#/.test(l)) { pesoAtual = null; fila = []; } // cabeçalho de novo grupo
  }
  const arq = `data/jigs/crazy-ocean/${slug}.json`;
  const j = JSON.parse(fs.readFileSync(arq, 'utf8'));
  const dir = `public/images/jigs/crazy-ocean/${slug}`;
  fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(dir)) if (/^\d+\.webp$/.test(f)) fs.unlinkSync(path.join(dir, f));
  const lista = [];
  for (const [i, c] of [...cores.values()].entries()) {
    const code = String(i + 1).padStart(2, '0');
    let image = null;
    if (c.image) {
      const buf = await baixar(c.image, { binario: true });
      await sharp(buf).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(dir, `0${code}.webp`));
      image = `/images/jigs/crazy-ocean/${slug}/0${code}.webp`;
    }
    const velho = j.colors.find(x => x.nameJa === c.nome && x.nameReviewed);
    lista.push({ code, nameJa: c.nome, name: velho ? velho.name : c.nome, nameReviewed: !!velho, tags: [], isNew: false,
      weightsG: c.weightsG.sort((a, b) => a - b), image, sourceImage: c.image, jan: [] });
  }
  j.colors = lista;
  if (tamanhos.size) j.sizes = [...tamanhos.values()].sort((a, b) => a.weightG - b.weightG).map(t => ({ ...(j.sizes.find(s => s.weightG === t.weightG) || {}), ...t, lengthMm: j.sizes.find(s => s.weightG === t.weightG)?.lengthMm ?? null }));
  j.images = { ...j.images, main: lista.find(c => c.image)?.image || j.images.main };
  fs.writeFileSync(arq, JSON.stringify(j, null, 2) + '\n');
  console.log('✓', slug, lista.length, 'cores', [...tamanhos.keys()].join('/'), 'g');
}
