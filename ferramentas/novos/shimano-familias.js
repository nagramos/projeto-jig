// Shimano: define a série (família) de cada modelo pelo nome do produto, para a página da marca mostrar "Jigs Shimano por família".
// Rodar: node ferramentas/novos/shimano-familias.js   (DRY=1 só mostra)
// Os nomes são agrupamentos da Jigpedia pelo nome dos produtos (confirmar com o texto editorial); modelos sem grupo ficam em "Outros modelos".
import fs from 'node:fs';
import path from 'node:path';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';
const REGRAS = [
  ['Ocea Stinger Butterfly', /^ocea-stinger-butterfly/],
  ['Ocea Sixride / Sixside', /^ocea-six(ride|side)/],
  ['Ocea Tungman', /^ocea-tungman/],
  ['Ocea SL Sardine', /^ocea-sl-sardine/],
  ['Ocea EJ', /^ocea-ej-/],
  ['Ocea Fall', /^ocea-(fall-shot|fallshot-blade|wing-fall)/],
  ['Ocea Long Waver', /^(ocea-)?long-waver/],
  ['Coltsniper', /^coltsniper-/],
  ['Soare', /^soare-/],
  ['Spin Beam', /^spin-beam-/],
];
const pasta = path.join(DATA, 'jigs/shimano'); const cont = {};
for (const f of fs.readdirSync(pasta)) {
  const a = path.join(pasta, f); const j = lerJson(a);
  const s = REGRAS.find(([, re]) => re.test(j.slug))?.[0] || null;
  cont[s || '(outros)'] = (cont[s || '(outros)'] || 0) + 1;
  if (!process.env.DRY && j.series !== s) { j.series = s; gravarJson(a, j); }
}
console.log(cont);
