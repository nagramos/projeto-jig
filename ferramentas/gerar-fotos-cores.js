// Gera as fotos dos quadros do dicionário de cores (/aprenda/cores/): para cada termo de data/cores-termos.json,
// recorta a margem branca das 3 fotos escolhidas e salva em public/images/cores/<termo>-<n>.webp.
// Só corta a borda; não altera cor nem pixels do jig. Uso: node ferramentas/gerar-fotos-cores.js
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const { termos } = JSON.parse(fs.readFileSync(path.join(raiz, 'data/cores-termos.json'), 'utf8'));
const jigs = new Map();
for (const fab of fs.readdirSync(path.join(raiz, 'data/jigs'))) {
  for (const arq of fs.readdirSync(path.join(raiz, 'data/jigs', fab))) {
    if (!arq.endsWith('.json')) continue;
    const j = JSON.parse(fs.readFileSync(path.join(raiz, 'data/jigs', fab, arq), 'utf8'));
    jigs.set(`${j.manufacturer}/${j.slug}`, j);
  }
}
const destino = path.join(raiz, 'public/images/cores');
fs.mkdirSync(destino, { recursive: true });
let feitas = 0;
for (const t of termos) {
  for (const [i, id] of t.fotos.entries()) {
    const [chave, codigo] = id.split('#');
    const j = jigs.get(chave);
    const cores = [...(j?.colors || []), ...(j?.versions || []).flatMap(v => v.colors || [])];
    const cor = cores.find(c => String(c.code) === codigo);
    if (!cor?.image) { console.warn(`sem foto: ${t.slug} ${id}`); continue; }
    await sharp(/^https?:/.test(cor.image) ? Buffer.from(await (await fetch(cor.image)).arrayBuffer()) : path.join(raiz, 'public', cor.image)) // foto no R2 ou no site
      .flatten({ background: '#ffffff' })
      .trim({ background: '#ffffff', threshold: 20 })
      .extend({ top: 6, bottom: 6, left: 6, right: 6, background: '#ffffff' })
      .resize({ width: 480, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(path.join(destino, `${t.slug}-${i + 1}.webp`));
    feitas++;
  }
}
console.log(`${feitas} fotos em public/images/cores/`);
