// Ajustes do pacote 2 aprovados pelo dono: Fujin Jig-X Trio (kit com 3 jigs, 5 a 20 g) e país do Johnny Jigs (US: Pompano Beach, FL / South Florida, segundo o site).
import path from 'node:path';
import { gravarModelo } from './montar.js';
import { DATA, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const jj = path.join(DATA, 'manufacturers', 'johnny-jigs.json'); const f = lerJson(jj);
f.country = 'US'; f.countrySource = 'declarada';
f.summary = 'Marca de slow pitch jigs da Flórida (EUA), com loja própria. O site fala em pesca no sul da Flórida e cita Pompano Beach, FL, nos termos de serviço.';
gravarJson(jj, f);

const S = 'https://www.saltbalik.com/urun/fujin-jig-x-trio-3lu-micro-jig-';
const paginas = [5, 7, 10, 15, 20].map(w => ({ w, url: `${S}${w}gr` }));
const ogDe = async url => { const h = await baixar(url); const m = h.match(/og:image['"] content=['"]([^'"]+)['"]/i) || h.match(/property=['"]og:image['"][^>]*content=['"]([^'"]+)['"]/i); return m ? m[1].replace(/&amp;/g, '&') : null; };
const imgs = [];
for (const p of paginas) { p.imgUrl = await ogDe(p.url).catch(() => null); if (p.imgUrl && !imgs.includes(p.imgUrl)) imgs.push(p.imgUrl); await pausa(400); }
const fab = 'fujin', slug = 'jig-x-trio', name = 'Jig-X Trio';
await gravarModelo({ fab, slug, name, nameJa: null, url: paginas[0].url, urls: paginas.map(p => p.url), sizes: paginas.map(p => ({ weightG: p.w })), colors: [], galeria: imgs, description: '', features: [] });
const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a);
j.description = { ja: '', en: '', pt: `${name}: kit com 3 micro jigs, em ${paginas.map(p => p.w).join(', ')} g. Dados e foto das páginas da loja Salt Balık; as cores não foram cadastradas. A página não identifica um fabricante independente.` };
j.discontinued = false;
j.versions = paginas.map(p => ({ id: `${p.w}g`, name: `${p.w} g (kit com 3)`, nameJa: null, isNew: false, image: imgs.indexOf(p.imgUrl) >= 0 ? j.images.gallery[imgs.indexOf(p.imgUrl)] : null, sourceImage: p.imgUrl, url: p.url, sizes: [{ weightG: p.w, lengthMm: null, widthMm: null, priceJpy: null }], colors: [] }));
gravarJson(a, j);
