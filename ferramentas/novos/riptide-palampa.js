// Indonésia, rodada 3: Riptide (Victory Tackle) e Palampa Fishing. As duas só vendem em marketplace (regra de 28/11/2026:
// site próprio não é obrigatório). Shopee e Tokopedia barram leitura automática, então as fotos e tabelas vieram de prints e
// imagens salvas pelo dono em 28/11/2026 (ferramentas/brutos/riptide/ e ferramentas/brutos/palampa/), usadas como vieram.
// Os prints do Lemon8 só têm a moldura do app retirada (fica a foto do post inteira).
// Fora: imagens da Riptide sem o nome do modelo; linha geral "UV Glow" da Palampa (sem foto).
// Rodar:  node ferramentas/novos/riptide-palampa.js   (pode ser repetido)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, RAIZ, lerJson, gravarJson } from '../lib/comum.js';

const B = n => path.join(RAIZ, 'ferramentas/brutos', n);
const TOKO = 'https://www.tokopedia.com/victorytackleofficial';
const fab = (f, extra) => { gravarFabricante(f); const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a);
  Object.assign(d, { country: 'ID', countrySource: 'declarada', manufacturingCountry: null, logo: null, logoBg: 'light', logoSource: null, ...extra }); gravarJson(a, d); };
const ajustar = (f, slug, fn) => { const a = path.join(DATA, 'jigs', f, slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };
const larguras = (j, w) => { for (const s of j.sizes) s.widthMm = w[s.weightG] ?? null; };

// ---------- Riptide ----------
fab({ id: 'riptide', name: 'Riptide', website: TOKO,
  summary: 'Marca de jigs da Victory Tackle (Surabaya, Indonésia), vendida na loja oficial da Victory Tackle no Tokopedia e na Shopee. Não tem site próprio.' },
  { headquarters: 'Surabaya (Java Oriental), Indonésia', links: { website: TOKO, shopee: 'https://shopee.co.id/RIPTIDE-MARS-UMPAN-PANCING-METAL-JIG-ELECTROPLATTING-COLOR-BERAT-20-40-60-80-GRAM-i.44035766.43612451414' } });

const ORCA = TOKO + '/umpan-pancing-metal-jig-riptide-orca-micro-jig-electroplatting-color-berat-7-10-15-20-gram-victory-tackle-official-1731088543434245225';
const MAJ = TOKO + '/riptide-majestic-metal-jig-electroplatting-color-metal-jig-warna-electroplatting-berat-60-80-100-gram-riptide-nezula-electroplatting-color-umpan-pancing-metal-jig-warna-electro-berat-40-60-80-gram-victory-tackle-1732091575141106962-1736908654012761362';
const MARS = 'https://shopee.co.id/RIPTIDE-MARS-UMPAN-PANCING-METAL-JIG-ELECTROPLATTING-COLOR-BERAT-20-40-60-80-GRAM-i.44035766.43612451414';
const NEZ = 'https://shopee.co.id/RIPTIDE-NEZULA-ELECTROPLATTING-COLOR-UMPAN-PANCING-METAL-JIG-WARNA-ELECTRO-BERAT-40-60-80-GRAM-Victory-Tackle-Official-i.44337064.41318317732';

const R = [
  { slug: 'orca', name: 'Orca', url: ORCA, sizes: [7, 10, 15, 20].map(weightG => ({ weightG })),
    colors: [['01', 'Electro', 'orca-electro.jpg'], ['02', 'Gold', 'orca-gold.jpg'], ['03', 'Silver', 'orca-silver.jpg']],
    pt: 'Micro jig da Riptide com anzol assistente de pena na frente e garatéia atrás. 7, 10, 15 e 20 g, em 3 cores (Electro, Gold e Silver). A loja não informa o comprimento.' },
  { slug: 'majestic', name: 'Majestic', url: MAJ, sizes: [[60, 125], [80, 140], [100, 150]].map(([weightG, lengthMm]) => ({ weightG, lengthMm })),
    colors: [['01', 'Electroplating', 'majestic-electro.webp'], ['02', 'Silver', 'majestic-silver.webp']], galeria: ['majestic-tabela.webp'],
    pt: 'Jig da Riptide para jigging rápido e lento, com olho 3D. 60, 80 e 100 g, com 125, 140 e 150 mm de comprimento, em 2 cores (Electroplating e Silver).' },
  { slug: 'mars', name: 'Mars', url: MARS, sizes: [[20, 111], [40, 145], [60, 164], [80, 181]].map(([weightG, lengthMm]) => ({ weightG, lengthMm })),
    colors: [['01', 'Electro', 'mars-electro.webp'], ['02', 'Silver', 'mars-silver.webp']],
    pt: 'Jig longo da Riptide com "estrutura biônica 3D", acabamento eletrodepositado, olho 3D e anzol assistente duplo. 20, 40, 60 e 80 g, com 111, 145, 164 e 181 mm de comprimento, em 2 cores (Electro e Silver).' },
  { slug: 'nezula', name: 'Nezula', url: NEZ, sizes: [[40, 90], [60, 100], [80, 110]].map(([weightG, lengthMm]) => ({ weightG, lengthMm })),
    colors: [], galeria: ['nezula.webp'],
    pt: 'Jig eletrodepositado da Riptide para jigging rápido e lento, com olho 3D. 40, 60 e 80 g, com 90, 100 e 110 mm de comprimento. A foto mostra a versão prateada; a loja não lista os nomes das cores.' },
  { slug: 'dexter-jx-25', name: 'Dexter JX-25', url: TOKO, sizes: [[40, 98], [60, 112], [80, 125], [100, 135]].map(([weightG, lengthMm]) => ({ weightG, lengthMm })),
    w: { 40: 12, 60: 15, 80: 18, 100: 20 }, colors: [], galeria: ['dexter-jx25.webp'],
    pt: 'Jig fino da Riptide, de superfície prismática e olho 3D. 40, 60, 80 e 100 g, com 98, 112, 125 e 135 mm de comprimento e 12 a 20 mm de largura. A foto mostra o corpo prateado; a loja não lista os nomes das cores.' },
  { slug: 'aegis-jx-24', name: 'Aegis JX-24', url: TOKO, sizes: [[40, 80], [60, 91], [80, 100], [100, 108]].map(([weightG, lengthMm]) => ({ weightG, lengthMm })),
    w: { 40: 15, 60: 17, 80: 18, 100: 20 }, colors: [], galeria: ['aegis-jx24.webp'],
    pt: 'Jig curto da Riptide, de corpo metálico brilhante e olho 3D. 40, 60, 80 e 100 g, com 80, 91, 100 e 108 mm de comprimento e 15 a 20 mm de largura. A foto mostra o corpo prateado; a loja não lista os nomes das cores.' },
  { slug: 'kobalt-jx-26', name: 'Kobalt JX-26', url: TOKO, sizes: [[60, 115], [80, 128]].map(([weightG, lengthMm]) => ({ weightG, lengthMm })),
    w: { 60: 23, 80: 25 }, colors: [], galeria: ['kobalt-jx26.webp'],
    pt: 'Jig da Riptide de faces múltiplas e olho 3D. 60 e 80 g, com 115 e 128 mm de comprimento e 23 e 25 mm de largura. A foto mostra o corpo prateado; a loja não lista os nomes das cores.' },
];
for (const m of R) {
  await gravarModelo({ fab: 'riptide', slug: m.slug, name: m.name, url: m.url, sizes: m.sizes, description: '', features: [],
    colors: m.colors.map(([code, name, arq]) => ({ code, name, nameJa: null, image: B('riptide/' + arq), fonte: m.url })),
    galeria: (m.galeria || []).map(a => B('riptide/' + a)) });
  ajustar('riptide', m.slug, j => { j.description = { ja: '', en: '', pt: m.pt }; if (m.w) larguras(j, m.w);
    if (!j.images.main && j.images.gallery[0]) j.images.main = j.images.gallery[0]; });
}

// ---------- Palampa Fishing ----------
const PAL = 'https://shopee.co.id/palampa_fishing';
const FISH = 'https://shopee.co.id/Palampa-Fishtron-Jig-Asisthook-UV-Glow-60g-80g-i.1520420636.57008376366';
const LEMON = 'https://www.lemon8-app.com/@palampa.fishing/7626227644921594389?region=id';
fab({ id: 'palampa-fishing', name: 'Palampa Fishing', website: PAL,
  summary: 'Marca indonésia de Palu (Celebes Central) que vende jigs com acabamento UV Glow na própria loja da Shopee e do Tokopedia e divulga no Lemon8 e no TikTok. Não tem site próprio.' },
  { headquarters: 'Palu (Celebes Central), Indonésia', links: { website: PAL, tokopedia: 'https://www.tokopedia.com/palampa-fishing', lemon8: 'https://www.lemon8-app.com/@palampa.fishing' } });
// prints do Lemon8 (1440 x 3120): tira a barra do celular e a moldura do app, fica só a foto do post
const fotos = [];
for (const [arq, box] of [['fishtron-lemon8-1.jpg', { left: 98, top: 512, width: 1244, height: 1438 }],
  ['fishtron-lemon8-3.jpg', { left: 0, top: 512, width: 1440, height: 1438 }], ['fishtron-lemon8-4.jpg', { left: 0, top: 512, width: 1440, height: 1438 }]]) {
  const dest = B('palampa/' + arq.replace('.jpg', '-foto.jpg'));
  if (!fs.existsSync(dest)) await sharp(B('palampa/' + arq)).extract(box).jpeg({ quality: 92 }).toFile(dest);
  fotos.push(dest);
}
await gravarModelo({ fab: 'palampa-fishing', slug: 'fishtron-jig', name: 'Fishtron Jig', url: FISH, urls: [LEMON],
  sizes: [60, 80].map(weightG => ({ weightG })), colors: [], galeria: fotos, description: '', features: [] });
ajustar('palampa-fishing', 'fishtron-jig', j => {
  j.description = { ja: '', en: '', pt: 'Jig da Palampa Fishing com acabamento UV Glow e anzóis assistentes com pena. 60 e 80 g. As fotos da marca (80 g) mostram 4 cores, mas a loja não informa os nomes nem o comprimento.' }; });
console.log('pronto');
