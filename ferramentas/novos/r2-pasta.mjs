// Envia ao R2 (fotos.jigpedia.com) todas as fotos .webp de uma pasta, mantendo o caminho relativo como chave.
// Uso: NODE_USE_ENV_PROXY=1 node ferramentas/novos/r2-pasta.mjs PASTA PREFIXO
//   ex.: ... r2-pasta.mjs /tmp/fotos jigs/blueblue  ->  PASTA/tracy/01.webp vira jigs/blueblue/tracy/01.webp
import fs from 'node:fs';
import path from 'node:path';
import { enviarR2 } from '../lib/r2.js';
const [pasta, prefixo] = process.argv.slice(2);
if (!pasta || !prefixo) { console.log('Uso: node ferramentas/novos/r2-pasta.mjs PASTA PREFIXO'); process.exit(1); }
const todos = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? todos(path.join(d, e.name)) : [path.join(d, e.name)]);
let n = 0;
for (const f of todos(pasta).filter(f => f.endsWith('.webp')).sort()) {
  await enviarR2(`${prefixo}/${path.relative(pasta, f).split(path.sep).join('/')}`, fs.readFileSync(f)); n++;
}
console.log(`${n} fotos no R2 em ${prefixo}/`);
