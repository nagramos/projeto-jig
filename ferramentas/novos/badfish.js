// BADFISH (Chile, origem confirmada pelo dono), via loja Blue Fishing: jigs até 60 g (Sardine, Crazy Combat, Big Combat, Little Combat). Fora: Distance Sinking e demais plugs, vinilos e linhas.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, PUBLIC, lerJson, gravarJson, baixar } from '../lib/comum.js';
const H = 'https://bluefishing.cl/producto/';
const patch = (slug, fn) => { const a = path.join(DATA, 'jigs/badfish', slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };
gravarFabricante({ id: 'badfish', name: 'BADFISH', nameJa: null, country: 'CL', website: 'https://bluefishing.cl/categoria-producto/todos-los-productos/marcas/badfish/', summary: 'Marca chilena de iscas e equipamentos de pesca (jigs, iscas de rio como as linhas Assassin, plugs e linhas multifilamento). Não tem site próprio verificado: vende por lojas como a Blue Fishing.' });
{ const dest = path.join(PUBLIC, 'images/manufacturers/badfish/logo.png'); fs.mkdirSync(path.dirname(dest), { recursive: true });
  const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="160"><rect width="600" height="160" fill="#ffffff"/><text x="300" y="105" font-family="Arial Black, Helvetica, sans-serif" font-size="84" font-weight="900" text-anchor="middle" fill="#b3261e" letter-spacing="4">BADFISH</text></svg>');
  await sharp(svg).png().toFile(dest);
  const a = path.join(DATA, 'manufacturers/badfish.json'); const d = lerJson(a); Object.assign(d, { logo: '/images/manufacturers/badfish/logo.png', logoBg: 'light', logoSource: 'Texto da marca (não foi encontrado logo oficial em fonte acessível)', countrySource: 'declarada', manufacturingCountry: null }); gravarJson(a, d); }
const norm = s => String(s).normalize('NFKC').replace(/\s+/g, ' ').trim();
const chave = s => s.toLowerCase().replace(/[\s-]/g, '');
async function variantes(slug) {
  const h = await baixar(H + slug + '/'); const m = h.match(/data-product_variations="([^"]*)"/); if (!m) return [];
  const dec = m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#039;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  return JSON.parse(dec).map(v => { const at = v.attributes || {}; const peso = Object.entries(at).find(([k]) => /peso/.test(k))?.[1]; const cor = Object.entries(at).find(([k]) => /color/.test(k))?.[1];
    return { w: peso ? parseFloat(String(peso).replace(',', '.')) : null, cor: cor ? norm(cor) : null, img: v.image?.full_src || null }; });
}
const M = [
  { slug: 'sardine', name: 'Sardine', pages: ['badfish-jig-sardine-20-y-30-gr', 'badfish-sardine-40-gr', 'badfish-sardine-50-gr', 'badfish-sardine-60-gr'], len: 75, pt: 'Metal jig de silhueta de sardinha, 7,5 cm, de 20 a 60 g, em 10 cores (Blue Sardine, Rose Sardine, Peje Holog, Peje, Natural, Blue Rey, Red Head, Rose, Blue e Holographic).' },
  { slug: 'crazy-combat', name: 'Crazy Combat', pages: ['badfish-crazy-combat-20-30gr', 'badfish-crazy-combat-40-50gr'], len: null, pt: 'Metal jig da linha Combat, de 20, 30, 40 e 50 g, em 7 cores (Silver Point, Shiny Sardine e outras). A loja não informa o comprimento.' },
  { slug: 'big-combat', name: 'Big Combat', pages: ['badfish-big-combat-20-30gr', 'badfish-big-combat-40-50gr'], len: 80, pt: 'Metal jig da linha Combat, 80 mm, de 20, 30, 40 e 50 g, em 7 cores (Shiny Sardine, Silver Sardine, Rose Point, Sardine Holografic, Blue Sardine, Silver Point e Pink Sardine).' },
  { slug: 'little-combat', name: 'Little Combat', pages: ['badfish-jig-little-combat-5gr', 'badfish-jig-little-combat-7gr', 'badfish-jig-little-combat-10gr', 'badfish-jig-little-combat-12gr'], len: 80, pt: 'Jig de pesca leve (light jigging), de 5, 7, 10 e 12 g, em 7 cores; a loja informa 80 mm para todos os pesos.' },
];
for (const m of M) {
  const vs = []; for (const p of m.pages) vs.push(...await variantes(p));
  const cores = new Map(), pesos = new Set();
  for (const v of vs) { if (v.w == null || v.w > 60 || !v.cor) continue; pesos.add(v.w); const k = chave(v.cor);
    const c = cores.get(k) || { code: String(cores.size + 1).padStart(2, '0'), nameJa: null, name: v.cor, image: v.img, weightsG: [] }; if (!c.weightsG.includes(v.w)) c.weightsG.push(v.w); if (!c.image) c.image = v.img; cores.set(k, c); }
  await gravarModelo({ fab: 'badfish', slug: m.slug, name: m.name, nameJa: null, url: H + m.pages[0] + '/', urls: m.pages.slice(1).map(p => H + p + '/'), sizes: [...pesos].sort((a, b) => a - b).map(w => ({ weightG: w, lengthMm: m.len })),
    colors: [...cores.values()].map(c => ({ ...c, weightsG: c.weightsG.sort((a, b) => a - b) })), galeria: [], videos: [], description: '', features: [] });
  patch(m.slug, j => { j.description.pt = m.pt + ' Dados e fotos da loja Blue Fishing (Chile), pois a marca não tem site próprio verificado.'; j.status = 'extracted'; });
}
