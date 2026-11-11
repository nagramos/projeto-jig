// GOTURE (marca com operação em Hong Kong, aceita pelo projeto): um modelo de jig vertical em loja Shopify. Só pesos ≤ 60 g.
import fs from 'node:fs';
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson } from '../lib/comum.js';

const H = 'https://goture.com';
const handle = 'goture-fishing-jigs-vertical-jigging-lure-with-assist-treble-hooks-3d-laser-coating-barb-assist-hook-with-tassels-saltwater-freshwater-for-tuna-salmon-stripedbass-grouper-snapper-kingfish';
gravarFabricante({ id: 'goture', name: 'Goture', nameJa: null, country: 'HK', website: H + '/',
  summary: 'Marca de material de pesca com operação sediada em Hong Kong (empresa Hongkong Peak Int’l Limited, segundo o site). O catálogo é amplo; só um modelo de jig metálico foi cadastrado.', history: '' });
{ const a = path.join(DATA, 'manufacturers/goture.json'); const d = lerJson(a);
  Object.assign(d, { country: 'HK', countrySource: 'declarada', manufacturingCountry: null, headquarters: 'Hong Kong', logo: '/images/manufacturers/goture/logo.png', logoBg: 'light', logoSource: 'Site oficial da marca' }); gravarJson(a, d); }
fs.mkdirSync(path.join('public/images/manufacturers/goture'), { recursive: true });
const logo = (await baixar(`${H}/cdn/shop/files/20260725142159_91cc8bc4-e1e4-4620-b0b8-061af5a0951b_500x.png`, { binario: true }));
fs.writeFileSync('public/images/manufacturers/goture/logo.png', logo);

const h = await baixar(`${H}/products/${handle}`);
const vs = JSON.parse(h.match(/"variants":\s*(\[.*?\])\s*[,}]/)[1]);
const sizes = vs.map(v => parseFloat(v.title.match(/([\d.]+)g/)[1])).filter(w => w <= 60).map(weightG => ({ weightG }));
const imgs = [...new Set([...h.matchAll(/\/\/goture\.com\/cdn\/shop\/files\/(\d+_[0-9a-f-]+\.(?:jpg|png))/g)].map(m => 'https://goture.com/cdn/shop/files/' + m[1]))].slice(0, 6);
await gravarModelo({ fab: 'goture', slug: 'vertical-jigging-lure', name: 'Vertical Jigging Lure', url: `${H}/products/${handle}`, sizes, colors: [], galeria: imgs, description: '', features: [] });
const f = path.join(DATA, 'jigs/goture/vertical-jigging-lure.json'); const j = lerJson(f);
j.description = { ja: '', en: 'Vertical jigging lure with 3D laser coating, assist and treble hooks. Weights 7 g to 80 g in the shop.', pt: 'Jig vertical com revestimento laser 3D, anzol assist e triplo. Cadastrados os pesos de 7 a 60 g (a loja vende também o de 80 g). O site não lista cores separadas.' };
gravarJson(f, j);
