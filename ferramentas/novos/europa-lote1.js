// Europa, lote 1 (pesquisa do ChatGPT de 2026-11-11, pastas GR / HR / BG do Drive), conferida nas páginas oficiais em 2026-11-11:
//   Grécia: MSJIGS, Pregio, Oceanic Team.  Bulgária: FilStar.  Croácia: só completa comprimentos da DTD (já cadastrada).
// Regras: só pesos ≤ 60 g; só jigs metálicos; país = origem da marca.
// Ficaram de fora: TechnoFISH (pesos não confirmados), MSJIGS Thunder / Slow Motion / Sumadu Raku (todos > 60 g),
//   MSJIGS Iwashi 25 g (sem página individual), FilStar 142 e Slow-Pitch 147 (pesos atuais não confirmados),
//   FilStar 125/188/190/195/246 UV/FJ02 (sem página individual), Sea Buzz (origem não comprovada), Soul Lures (outra marca).
// Oceanic Team: o site responde 403 ao navegador, então as fotos e conferências dela continuam pendentes.
// Rodar:  node ferramentas/novos/europa-lote1.js   (pode ser repetido; baixa as fotos e logos que faltam)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, PUBLIC, baixar, lerJson, gravarJson } from '../lib/comum.js';

const ajusta = (fab, slug, fn) => { const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };

async function marca(m) {
  gravarFabricante({ id: m.id, name: m.name, nameJa: null, country: m.pais, website: m.site, summary: m.summary, history: '' });
  const a = path.join(DATA, 'manufacturers', m.id + '.json'); const d = lerJson(a);
  const destino = path.join(PUBLIC, 'images/manufacturers', m.id, 'logo.png');
  if (m.logoUrl && !fs.existsSync(destino)) {
    try {
      const buf = await baixar(m.logoUrl, { binario: true });
      fs.mkdirSync(path.dirname(destino), { recursive: true });
      await sharp(buf).resize({ width: 600, height: 600, fit: 'inside', withoutEnlargement: true }).png().toFile(destino);
    } catch (e) { console.log(`   ! logo ${m.id}: ${e.message}`); }
  }
  Object.assign(d, {
    country: m.pais, countrySource: 'declarada', manufacturingCountry: m.fabricadoEm || null, headquarters: m.sede || null,
    logo: fs.existsSync(destino) ? `/images/manufacturers/${m.id}/logo.png` : (d.logo || null),
    logoBg: m.logoBg || 'light', logoSource: fs.existsSync(destino) ? 'Site oficial da marca' : null, links: { website: m.site },
  });
  gravarJson(a, d);
}
const pesos = lista => lista.map(([weightG, lengthMm]) => ({ weightG, lengthMm: lengthMm ?? null }));

// ================= GRÉCIA =================
// ---------- MSJIGS (Nikaia, Atenas) ----------
await marca({ id: 'msjigs', name: 'MSJIGS', pais: 'GR', site: 'https://msjigs.gr/', sede: 'Nikaia (Atenas), Ática, Grécia', logoUrl: 'https://msjigs.gr/wp-content/uploads/2024/03/MSJIGS-logo_MS_EDITVERSION-3-RECTANGULAR2.png',
  summary: 'Marca artesanal de metal jigs fabricados na Grécia, com loja própria em Nikaia (Atenas). A loja entrega na Grécia e no Chipre; envio ao Brasil não confirmado. Linhas: Lite Game (shore light jigging) e slow jigging (Thunder, Slow Motion, Sumadu Raku), estas só de 80 g para cima e por isso fora do catálogo.' });
const MS = 'https://msjigs.gr/shop/texnita-dolomata/shore-jigging/lite-game/ite-game-50g/';
const MU = 'https://msjigs.gr/wp-content/uploads/';
// Ordem e nomes do seletor da loja. Só 7 cores têm foto própria; nas outras a loja repete a foto de capa (não usada como foto de cor).
const msCores = [['Freeliner Glow', '2025/01/LITE-GAME-50g-01.-FREELINER-GLOW-scaled.webp'], ['Freeliner Neon', '2025/07/LITE-GAME-50g-02.-FREELINER-NEON-scaled.jpg'], ['Freeliner Gylos', null], ['Mackerel', null],
  ['Silver Dots', null], ['Golden Dots', null], ['Purple Dots', null], ['Gylos Orange', '2025/01/LITE-GAME-50g-08.-GYLOS-ORANGE-scaled.webp'], ['Gylos Gold', '2025/01/LITE-GAME-50g-09.-GYLOS-GOLD-scaled.webp'],
  ['Gylos Black', '2025/07/LITE-GAME-50g-10.-GYLOS-BLACK-scaled.jpg'], ['Mosaic', '2025/07/LITE-GAME-50g-11.-MOSAIC-scaled.jpg'], ['Mosaic Special Edition', null], ['Omu', null], ['Pink Gold', null], ['Tropi', null], ['Orange Zebra', '2025/01/LITE-GAME-50g-16.-ORANGE-ZEBRA-scaled.webp']];
await gravarModelo({ fab: 'msjigs', slug: 'lite-game', name: 'Lite Game', url: MS, sizes: pesos([[50]]), description: '', features: [],
  galeria: [MU + '2025/01/LITE-GAME-50g-COVER-PIC-01-version02-scaled.webp', MU + '2024/05/IMG_20240503_204840_Watermarked-600x800.webp', MU + '2024/05/IMG_20231217_150627_Watermarked-600x800.webp'],
  colors: msCores.map(([name, img], i) => ({ code: String(i + 1).padStart(2, '0'), name, image: img ? MU + img : null, fonte: MS })) });
ajusta('msjigs', 'lite-game', j => { j.description.pt = 'Metal jig artesanal de 50 g, de liga de metal, para shore slow jigging e light jigging de barco, com 16 cores (nomes do seletor da loja; no texto da página a 3ª aparece como "Freeliner GL"). Só 7 cores têm foto própria; a loja não informa o comprimento.'; });

// ---------- Pregio ----------
await marca({ id: 'pregio', name: 'Pregio', pais: 'GR', site: 'https://www.pregio.com.gr/', sede: null, logoUrl: 'https://www.pregio.com.gr/images/logoLG.png',
  summary: 'Marca grega de artigos de pesca da empresa Smaro Kalaitzi & Co. A origem da marca é grega; a fabricação é terceirizada em fábricas fora da Grécia. A cidade da sede não foi confirmada.' });
const PG = 'https://www.pregio.com.gr/site/product/';
const PI = 'https://www.pregio.com.gr/prd_images/';
const pgCores = (url, lista) => lista.map(([n, w]) => ({ code: String(n), name: `#${n}`, weightsG: w, image: null, fonte: url }));
const todos = (...w) => w;
await gravarModelo({ fab: 'pregio', slug: 'micro-real', name: 'Micro Real MR', url: PG + 'Fishing-jig-Micro-Real-Pregio-MR?prdId=MR&extLang=LG',
  sizes: pesos([[5, 30], [7, 34], [10, 38], [14, 43]]), galeria: [PI + 'MR-1z.jpg', PI + 'MR-2.jpg'], description: '', features: [],
  colors: [1, 2, 3, 4, 5].map(n => ({ code: String(n), name: `MR #${n}`, image: null, fonte: PG + 'Fishing-jig-Micro-Real-Pregio-MR?prdId=MR&extLang=LG' })) });
ajusta('pregio', 'micro-real', j => { j.description.pt = 'Micro jig metálico para LRF, de 5, 7, 10 e 14 g (30 a 43 mm), com acabamento "natural look" de escamas refletivas. 5 cores (MR #1 a #5), todas nos 4 pesos. A página não tem foto por cor.'; });
const RZ = PG + 'Fishing-Jigs-Pregio-Razor?prdId=RAZOR10-100&extLang=LG';
await gravarModelo({ fab: 'pregio', slug: 'razor', name: 'Razor', url: RZ,
  sizes: pesos([[10, 80], [20, 100], [30, 110], [40, 120], [60, 150]]), galeria: [PI + 'RAZOR10-100-1z.jpg', PI + 'RAZOR10-100-2.jpg', PI + 'RAZOR10-100-3.jpg'], description: '', features: [],
  colors: pgCores(RZ, [[1, [10, 20, 30, 40, 60]], [2, [10, 20, 30, 40, 60]], [3, [10, 20, 30, 40]], [4, [10, 20, 30, 40]], [6, [10, 20, 30, 40, 60]], [7, [60]], [8, [60]], [10, [30, 40, 60]], [11, [60]], [12, [30, 40, 60]]]) });
ajusta('pregio', 'razor', j => { j.description.pt = 'Jig metálico. A família vai de 10 a 100 g; aqui estão 10, 20, 30, 40 e 60 g (80 a 150 mm). Cores por número, cada uma só nos pesos que a página lista; a #9 existe apenas no de 100 g e ficou de fora. A versão "Razor 20/30/40" citada no levantamento do GPT não existe mais no site.'; });
const SR = PG + 'Fishing-Jigs-Pregio-Slim-Razor-SLR?prdId=SLIM-RAZOR&extLang=LG';
await gravarModelo({ fab: 'pregio', slug: 'slim-razor', name: 'Slim Razor', url: SR,
  sizes: pesos([[30, 140], [40, 150], [60, 170]]), galeria: [PI + 'SLIM-RAZOR-1z.jpg', PI + 'SLIM-RAZOR-2.jpg', PI + 'SLIM-RAZOR-3.jpg'], description: '', features: [],
  colors: pgCores(SR, [2, 3, 8, 10, 11, 12, 14].map(n => [n, [30, 40, 60]])) });
ajusta('pregio', 'slim-razor', j => { j.description.pt = 'Jig metálico longo. A família vai de 30 a 100 g; aqui estão 30, 40 e 60 g (140 a 170 mm). Cores #2, 3, 8, 10, 11, 12 e 14 em todos esses pesos; a #9 existe só no de 100 g.'; });
const SL = PG + 'Fishing-Pilkers-Pregio-Slash-SMK?prdId=SLASH&extLang=LG';
await gravarModelo({ fab: 'pregio', slug: 'slash', name: 'Slash SMK', url: SL,
  sizes: pesos([[60, 150]]), galeria: [PI + 'SLASH-1z.jpg', PI + 'SLASH-2.jpg', PI + 'SLASH-3.jpg'], description: '', features: [],
  colors: pgCores(SL, [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12].map(n => [n, [60]])) });
ajusta('pregio', 'slash', j => { j.description.pt = 'Jig metálico. A família vai de 60 a 125 g (60, 80, 100 e 125); aqui está só o de 60 g (150 mm). Cores #1 a #8 e #10 a #12; a #9 existe apenas no de 100 g.'; });
const RS = PG + 'Fishing-Jigs-Pregio--Real-Slow?prdId=REAL-SLOW&extLang=LG';
await gravarModelo({ fab: 'pregio', slug: 'real-slow', name: 'Real Slow', url: RS,
  sizes: pesos([[30, 55], [40, 60], [60, 70]]), galeria: [PI + 'REAL-SLOW-1z.jpg', PI + 'REAL-SLOW-2.jpg', PI + 'REAL-SLOW-3.jpg', PI + 'REAL-SLOW-4.jpg'], description: '', features: [],
  colors: pgCores(RS, [[1, [30, 60]], [3, [40, 60]], [4, [30, 40, 60]], [5, [40, 60]], [6, [30, 40, 60]]]) });
ajusta('pregio', 'real-slow', j => { j.description.pt = 'Jig metálico de slow jigging. A família vai de 30 a 200 g; aqui estão 30, 40 e 60 g (55, 60 e 70 mm). Cores #1, 3, 4, 5 e 6, cada uma só nos pesos que a página lista. Modelo que não estava no levantamento do GPT.'; });

// ---------- Oceanic Team (Kaisariani, Atenas) ----------
// O site oceanicteam.gr respondeu 403 ao navegador; dados abaixo são os do levantamento do GPT, ainda sem conferência nem fotos.
await marca({ id: 'oceanic-team', name: 'Oceanic Team', pais: 'GR', site: 'https://oceanicteam.gr/', sede: 'Kaisariani (Atenas), Ática, Grécia',
  summary: 'Marca grega de iscas metálicas da empresa familiar I. & A. Kefalas OE, com história desde 1958 (o ano da marca não foi confirmado). A loja online também revende outras marcas, como Soul Lures, que não foram cadastradas aqui.' });
const OC = 'https://oceanicteam.gr/shop/lures-texnita-dolomata/planakia/';
const ocCores = (lista, f) => lista.map(c => ({ code: c, name: c, image: null, fonte: f }));
await gravarModelo({ fab: 'oceanic-team', slug: 'fairy', name: 'Fairy', url: OC + 'oceanic-team-fairy-10gr/',
  urls: [OC + 'oceanic-team-fairy-20gr/', OC + 'oceanic-team-fairy-60gr/'],
  sizes: pesos([[10, 80], [20, 100], [40, 125], [60, 145]]), galeria: [], description: '', features: [], colors: ocCores(['B', 'C', 'F', 'J', 'KF1', 'KF2', 'KF3'], OC + 'oceanic-team-fairy-10gr/') });
ajusta('oceanic-team', 'fairy', j => { j.description.pt = 'Jig metálico para shore jigging. A família vai de 10 a 100 g; aqui estão 10, 20, 40 e 60 g (80 a 145 mm, medidas do catálogo Oceanic 2024). A página individual do 40 g não foi localizada. Cores por código. Dados do levantamento do GPT, ainda não conferidos no site.'; });
await gravarModelo({ fab: 'oceanic-team', slug: 'abyss', name: 'Abyss', url: OC + 'oceanic-team-abyss-28gr/',
  sizes: pesos([[28, 75]]), galeria: [], description: '', features: [], colors: ocCores(['A', 'B', 'F', 'G', 'H'], OC + 'oceanic-team-abyss-28gr/') });
ajusta('oceanic-team', 'abyss', j => { j.description.pt = 'Jig metálico de 28 g e 75 mm, em 5 cores por código (A, B, F, G e H). Dados do levantamento do GPT, ainda não conferidos no site.'; });
await gravarModelo({ fab: 'oceanic-team', slug: 'flash-finder', name: 'Flash Finder', url: OC + 'oceanic-team-flash-finder-7gr/',
  urls: [OC + 'oceanic-team-flash-finder-21gr/', OC + 'oceanic-team-flash-finder-28gr/'],
  sizes: pesos([[5, 45], [7, 50], [21, 70], [28, 75]]), galeria: [], description: '', features: [], colors: ocCores(['B', 'E', 'F', 'G', 'KF1', 'KF2', 'KF3'], OC + 'oceanic-team-flash-finder-7gr/') });
ajusta('oceanic-team', 'flash-finder', j => { j.description.pt = 'Micro e light jig de 5, 7, 21 e 28 g. Comprimento do 5 g vem do catálogo 2024 e a página individual do 5 g não foi localizada; o 21 g tem medida divergente entre a página atual (70 mm) e o catálogo. Dados do levantamento do GPT, ainda não conferidos no site.'; });

// ================= BULGÁRIA =================
await marca({ id: 'filstar', name: 'FilStar', pais: 'BG', site: 'https://www.filstar.bg/en/', sede: 'Plovdiv, Bulgária', logoUrl: 'https://www.filstar.bg/build/images/icons/filstar_logo_new.svg',
  summary: 'Marca búlgara de artigos de pesca. A empresa K&K Ltd foi fundada em 1992 em Asenovgrad e adquiriu os direitos da marca FilStar no início de 2000; fabricação própria e contratada, com exportação para mais de 30 países. A Sea Buzz, vendida no mesmo site, não foi cadastrada: a origem e a titularidade dela não estão comprovadas.' });
const FS = 'https://www.filstar.bg/';
const FV = FS + 'media/cache/product_view_default/images/originals/products/';
await gravarModelo({ fab: 'filstar', slug: 'jig-126', name: 'Jig 126', url: FS + 'en/Pilker-FilStar-126-7457',
  sizes: pesos([[40], [60]]), description: '', features: [],
  galeria: [FV + '5943/934070__5d0c92beb01ee.jpg', FV + '5943/934070-4w__5d0c92bed7eee.jpg', FV + '5943/934070-3w__5d0c92bf0d4f7.jpg'],
  colors: [{ code: '009', name: '009', weightsG: [40, 60], image: FV + '126-009_5d0c92be8bea6.jpg', fonte: FS + 'en/Pilker-FilStar-126-7457' }, { code: '001', name: '001', weightsG: [60], image: null, fonte: FS + 'en/Pilker-FilStar-126-7457' }] });
ajusta('filstar', 'jig-126', j => { j.description.pt = 'Jig metálico vertical que imita um peixe, também indicado para mar. 40 e 60 g (comprimento não informado). Pela tabela de SKUs: cor 009 em 40 e 60 g, cor 001 só em 60 g.'; });
const FJ = FV + '16301/variants/';
const fj = (code, weightsG, file) => ({ code, name: code, weightsG, image: FJ + file, fonte: FS + 'en/volframov-pilker-fj01' });
await gravarModelo({ fab: 'filstar', slug: 'fj01-tungsten-jig', name: 'FJ01 Tungsten Jig', url: FS + 'en/volframov-pilker-fj01',
  sizes: pesos([[15, 46], [40, 70], [60, 80]]), description: '', features: [],
  galeria: [FV + 'Wolfram_Jig_3_-20220905151716-951.jpg', FV + '16301/Wolfram_Jig_2_-20220905151729-368.jpg'],
  colors: [fj('BP', [15, 40], '953202_New_1-20240911170600-981.jpg'), fj('CC', [40], '953206_Wolfram_Jig_CC-20220905161521-530.jpg'), fj('CH', [40], '953205_Wolfram_Jig_CH-20220905161434-673.jpg'),
    fj('HS', [15, 40, 60], '953201_Wolfram_Jig_HS-20220905161117-343.jpg'), fj('PZG', [15, 40, 60], '953200_Wolfram_Jig_PZG-20220905160907-920.jpg')] });
ajusta('filstar', 'fj01-tungsten-jig', j => { j.description.pt = 'Pilker de tungstênio com efeito holográfico, 15, 40 e 60 g (46, 70 e 80 mm). Cores por código (BP, CC, CH, HS, PZG), cada uma só nos pesos que a loja vende: 15 g em BP, HS e PZG; 40 g em BP, CC, CH, HS e PZG; 60 g em HS e PZG.'; });

// ================= CROÁCIA: DTD (já cadastrada) =================
// Só completa o comprimento (mm) dos pesos que já existem e estão sem medida. Cores da DTD são códigos (B, BK, P…) e não foram importadas.
const DTD = { 'predator-jig': { 20: 62, 30: 71, 40: 78 }, 'natural-jig': { 21: 60, 30: 67, 50: 80 }, 'realistic-jig': { 40: 80, 60: 90 },
  'little-tuna-jig': { 30: 67, 40: 70, 60: 80 }, 'calamari-jig': { 40: 70, 60: 80 }, 'micro-jig': { 3: 28, 5: 33, 8: 38 } };
for (const [slug, med] of Object.entries(DTD)) {
  const f = path.join(DATA, 'jigs', 'dtd', slug + '.json'); const j = lerJson(f); if (!j) { console.log('   ! DTD sem ' + slug); continue; }
  let n = 0; for (const s of j.sizes) if (s.lengthMm == null && med[s.weightG]) { s.lengthMm = med[s.weightG]; n++; }
  if (n) { gravarJson(f, j); console.log(`✓ dtd/${slug}: ${n} comprimentos`); }
}
