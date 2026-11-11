// Hogy Epoxy Jigs (decisão do dono: epoxy jig é jig). Mesmo importador do eua.js.
// EUA (US): busca do ChatGPT (Califórnia, Golfo do México e resto do país), conferida página a página.
// Marcas com origem provada em página do próprio site (endereço): Ahi USA (Gardena, CA), P-Line (Brisbane, CA), Hogy (Falmouth, MA),
// Submission Fishing Co. (Jacksonville, FL), MDR Tackle (Orange Beach, AL) e AnglerCo (Lakeland, FL).
// Só pesos <= 60 g (onças convertidas: 1 oz = 28,35 g). Fora: epoxy jigs da Hogy (corpo de resina), pesos acima de 60 g, pendências de origem.
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const OZ = 28.349523125; const g = oz => Math.round(oz * OZ * 100) / 100;
const m = (w, l) => ({ weightG: w, lengthMm: l ?? null });
const https = u => (u || '').replace(/^http:/, 'https:').replace(/&amp;/g, '&');
const shop = async (host, handle) => JSON.parse(await baixar(`https://${host}/products/${handle}.json`)).product;
const limpa = c => c.replace(/^(HM|BH|SQ|SE) /, '').toLowerCase().replace(/\b\w/g, x => x.toUpperCase());
const fmt = w => String(w).replace('.', ',');
const ajusta = (fab, slug, fn) => { const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };

/* paginas: [{ host, handle, w:[pesos desta página], l:{peso: mm}, url? }]  (uma ou várias páginas por família) */
async function familia({ fab, slug, name, tipo, paginas, desc, coresDe }) {
  const info = [];
  for (const p of paginas) { const j = await shop(p.host, p.handle); await pausa(500); info.push({ ...p, j, url: `https://${p.host}/products/${p.handle}` }); }
  const imgs = []; for (const i of info) { const s = https(i.j.images[0]?.src); i.img = s; if (s && !imgs.includes(s)) imgs.push(s); }
  const sizes = info.flatMap(i => i.w.map(w => m(w, i.l?.[w])));
  const nomesCor = i => (i.j.options.find(o => /color|finish|pattern/i.test(o.name))?.values) || (coresDe ? [coresDe(i)] : []);
  const todas = [...new Set(info.flatMap(nomesCor).map(limpa))];
  const colors = todas.map((c, k) => ({ code: String(k + 1).padStart(2, '0'), name: c, nameJa: null, weightsG: info.filter(i => nomesCor(i).map(limpa).includes(c)).flatMap(i => i.w) }));
  await gravarModelo({ fab, slug, name, nameJa: null, url: info[0].url, urls: info.map(i => i.url), sizes, colors, galeria: imgs, description: '', features: [] });
  ajusta(fab, slug, j => {
    j.description = { ja: '', en: '', pt: `${name}: ${sizes.map(s => fmt(s.weightG)).join(', ')} g${colors.length ? `, em ${colors.length} ${colors.length === 1 ? 'cor' : 'cores'}` : ''}. ${desc}` };
    j.discontinued = false;
    if (info.length > 1) j.versions = info.map(i => ({ id: `${fmt(i.w[0]).replace(',', '_')}g`, name: i.w.map(fmt).join(' / ') + ' g', nameJa: null, isNew: false, image: j.images.gallery[imgs.indexOf(i.img)] || null, sourceImage: i.img, url: i.url,
      sizes: i.w.map(w => ({ weightG: w, lengthMm: i.l?.[w] ?? null, widthMm: null, priceJpy: null })), colors: [] }));
  });
}

const H = 'hogylures.com';
const nota = 'Corpo de resina epóxi com núcleo metálico (incluído por decisão do dono do catálogo). Pesos acima de 60 g não foram cadastrados. Dados e fotos da página oficial; onças convertidas para gramas.';
await familia({ fab: 'hogy-lure-company', slug: 'epoxy-jig', name: 'Epoxy Jig', desc: 'Jig de praia e de barco com uma página por tamanho. ' + nota,
  paginas: [{ host: H, handle: '3-8oz-2-5inch-epoxy-jig-1', w: [g(0.375)], l: { [g(0.375)]: 63.5 } }, { host: H, handle: '5-8oz-2-5inch-epoxy-jig', w: [g(0.625)], l: { [g(0.625)]: 76.2 } }, { host: H, handle: '7-8oz-3inch-epoxy-jig', w: [g(0.875)], l: { [g(0.875)]: 88.9 } }, { host: H, handle: '1-25oz-3-5inch-epoxy-jig', w: [g(1.25)], l: { [g(1.25)]: 101.6 } }] });
await familia({ fab: 'hogy-lure-company', slug: 'epoxy-jig-in-line-hook', name: 'Epoxy Jig (In-Line Hook)', desc: 'Versão do Epoxy Jig com anzol em linha. ' + nota,
  paginas: [{ host: H, handle: '5-8oz-3inch-epoxy-jig-in-line-hook', w: [g(0.625)], l: { [g(0.625)]: 76.2 } }, { host: H, handle: '7-8oz-3-5inch-epoxy-jig-in-line-hook', w: [g(0.875)], l: { [g(0.875)]: 88.9 } }, { host: H, handle: '1-25oz-4inch-epoxy-jig-in-line-hook', w: [g(1.25)], l: { [g(1.25)]: 101.6 } }, { host: H, handle: '2oz-4-5inch-epoxy-jig-in-line-hook', w: [g(2)], l: { [g(2)]: 114.3 } }] });
await familia({ fab: 'hogy-lure-company', slug: 'tuna-rigged-epoxy-jig', name: 'Tuna Rigged Epoxy Jig', desc: 'Jig de atum já montado, de 4 oz (113 g), acima do limite de 60 g: incluído por pedido do dono do catálogo. Corpo de resina epóxi com núcleo metálico. Dados e fotos da página oficial; onças convertidas para gramas.',
  paginas: [{ host: H, handle: '4oz-6inch-tuna-rigged-epoxy-jig', w: [g(4)], l: { [g(4)]: 152.4 } }] });
