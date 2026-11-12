// Oceania, lote 3 (logos enviados pelo dono): Neap Tackle (AU) e Twist & Turn Tackle (AU), ambos Shopify. Só pesos ≤ 60 g.
//   Neap: Lil Dweller 60 g.  Twist & Turn: Fire Storm 8 g, Micro Jig 14/20/35 g, Rainbow Mini 40 g, Occy Mini Flutter 45 g, Occy Flutter 52 g, Shimmer Gold Snapper 60 g.
// Rodar:  node ferramentas/novos/oceania-3.js   (pode ser repetido)
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const marca = (f, extra) => { gravarFabricante(f); const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a);
  Object.assign(d, { country: f.country, countrySource: 'declarada', manufacturingCountry: null, logoSource: 'Enviado pelo dono do projeto', ...extra, links: { website: f.website } }); gravarJson(a, d); };
const tx = s => (s || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const W = s => { const m = String(s || '').match(/(\d+(?:\.\d+)?)\s*(?:g|gm|gram|grams)(?![a-z])/i); return m ? parseFloat(m[1]) : null; };
const cache = {}; const lista = async host => cache[host] ||= (await baixar(`https://${host}/products.json?limit=250`).then(JSON.parse)).products;
async function modelo({ host, fab, slug, name, handles, pt }) {
  const todos = await lista(host); const prods = handles.map(h => todos.find(p => p.handle === h)).filter(Boolean);
  if (!prods.length) { console.log('   ? sem produtos', slug); return; }
  const itens = [];
  for (const p of prods) for (const v of p.variants) {
    const vals = [v.option1, v.option2, v.option3].filter(Boolean);
    const oc = p.options.find(o => /colou?r/i.test(o.name));
    const cor = oc ? v[`option${oc.position}`] : (p.variants.length > 1 && v.title !== 'Default Title' ? v.title : 'Único');
    const w = vals.map(W).find(x => x) ?? W(p.title); if (!w || w > 60) continue;
    const img = v.featured_image?.src || p.images.find(i => i.id === v.image_id)?.src || p.images[0]?.src || null;
    itens.push({ w, cor: String(cor).replace(/^\d+\.\s*/, '').trim(), img, url: `https://${host}/products/${p.handle}` });
  }
  if (!itens.length) { console.log('   (sem ≤60 g)', slug); return; }
  const pesos = [...new Set(itens.map(x => x.w))].sort((a, b) => a - b);
  const porCor = new Map(); for (const x of itens) { if (!porCor.has(x.cor)) porCor.set(x.cor, { name: x.cor, weightsG: [], image: x.img }); const c = porCor.get(x.cor); c.weightsG.push(x.w); if (!c.image) c.image = x.img; }
  const colors = [...porCor.values()].map((c, i) => ({ code: String(i + 1).padStart(2, '0'), name: c.name, nameJa: null, weightsG: [...new Set(c.weightsG)].sort((a, b) => a - b), image: c.image }));
  const usadas = new Set(colors.map(c => c.image)); const galeria = prods.flatMap(p => p.images.map(i => i.src)).filter(s => !usadas.has(s)).slice(0, 3);
  await gravarModelo({ fab, slug, name, url: itens[0].url, urls: [...new Set(itens.map(x => x.url))].slice(1), sizes: pesos.map(weightG => ({ weightG })), colors, galeria, description: '', features: [] });
  const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: tx(prods[0].body_html).slice(0, 500), pt: `${pt} Cadastrado só no(s) peso(s) até 60 g: ${pesos.join(', ').replace(/\./g, ',')} g (a linha pode ter pesos maiores).` }; gravarJson(a, j); await pausa(300);
}
marca({ id: 'neap-tackle', name: 'Neap Tackle', country: 'AU', website: 'https://neaptackle.com/', summary: 'Marca de jigs de Karratha (Austrália Ocidental), com loja própria. Linhas Chubee, Bottom Dweller, Kaiten, Fornicator e Lil Dweller; a fabricação não está confirmada.', history: '' }, { logo: '/images/manufacturers/neap-tackle/logo.png', logoBg: 'light', headquarters: 'Karratha, Austrália Ocidental' });
await modelo({ host: 'neaptackle.com', fab: 'neap-tackle', slug: 'lil-dweller', name: 'Lil Dweller', handles: ['lil-dweller'], pt: 'Versão "irmã mais nova" do Bottom Dweller, para pescadores jovens.' });
marca({ id: 'twist-and-turn-tackle', name: 'Twist & Turn Tackle', country: 'AU', website: 'https://twistandturntackle.com.au/', summary: 'Loja australiana com linha própria de metal jigs (slow pitch, micro e casting), vendida no site da marca. Fabricação não confirmada.', history: '' }, { logo: '/images/manufacturers/twist-and-turn-tackle/logo.png', logoBg: 'light', headquarters: 'Austrália' });
const T = 'twistandturntackle.com.au', F = 'twist-and-turn-tackle';
await modelo({ host: T, fab: F, slug: 'fire-storm-micro-jig', name: 'Fire Storm Micro Jig', handles: ['micro-jig-fire-storm-8g'], pt: 'Micro jig de metal de 40 mm.' });
await modelo({ host: T, fab: F, slug: 'micro-jig', name: 'Micro Jig', handles: ['jig-micro-14g', 'jig-micro-20g', 'jig-micro-35g'], pt: 'Micro jigs de metal em três pesos, cada um em uma página da loja.' });
await modelo({ host: T, fab: F, slug: 'rainbow-mini', name: 'Rainbow Mini', handles: ['twist-turns-rainbow-minis-40g-jigs'], pt: 'Mini jig / casting lure de 80 mm.' });
await modelo({ host: T, fab: F, slug: 'occy-mini-flutter', name: 'Occy Mini Flutter', handles: ['handmade-occy-mini-flutter-jig-50mm-45g'], pt: 'Mini flutter jig artesanal de 50 mm.' });
await modelo({ host: T, fab: F, slug: 'occy-flutter', name: 'Occy Flutter', handles: ['handmade-occy-flutter-snapper-jig-70mm-5-pack'], pt: 'Flutter jig artesanal de 70 mm para snapper (vendido em pacote de 5).' });
await modelo({ host: T, fab: F, slug: 'shimmer-gold-snapper', name: 'Shimmer Gold Snapper', handles: ['snapper-jigs-75mm-48g'], pt: 'Jig artesanal dourado para snapper, 80 mm (vendido em pacote de 5).' });
