// Europa, lote 1 (pesquisa do ChatGPT de 2026-11-11, pastas GR / HR / BG do Drive):
//   Grécia: MSJIGS, Pregio, Oceanic Team.  Bulgária: FilStar.  Croácia: só completa comprimentos da DTD (já cadastrada).
// Regras: só pesos ≤ 60 g; só jigs metálicos; país = origem da marca.
// Ficaram de fora: TechnoFISH (pesos não confirmados), MSJIGS Thunder / Slow Motion / Sumadu Raku (todos > 60 g),
//   MSJIGS Iwashi 25 g (sem página individual), FilStar 142 e Slow-Pitch 147 (pesos atuais não confirmados),
//   FilStar 125/188/190/195/246 UV/FJ02 (sem página individual), Sea Buzz (origem não comprovada), Soul Lures (outra marca).
// Rodar:  node ferramentas/novos/europa-lote1.js   (pode ser repetido; fotos e logos entram quando houver endereço)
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
const cores = (lista, fonte, pesos) => lista.map((name, i) => ({ code: String(i + 1).padStart(2, '0'), name, ...(pesos ? { weightsG: pesos } : {}), image: null, fonte }));
const pesos = lista => lista.map(([weightG, lengthMm]) => ({ weightG, lengthMm: lengthMm ?? null }));

// ================= GRÉCIA =================
// ---------- MSJIGS (Nikaia, Atenas) ----------
await marca({ id: 'msjigs', name: 'MSJIGS', pais: 'GR', site: 'https://msjigs.gr/', sede: 'Nikaia (Atenas), Ática, Grécia',
  summary: 'Marca artesanal de metal jigs fabricados na Grécia, com loja própria em Nikaia (Atenas). A loja entrega na Grécia e no Chipre; envio ao Brasil não confirmado. Linhas: Lite Game (shore light jigging) e slow jigging (Thunder, Slow Motion, Sumadu Raku), estas só de 80 g para cima e por isso fora do catálogo.' });
const MS = 'https://msjigs.gr/shop/texnita-dolomata/shore-jigging/lite-game/ite-game-50g/';
await gravarModelo({ fab: 'msjigs', slug: 'lite-game', name: 'Lite Game', url: MS, sizes: pesos([[50]]), galeria: [], description: '', features: [],
  colors: cores(['Freeliner Glow', 'Freeliner Neon', 'Freeliner GL', 'Mackerel', 'Silver Dots', 'Golden Dots', 'Purple Dots', 'Gylos Orange', 'Gylos Gold', 'Gylos Black', 'Mosaic', 'Mosaic Special Edition', 'Omu', 'Pink Gold', 'Tropi', 'Zebra Orange'], MS) });
ajusta('msjigs', 'lite-game', j => { j.description.pt = 'Metal jig artesanal para shore light jigging, de 50 g. A página oficial lista 16 cores (nomes copiados do seletor; conferir a grafia). Comprimento e foto de cada cor ainda não foram obtidos.'; });

// ---------- Pregio ----------
await marca({ id: 'pregio', name: 'Pregio', pais: 'GR', site: 'https://www.pregio.com.gr/', sede: null,
  summary: 'Marca grega de artigos de pesca da empresa Smaro Kalaitzi & Co. A origem da marca é grega; a fabricação é terceirizada em fábricas fora da Grécia. A cidade da sede não foi confirmada.' });
const PG = 'https://www.pregio.com.gr/site/product/';
const pgCores = (n, ids) => ids.map(id => ({ code: String(id), name: `#${id}`, image: null, fonte: PG + n }));
await gravarModelo({ fab: 'pregio', slug: 'micro-real', name: 'Micro Real MR', url: PG + 'Fishing-jig-Micro-Real-Pregio-MR?extLang=LG&prdId=MR',
  sizes: pesos([[5, 30], [7, 34], [10, 38], [14, 43]]), galeria: [], description: '', features: [],
  colors: ['1', '2', '3', '4'].map(n => ({ code: n, name: `MR #${n}`, image: null, fonte: PG })) });
ajusta('pregio', 'micro-real', j => { j.description.pt = 'Micro jig metálico, pesos 5, 7, 10 e 14 g (30 a 43 mm), em 4 cores (MR #1 a #4). Fotos por cor ainda não obtidas.'; });
await gravarModelo({ fab: 'pregio', slug: 'razor', name: 'Razor', url: PG + 'Fishing-Jigs-Pregio-Razor-20-30---40gr?extLang=LG&prdId=RAZOR-20-30',
  sizes: pesos([[20, 100], [30, 110], [40, 120]]), galeria: [], description: '', features: [], colors: pgCores('razor', [1, 2, 3, 4, 6, 10, 12]) });
ajusta('pregio', 'razor', j => { j.description.pt = 'Jig metálico de 20, 30 e 40 g (100 a 120 mm). Cores por número (#1, 2, 3, 4, 6, 10 e 12); #10 e #12 podem não existir no peso de 20 g, o que a página não deixa claro.'; });
await gravarModelo({ fab: 'pregio', slug: 'slim-razor', name: 'Slim Razor', url: PG + 'Fishing-Pilkers-Pregio-Slim-Razor-SLR?extLang=LG&prdId=SLIM-RAZOR',
  sizes: pesos([[30, 140], [40, 150], [60, 170]]), galeria: [], description: '', features: [], colors: pgCores('slim-razor', [2, 3, 8, 9, 10, 11, 12, 14]) });
ajusta('pregio', 'slim-razor', j => { j.description.pt = 'Jig metálico longo para arremesso. A família vai de 30 a 100 g; aqui estão só 30, 40 e 60 g (140 a 170 mm). A cor #9 não existe em todos os pesos.'; });
await gravarModelo({ fab: 'pregio', slug: 'slash', name: 'Slash', url: PG + 'Fishing-Pilkers-Pregio-Slash-?extLang=LG&prdId=SLASH',
  sizes: pesos([[60, 150]]), galeria: [], description: '', features: [], colors: pgCores('slash', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) });
ajusta('pregio', 'slash', j => { j.description.pt = 'Jig metálico. A família vai de 60 a 125 g (60, 80, 100 e 125); aqui está só o de 60 g (150 mm). Cores #1 a #12; a #9 é de versões específicas.'; });

// ---------- Oceanic Team (Kaisariani, Atenas) ----------
await marca({ id: 'oceanic-team', name: 'Oceanic Team', pais: 'GR', site: 'https://oceanicteam.gr/', sede: 'Kaisariani (Atenas), Ática, Grécia',
  summary: 'Marca grega de iscas metálicas da empresa familiar I. & A. Kefalas OE, com história desde 1958 (o ano da marca não foi confirmado). A loja online também revende outras marcas, como Soul Lures, que não foram cadastradas aqui.' });
const OC = 'https://oceanicteam.gr/shop/lures-texnita-dolomata/planakia/';
const ocCores = (lista, f) => lista.map(c => ({ code: c, name: c, image: null, fonte: f }));
await gravarModelo({ fab: 'oceanic-team', slug: 'fairy', name: 'Fairy', url: OC + 'oceanic-team-fairy-10gr/',
  urls: [OC + 'oceanic-team-fairy-20gr/', OC + 'oceanic-team-fairy-60gr/'],
  sizes: pesos([[10, 80], [20, 100], [40, 125], [60, 145]]), galeria: [], description: '', features: [], colors: ocCores(['B', 'C', 'F', 'J', 'KF1', 'KF2', 'KF3'], OC + 'oceanic-team-fairy-10gr/') });
ajusta('oceanic-team', 'fairy', j => { j.description.pt = 'Jig metálico para shore jigging. A família vai de 10 a 100 g; aqui estão 10, 20, 40 e 60 g (80 a 145 mm, medidas do catálogo Oceanic 2024). A página individual do 40 g não foi localizada. Cores por código.'; });
await gravarModelo({ fab: 'oceanic-team', slug: 'abyss', name: 'Abyss', url: OC + 'oceanic-team-abyss-28gr/',
  sizes: pesos([[28, 75]]), galeria: [], description: '', features: [], colors: ocCores(['A', 'B', 'F', 'G', 'H'], OC + 'oceanic-team-abyss-28gr/') });
ajusta('oceanic-team', 'abyss', j => { j.description.pt = 'Jig metálico de 28 g e 75 mm, em 5 cores por código (A, B, F, G e H).'; });
await gravarModelo({ fab: 'oceanic-team', slug: 'flash-finder', name: 'Flash Finder', url: OC + 'oceanic-team-flash-finder-7gr/',
  urls: [OC + 'oceanic-team-flash-finder-21gr/', OC + 'oceanic-team-flash-finder-28gr/'],
  sizes: pesos([[5, 45], [7, 50], [21, 70], [28, 75]]), galeria: [], description: '', features: [], colors: ocCores(['B', 'E', 'F', 'G', 'KF1', 'KF2', 'KF3'], OC + 'oceanic-team-flash-finder-7gr/') });
ajusta('oceanic-team', 'flash-finder', j => { j.description.pt = 'Micro e light jig de 5, 7, 21 e 28 g. Comprimento do 5 g vem do catálogo 2024 e a página individual do 5 g não foi localizada; o 21 g tem medida divergente entre a página atual (70 mm) e o catálogo.'; });

// ================= BULGÁRIA =================
await marca({ id: 'filstar', name: 'FilStar', pais: 'BG', site: 'https://www.filstar.bg/en/', sede: 'Plovdiv, Bulgária',
  summary: 'Marca búlgara de artigos de pesca. A empresa K&K Ltd foi fundada em 1992 em Asenovgrad e adquiriu os direitos da marca FilStar no início de 2000; fabricação própria e contratada, com exportação para mais de 30 países. A Sea Buzz, vendida no mesmo site, não foi cadastrada: a origem e a titularidade dela não estão comprovadas.' });
const FS = 'https://www.filstar.bg/';
await gravarModelo({ fab: 'filstar', slug: 'jig-126', name: 'Jig 126', url: FS + 'ro/Pilker-FilStar-126-7457',
  sizes: pesos([[40], [60]]), galeria: [], description: '', features: [],
  colors: [{ code: '009', name: '009', weightsG: [40, 60], image: null, fonte: FS + 'ro/Pilker-FilStar-126-7457' }, { code: '001', name: '001', weightsG: [60], image: null, fonte: FS + 'ro/Pilker-FilStar-126-7457' }] });
ajusta('filstar', 'jig-126', j => { j.description.pt = 'Jig metálico para jigging vertical, 40 e 60 g (comprimento não informado). Pela tabela de SKUs: cor 009 em 40 e 60 g, cor 001 só em 60 g.'; });
await gravarModelo({ fab: 'filstar', slug: 'fj01-tungsten-jig', name: 'FJ01 Tungsten Jig', url: FS + 'en/volframov-pilker-fj01',
  sizes: pesos([[15, 46], [40, 70], [60, 80]]), galeria: [], description: '', features: [], colors: [] });
ajusta('filstar', 'fj01-tungsten-jig', j => { j.description.pt = 'Jig de tungstênio, 15, 40 e 60 g (46, 70 e 80 mm). A página não traz a lista de cores nem preço por peso.'; });

// ================= CROÁCIA: DTD (já cadastrada) =================
// Só completa o comprimento (mm) dos pesos que já existem e estão sem medida. Cores da DTD são códigos (B, BK, P…) e não foram importadas.
const DTD = { 'predator-jig': { 20: 62, 30: 71, 40: 78 }, 'natural-jig': { 21: 60, 30: 67, 50: 80 }, 'realistic-jig': { 40: 80, 60: 90 },
  'little-tuna-jig': { 30: 67, 40: 70, 60: 80 }, 'calamari-jig': { 40: 70, 60: 80 }, 'micro-jig': { 3: 28, 5: 33, 8: 38 } };
for (const [slug, med] of Object.entries(DTD)) {
  const f = path.join(DATA, 'jigs', 'dtd', slug + '.json'); const j = lerJson(f); if (!j) { console.log('   ! DTD sem ' + slug); continue; }
  let n = 0; for (const s of j.sizes) if (s.lengthMm == null && med[s.weightG]) { s.lengthMm = med[s.weightG]; n++; }
  if (n) { gravarJson(f, j); console.log(`✓ dtd/${slug}: ${n} comprimentos`); }
}
