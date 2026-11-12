// Oceania, lote 2: lojas que NÃO são Shopify (WooCommerce / site próprio), lidas pelo HTML. Só jigs ≤ 60 g.
//   Catch Fishing (NZ, WooCommerce): Beady Eye Kabura, Double Trouble, Pocket Rocket, Beta Boss, Seducer.
//   SnapperTackle (NZ, WooCommerce): Kahawai Jig, Casting Jig, Slow Pitch Jigs, Sonic Bomb.
//   Vexed (AU/NZ, site próprio): Dhu Drop 40 e 60 g (Dhu Inchiku e Dhu Slow começam em 80 g: fora).
// Ficaram de fora: Catch Boss Squid/Deep V/Tiny Trouble (a loja devolveu tela de verificação de bot, não contornado), Black Magic (sem loja, só revendedores),
//   Lazer (ver relatório). Rodar:  node ferramentas/novos/oceania-2.js
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const marca = (f, extra) => { gravarFabricante(f); const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a);
  Object.assign(d, { country: f.country, countrySource: 'declarada', manufacturingCountry: null, logoSource: 'Site oficial da marca', ...extra, links: { website: f.website } }); gravarJson(a, d); };
const dec = s => (s || '').replace(/&#8217;/g, '’').replace(/&#8211;/g, '–').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#038;/g, '&');
const tx = s => dec((s || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const W = s => { const m = String(s || '').match(/(\d+(?:\.\d+)?)\s*g\b/i); return m ? parseFloat(m[1]) : null; };
const bonito = s => String(s).replace(/[-_]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase()).replace(/\s+/g, ' ').trim();

/** WooCommerce: lê data-product_variations da página do produto. */
async function woo({ fab, slug, name, url, pt }) {
  const h = await baixar(url);
  const m = h.match(/data-product_variations="([^"]*)"/); if (!m) { console.log('   ? sem variações', slug); return; }
  const vars = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#039;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
  const itens = [];
  for (const v of vars) {
    const at = Object.entries(v.attributes || {});
    const w = at.filter(([k]) => /size|weight/i.test(k)).map(([, x]) => W(x)).find(Boolean);
    const cor = at.filter(([k]) => /colou?r/i.test(k)).map(([, x]) => x)[0];
    if (!w || w > 60) continue;
    itens.push({ w, cor: cor ? bonito(cor) : 'Único', img: v.image?.full_src || null });
  }
  await gravar({ fab, slug, name, url, pt, itens, descr: tx((h.match(/woocommerce-product-details__short-description">(.*?)<\/div>/s) || [])[1]), extras: [...h.matchAll(/woocommerce-product-gallery__image[^>]*>\s*<a href="([^"]+)"/g)].map(x => x[1]) });
}
async function gravar({ fab, slug, name, url, pt, itens, descr, extras }) {
  if (!itens.length) { console.log('   (sem ≤60 g)', slug); return; }
  const pesos = [...new Set(itens.map(x => x.w))].sort((a, b) => a - b);
  const porCor = new Map(); for (const x of itens) { if (!porCor.has(x.cor)) porCor.set(x.cor, { name: x.cor, weightsG: [], image: x.img }); const c = porCor.get(x.cor); c.weightsG.push(x.w); if (!c.image) c.image = x.img; }
  const colors = [...porCor.values()].map((c, i) => ({ code: String(i + 1).padStart(2, '0'), name: c.name, nameJa: null, weightsG: [...new Set(c.weightsG)].sort((a, b) => a - b), image: c.image }));
  const usadas = new Set(colors.map(c => c.image)); const galeria = [...new Set(extras || [])].filter(s => !usadas.has(s)).slice(0, 3);
  await gravarModelo({ fab, slug, name, url, urls: [], sizes: pesos.map(weightG => ({ weightG })), colors, galeria, description: '', features: [] });
  const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: (descr || '').slice(0, 500), pt: `${pt || ''} Cadastrado só no(s) peso(s) até 60 g: ${pesos.join(', ').replace(/\./g, ',')} g (a linha pode ter pesos maiores).`.trim() }; gravarJson(a, j); await pausa(400);
}

// ---------- Catch Fishing (NZ) ----------
marca({ id: 'catch-fishing', name: 'Catch Fishing', country: 'NZ', website: 'https://catchfishing.pro/', summary: 'Marca neozelandesa de iscas e acessórios para pesca esportiva ("Fish like a pro"), de Auckland, com loja própria. Linha de jigs de metal, slow pitch e kabura. O país de fabricação não está confirmado.', history: '' }, { logo: '/images/manufacturers/catch-fishing/logo.png', logoBg: 'light', headquarters: 'Auckland, Nova Zelândia' });
const C = 'https://catchfishing.pro/shop/';
await woo({ fab: 'catch-fishing', slug: 'double-trouble', name: 'Double Trouble', url: C + 'catch-double-trouble-jig/', pt: 'Jig de metal da Catch, em 6 cores.' });
await woo({ fab: 'catch-fishing', slug: 'beady-eye-kabura', name: 'Beady Eye Kabura', url: C + 'catch-beady-eye-kabura-jig/', pt: 'Jig kabura (cabeça de chumbo com saia).' });
await woo({ fab: 'catch-fishing', slug: 'pocket-rocket-tungsten-micro-jig', name: 'Pocket Rocket Tungsten Micro Jig', url: C + 'catch-pocket-rocket-tungsten-micro-jig/', pt: 'Micro jig de tungstênio.' });
await woo({ fab: 'catch-fishing', slug: 'beta-boss', name: 'Beta Boss', url: C + 'catch-the-boss-jig/', pt: 'Jig de metal da linha Boss.' });
await woo({ fab: 'catch-fishing', slug: 'seducer-slow-pitch-jig', name: 'Seducer Slow Pitch Jig', url: C + 'catch-the-seducer-slow-pitch-jig/', pt: 'Slow pitch jig da Catch.' });
// ---------- SnapperTackle (NZ) ----------
marca({ id: 'snappertackle', name: 'SnapperTackle', country: 'NZ', website: 'https://www.snappertackle.co.nz/', summary: 'Marca e loja neozelandesa de iscas de pesca ("SnapperTackle®"), com linha própria de jigs de metal, slow pitch e kabura. O país de fabricação não está confirmado.', history: '' }, { logo: '/images/manufacturers/snappertackle/logo.png', logoBg: 'light', headquarters: 'Nova Zelândia' });
const S = 'https://www.snappertackle.co.nz/product/';
await woo({ fab: 'snappertackle', slug: 'kahawai-jig', name: 'Kahawai Jig', url: S + 'kahawai-jig-15g-20g/', pt: 'Jig de metal para kahawai.' });
await woo({ fab: 'snappertackle', slug: 'casting-jig', name: 'Casting Jig', url: S + 'snappertackle-casting-jig/', pt: 'Jig de arremesso.' });
await woo({ fab: 'snappertackle', slug: 'slow-pitch-jigs', name: 'Slow Pitch Jigs', url: S + 'snappertackle-slow-pitch-jigs/', pt: 'Slow pitch jigs.' });
await woo({ fab: 'snappertackle', slug: 'sonic-bomb-slow-pitch-jig', name: 'Sonic Bomb Slow Pitch Jig', url: S + 'snappertackle-sonic-bomb-slow-pitch-jig/', pt: 'Slow pitch jig.' });
// ---------- Vexed (AU/NZ) ----------
marca({ id: 'vexed', name: 'Vexed', country: 'AU', website: 'https://vexedfishing.com.au/', summary: 'Marca de iscas e terminal tackle com sites na Austrália e na Nova Zelândia (preços em NZ$ no site neozelandês). O país de origem segue a planilha (Austrália); a fabricação não está confirmada.', history: '' }, { logo: '/images/manufacturers/vexed/logo.png', logoBg: 'light', headquarters: 'Austrália / Nova Zelândia' });
{
  const url = 'https://vexed.co.nz/products/vexed-dhu-drop'; const h = await baixar(url);
  const itens = [...h.matchAll(/<span class="cname">(\d+)g \/ ([^<]+)<\/span>/g)].map(m => ({ w: +m[1], cor: bonito(m[2].toLowerCase()), img: null })).filter(x => x.w <= 60);
  const imgs = [...new Set([...h.matchAll(/(\/media\/[0-9a-f]{2}\/[0-9a-f]+-1200\.webp)/g)].map(m => 'https://vexed.co.nz' + m[1]))];
  await gravar({ fab: 'vexed', slug: 'dhu-drop', name: 'Dhu Drop', url, itens, extras: imgs.slice(0, 4), descr: '', pt: 'Jig de metal com glow, em 9 cores (a loja não associa foto a cada cor).' });
}
