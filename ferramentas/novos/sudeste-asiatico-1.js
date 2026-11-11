// Sudeste Asiático, lote 1 (planilha do ChatGPT de 2026-11-11): só marcas com site próprio que abre, jigs ≤ 60 g.
//   Endless Teal (SG, loja Shopify): Diamond Miner de tungstênio, 3/7/12/20/30/40 g, 4 cores com foto por peso.
//   TCE Tackles (MY, loja WooCommerce): Royal Jig TRJ 200, 21/28/40/60 g.
// Fora: 7Seas (403), Hitalure e Ryoshi Pro (só > 60 g), Bullzen/Tridentech/Fides (sem ficha técnica de jig), GFF (revende outras marcas)
//   e as marcas só de Shopee/Lazada. Rodar:  node ferramentas/novos/sudeste-asiatico-1.js   (pode ser repetido)
import fs from 'node:fs';
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const marca = (f, extra) => { gravarFabricante(f); const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a);
  Object.assign(d, { country: f.country, countrySource: 'declarada', manufacturingCountry: null, ...extra, links: { website: f.website } }); gravarJson(a, d); };

// ---------- Endless Teal ----------
marca({ id: 'endless-teal', name: 'Endless Teal', country: 'SG', website: 'https://www.endlessteal.com/', summary: 'Marca de Singapura de iscas de tungstênio, criada para o diamond trevally das margens muito pescadas do país. A fabricação não está confirmada.', history: '' },
  { headquarters: 'Singapura', logo: '/images/manufacturers/endless-teal/logo.png', logoBg: 'dark', logoSource: 'Site oficial da marca' });
const J = async u => JSON.parse(await baixar(u));
const handles = ['diamond-miner-3g', 'diamond-miner-7g-tungsten-jig', 'diamond-miner-3g-tungsten-jig-copy', 'diamond-miner-20g-tungsten-jig-copy', 'diamond-miner-30g-tungsten-jig', 'diamond-miner-40g-tungsten-jig'];
const pesos = [3, 7, 12, 20, 30, 40]; const produtos = [];
for (const h of handles) { produtos.push((await J(`https://www.endlessteal.com/products/${h}.json`)).product); await pausa(300); }
const colors = produtos.flatMap((p, i) => p.variants.map(v => ({ code: `${pesos[i]}-${v.option1}`.replace(/\s+/g, '-'), name: v.option1, nameJa: null, weightsG: [pesos[i]], image: v.featured_image?.src || p.images.find(x => x.id === v.image_id)?.src || null, fonte: `https://www.endlessteal.com/products/${handles[i]}` })));
await gravarModelo({ fab: 'endless-teal', slug: 'diamond-miner', name: 'Diamond Miner', url: 'https://www.endlessteal.com/collections/tungsten-metal-jigs', urls: handles.map(h => `https://www.endlessteal.com/products/${h}`),
  sizes: pesos.map(weightG => ({ weightG })), colors, description: '', features: [] });
{ const a = path.join(DATA, 'jigs/endless-teal/diamond-miner.json'); const j = lerJson(a);
  j.versions = pesos.map((w, i) => { const cs = j.colors.filter(c => c.weightsG[0] === w); return { id: `${w}g`, name: `${w} g`, nameJa: null, isNew: false, image: cs.find(c => c.image)?.image || null, sourceImage: null, url: `https://www.endlessteal.com/products/${handles[i]}`, sizes: [{ weightG: w, lengthMm: null, widthMm: null, priceJpy: null }], colors: cs }; });
  const por = new Map(); for (const c of j.colors) { if (!por.has(c.name)) por.set(c.name, { ...c, weightsG: [] }); const u = por.get(c.name); u.weightsG.push(...c.weightsG); if (!u.image && c.image) u.image = c.image; }
  j.colors = [...por.values()].map(c => ({ ...c, code: c.name.replace(/\s+/g, '-').toLowerCase(), weightsG: [...new Set(c.weightsG)].sort((x, y) => x - y) }));
  j.description = { ja: '', en: 'Made of 95% tungsten composite, rear-weighted, designed for the Diamond Trevally of Singapore’s pressured shores.', pt: 'Jig de tungstênio (95% de composto de tungstênio) de perfil ultracompacto e peso atrás, para bom alcance e queda mesmo com vento e correnteza. Os contornos dão um flutter natural no lift e na queda. Criado para o diamond trevally (Trachinotus blochii) das margens muito pescadas de Singapura. 3, 7, 12, 20, 30 e 40 g, em 4 cores (Seagrass Green, Coral Pink, Endless Teal e Mackerel Chrome), com foto de cada cor por peso.' };
  gravarJson(a, j); }

// ---------- TCE Tackles ----------
marca({ id: 'tce-tackles', name: 'TCE Tackles', country: 'MY', website: 'https://tcetackles.com.my/', summary: 'Empresa de Penang (Malásia) que vende equipamento de pesca e tem linhas próprias de iscas e jigs (Royal Jig; a loja também distribui Bakau, Blue Eye e Shinju). Só o Royal Jig foi cadastrado.', history: '' },
  { headquarters: 'Penang, Malásia', logo: '/images/manufacturers/tce-tackles/logo.png', logoBg: 'light', logoSource: 'Site oficial da marca' });
await gravarModelo({ fab: 'tce-tackles', slug: 'royal-jig-trj-200', name: 'Royal Jig TRJ 200', url: 'https://tcetackles.com.my/product/tce-tackles-royal-jig-trj-200/',
  sizes: [[21, 75], [28, 85], [40, 95], [60, 105]].map(([weightG, lengthMm]) => ({ weightG, lengthMm })),
  colors: ['Pink', 'Silver', 'BluePink', 'Orange'].map((name, i) => ({ code: String(i + 1).padStart(2, '0'), name, nameJa: null, weightsG: [21, 28, 40, 60], image: null })),
  galeria: await Promise.all(['TRJ-200.png', 'TRJ-200-2.png'].map(async n => { // o site da TCE só entrega as fotos com o Referer da própria loja
    const dest = path.resolve('ferramentas/brutos/tce', n); if (!fs.existsSync(dest)) { fs.mkdirSync(path.dirname(dest), { recursive: true });
      const r = await fetch('https://tcetackles.com.my/wp-content/uploads/2023/01/' + n, { headers: { Referer: 'https://tcetackles.com.my/', 'User-Agent': 'Mozilla/5.0' } });
      if (!r.ok) throw new Error('foto TCE ' + n + ': HTTP ' + r.status); fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer())); }
    return dest; })), description: '', features: [] });
{ const a = path.join(DATA, 'jigs/tce-tackles/royal-jig-trj-200.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: 'Jig da linha própria da TCE Tackles. 21, 28, 40 e 60 g, com 75, 85, 95 e 105 mm de comprimento, em 4 cores (Pink, Silver, BluePink e Orange). A página não separa as cores por peso nem traz foto de cada uma.' }; gravarJson(a, j); }
