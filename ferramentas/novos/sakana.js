// SAKANA Fishing Tackle (Chile), pacote do GPT (16/11/2026) + loja Blue Fishing (revendedor oficial listado). A marca não tem site próprio (só Instagram); os dados e as fotos vêm da loja.
// Entram só os pesos até 60 g: Yukimura, Sanada, Takamura, Jigu Shore, Jigu Tournament, Shinkai Offender (60 g), Shinkai Slow, Shinkai Deep, Beach Runner (60 g) e as vibrações Aokura (31/40 g) e Gunba (30 g).
// Fora: Shinkai Slow 100–250 g, Jigu Slow 80 g, Beach Runner 80–120 g etc. (acima de 60 g); Kosen e demais minnows; vinilos e jig heads.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, PUBLIC, lerJson, gravarJson, baixar } from '../lib/comum.js';
const H = 'https://bluefishing.cl/producto/';
const patch = (slug, fn) => { const a = path.join(DATA, 'jigs/sakana', slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };
gravarFabricante({ id: 'sakana', name: 'SAKANA', nameJa: null, country: 'CL', website: 'https://www.instagram.com/sakanafishingtackle/', summary: 'Marca chilena de equipamentos e iscas de pesca (SAKANA Fishing Tackle, registro INAPI 1435260), com jigs metálicos para shore jigging e jigging lento. A marca não tem site próprio verificado: vende por lojas como a Blue Fishing. O país de fabricação não foi verificado.' });
{ const dest = path.join(PUBLIC, 'images/manufacturers/sakana/logo.png'); fs.mkdirSync(path.dirname(dest), { recursive: true });
  const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="160"><rect width="600" height="160" fill="#ffffff"/><text x="300" y="105" font-family="Arial Black, Helvetica, sans-serif" font-size="88" font-weight="900" text-anchor="middle" fill="#11213a" letter-spacing="6">SAKANA</text></svg>');
  await sharp(svg).png().toFile(dest);
  const a = path.join(DATA, 'manufacturers/sakana.json'); const d = lerJson(a); Object.assign(d, { logo: '/images/manufacturers/sakana/logo.png', logoBg: 'light', logoSource: 'Texto da marca (não foi encontrado logo oficial em fonte acessível)', countrySource: 'declarada', manufacturingCountry: null }); gravarJson(a, d); }

const norm = s => String(s).normalize('NFKC').replace(/\s+/g, ' ').trim();
const nomeCor = s => norm(s).replace(/^\d{1,2}\s*-\s*/, '').replace(/^COLOR\s*#?/i, '').replace(/^Read Head$/i, 'Red Head').trim();
const chave = s => s.toLowerCase().replace(/[\s-]/g, '');
async function variantes(slug) {
  const h = await baixar(H + slug + '/'); const m = h.match(/data-product_variations="([^"]*)"/); if (!m) return [];
  const dec = m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#039;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  return JSON.parse(dec).map(v => { const at = v.attributes || {}; const peso = Object.entries(at).find(([k]) => /peso/.test(k))?.[1]; const cor = Object.entries(at).find(([k]) => /color|modelo/.test(k))?.[1];
    return { w: peso ? parseFloat(String(peso).replace(',', '.')) : null, cor: cor ? nomeCor(cor) : null, img: v.image?.full_src || v.image?.src || null }; });
}
const M = [
  { slug: 'yukimura', name: 'Yukimura', pages: ['sakana-jig-yukimura-30-y-40gr', 'sakana-jig-yukimura-50-y60gr'], tipo: 'jig', pt: 'Metal jig compacto e alongado, de acabamento holográfico reflexivo e ação de afundamento (sinking), com assist hook simples na frente e cauda de fibras sintéticas visíveis. Para shore jigging. 30, 40, 50 e 60 g, 15 cores.' },
  { slug: 'sanada', name: 'Sanada', pages: ['sakana-jig-sanada-30-y-40-gr', 'sakana-jig-sanada-50-y-60-gr'], tipo: 'blade', pt: 'Metal jig com blade giratório atrás (spinner): perfil compacto e aerodinâmico, assist hook com fibras coloridas na frente e anzol triplo com paleta metálica giratória na cauda. Comprimento de 7 a 8 cm. Para shore jigging, jigging leve e recolhida linear. 30, 40, 50 e 60 g, 15 cores. Jig com lâmina.' },
  { slug: 'takamura', name: 'Takamura', pages: ['sakana-jig-takamura-30-y-40-gr', 'sakana-jig-takamura-50-y-60-gr'], tipo: 'blade', pt: 'Metal jig compacto e hidrodinâmico com uma paleta metálica na frente (e não atrás). 30, 40, 50 e 60 g, 15 cores. Jig com lâmina.' },
  { slug: 'jigu-shore', name: 'Jigu Shore', pages: ['sakana-jigu-shore-30-y-40', 'sakana-jigu-shore-50-y-60gr-copia'], tipo: 'jig', pt: 'Metal jig de shore jigging com assist hook BKK, em 8 cores (Barbie, Fury, Ocean, Pink, Red Head, Sardine, Sea Tiger e Yin). 30, 40, 50 e 60 g.' },
  { slug: 'jigu-tournament', name: 'Jigu Tournament', pages: ['sakana-jigu-tournament-30by-40', 'sakana-jigu-tournament-50-y-60g'], tipo: 'jig', len: { 30: 65, 40: 65 }, pt: 'Versão Tournament do Jigu: metal jig com assist hooks BKK, 65 mm (30 e 40 g), em 8 cores. 30, 40, 50 e 60 g.' },
  { slug: 'shinkai-offender', name: 'Shinkai Offender', pages: ['sakana-jig-shinkai-offender-60grs'], tipo: 'jig', w: 60, len: { 60: 100 }, pt: 'Jig metálico de jigging lento (slow fall) para costa e barco, 100 mm e 60 g, com dois anzóis; 8 cores. A linha chega a 150 g; aqui entra só o de 60 g.' },
  { slug: 'shinkai-slow', name: 'Shinkai Slow', pages: ['sakana-shinkai-slow-80gr-y-60gr'], tipo: 'jig', pt: 'Jig de jigging lento (kayak e barco) com acabamento GLOW em várias cores (001 a 008), para sierra, corvina, palometa e vidriola. A linha vai de 60 a 250 g; aqui entra só o de 60 g.' },
  { slug: 'shinkai-deep', name: 'Shinkai Deep', pages: ['sakana-shinkai-deep-60gr-y-80g'], tipo: 'jig', pt: 'Jig de jigging lento para águas mais fundas (kayak e barco), com acabamento GLOW em várias cores (001 a 009). A linha vai de 60 a 150 g; aqui entra só o de 60 g.' },
  { slug: 'beach-runner', name: 'Beach Runner', pages: ['sakana-beach-runner-60gr-y-80gr'], tipo: 'jig', pt: 'Jig metálico para costa e kayak com acabamento GLOW em várias cores (001 a 009). A linha vai de 60 a 120 g; aqui entra só o de 60 g.' },
  { slug: 'aokura', name: 'Aokura', pages: ['sakana-aokura-31g-y-40g'], tipo: 'vib', pt: 'Metal vibration (VIB) de 31 e 40 g, em cores como Pink Sardine, Red Head e Dark Pink. Entrou por decisão do dono (vibração).' },
  { slug: 'gunba', name: 'Gunba', pages: ['sakana-metalvib-gunba-30g-74mm'], tipo: 'vib', w: 30, len: { 30: 74 }, pt: 'Metal vibration (VIB) de afundamento (sinking), 74 mm e 30 g, em 7 cores (Natural Sardine, Sardine Special, Blue Especial, Pink Sardine, Red Head, Sardine e Purple Sardine). Entrou por decisão do dono (vibração).' },
];
for (const m of M) {
  const vs = []; for (const p of m.pages) vs.push(...await variantes(p));
  const cores = new Map(); const pesos = new Set();
  for (const v of vs) { const w = v.w ?? m.w ?? null; if (w == null || w > 60) continue; if (!v.cor) continue; pesos.add(w);
    const c = cores.get(chave(v.cor)) || { code: String(cores.size + 1).padStart(2, '0'), nameJa: null, name: v.cor, image: v.img, weightsG: [] }; if (!c.weightsG.includes(w)) c.weightsG.push(w); if (!c.image) c.image = v.img; cores.set(chave(v.cor), c); }
  if (!pesos.size) { console.log('! sem pesos ≤60 g:', m.slug); continue; }
  const sizes = [...pesos].sort((a, b) => a - b).map(w => ({ weightG: w, lengthMm: m.len?.[w] ?? null }));
  await gravarModelo({ fab: 'sakana', slug: m.slug, name: m.name, nameJa: null, url: H + m.pages[0] + '/', urls: m.pages.slice(1).map(p => H + p + '/'), sizes,
    colors: [...cores.values()].map(c => ({ ...c, weightsG: c.weightsG.sort((a, b) => a - b), image: c.image })), galeria: [], videos: [], description: '', features: [] });
  patch(m.slug, j => { j.description.pt = m.pt + ' Dados e fotos da loja Blue Fishing (Chile), pois a marca não tem site próprio.'; j.status = 'extracted'; });
}
