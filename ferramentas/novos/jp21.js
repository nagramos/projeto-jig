// JP-21 (Chile e América do Sul): Corvinator (Peru; Jig Jack, Jig Flash, Jig Son, K-Vib e S-Vib) e MickyBaits (Chile; MicroJig).
// Fora, aguardando confirmação do dono: Eduar2 Pesca (origem chilena provável, sem fonte oficial). SAKANA/BADFISH: nada novo.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, PUBLIC, lerJson, gravarJson, baixar } from '../lib/comum.js';
const patch = (fab, slug, fn) => { const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };
const logo = async (id, url, bg, src) => { const dest = path.join(PUBLIC, `images/manufacturers/${id}/logo.png`); fs.mkdirSync(path.dirname(dest), { recursive: true });
  await sharp(await baixar(url, { binario: true })).trim().resize({ width: 500, withoutEnlargement: true }).png().toFile(dest);
  const a = path.join(DATA, 'manufacturers', id + '.json'); const d = lerJson(a); Object.assign(d, { logo: `/images/manufacturers/${id}/logo.png`, logoBg: bg, logoSource: src || url, countrySource: 'declarada', manufacturingCountry: null }); gravarJson(a, d); };

// ---------- Corvinator (Peru) ----------
gravarFabricante({ id: 'corvinator', name: 'Corvinator', nameJa: null, country: 'PE', website: 'https://corvinator.com/', headquarters: 'Carmen de la Legua Reynoso (Callao)', summary: 'Marca peruana de iscas e acessórios de pesca esportiva (jigs, vibrações, iscas de superfície, jig heads e vinilos), com site e loja próprios. Tem contato comercial no Chile.' });
await logo('corvinator', 'https://corvinator.com/wp-content/uploads/2026/07/LOGO-CORVINATOR-FONDO-BLANCO-AI-e1784957631841.png', 'light');
const S = (await baixar('https://corvinator.com/wp-json/wc/store/v1/products?per_page=100').then(JSON.parse));
const P = n => S.find(p => p.permalink.split('/').filter(Boolean).pop() === n);
const num = s => parseFloat(String(s).replace(/[^\d.]/g, ''));
const esp = [
  { slug: 'jig-jack', name: 'Jig Jack', api: 'jig-jack-40gr-60gr', foto: { 'Pinky': '2024/07/JIG-JACK-60G-PINKY-2-2-600x600.png', 'Lucky Blue': '2024/07/JIG-JACK-60G-LUCKY-BLUE-600x600.png', 'Cotton': '2024/07/JIG-JACK-COTTON-600x600.png', 'Lucky Pink': '2024/07/JIG-JACK-LUCKY-PINKY-600x600.png' }, pt: 'Metal jig da Corvinator para casting e jigging, 40 e 60 g, em 19 cores (Lucky Pink, Lucky Blue, Cotton, Pinky, Blush Killer, Blue Candy, Géminis, Blue Zebra, Dark Géminis, Green Killer, Anchoveta, Pejerrey, Caballita, Camotillo e outras). A foto oficial por cor existe só para as quatro primeiras; nas demais a foto é ilustrativa. A página também mostra uma opção de 30 sem unidade, que não foi incluída.' },
  { slug: 'jig-flash', name: 'Jig Flash', api: 'jig-flash-40gr-50gr', pt: 'Metal jig Corvinator pensado para resistência, durabilidade e boa apresentação diante de predadores, 40 e 50 g, nas cores disponíveis na loja (Chifero, Natural Green, Pink Camotillo, Blue Camotillo, Lucky Pink e outras), com foto oficial de cada uma; a linha traz 12 cores no total.' },
  { slug: 'jig-son', name: 'Jig Son', api: 'jig-son-50gr', len: { 50: 65 }, pt: 'Metal jig de 50 g e 65 mm (medida da revenda Pesca Aventura), em 6 cores com foto oficial (Clown II, Bloody, Orange Clown, Pink Zebra, Blue Killer e Géminis).' },
  { slug: 'k-vib', name: 'K-Vib', api: 'vibrador-k-vib-40-gr-110-mm', len: { 40: 110 }, tipo: 'vib', pt: 'Metal vibration (VIB) de 40 g e 110 mm, em 11 cores com foto oficial (Pejerrey, Lucky Pink, Red Head, Lucky Blue, Pinky, Pejerrey Natural, Caballa, Pink Zebra, Natural Green, Lemon). Entrou por decisão do dono (vibração).' },
  { slug: 's-vib', name: 'S-Vib', api: 's-vib-pack-2-und-25gr', len: { 25: 95 }, tipo: 'vib', pt: 'Metal vibration (VIB) de 25 g e 95 mm, vendida em pack de 2 unidades, em 11 cores (Pejerrey Natural, Caballa, Borrachito Natural, Krill Natural, Clear Blue Camotillo, Clear Pink Camotillo, Chifero, Yellow Clown, Green Chifero, Superman e Clear Pejerrey). Entrou por decisão do dono (vibração).' },
];
for (const m of esp) {
  const p = P(m.api); if (!p) { console.log('! sem produto', m.api); continue; }
  const imgs = p.images.map(i => i.src); const hero = imgs[0];
  const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const n2 = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\.[a-z]+$/, '').replace(/[^a-z]/g, '').replace(/ll/g, 'ii');
  const foto = c => m.foto?.[c] ? 'https://corvinator.com/wp-content/uploads/' + m.foto[c] : imgs.find((u, i) => i > 0 && [n2(c), 'jigflash' + n2(c)].includes(n2(u.split('/').pop()))) || null;
  const pesoDefault = m.len ? Number(Object.keys(m.len)[0]) : null;
  const cores = new Map(), pesos = new Set();
  const terms = p.attributes.find(x => /color/i.test(x.name))?.terms.map(t => t.name) || [];
  if (p.attributes.some(x => /peso/i.test(x.name))) {
    for (const v of p.variations) { const at = Object.fromEntries(v.attributes.map(a => [a.name.toLowerCase(), a.value])); const w = num(at.peso); const c = at.color; if (!c || !(w <= 60)) continue; pesos.add(w);
      const x = cores.get(c) || { code: String(cores.size + 1).padStart(2, '0'), nameJa: null, name: c, image: foto(c), weightsG: [] }; if (!x.weightsG.includes(w)) x.weightsG.push(w); cores.set(c, x); }
  } else for (const c of terms) { pesos.add(pesoDefault); cores.set(c, { code: String(cores.size + 1).padStart(2, '0'), nameJa: null, name: c, image: foto(c), weightsG: [pesoDefault] }); }
  await gravarModelo({ fab: 'corvinator', slug: m.slug, name: m.name, nameJa: null, url: p.permalink, sizes: [...pesos].sort((a, b) => a - b).map(w => ({ weightG: w, lengthMm: m.len?.[w] ?? null })),
    colors: [...cores.values()].map(c => ({ ...c, weightsG: c.weightsG.sort((a, b) => a - b) })), galeria: hero ? [hero] : [], videos: [], description: '', features: [] });
  patch('corvinator', m.slug, j => { j.images.main = j.images.gallery[0] || j.images.main; j.description.pt = m.pt; j.status = 'extracted'; });
}

// ---------- MickyBaits (Chile) ----------
gravarFabricante({ id: 'mickybaits', name: 'MickyBaits', nameJa: null, country: 'CL', website: 'https://mickybaits.cl/', headquarters: 'Chillán Viejo, Ñuble', summary: 'Marca chilena de iscas artificiais para pesca esportiva (Chillán Viejo, região de Ñuble): minnows, spinners, iscas para trucha e pejerrey e o MicroJig. O local de fabricação não foi comprovado.' });
await logo('mickybaits', 'https://mickybaits.cl/images/footer_logo.png', 'dark');
const MB = 'https://mickybaits.cl/images/stories/virtuemart/product/';
const mb = [['Pink Orange', 8, 40, 'MicroJIg-Pink-Orange-4cm-8gr.jpg'], ['Pink', 8, 40, 'MicroJig-Pink-4cm-8gr.jpg'], ['Pink', 10, 45, 'MicroJig_Pink8.jpg'], ['RedHead', 10, 50, 'MicroJig_RedHead.jpg'], ['Green', 10, 45, 'MicroJig_Green.jpg'], ['Blue', 10, 45, 'MicroJig_Blue.jpg']];
const mcores = new Map(); for (const [c, w, , img] of mb) { const x = mcores.get(c) || { code: String(mcores.size + 1).padStart(2, '0'), nameJa: null, name: c, image: MB + img, weightsG: [] }; x.weightsG.push(w); mcores.set(c, x); }
await gravarModelo({ fab: 'mickybaits', slug: 'microjig', name: 'MicroJig', nameJa: null, url: 'https://mickybaits.cl/index.php/catalogo/senuelos-para-jureles', sizes: [{ weightG: 8, lengthMm: 40 }, { weightG: 10, lengthMm: 45 }],
  colors: [...mcores.values()], galeria: [], videos: [], description: 'Señuelo tipo jig para pesca de jureles, cabinza, pejerrey y otros peces desde muelle.', features: [] });
patch('mickybaits', 'microjig', j => { j.images.main = j.colors[0]?.image || j.images.main; j.description.pt = 'Micro jig metálico para lances longos e pesca de costa e de molhe (jurel, cabinza, pejerrey e outros). 8 g (40 mm) e 10 g (45 mm; a cor RedHead mede 50 mm), em 6 combinações oficiais de cor e peso: Pink Orange 8 g, Pink 8 g, Pink 10 g, RedHead 10 g, Green 10 g e Blue 10 g. A cor Pink existe nos dois pesos, com fotos diferentes; aqui vale a foto do 8 g.'; j.status = 'extracted'; });

// ---------- Eduar2 Pesca (Chile, origem confirmada pelo dono), via loja Hunter Fishing ----------
gravarFabricante({ id: 'eduar2-pesca', name: 'Eduar2 Pesca', nameJa: null, country: 'CL', website: 'https://hunterfishing.cl/?s=eduar2&post_type=product', summary: 'Marca chilena de jigs metálicos leves (micro jigs para pejerrey, trucha e peces de roca), artesanal, vendida principalmente na loja Hunter Fishing. Não tem site próprio verificado.' });
{ const dest = path.join(PUBLIC, 'images/manufacturers/eduar2-pesca/logo.png'); fs.mkdirSync(path.dirname(dest), { recursive: true });
  const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="160"><rect width="600" height="160" fill="#ffffff"/><text x="300" y="100" font-family="Arial Black, Helvetica, sans-serif" font-size="68" font-weight="900" text-anchor="middle" fill="#0b4f8a" letter-spacing="2">EDUAR2 PESCA</text></svg>');
  await sharp(svg).png().toFile(dest);
  const a = path.join(DATA, 'manufacturers/eduar2-pesca.json'); const d = lerJson(a); Object.assign(d, { logo: '/images/manufacturers/eduar2-pesca/logo.png', logoBg: 'light', logoSource: 'Texto da marca (não foi encontrado logo oficial)', countrySource: 'declarada', manufacturingCountry: null }); gravarJson(a, d); }
const HF = 'https://hunterfishing.cl/producto/';
const ed = [
  ['infalible', 'Infalible', 'jig-infalible-eduar2-pesca', null, 'Jig metálico ultraleve (UL), 7 e 10 g, em 3 cores (Lomo Azul - Verde, Lomo Rosado - Verde e Lomo Azul - Rosado). Os comprimentos anunciados são 45 e 50 mm, sem correspondência confirmada com cada peso.'],
  ['lucky-fish', 'Lucky Fish', 'jig-lucky-fish-eduar2-pesca', null, 'Jig metálico em três pesos, 25, 30 e 45 g, em 5 cores. Os comprimentos anunciados são 45, 55 e 65 mm, sem correspondência confirmada com cada peso.'],
  ['piriguin-2', 'Piriguin 2', 'jig-piriguin-2-eduar2-pesca', { 10: 40 }, 'Jig metálico leve de 10 g e 40 mm, em 5 cores (Lomo Verde, Lomo Azul - Rojo, Lomo Rosado - Verde, Lomo Rosado e Lomo Azul - Rosado).'],
  ['pirinoya', 'Pirinoya', 'jig-pirinoya-eduar2-pesca', null, 'Jig metálico leve de 7 e 11 g, em 5 cores (Rosado, Azul, Verde Limón, Rosado - Verde e Azul - Rosado). Os comprimentos anunciados são 40 e 46 mm, sem correspondência confirmada com cada peso.'],
  ['pirinoya-truchero', 'Pirinoya Truchero', 'jig-pirinoya-truchero-3-5g-eduar2-pesca', { 3.5: 34 }, 'Micro jig de 3,5 g e 34 mm para trucha, em 5 cores (Lomo Negro, Española Rojo - Amarillo, Azul - Rojo, Lomo Negro - Gris - Agalla Roja e Naranjo - Amarillo).'],
];
for (const [slug, name, pg, len, pt] of ed) {
  const h = await baixar(HF + pg + '/');
  const mv = h.match(/data-product_variations="([^"]*)"/); const dec = mv[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#039;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>'); const vs = JSON.parse(dec);
  const rot = {}; for (const m2 of h.matchAll(/<option[^>]*value="([a-z]-[^"]+)"[^>]*>\s*([A-E]\)[^<]+?)\s*<\/option>/g)) rot[m2[1]] = m2[2].replace(/^[A-E]\)\s*/, '').replace(/&#8211;|&ndash;/g, '-').replace(/&amp;/g, '&').trim();
  const cores = new Map(), pesos = new Set(); let img = null;
  for (const v of vs) { const at = v.attributes; const w = at.attribute_pa_gramajes ? parseFloat(at.attribute_pa_gramajes) : parseFloat((h.match(/Peso:\s*<[^>]*>\s*([\d.,]+)\s*g/) || [])[1]?.replace(',', '.') || (pg.includes('3-5g') ? 3.5 : 10)); const slugc = at.attribute_pa_color; if (!slugc) continue;
    pesos.add(w); const nome = rot[slugc] || slugc.replace(/^[a-z]-/, '').replace(/-/g, ' '); const x = cores.get(nome) || { code: String(cores.size + 1).padStart(2, '0'), nameJa: null, name: nome, image: null, weightsG: [] }; if (!x.weightsG.includes(w)) x.weightsG.push(w); cores.set(nome, x); img = img || v.image?.full_src; }
  const gal = [...new Set([...h.matchAll(/https:\/\/hunterfishing\.cl\/wp-content\/uploads\/[^"' ]+?-(?:scaled|1200x1200)\.jpg/g)].map(x => x[0]))].slice(0, 3);
  await gravarModelo({ fab: 'eduar2-pesca', slug, name, nameJa: null, url: HF + pg + '/', sizes: [...pesos].sort((a, b) => a - b).map(w => ({ weightG: w, lengthMm: len?.[w] ?? null })), colors: [...cores.values()].map(c => ({ ...c, weightsG: c.weightsG.sort((a, b) => a - b) })), galeria: gal.length ? gal : (img ? [img] : []), videos: [], description: '', features: [] });
  patch('eduar2-pesca', slug, j => { j.images.main = j.images.gallery[0] || j.images.main; j.description.pt = pt + ' A foto é a da loja Hunter Fishing, igual para todas as cores; a marca não tem site próprio verificado.'; j.status = 'extracted'; });
}
