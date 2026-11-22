// Little Jack: define a série (família) de cada modelo pelo nome do produto (Metal Adict, Micro Adict, MoreKeen); EXALIS-01 e Segrock ficam em "Outros modelos".
// Rodar: node ferramentas/novos/little-jack-familias.js
import fs from 'node:fs';
import path from 'node:path';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';
const pasta = path.join(DATA, 'jigs/little-jack');
for (const f of fs.readdirSync(pasta)) {
  const a = path.join(pasta, f); const j = lerJson(a);
  const s = j.slug.startsWith('metal-adict') ? 'Metal Adict' : j.slug.startsWith('micro-adict') ? 'Micro Adict' : j.slug.startsWith('morekeen') ? 'MoreKeen' : null;
  if (j.series !== s) { j.series = s; gravarJson(a, j); }
}
console.log('ok');
