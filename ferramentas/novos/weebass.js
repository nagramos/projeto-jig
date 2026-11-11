// WEEBASS (Tailândia, Bangkok): loja própria (Zoho Commerce). Jigs da marca WEEBASS com peso ≤ 60 g: JIGGING SGS, PJ, THJ e 3DOJ.
// Cores = códigos da loja (ZG, B, P, SH, BP, RG, GG, LUS), sem nome; a foto vem do nome do arquivo (<modelo><peso><cor>.jpg).
// Fora: S-Curve by Jig It (fotos numeradas sem identificar peso/cor), Muek Yang (isca de lula) e a marca ASARI (outra marca, só revendida).
// Rodar:  node ferramentas/novos/weebass.js   (pode ser repetido)
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson } from '../lib/comum.js';

const SITE = 'https://www.weebass.com/';
gravarFabricante({ id: 'weebass', name: 'WEEBASS', nameJa: null, country: 'TH', website: SITE, summary: 'Marca tailandesa (偉霸, วีแบส) da importadora e exportadora We Kait, de Bangkok (Taling Chan), com loja própria. Vende jigs, spoons, iscas de lula, varas, carretilhas e acessórios. A fabricação não está confirmada.', history: '' });
{ const a = path.join(DATA, 'manufacturers/weebass.json'); const d = lerJson(a);
  Object.assign(d, { country: 'TH', countrySource: 'declarada', manufacturingCountry: null, headquarters: 'Bangkok, Tailândia', logo: '/images/manufacturers/weebass/logo.png', logoBg: 'dark', logoSource: 'Site oficial da marca', links: { website: SITE } }); gravarJson(a, d); }

const IMG = 'https://cdn1.zohoecommerce.com/product-images/';
const MODELOS = [
  { slug: 'jigging-sgs', name: 'JIGGING SGS', pfx: 'SGS', path: 'products/a03dd17e87/2143540000079090223' },
  { slug: 'jigging-pj', name: 'JIGGING PJ', pfx: 'PJ', path: 'products/a008f3c894/2143540000079090204' },
  { slug: 'jigging-thj', name: 'JIGGING THJ', pfx: 'THJ', path: 'products/e4a7ff1887/2143540000079090242' },
  { slug: 'jigging-3doj', name: 'JIGGING 3DOJ', pfx: '3DOJ', path: 'products/e4b3afa5ca/2143540000078531719' },
];
for (const M of MODELOS) {
  const h = await baixar(SITE + M.path);
  // cada foto só abre com o id próprio: product-images/<arquivo>/<id>/1200x1200?storefront_domain=...
  const ids = new Map([...h.matchAll(/product-images\/([A-Z0-9]+\.jpg)\/(\d+)\/(\d+x\d+)\?storefront_domain=www\.weebass\.com/g)].map(m => [m[1], `${IMG}${m[1]}/${m[2]}/1200x1200?storefront_domain=www.weebass.com`]));
  const arqs = [...ids.keys()];
  const re = new RegExp(`^${M.pfx}(\\d+(?:\\.\\d+)?)([A-Z]+)\\.jpg$`);
  const itens = arqs.map(a => a.match(re)).filter(Boolean).map(m => ({ w: parseFloat(m[1]), c: m[2], arq: m[0] })).filter(x => x.w <= 60);
  const pesos = [...new Set(itens.map(x => x.w))].sort((a, b) => a - b);
  const colors = itens.map(x => ({ code: `${x.w}-${x.c}`, name: x.c, nameJa: null, weightsG: [x.w], image: ids.get(x.arq), fonte: SITE + M.path }));
  await gravarModelo({ fab: 'weebass', slug: M.slug, name: M.name, url: SITE + M.path, sizes: pesos.map(weightG => ({ weightG })), colors, description: '', features: [] });
  const a = path.join(DATA, 'jigs/weebass', M.slug + '.json'); const j = lerJson(a);
  j.versions = pesos.map(w => { const cs = j.colors.filter(c => c.weightsG[0] === w); return { id: `${w}g`, name: `${w} g`, nameJa: null, isNew: false, image: cs[0]?.image || null, sourceImage: null, url: SITE + M.path, sizes: [{ weightG: w, lengthMm: null, widthMm: null, priceJpy: null }], colors: cs }; });
  const por = new Map(); for (const c of j.colors) { if (!por.has(c.name)) por.set(c.name, { ...c, weightsG: [] }); const u = por.get(c.name); u.weightsG.push(...c.weightsG); if (!u.image && c.image) u.image = c.image; }
  j.colors = [...por.values()].map(c => ({ ...c, code: c.name, weightsG: [...new Set(c.weightsG)].sort((x, y) => x - y) }));
  j.description = { ja: '', en: '', pt: `Jig da marca WEEBASS (Tailândia), cadastrado nos pesos até 60 g (${pesos.join(', ')} g; a linha tem também pesos maiores). As cores aparecem pelos códigos da loja (${j.colors.map(c => c.name).join(', ')}), sem nome, com foto de cada uma por peso. Na consulta, todas as variações estavam sem estoque.` };
  gravarJson(a, j);
}
