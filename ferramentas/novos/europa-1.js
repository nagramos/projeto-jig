// Europa Norte/Central (pacote GPT de 2026-11-12), só o que foi conferido nas páginas oficiais; pesos ≤ 60 g.
//   York (PL): Pilker York Trembler (28/40/60 g) e Scaler (40/60 g).  DTD (HR, já cadastrada): Metal Gavun Jig, Metal Sardina Jig e Sepia Kabura.
//   Westin (já cadastrada): Flashin' Anchovy (40/60 g), Flashin' Garfish (40/60 g) e DropBite Tungsten Spin Tail Jig (7 a 18 g).
// Fora: Caperlan/Decathlon (a loja bloqueou com 403), Monster Bite (as páginas não têm foto do produto), e os pendentes do pacote.
// Rodar:  node ferramentas/novos/europa-1.js   (pode ser repetido)
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

const marca = (f, extra) => { gravarFabricante(f); const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a);
  Object.assign(d, { country: f.country, countrySource: 'declarada', manufacturingCountry: null, ...extra, links: { website: f.website } }); gravarJson(a, d); };
const desc = (fab, slug, pt, extra = {}) => { const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); j.description = { ja: '', en: '', pt }; Object.assign(j, extra); gravarJson(a, j); };

// ---------- York (PL) ----------
marca({ id: 'york', name: 'York', country: 'PL', website: 'https://yorkfishing.eu/', summary: 'Marca polonesa de iscas e acessórios de pesca da MEDUZA S.M.K. Rychlik (Szczecin), vendida em loja própria e no atacado. A fabricação na Polônia não está comprovada.', history: '' },
  { logo: '/images/manufacturers/york/logo.png', logoBg: 'light', logoSource: 'Site oficial da marca', headquarters: 'Szczecin, Polônia' });
const Y = 'https://yorkfishing.eu/product-pol-';
await gravarModelo({ fab: 'york', slug: 'trembler', name: 'Pilker York Trembler', url: Y + '16647-Pilker-York-Trembler-28g.html', urls: [Y + '16648-Pilker-York-Trembler-40g.html', Y + '16649-Pilker-York-Trembler-60g.html'],
  sizes: [{ weightG: 28, lengthMm: 50 }, { weightG: 40, lengthMm: 55 }, { weightG: 60, lengthMm: 60 }], colors: [],
  galeria: ['https://static1.yorkfishing.eu/hpeciai/eee8ddfc19607974d3989ce2ccaa7468/pol_il_Pilker-York-Trembler-28g-16647.jpg'], description: '', features: [] });
desc('york', 'trembler', 'Jig de metal com cobertura holográfica, em 28 g (50 mm), 40 g (55 mm) e 60 g (60 mm). A página não traz nomes de cor.', { semFotoIlustrativa: true });
await gravarModelo({ fab: 'york', slug: 'scaler', name: 'Pilker York Scaler', url: Y + '15053-Pilker-York-Scaler-40g.html', urls: [Y + '15051-Pilker-York-Scaler-60g.html'],
  sizes: [{ weightG: 40, lengthMm: 90 }, { weightG: 60, lengthMm: 105 }], colors: [],
  galeria: ['https://static5.yorkfishing.eu/hpeciai/9f1e3fd7629e5ca409e53a0a1b626600/pol_il_Pilker-York-Scaler-40g-15053.png'], description: '', features: [] });
desc('york', 'scaler', 'Jig de metal em 40 g (90 mm) e 60 g (105 mm). A linha tem também Scaler de 100, 125 e 150 g, não cadastrados. A página não traz nomes de cor.', { semFotoIlustrativa: true });

// ---------- DTD (HR), modelos novos ----------
const D = 'https://dtdshop.eu/uploads/images/';
const DCOR = [['B', 'Blue'], ['P', 'Pink'], ['PL', 'Pearl']];
await gravarModelo({ fab: 'dtd', slug: 'metal-gavun-jig', name: 'Metal Gavun Jig', url: 'https://dtdshop.eu/en/item/lures/metal-gavun-jig-190', urls: [],
  sizes: [[12, 45], [20, 55], [30, 63], [40, 72]].map(([weightG, lengthMm]) => ({ weightG, lengthMm })), colors: DCOR.map(([code, name]) => ({ code, name, nameJa: null, weightsG: [12, 20, 30, 40], image: null })),
  galeria: [D + '0_metal-gavun-jig-3d.png.webp', D + '0_metal-gavun-jig-grupa-colors.png.webp'], description: '', features: [] });
desc('dtd', 'metal-gavun-jig', 'Jig de chumbo com efeito holográfico, de longo arremesso, anzóis VMC e olhos realistas, que afunda. 12, 20, 30 e 40 g (45 a 72 mm), em 3 cores (códigos B, P e PL da ficha: Blue, Pink e Pearl).', { semFotoIlustrativa: true });
await gravarModelo({ fab: 'dtd', slug: 'metal-sardina-jig', name: 'Metal Sardina Jig', url: 'https://dtdshop.eu/en/item/lures/metal-sardina-jig-191', urls: [],
  sizes: [[7, 45], [14, 55], [21, 63]].map(([weightG, lengthMm]) => ({ weightG, lengthMm })), colors: DCOR.map(([code, name]) => ({ code, name, nameJa: null, weightsG: [7, 14, 21], image: null })),
  galeria: [D + '0_metal-sardina-jig-3d.png.webp', D + '0_metal-sardina-jig-grupa-colors_novo.jpg.webp'], description: '', features: [] });
desc('dtd', 'metal-sardina-jig', 'Jig de chumbo com efeito holográfico, de longo arremesso, anzóis VMC e olhos realistas, que afunda. 7, 14 e 21 g (45 a 63 mm), em 3 cores (códigos B, P e PL da ficha: Blue, Pink e Pearl).', { semFotoIlustrativa: true });
await gravarModelo({ fab: 'dtd', slug: 'sepia-kabura', name: 'Sepia Kabura', url: 'https://dtdshop.eu/en/item/lures/sepia-kabura-187', urls: [],
  sizes: [{ weightG: 50, lengthMm: 150 }], colors: ['R', 'O', 'P', 'BN'].map(code => ({ code, name: code, nameJa: null, weightsG: [50], image: null })),
  galeria: [D + '0_seapia-kabura-3d.png.webp', D + '0_sepia-kabura-cover-1.jpg.webp', D + '0_sepia-kabura-grupa-colors_novo.jpg.webp'], description: '', features: [] });
desc('dtd', 'sepia-kabura', 'Kabura de chumbo em forma de sépia, com efeito holográfico e brilho lateral nas cores laranja e rosa, olhos realistas e anzóis fortes. 50 g e 150 mm. As cores aparecem pelos códigos da ficha (R, O, P e BN).', { semFotoIlustrativa: true });

// ---------- Westin, modelos novos ----------
const WI = 'https://www.westin-fishing.com/image/';
const lista = s => s.split(',').map((n, i) => ({ code: String(i + 1).padStart(2, '0'), name: n.trim().toLowerCase().replace(/\b\w/g, c => c.toUpperCase()), nameJa: null }));
const west = async (slug, name, url, pesos, cores, fotos, pt) => {
  await gravarModelo({ fab: 'westin', slug, name, url, urls: [], sizes: pesos.map(weightG => ({ weightG })), colors: cores.map(c => ({ ...c, weightsG: pesos, image: null })), galeria: fotos, description: '', features: [] });
  desc('westin', slug, pt, { semFotoIlustrativa: true });
};
await west('flashin-anchovy', "Flashin' Anchovy", 'https://www.westin-fishing.com/en/jigs/flashin-anchovy', [40, 60], lista('MIGHTY MACK, SARDINE, COASTAL BAITFISH, PINK GLOW RIBS, SAYORIS ZEBRA UV, ZEBRA GLOW'),
  [WI + '369453c2-2aff-405e-89c3-afe82c2cb732/s124-1402-176.jpg/default'], "Jig de chumbo que imita a anchova, de ação de brilho extrema e ótimo alcance. Cadastrado em 40 e 60 g; a linha tem também 80 e 100 g (de 10 a 14 cm, sem correspondência exata por peso na página, por isso o comprimento não foi cadastrado).");
await west('flashin-garfish', "Flashin' Garfish", 'https://www.westin-fishing.com/us/warm-saltwater/flashin-garfish', [40, 60], lista('SARDINE, BLUE GARFISH, GARFISH, GLOW CUDA UV, GOLDEN CUDA, PINK GLOW RIBS, REDHEAD ZEBRA UV, ZEBRA GLOW'),
  [WI + 'a8ac6d67-25d3-40ab-9120-24958be163bc/s125-1403-180.jpg/default'], "Jig de chumbo que imita o peixe-agulha (garfish), de brilho extremo e pouca resistência na recuperação. Cadastrado em 40 e 60 g; a linha vai a 200 g (de 13 a 21 cm, sem correspondência exata por peso na página, por isso o comprimento não foi cadastrado).");
await west('dropbite-tungsten-spin-tail-jig', 'DropBite Tungsten Spin Tail Jig', 'https://www.westin-fishing.com/us/metal-baits/dropbite-tungsten-spin-tail-jig', [7, 9, 13, 18], lista('BLING PERCH, FIRETIGER, HEADLIGHT, CHARTREUSE BLUE CRAW, CLEAR OLIVE, GOLD RUSH, CHARTREUSE PERCH, COPPER PERCH'),
  [WI + '05896799-59d4-4943-99d6-22a9305e07f8/p101-023-076.jpg/default', WI + '6ac0b7c5-b9a6-4447-87e2-abc62de4e287/p101-x2.jpg/default', WI + '9994720a-b227-4477-ba7d-1789cf40e029/p101-x1.jpg/default'],
  'Micro jig de tungstênio com lâmina (spin tail) na cauda, de nado curto e errático, compacto e de bom alcance. 7, 9, 13 e 18 g, em 8 cores. É um jig com lâmina na cauda (não é chatterbait).');
