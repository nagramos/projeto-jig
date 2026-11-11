// Turquia (TR): primeira rodada recebida do pacote do ChatGPT (Drive "Claude aqui / TR - Turquia"), conferida página a página.
// País = definido pelo dono para Remixon, Ryuji, Wily, Fujin e Pandora (sem prova independente de sede nas lojas de Ryuji, Wily e Fujin).
// Peso = só o que a página (ou o seletor) confirmou. Foto = imagem principal (og:image) de cada página.
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const R = 'https://www.remixon.com/', L = 'https://www.limanbalikcilik.com/', S = 'https://www.saltbalik.com/urun/';
const FAB = [
  { id: 'remixon', name: 'Remixon', website: 'https://www.remixon.com/', fonte: 'declarada', summary: 'Marca/loja turca de pesca (Remixon, Istambul), que também distribui outras marcas, como Ryuji, Kudos, Sasame e Trabucco. Os jigs Rocky Shore têm a página da própria loja.' },
  { id: 'ryuji', name: 'Ryuji', website: 'https://www.remixon.com/ryuji', fonte: 'declarada_sem_prova', summary: 'Marca vendida pela Remixon na Turquia. O país TR foi definido pelo dono do catálogo; a loja não traz prova independente da sede da marca.' },
  { id: 'wily', name: 'Wily', website: 'https://www.limanbalikcilik.com/wily', fonte: 'declarada_sem_prova', summary: 'Marca da Liman Balıkçılık (Istambul), que se apresenta como dona das marcas Wily, Portfish e Ecoport e vende só no atacado. O país TR foi definido pelo dono do catálogo; não há prova independente da sede da marca.' },
  { id: 'fujin', name: 'Fujin', website: 'https://www.saltbalik.com/', fonte: 'declarada_sem_prova', summary: 'Marca vendida pela loja Salt Balık na Turquia. O país TR foi definido pelo dono do catálogo; a loja não traz prova independente da sede da marca.' },
  { id: 'pandora', name: 'Pandora', website: 'https://pandorafishing.com/', fonte: 'declarada', summary: 'Marca turca de pesca (Pandora Fishing), com página "Hakkımızda" (sobre nós) no próprio site.' },
];
for (const f of FAB) {
  gravarFabricante({ id: f.id, name: f.name, nameJa: null, country: 'TR', website: f.website, summary: f.summary, history: '' });
  const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a); d.country = 'TR'; d.countrySource = f.fonte; d.manufacturingCountry = null; gravarJson(a, d);
}
const pg = (base, arr) => arr.map(([w, u]) => ({ w, url: base + u }));
const FAM = [
  ['remixon', 'rocky-shore-slow-jig', 'Rocky Shore Slow Jig', pg(R, [[10, 'remixon-rocky-shore-10gr-slow-jig'], [20, 'remixon-rocky-shore-20gr-slow-jig-iwashi'], [30, 'remixon-rocky-shore-30gr-slow-jig'], [40, 'remixon-rocky-shore-40gr-slow-jig-blue-pink'], [50, 'remixon-rocky-shore-50gr-slow-jig'], [60, 'remixon-rocky-shore-60gr-slow-jig']])],
  ['remixon', 'rocky-shore-single-slim-jig', 'Rocky Shore Single Slim Jig', pg(R, [[7, 'remixon-rocky-shore-single-slim-jig-7gr'], [10, 'remixon-rocky-shore-single-slim-jig-10gr'], [15, 'remixon-rocky-shore-single-slim-jig-15gr']])],
  ['ryuji', 'zuby', 'Zuby', pg(R, [[3, 'ryuji-zuby-3gr-jig-yem'], [6.6, 'ryuji-zuby-32mm-66gr-jig-yem'], [10, 'ryuji-zuby-38mm-10gr-jig-yem-blue-zebra-glow'], [15, 'ryuji-zuby-43mm-15gr-jig-yem']])],
  ['ryuji', 'metal-jack', 'Metal Jack', [{ ws: [10, 20, 40], url: R + 'ryuji-metal-jack-20gr' }]],
  ['ryuji', 'slim-jet-jig', 'Slim Jet Jig', [{ ws: [30], url: R + 'ryuji-slim-jet-jig-30gr' }]],
  ['ryuji', 'slow-king-jig', 'Slow King Jig', [{ ws: [30], url: R + 'ryuji-slow-king-jig-30gr-rainbow-zebra-glow' }]],
  ['ryuji', 'sniper-jig', 'Sniper Jig', [{ ws: [60], url: R + 'ryuji-sniper-60gr-jig-yem' }]],
  ['ryuji', 'pappy-micro-jig', 'Pappy Micro Jig', [{ ws: [15], url: 'https://www.sihirliolta.com/ryuji-pappy-15-gr-micro-jig' }]],
  ['wily', 'junior-jig', 'Junior Jig', [{ ws: [3, 5, 8.5, 10.5], url: L + 'wily-junior-jig-85-g-4' }]],
  ['wily', 'bolt-jig', 'Bolt Jig', pg(L, [[30, 'wily-bolt-jig-30-gr-9521'], [40, 'wily-bolt-jig-40-gr'], [60, 'wily-bolt-jig-60-gr']])],
  ['wily', 'dart-jig', 'Dart Jig', pg(L, [[20, 'wily-dart-jig-20-gr-9515'], [30, 'wily-dart-jig-30-gr-9516'], [60, 'wily-dart-jig-60-gr-9517']])],
  ['wily', 'nova-jig', 'Nova Jig', pg(L, [[30, 'wily-nova-jig-30-gr-9518'], [60, 'wily-nova-jig-60-gr-9519']])],
  ['wily', 'specter-jig', 'Specter Jig', [{ ws: [30], url: L + 'wily-specter-jig-20-gr' }]], // a página deste link mostra "Specter Jig 30 gr"
  ['wily', 'cadenss-jig', 'Cadenss Jig', pg(L, [[28, 'wily-cadenss-jig-28-gr-63-mm-lure'], [60, 'wily-cadenss-jig-60-gr-82-mm-lure']])],
  ['wily', 'cooper-jig', 'Cooper Jig', pg(L, [[28, 'wily-cooper-jig-28-gr-70-mm'], [40, 'wily-cooper-jig-40-gr-80-mm']])],
  ['wily', 'colix-jig', 'Colix Jig', [{ ws: [40], url: L + 'wily-colix-jig-40-gr-80-mm' }]],
  ['fujin', 'jig-x', 'Jig-X', pg(S, [[7, 'fujin-jig-x-7gr-lrf-jig-jig-yem'], [10, 'fujin-jig-x-10gr-light-jigging-jig-yem'], [15, 'fujin-jig-x-15gr-light-jigging-jig-yem'], [20, 'fujin-jig-x-20gr-light-jigging-jig-yem'], [30, 'fujin-jig-x-30gr-light-jigging-jig-yem'], [40, 'fujin-jig-x-40gr-shore-jigging-jig-yem'], [60, 'fujin-jig-x-60gr-shore-jigging-jig-yem']])],
  ['fujin', 'metal-cast', 'Metal Cast', pg(S, [[20, 'fujin-metal-cast-20gr-light-jig-metal-yem'], [30, 'fujin-metal-cast-30gr-shore-jig-metal-yem'], [40, 'fujin-metal-cast-40gr-shore-jig-metal-yem'], [60, 'fujin-metal-cast-60gr-shore-jig-metal-yem']])],
  ['fujin', 'ufo-micro-jig', 'UFO Micro Jig', pg(S, [[3, 'fujin-ufo-micro-jig-3gr'], [6, 'fujin-ufo-micro-jig-6gr'], [10, 'fujin-ufo-micro-jig-10gr']])],
  ['fujin', 'iron-fish', 'Iron Fish', pg(S, [[10, 'fujin-iron-fish-10gr-50mm-jig-yem'], [15, 'fujin-iron-fish-15gr-55mm-jig-yem'], [20, 'fujin-iron-fish-20gr-62mm-jig-yem'], [30, 'fujin-iron-fish-30gr-72mm-jig-yem'], [40, 'fujin-iron-fish-40gr-78mm-jig-yem']])],
  ['fujin', 'metal-go', 'Metal GO', pg(S, [[10, 'fujin-metal-go-10gr-50mm-jig-yem'], [15, 'fujin-metal-go-15gr-55mm-jig-yem'], [20, 'fujin-metal-go-20gr-62mm-jig-yem'], [30, 'fujin-metal-go-30gr-72mm-jig-yem'], [40, 'fujin-metal-go-40gr-78mm-jig-yem']])],
  ['pandora', 'jig-coin-aria', 'Jig Coin Aria', [{ ws: [7, 10, 14, 21, 30, 40], url: 'https://pandorafishing.com/products/ikas-d0e65d5f-8462-4831-b213-ba3dff192a1e', img: 'https://pandorafishing.com/cdn/shop/files/11-1.webp' }]],
];
const LOJA = { remixon: 'da Remixon', ryuji: 'da loja Remixon (distribuidora)', wily: 'da Liman Balıkçılık', fujin: 'da loja Salt Balık', pandora: 'da Pandora Fishing' };
const ogDe = async url => { const h = await baixar(url); const m = h.match(/og:image['"] content=['"]([^'"]+)['"]/i) || h.match(/property=['"]og:image['"][^>]*content=['"]([^'"]+)['"]/i); return m ? m[1].replace(/&amp;/g, '&') : null; };

for (const [fab, slug, name, paginas] of FAM) {
  const imgs = [];
  for (const p of paginas) { p.imgUrl = p.img || await ogDe(p.url).catch(() => null); if (p.imgUrl && !imgs.includes(p.imgUrl)) imgs.push(p.imgUrl); await pausa(400); }
  const pesos = [...new Set(paginas.flatMap(p => p.ws || [p.w]))].sort((a, b) => a - b);
  await gravarModelo({ fab, slug, name, nameJa: null, url: paginas[0].url, urls: paginas.map(p => p.url), sizes: pesos.map(w => ({ weightG: w })), colors: [], galeria: imgs, description: '', features: [] });
  const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: `${name}: ${pesos.map(w => String(w).replace('.', ',')).join(', ')} g. Dados e foto das páginas ${LOJA[fab]}; as cores não foram cadastradas. ${fab === 'ryuji' || fab === 'wily' || fab === 'fujin' ? 'A página não identifica um fabricante independente.' : ''}`.trim() };
  j.discontinued = false;
  if (paginas.length > 1 && paginas.every(p => p.w != null)) {
    const idx = u => imgs.indexOf(u);
    j.versions = paginas.map(p => ({ id: `${String(p.w).replace('.', '_')}g`, name: `${p.w} g`.replace('.', ','), nameJa: null, isNew: false, image: idx(p.imgUrl) >= 0 ? j.images.gallery[idx(p.imgUrl)] : null, sourceImage: p.imgUrl, url: p.url,
      sizes: [{ weightG: p.w, lengthMm: null, widthMm: null, priceJpy: null }], colors: [] }));
  }
  gravarJson(a, j);
}
