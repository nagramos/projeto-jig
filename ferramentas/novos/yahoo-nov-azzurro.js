// AZZURRO (marca própria da loja Fishing Max), via products.json da loja oficial. Jigs, blades e vibrações até 60 g (nov/2026).
// Fora: jigs pesados (Potejig Heavy, Ruingo, Brade II, Astro II, Hirametal II...), plugs, worms, jig heads e sabiki.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, PUBLIC, lerJson, gravarJson, baixar } from '../lib/comum.js';
const H = 'https://www.fishingmax-webshop.jp';
const patch = (slug, fn) => { const a = path.join(DATA, 'jigs/azzurro', slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };
gravarFabricante({ id: 'azzurro', name: 'AZZURRO', nameJa: 'アズーロ', country: 'JP', website: H + '/collections/azzurro', summary: 'Marca própria da loja japonesa Fishing Max (Osaka, Kansai), com iscas desenhadas para a baía de Osaka: metal jigs de shore (Presto, Potejig), blades, vibrações (Tetsuwan) e varas.' });
{ const dest = path.join(PUBLIC, 'images/manufacturers/azzurro/logo.png'); fs.mkdirSync(path.dirname(dest), { recursive: true });
  const buf = await baixar(H + '/cdn/shop/files/fishingmax-logo.png?v=1631150065&width=600', { binario: true });
  await sharp(buf).trim().resize({ width: 500, withoutEnlargement: true }).png().toFile(dest);
  const a = path.join(DATA, 'manufacturers/azzurro.json'); const d = lerJson(a); Object.assign(d, { logo: '/images/manufacturers/azzurro/logo.png', logoBg: 'light', logoSource: 'Logo da loja Fishing Max (a AZZURRO não tem logo próprio no site)', countrySource: 'declarada', manufacturingCountry: null }); gravarJson(a, d); }

const prods = JSON.parse(await baixar(H + '/collections/azzurro/products.json?limit=250')).products;
const P = Object.fromEntries(prods.map(p => [p.handle, p]));
const PESO = /(\d+(?:\.\d+)?)\s*[gGｇＧ]/;
const norm = s => String(s).normalize('NFKC');
const limpa = (s, w) => norm(s).replace(/\d+(?:\.\d+)?\s*[gG]/g, '').replace(/^[\s/／]+|[\s/／]+$/g, '').replace(/\s*\/\s*/g, ' / ').replace(/\s+/g, ' ').trim();
const html = t => String(t || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

// modelos: handles (varridos juntos), peso padrão quando a variante só tem cor
const M = [
  { slug: 'potejig', name: 'Potejig', ja: 'ポテジグ', h: ['4549106088100'], tip: 'blade', pt: 'Blade jig do Azzurro com corpo "potente", de peso traseiro: grande alcance de lançamento e queda suave. Cores chamativas em silhueta compacta e anzol duplo (double hook) para manter o fisgamento mesmo em recolhida rápida. 40, 50 e 60 g. Jig com lâmina.' },
  { slug: 'potejig-sawara-tune', name: 'Potejig Sawara Tune', ja: 'ポテジグ サワラチューン', h: ['4549106088902'], tip: 'blade', pt: 'Versão do Potejig para sawara (cavala-do-Japão): mantém o peso traseiro e ganha faces planas largas com corte ousado, que dão muito mais flashing, com cores que se destacam mesmo com pouca luz. Jig com lâmina.' },
  { slug: 'presto-sleek', name: 'Presto Sleek', ja: 'プレストスリーク', h: ['4549106087110'], tip: 'jig', pt: 'Metal jig que o Azzurro chama de "cheat jig": feito para ser controlado como o pescador quer. Com jerk de um passo e linha frouxa, desliza e passa a um fall em zigue-zague, com cor diferente em cada face. 40, 50 e 60 g.' },
  { slug: 'presto-sleek-stardust', name: 'Presto Sleek Stardust', ja: 'プレストスリーク スターダスト', h: ['4549106051302'], tip: 'blade', w: [40], pt: 'Versão do Presto Sleek com blade na cauda: a lâmina reflete a luz e a corrente, aumentando o apelo. 40 g, 6 cores "Stardust". Jig com lâmina.' },
  { slug: 'presto-ii', name: 'Presto II', ja: 'プレストII', h: ['4549106071317'], tip: 'jig', pt: 'Metal jig versátil de light shore jigging: pouca resistência na recolhida, ação de slide e queda flutuante, corpo que evita o "tailing" e grande alcance (voo longe). Para pelágicos, robalo, tachiuo e sawara. 20, 30 e 40 g.' },
  { slug: 'presto-ii-real-color', name: 'Presto II Real Color', ja: 'プレストII リアル生カラー', h: ['4549106071850'], tip: 'jig', pt: 'Presto II nas "cores reais" (real nama color): iwashi, aji, kibinago, saba, konoshiro etc. 20 a 60 g.' },
  { slug: 'presto-ii-slim', name: 'Presto II Slim', ja: 'プレストII スリム', h: ['4549106082511'], tip: 'jig', pt: 'Versão fina para aji e saba na pesca de "gomoku" (de tudo um pouco) em locais que o sabiki não alcança. 5, 7 e 10 g.' },
  { slug: 'presto-blade', name: 'Presto Blade', ja: 'プレストブレード', h: ['4549106083914', '4549106084119', '4549106084010'], tip: 'blade', pt: 'Jig com blade colorado, de pouca resistência na recolhida, ação de slide e queda flutuante, e corpo que evita o tailing. Para pelágicos, sagoshi e tachiuo, de costa ou de barco. 20 e 30 g (30 g = cerca de 70 mm). Jig com lâmina.' },
  { slug: 'bullet-blade', name: 'Bullet Blade', ja: 'バレットブレード', h: ['4549106084515', '4549106084713', '4549106084911'], tip: 'blade', pt: 'Jig com blade em forma de peixe-isca, que funciona só com recolhida simples: serve para robalo, linguado, pelágicos, marubá, sawara, tachiuo e peixes de pedra. Anzol dianteiro simples com tinsel e traseiro próprio para sawara. 20, 30 e 40 g. Jig com lâmina.' },
  { slug: 'kozakana', name: 'Kozakana', ja: 'コザカナー', h: ['4549106054419'], tip: 'blade', pt: 'Isca metálica com blade e silhueta de peixe-isca: a aleta sob a cabeça mantém um nado estável contra a corrente. Versões de 5, 7 e 10 g (aji, saba, mebaru) e de 20, 30 e 40 g (robalo, pelágicos). Jig com lâmina.' },
  { slug: 'kozakana-real-color', name: 'Kozakana Real Color', ja: 'コザカナー リアル生カラー', h: ['4549106056512', '4549106056567'], tip: 'blade', pt: 'Kozakana nas cores reais e nas cores chamativas de 2022. Jig com lâmina.' },
  { slug: 'tetsuwan-vib-ii', name: 'Tetsuwan Vib II', ja: '徹湾バイブII', h: ['4549106086861'], tip: 'vib', pt: 'Metal vibration "que se concentra na baía": para robalo, mas também pelágicos, tachiuo e sagoshi. Corpo de pouca resistência, que cansa menos o pescador. 28 e 42 g. Entrou por decisão do dono (vibração).' },
  { slug: 'tetsuwan-metal-vibration-ii', name: 'Tetsuwan Metal Vibration II', ja: '徹湾メタルバイブレーションII', h: ['4549106075094', '4549106075810'], tip: 'vib', pt: 'Metal vibration original da loja Fishing Max, de grande histórico na baía de Osaka para robalo, tachiuo e pelágicos; atualizada em relação ao modelo anterior. 18 a 35 g, com versão "aomono special" (cores reais). Entrou por decisão do dono (vibração).' },
  { slug: 'tachiuo-no-bangohan', name: 'Tachiuo no Bangohan', ja: 'タチウオの晩ごはん', h: ['4549106051708'], tip: 'hibrido', pt: 'Isca de recolhida simples coberta por material mole (elastômero) que gera um movimento natural para o tachiuo e o sawara. 20 e 24 g. Entrou por decisão do dono (híbrida metal + soft).' },
];
for (const m of M) {
  const ps = m.h.map(h => P[h]).filter(Boolean); if (!ps.length) { console.log('! sem produto', m.slug); continue; }
  const sizes = new Set(), cores = new Map();
  for (const p of ps) for (const v of p.variants) {
    const t = norm(v.title); const pm = t.match(PESO) || norm(p.title).match(PESO); let w = pm ? parseFloat(pm[1]) : (m.w?.[0] ?? null);
    if (/(\d+)\s*cm/.test(t)) continue; if (w == null || w > 60) continue;
    let nome = limpa(t, w).replace(/^[\s/／]+/, '').replace(/^[#＃]\d+\s*/, '').trim() || t;
    const key = nome; sizes.add(w); const c = cores.get(key) || { code: String(cores.size + 1).padStart(2, '0'), nameJa: v.title && nome, name: nome, weightsG: [], image: v.featured_image?.src || null, tags: [] };
    if (!c.weightsG.includes(w)) c.weightsG.push(w); if (!c.image && v.featured_image?.src) c.image = v.featured_image.src; cores.set(key, c);
  }
  const hero = ps[0].images[0]?.src;
  const colors = [...cores.values()].map(c => ({ ...c, weightsG: c.weightsG.sort((a, b) => a - b), image: c.image ? c.image.replace(/\?v=\d+$/, '') + '' : null }));
  await gravarModelo({ fab: 'azzurro', slug: m.slug, name: m.name, nameJa: m.ja, url: `${H}/products/${ps[0].handle}`, urls: ps.slice(1).map(p => `${H}/products/${p.handle}`), sizes: [...sizes].sort((a, b) => a - b).map(w => ({ weightG: w })), colors, galeria: hero ? [hero] : [], videos: [], description: html(ps[0].body_html).slice(0, 600), features: [] });
  patch(m.slug, j => { j.images.main = j.images.gallery[0] || j.images.main; j.description.pt = m.pt; j.status = 'extracted'; });
}
