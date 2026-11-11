// México e América Central, lote 1 (planilha do ChatGPT de 2026-11-11): só marcas com site próprio, jigs ≤ 60 g.
//   Jansen Inshore Tackle (MX, WooCommerce): Chiko 40/60 g, Misil 60 g, Sardina 30 g, Sniper 50 g.
//   Viviendo la Pesca (CR; lido no catálogo Shopify da loja Angler.cr): 10 jigs de metal até 60 g.
//   Kraken CR (CR, Shopify): Micro Jigs Kraken 10/20/30 g.
// Fora: Jimy Jigs, Kraken Lures MX, Fercho, Onyx e Hooked (só Mercado Libre, Facebook ou Pescafacil, sem site próprio);
//   Jansen Filoso, Sensei e Hamachi (sem peso/foto na página); jigs de Viviendo la Pesca acima de 60 g, bucktails, spoons e jig heads.
// Rodar:  node ferramentas/novos/latam-1.js   (pode ser repetido)
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const marca = (f, extra) => { gravarFabricante(f); const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a);
  Object.assign(d, { country: f.country, countrySource: 'declarada', manufacturingCountry: null, ...extra, links: { website: f.website } }); gravarJson(a, d); };
const cap = s => s.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
const tx = s => (s || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const slugDe = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ---------- Jansen ----------
marca({ id: 'jansen', name: 'Jansen Inshore Tackle', country: 'MX', website: 'https://jansen.mx/', summary: 'Marca mexicana de equipamento de pesca costeira (inshore) com sede em Cabo San Lucas / San José del Cabo, Baja California Sur: iscas, jigs, varas e carretilhas. A fabricação não está confirmada.', history: '' },
  { headquarters: 'Cabo San Lucas, Baja California Sur, México', logo: '/images/manufacturers/jansen/logo.png', logoBg: 'light', logoSource: 'Site oficial da marca' });
const JN = [['chiko', 'Chiko', 'Jig de metal da linha Jansen.'], ['misil', 'Misil', 'Jig de metal (modelo Misil).'], ['sardina', 'Sardina', 'Jig de metal em forma de sardinha.'], ['sniper', 'Sniper', 'Jig de metal (modelo Sniper), na versão de 50 g (1 1/2 oz).']];
for (const [h, nome, nota] of JN) {
  const url = `https://jansen.mx/producto/${h}/`; const p = await baixar(url);
  const vs = JSON.parse((p.match(/data-product_variations="([^"]+)"/) || [, '[]'])[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
  const itens = vs.map(v => { const w = parseInt(((v.attributes.attribute_pa_peso || '').match(/(\d+)-?gr$/) || [])[1] || 0, 10); const cor = cap(v.attributes.attribute_pa_color || '');
    const img = v.image?.full_src && !/FOTO-NO-DISPONIBLE/.test(v.image.full_src) ? v.image.full_src : null; return { w, cor, img }; }).filter(x => x.w && x.w <= 60);
  if (!itens.length) { console.log('   (sem peso ≤ 60 g)', h); continue; }
  const pesos = [...new Set(itens.map(x => x.w))].sort((a, b) => a - b);
  const porCor = new Map(); for (const x of itens) { const k = x.cor || 'Único'; if (!porCor.has(k)) porCor.set(k, { name: k, weightsG: [], image: x.img }); const c = porCor.get(k); c.weightsG.push(x.w); if (!c.image) c.image = x.img; }
  const colors = [...porCor.values()].map((c, i) => ({ code: String(i + 1).padStart(2, '0'), name: c.name, nameJa: null, weightsG: c.weightsG, image: c.image }));
  const galeria = [...new Set([...p.matchAll(/https:\/\/jansen\.mx\/wp-content\/uploads\/[^"' ]+?-900x464\.jpg/g)].map(m => m[0].replace('-900x464', '')))].filter(u => !/FOTO-NO-DISPONIBLE/.test(u)).slice(0, 3);
  await gravarModelo({ fab: 'jansen', slug: h, name: nome, url, sizes: pesos.map(weightG => ({ weightG })), colors, galeria, description: '', features: [] });
  const a = path.join(DATA, 'jigs/jansen', h + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: `${nota} Cadastrado só no(s) peso(s) até 60 g: ${pesos.join(', ')} g (a linha pode ter pesos maiores). Cores em espanhol, como na loja.` }; gravarJson(a, j); await pausa(300);
}

// ---------- Viviendo la Pesca ----------
marca({ id: 'viviendo-la-pesca', name: 'Viviendo la Pesca', country: 'CR', website: 'https://viviendolapesca.com/', summary: 'Marca da Costa Rica de equipamento e iscas de pesca (VP), vendida pela loja Angler.cr. Faz jigs de metal, iscas de superfície, de lula, spoons, varas e acessórios. O país de fabricação não está confirmado.', history: '' },
  { headquarters: 'Costa Rica', logo: '/images/manufacturers/viviendo-la-pesca/logo.png', logoBg: 'dark', logoSource: 'Site oficial da marca' });
const todos = (await baixar('https://angler.cr/collections/productos-de-la-marca-viviendolapesca/products.json?limit=250').then(JSON.parse)).products;
const VP = [/Blade Jig/, /Micro Jig/, /Metal Shake/, /Pigeon Slow Jig/, /Magnum Jig/, /Iron Axe/, /Candy Jig/, /Belly Jig/, /Dragger Jig/, /Prey Jig/];
for (const re of VP) {
  const p = todos.find(x => re.test(x.title) && /Señuelo/i.test(x.title)); if (!p) { console.log('   ? não achei', re); continue; }
  const nome = (p.title.match(/VP\s+(.*?)(?:\s+(?:de|en|para|con|-|–)\s|\s*$)/) || [])[1] || p.title; const nomeLimpo = /Metal Shake/.test(p.title) ? 'Metal Shake' : /Iron Axe/.test(p.title) ? 'Iron Axe Jig' : nome.trim();
  const optP = p.options.find(o => /Peso|Tamaño/i.test(o.name)); const optC = p.options.find(o => /Color/i.test(o.name));
  const tituloW = (p.title.match(/(\d+)\s*g\b/) || [])[1];
  const itens = p.variants.map(v => { const val = optP ? v[`option${optP.position}`] : ''; const w = parseFloat(((val || '').match(/(\d+(?:\.\d+)?)\s*(?:g|gramos)/i) || [])[1] || tituloW || 0); const len = parseInt(((val || '').match(/(\d+)\s*cm/i) || [])[1] || 0, 10) * 10 || null;
    const cor = optC ? v[`option${optC.position}`] : 'Único'; const img = v.featured_image?.src || p.images.find(i => i.id === v.image_id)?.src || null; return { w, len, cor, img }; }).filter(x => x.w && x.w <= 60 && !/Set/i.test(x.cor) && !/All Color/i.test(x.cor));
  if (!itens.length) { console.log('   (sem ≤60 g)', p.title); continue; }
  const pesos = [...new Set(itens.map(x => x.w))].sort((a, b) => a - b);
  const sizes = pesos.map(weightG => ({ weightG, lengthMm: itens.find(x => x.w === weightG && x.len)?.len ?? null }));
  const porCor = new Map(); for (const x of itens) { if (!porCor.has(x.cor)) porCor.set(x.cor, { name: x.cor, weightsG: [], image: x.img }); const c = porCor.get(x.cor); c.weightsG.push(x.w); if (!c.image) c.image = x.img; }
  const colors = [...porCor.values()].map((c, i) => ({ code: String(i + 1).padStart(2, '0'), name: c.name, nameJa: null, weightsG: [...new Set(c.weightsG)].sort((a, b) => a - b), image: c.image }));
  const usadas = new Set(colors.map(c => c.image)); const galeria = p.images.map(i => i.src).filter(s => !usadas.has(s)).slice(0, 3);
  const slug = slugDe(nomeLimpo);
  await gravarModelo({ fab: 'viviendo-la-pesca', slug, name: nomeLimpo, url: `https://angler.cr/products/${p.handle}`, sizes, colors, galeria, description: '', features: [] });
  const a = path.join(DATA, 'jigs/viviendo-la-pesca', slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: `Jig de metal da Viviendo la Pesca (VP), cadastrado só no(s) peso(s) até 60 g: ${pesos.join(', ')} g (a linha pode ter pesos maiores). ${tx(p.body_html).slice(0, 380)}` }; gravarJson(a, j); await pausa(300);
}

// ---------- Kraken CR ----------
marca({ id: 'kraken-cr', name: 'Kraken CR', country: 'CR', website: 'https://krakentiendacr.com/', summary: 'Loja e marca de pesca da Costa Rica (Guácimo, Limón, segundo a loja). Só os Micro Jigs Kraken foram cadastrados; a composição metálica não é descrita na página.', history: '' },
  { headquarters: 'Guácimo, Limón, Costa Rica', logo: '/images/manufacturers/kraken-cr/logo.png', logoBg: 'light', logoSource: 'Site oficial da marca' });
{ const p = (await baixar('https://krakentiendacr.com/products/micro-jigs-kraken.json').then(JSON.parse)).product;
  const itens = p.variants.map(v => { const [cor, peso] = v.title.split(' / '); return { cor, w: parseFloat(peso), img: v.featured_image?.src || p.images.find(i => i.id === v.image_id)?.src || null }; }).filter(x => x.w && x.w <= 60);
  const pesos = [...new Set(itens.map(x => x.w))].sort((a, b) => a - b);
  const porCor = new Map(); for (const x of itens) { if (!porCor.has(x.cor)) porCor.set(x.cor, { name: x.cor, weightsG: [], image: x.img }); const c = porCor.get(x.cor); c.weightsG.push(x.w); if (!c.image) c.image = x.img; }
  const colors = [...porCor.values()].map((c, i) => ({ code: String(i + 1).padStart(2, '0'), name: c.name, nameJa: null, weightsG: c.weightsG, image: c.image }));
  const usadas = new Set(colors.map(c => c.image));
  await gravarModelo({ fab: 'kraken-cr', slug: 'micro-jigs-kraken', name: 'Micro Jigs Kraken', url: 'https://krakentiendacr.com/products/micro-jigs-kraken', sizes: pesos.map(weightG => ({ weightG })), colors, galeria: p.images.map(i => i.src).filter(s => !usadas.has(s)).slice(0, 3), description: '', features: [] });
  const a = path.join(DATA, 'jigs/kraken-cr/micro-jigs-kraken.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: `Micro jigs da loja Kraken CR, de ${pesos.join(', ')} g. A página diz apenas "bonitos e baratos" e não descreve o material; cores em espanhol, como na loja.` }; gravarJson(a, j); }
