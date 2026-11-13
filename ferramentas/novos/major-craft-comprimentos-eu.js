// Major Craft: comprimentos do corpo (site europeu oficial) para Jigpara Slow, Micro e ENDer TG; link da página europeia.
// Micro 15 g: o site europeu lista só 5 comprimentos para 6 pesos, então fica sem medida.
import path from 'node:path';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';
const EU = 'https://www.majorcrafteurope.com/product/';
const dados = {
  'jigpara-slow': { eu: 'jigpara-slow', mm: { 10: 40, 15: 45, 20: 50, 30: 56, 40: 63, 50: 68, 60: 72 } },
  'jigpara-micro': { eu: 'jigpara-micro', mm: { 1.5: 33, 3: 39, 5: 43, 7: 50, 10: 56 } },
  'jigpara-ender-tg': { eu: 'jigpara-ender-tg', mm: { 40: 46, 60: 52, 80: 57, 100: 62 } },
};
for (const [slug, d] of Object.entries(dados)) {
  const arq = path.join(DATA, 'jigs/major-craft', slug + '.json');
  const j = lerJson(arq);
  for (const s of j.sizes) if (d.mm[s.weightG]) s.lengthMm = d.mm[s.weightG];
  const url = EU + d.eu + '/';
  if (!j.links.additional.includes(url)) j.links.additional.push(url);
  gravarJson(arq, j);
  console.log(slug, j.sizes.map(s => s.weightG + 'g/' + s.lengthMm).join(' '));
}
