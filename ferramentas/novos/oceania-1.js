// Oceania, lote 1 (planilha do ChatGPT de 2026-11-11): marcas com loja Shopify própria e logo capturado do site; jigs ≤ 60 g.
//   Samaki (AU): Ribcage, Ribcage Slow Fall, Vortex Iron, Torpedo V2.   Malosi Studio (AU): Marksman 10/20/40/60 g.
//   Glowbite (NZ): Micro Flash Micro Jig, Jack Flash e Grumpy Fish Slider (60 g).   Ocean Angler (NZ): Slugs, Fish-Finger e Slider.
//   Grim Reaper Lures (NZ): séries Kahawai, Kingfish e Snapper, Lumo Candy, Paua Flash, Chrome 18 g e 7,5 g.
// Pendentes de logo (sem logo nos sites): Neap Tackle (Lil Dweller 60 g) e Twist & Turn Tackle. Sem loja legível: Catch, Black Magic, SnapperTackle, Lazer, Vexed, Gillies.
// Rodar:  node ferramentas/novos/oceania-1.js   (pode ser repetido)
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const marca = (f, extra) => { gravarFabricante(f); const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a);
  Object.assign(d, { country: f.country, countrySource: 'declarada', manufacturingCountry: null, logoSource: 'Site oficial da marca', ...extra, links: { website: f.website } }); gravarJson(a, d); };
const tx = s => (s || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const W = s => { const m = String(s || '').match(/(\d+(?:\.\d+)?)\s*(?:g|gm|gram|grams)\b/i); return m ? parseFloat(m[1]) : null; };

const cache = {}; const lista = async host => cache[host] ||= (await baixar(`https://${host}/products.json?limit=250`).then(JSON.parse)).products;
/** spec: { host, fab, slug, name, handles | titulo (regex), corDe(p), pt } */
async function modelo(S) {
  const todos = await lista(S.host);
  const prods = S.handles ? S.handles.map(h => todos.find(p => p.handle === h)).filter(Boolean) : todos.filter(p => S.titulo.test(p.title) && !(S.fora && S.fora.test(p.title)));
  if (!prods.length) { console.log('   ? sem produtos', S.slug); return; }
  const itens = [];
  for (const p of prods) for (const v of p.variants) {
    const vals = [v.option1, v.option2, v.option3].filter(Boolean);
    const optCor = p.options.find(o => /colou?r/i.test(o.name)); const cor = optCor ? v[`option${optCor.position}`] : S.corDe ? S.corDe(p) : 'Único';
    const w = vals.map(W).find(x => x) ?? W(p.title); if (!w || w > 60) continue;
    const img = v.featured_image?.src || p.images.find(i => i.id === v.image_id)?.src || p.images[0]?.src || null;
    itens.push({ w, cor: String(cor).trim(), img, url: `https://${S.host}/products/${p.handle}` });
  }
  if (!itens.length) { console.log('   (sem ≤60 g)', S.slug); return; }
  const pesos = [...new Set(itens.map(x => x.w))].sort((a, b) => a - b);
  const porCor = new Map(); for (const x of itens) { if (!porCor.has(x.cor)) porCor.set(x.cor, { name: x.cor, weightsG: [], image: x.img }); const c = porCor.get(x.cor); c.weightsG.push(x.w); if (!c.image) c.image = x.img; }
  const colors = [...porCor.values()].map((c, i) => ({ code: String(i + 1).padStart(2, '0'), name: c.name, nameJa: null, weightsG: [...new Set(c.weightsG)].sort((a, b) => a - b), image: c.image }));
  const usadas = new Set(colors.map(c => c.image)); const galeria = prods.flatMap(p => p.images.map(i => i.src)).filter(s => !usadas.has(s)).slice(0, 3);
  await gravarModelo({ fab: S.fab, slug: S.slug, name: S.name, url: itens[0].url, urls: [...new Set(itens.map(x => x.url))].slice(1), sizes: pesos.map(weightG => ({ weightG })), colors, galeria, description: '', features: [] });
  const a = path.join(DATA, 'jigs', S.fab, S.slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: tx(prods[0].body_html).slice(0, 500), pt: `${S.pt || ''} Cadastrado só no(s) peso(s) até 60 g: ${pesos.join(', ').replace(/\./g, ',')} g (a linha pode ter pesos maiores).`.trim() }; gravarJson(a, j); await pausa(300);
}
const aposTraco = p => p.title.split(/\s[–-]\s/).pop().replace(/^Glowbite\s+/, '').trim();
const antesTraco = p => p.title.split(/\s[–-]\s/)[0].trim();

// ---------- Samaki (AU) ----------
marca({ id: 'samaki', name: 'Samaki', country: 'AU', website: 'https://samakifishing.com/', summary: 'Marca australiana de iscas, jigs e acessórios de pesca esportiva, com loja própria. O país de fabricação não está confirmado.', history: '' }, { logo: '/images/manufacturers/samaki/logo.png', logoBg: 'light', headquarters: 'Austrália' });
for (const [h, n, pt] of [['ribcage', 'Ribcage', 'Jig de metal com perfil de costelas.'], ['ribcage-slow-fall', 'Ribcage Slow Fall', 'Versão de queda lenta do Ribcage.'], ['vortex-iron', 'Vortex Iron', 'Jig de metal "iron" para casting e jigging.'], ['torpedo-v2', 'Torpedo V2', 'Jig tipo torpedo, de queda rápida.']])
  await modelo({ host: 'samakifishing.com', fab: 'samaki', slug: h, name: n, handles: [h], pt });
// ---------- Malosi Studio (AU) ----------
marca({ id: 'malosi-studio', name: 'Malosi Studio', country: 'AU', website: 'https://malosilures.com/', summary: 'Estúdio de iscas da Gold Coast (Queensland), com loja própria. O Marksman é feito de liga de zinco.', history: '' }, { logo: '/images/manufacturers/malosi-studio/logo.png', logoBg: 'dark', headquarters: 'Gold Coast, Queensland, Austrália' });
await modelo({ host: 'malosilures.com', fab: 'malosi-studio', slug: 'marksman', name: 'Marksman', handles: ['marksman-10g', 'marksman-20g', 'marksman-40g', 'marksman-60g'], pt: 'Jig de metal de liga de zinco, em 6 cores (Jade, Flake, Chrome, Gold, Onyx e Shimmer), cada peso em uma página própria da loja.' });
// ---------- Glowbite (NZ) ----------
marca({ id: 'glowbite', name: 'Glowbite', country: 'NZ', website: 'https://glowbite.com/', summary: 'Marca da Nova Zelândia de iscas luminosas ("fishing innovators"), com loja própria: slow jigs, micro jigs, deep drop e acessórios.', history: '' }, { logo: '/images/manufacturers/glowbite/logo.png', logoBg: 'dark', headquarters: 'Nova Zelândia' });
await modelo({ host: 'glowbite.com', fab: 'glowbite', slug: 'micro-flash-micro-jig', name: 'Micro Flash Micro Jig', titulo: /Micro Flash Micro (Jig )?[–-] /, fora: /Versi/i, corDe: aposTraco, pt: 'Micro jig luminoso, 20 e 30 g, em 4 cores (Lumo Orange, Lumo Blue, Caramello e All Orange), cada cor em uma página da loja.' });
await modelo({ host: 'glowbite.com', fab: 'glowbite', slug: 'jack-flash', name: 'Jack Flash', titulo: /Jack Flash/i, corDe: aposTraco, pt: 'Slow pitch jig luminoso da Glowbite.' });
await modelo({ host: 'glowbite.com', fab: 'glowbite', slug: 'grumpy-fish-slider', name: 'Grumpy Fish Slider', titulo: /Grumpy Fish Slider Lure/i, fora: /Sumo|Squid/i, corDe: aposTraco, pt: 'Slider luminoso da Glowbite, em várias cores.' });
// ---------- Ocean Angler (NZ) ----------
marca({ id: 'ocean-angler', name: 'Ocean Angler', country: 'NZ', website: 'https://oceanangler.co.nz/', summary: 'Marca e loja de pesca de Panmure (Auckland, Nova Zelândia), com linha própria de jigs de metal, sliders e slugs. A fabricação não está confirmada.', history: '' }, { logo: '/images/manufacturers/ocean-angler/logo.png', logoBg: 'light', headquarters: 'Panmure, Auckland, Nova Zelândia' });
await modelo({ host: 'oceanangler.co.nz', fab: 'ocean-angler', slug: 'slugs', name: 'Slugs', handles: ['ocean-angler-slugs'], pt: 'Slug de metal da Ocean Angler.' });
await modelo({ host: 'oceanangler.co.nz', fab: 'ocean-angler', slug: 'fish-finger-metal-jig', name: 'Fish-Finger Metal Jig', handles: ['ocean-angler-fish-fingers'], pt: 'Jig de metal tipo "dedo de peixe".' });
await modelo({ host: 'oceanangler.co.nz', fab: 'ocean-angler', slug: 'slider', name: 'Slider', handles: ['ocean-angler-slider'], pt: 'Slider de metal da Ocean Angler.' });
// ---------- Grim Reaper Lures (NZ) ----------
marca({ id: 'grim-reaper-lures', name: 'Grim Reaper Lures', country: 'NZ', website: 'https://grimreaperlures.co.nz/', summary: 'Ateliê de Matatā (Bay of Plenty, Nova Zelândia) que faz jigs de metal à mão, em séries para kahawai, kingfish e snapper, com loja própria.', history: '' }, { logo: '/images/manufacturers/grim-reaper-lures/logo.png', logoBg: 'light', headquarters: 'Matatā, Bay of Plenty, Nova Zelândia' });
const GR = 'grimreaperlures.co.nz';
await modelo({ host: GR, fab: 'grim-reaper-lures', slug: 'kahawai-series', name: 'Kahawai Series', titulo: /Kahawai Series/i, corDe: antesTraco, pt: 'Série de jigs para kahawai.' });
await modelo({ host: GR, fab: 'grim-reaper-lures', slug: 'kingfish-series', name: 'Kingfish Series', titulo: /Kingfish/i, corDe: antesTraco, pt: 'Série de jigs para kingfish.' });
await modelo({ host: GR, fab: 'grim-reaper-lures', slug: 'snapper-series', name: 'Snapper Series', titulo: /Snapper Series/i, corDe: antesTraco, pt: 'Série de jigs para snapper.' });
await modelo({ host: GR, fab: 'grim-reaper-lures', slug: 'lumo-candy', name: 'Lumo Candy', titulo: /Lumo Candy|Candy Bars/i, corDe: p => p.title.replace(/\s*(Lumo )?Candy( Bars)?/i, '').trim(), pt: 'Jig luminoso (lumo) em barra, nas cores Blue, Orange e Pink.' });
await modelo({ host: GR, fab: 'grim-reaper-lures', slug: 'paua-flash', name: 'Paua Flash', handles: ['60g-paua-flash'], pt: 'Jig com acabamento de madrepérola paua.' });
await modelo({ host: GR, fab: 'grim-reaper-lures', slug: 'chrome-18g', name: 'Chrome 18 g', handles: ['blue-chrome-18g', 'chrome-18g'], corDe: p => p.title.replace(/\s*18g/i, '').trim(), pt: 'Jig cromado de 18 g.' });
await modelo({ host: GR, fab: 'grim-reaper-lures', slug: 'micro-7-5g', name: 'Micro 7,5 g', handles: ['green-gold-7-5g', 'black-gold-7-5g'], corDe: p => p.title.replace(/\s*7\.5g/i, '').trim(), pt: 'Micro jig de 7,5 g.' });
