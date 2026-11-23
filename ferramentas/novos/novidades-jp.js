// Novidades das grandes marcas japonesas (nov/2026): cria o esqueleto de cada modelo com o link oficial;
// depois rode  npm run ler -- <fabricante> <modelo>  para completar pesos, cores e fotos.
// VIB, sinking pencil e jig head entram por decisão do dono (fora da regra padrão); a descrição não registra mais essa decisão.
import path from 'node:path';
import { DATA, lerJson, gravarJson, hoje } from '../lib/comum.js';
const J = 'https://www.jackall.co.jp/saltwater/shore-casting/products/lure/blue-fish/';
const itens = [
  ['daiwa', 'hirametal-z-blade', 'ヒラメタル Z ブレード', 'https://www.daiwa.com/jp/product/m97fqdg'],
  ['jackall', 'bigbacker-rush-blade', 'BIGBACKER RUSH BLADE', J + 'bigbacker_rushblade/'],
  ['jackall', 'bigbacker-e-vib', 'BIGBACKER E-VIB', J + 'bigbacker-e-vib/'],
  ['jackall', 'bigbacker-forged-bait', 'BIGBACKER FORGED BAIT', J + 'bigbacker-forgedbait/'],
  ['little-jack', 'metal-adict-05', 'METAL ADICT 05', 'https://www.little-jack-lure.com/?page_id=2933'],
  ['megabass', 'okashira-head', 'OKASHIRA HEAD', 'https://www.megabass.co.jp/site/products/okashira_head'],
  ['megabass', 'okashira-screw', 'OKASHIRA SCREW', 'https://www.megabass.co.jp/site/products/okashira_screw'],
];
for (const [fab, slug, nome, url] of itens) {
  const arq = path.join(DATA, 'jigs', fab, slug + '.json');
  if (lerJson(arq)) { console.log('já existe', fab, slug); continue; }
  gravarJson(arq, {
    id: `${fab}/${slug}`, slug, manufacturer: fab, name: nome, nameJa: nome, series: null, category: 'metal-jig', status: 'basic',
    sizes: [], variants: [], colors: [], features: [], description: { ja: '', pt: '' }, images: { main: null, gallery: [] }, videos: [],
    links: { manufacturer: url, additional: [], whereToBuy: [] }, howToFish: { pt: '' }, discontinued: false,
    addedAt: hoje(), addedTs: new Date().toISOString(), source: { reader: fab, url, fetchedAt: null, reviewedAt: null },
  });
  console.log('esqueleto', fab, slug);
}
