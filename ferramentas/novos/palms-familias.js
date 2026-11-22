// Palms: define a série (família) de cada modelo pelo nome do produto, para a página da marca mostrar "Jigs PALMS por família".
// Rodar: node ferramentas/novos/palms-familias.js   (DRY=1 só mostra)
// Os nomes são agrupamentos da Jigpedia pelo nome dos produtos (confirmar com o texto editorial); RAYZAA fica em "Outros modelos".
import fs from 'node:fs';
import path from 'node:path';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';
const REGRAS = [
  ['Slow Blatt Cast', /^slow-blatt-cast/],
  ['Slow Blatt', /^slow-blatt-/],
  ['Jigaro', /^jigaro/],
  ['The Dax', /^(the-dax|dax-swim)/],
  ['The Smelt', /^(the-smelt|smelt-tg)/],
  ['Giopick', /^giopick/],
  ['Hexer', /^hexer-/],
  ['BitArts', /^bitarts-/],
];
const pasta = path.join(DATA, 'jigs/palms'); const cont = {};
for (const f of fs.readdirSync(pasta)) {
  const a = path.join(pasta, f); const j = lerJson(a);
  const s = REGRAS.find(([, re]) => re.test(j.slug))?.[0] || null;
  cont[s || '(outros)'] = (cont[s || '(outros)'] || 0) + 1;
  if (!process.env.DRY && j.series !== s) { j.series = s; gravarJson(a, j); }
}
console.log(cont);
