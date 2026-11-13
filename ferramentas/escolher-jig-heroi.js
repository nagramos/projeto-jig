// Escolhe, para cada marca, o jig cuja foto principal é a mais "limpa" (fundo claro e uniforme) para o cartão "Marca em foco" da home.
// Resultado: data/home-marcas.json { "<id da marca>": "<slug do jig>" }. Só entram marcas com 3 ou mais jigs com foto.
//   node ferramentas/escolher-jig-heroi.js        (rode depois de importar marcas novas; leva alguns segundos)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { DATA, PUBLIC, lerJson, gravarJson } from './lib/comum.js';

// nota: fundo claro e liso no contorno da imagem + o jig ocupando bem o quadro
async function limpeza(arquivo) {
  const { data, info } = await sharp(arquivo).resize(48, 48, { fit: 'inside' }).removeAlpha().grayscale().raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height, borda = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (x < 3 || y < 3 || x >= w - 3 || y >= h - 3) borda.push(data[y * w + x]);
  const med = borda.reduce((a, b) => a + b, 0) / borda.length;
  const dp = Math.sqrt(borda.reduce((a, b) => a + (b - med) ** 2, 0) / borda.length);
  // quanto da imagem é "objeto" (pixels bem diferentes do fundo): o jig deve ocupar bem o quadro
  let obj = 0; for (const v of data) if (Math.abs(v - med) > 40) obj++;
  const frac = obj / data.length;
  return Math.max(0, med / 255 - dp / 90) + Math.min(frac, 0.3) * 0.4;
}

const saida = {};
for (const fab of fs.readdirSync(path.join(DATA, 'manufacturers')).map(f => f.replace(/\.json$/, ''))) {
  const pasta = path.join(DATA, 'jigs', fab); if (!fs.existsSync(pasta)) continue;
  const jigs = fs.readdirSync(pasta).map(f => lerJson(path.join(pasta, f))).filter(j => j.images?.main);
  if (jigs.length < 3) continue;
  let melhor = null;
  for (const j of jigs) {
    const arq = path.join(PUBLIC, j.images.main); if (!fs.existsSync(arq)) continue;
    const nota = (await limpeza(arq)) + Math.min(j.colors?.length || 0, 10) * 0.004; // empate: mais cores
    if (!melhor || nota > melhor.nota) melhor = { slug: j.slug, nota };
  }
  if (melhor && melhor.nota > 0.5) saida[fab] = melhor.slug;
}
gravarJson(path.join(DATA, 'home-marcas.json'), saida);
console.log(`home-marcas.json: ${Object.keys(saida).length} marcas`);
