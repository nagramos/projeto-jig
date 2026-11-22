// Daiwa: define a série (família) de cada modelo pelo nome do produto, para a página da marca mostrar "Jigs DAIWA por família".
// Rodar: node ferramentas/novos/daiwa-familias.js   (DRY=1 só mostra)
// Os nomes são agrupamentos da Jigpedia pelo nome dos produtos (confirmar com o texto editorial); modelos sem grupo ficam em "Outros modelos".
import fs from 'node:fs';
import path from 'node:path';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';
const REGRAS = [
  ['Saltiga Chopper', /^saltiga-(73|bull|jive|swim)-chopper/],
  ['Saltiga FK Jig', /^saltiga-fk-jig/],
  ['Saltiga', /^saltiga-/],
  ['Kyohga Jig', /^kyohga-jig/],
  ['TG Bait', /^tg-bait/],
  ['Samurai Jig R', /^samurai-jig-r/],
  ['Samurai', /^samurai-/],
  ['Hirametal', /^hirametal-/],
  ['Moazan', /^moazan-/],
  ['Kohga', /^kohga-/],
  ['Zakana', /^(zakana|ko-zakana)|zakana/],
  ['AIVE', /^aive-/],
];
const pasta = path.join(DATA, 'jigs/daiwa'); const cont = {};
for (const f of fs.readdirSync(pasta)) {
  const a = path.join(pasta, f); const j = lerJson(a);
  const s = REGRAS.find(([, re]) => re.test(j.slug))?.[0] || null;
  cont[s || '(outros)'] = (cont[s || '(outros)'] || 0) + 1;
  if (!process.env.DRY && j.series !== s) { j.series = s; gravarJson(a, j); }
}
console.log(cont);
