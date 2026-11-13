// Little Jack EXALIS-01 (lançamento nov/2026): cria o esqueleto; depois  npm run ler -- little-jack exalis-01  completa pesos, cores e fotos.
import path from 'node:path';
import { DATA, lerJson, gravarJson, hoje } from '../lib/comum.js';
const url = 'https://www.little-jack-lure.com/?page_id=4627';
const arq = path.join(DATA, 'jigs/little-jack/exalis-01.json');
if (lerJson(arq)) { console.log('já existe'); process.exit(0); }
gravarJson(arq, {
  id: 'little-jack/exalis-01', slug: 'exalis-01', manufacturer: 'little-jack', name: 'EXALIS-01', nameJa: 'EXALIS-01', series: null, category: 'metal-jig', status: 'basic',
  sizes: [], variants: [], colors: [], features: [], description: { ja: '', pt: '' }, images: { main: null, gallery: [] }, videos: [],
  links: { manufacturer: url, additional: ['https://www.little-jack-lure.com/?page_id=2191'], whereToBuy: [] }, howToFish: { pt: '' }, discontinued: false,
  addedAt: hoje(), addedTs: new Date().toISOString(), source: { reader: 'little-jack', url, fetchedAt: null, reviewedAt: null },
});
console.log('esqueleto criado');
