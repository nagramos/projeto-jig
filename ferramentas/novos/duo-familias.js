// DUO: define a série (família) de cada modelo pelo nome do produto: Drag Metal (6) e Metal Garage (3); Beach Walker Flipper e Tetra Works Tetrajig ficam em "Outros modelos".
// Rodar: node ferramentas/novos/duo-familias.js
import fs from 'node:fs';
import path from 'node:path';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';
const pasta = path.join(DATA, 'jigs/duo');
for (const f of fs.readdirSync(pasta)) {
  const a = path.join(pasta, f); const j = lerJson(a);
  const s = j.slug.startsWith('drag-metal') ? 'Drag Metal' : j.slug.startsWith('metal-garage') ? 'Metal Garage' : null;
  if (j.series !== s) { j.series = s; gravarJson(a, j); }
}
console.log('ok');
