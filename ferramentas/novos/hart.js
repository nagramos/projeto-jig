// HART (ES): 11 famílias, a partir das tabelas das páginas oficiais transcritas pelo ChatGPT (pasta HTML_paginas, 11/11/2026),
// porque o site da HART bloqueia o importador com um desafio do Cloudflare. Fotos: imagens da própria HART (baixam normalmente).
// Só pesos <= 60 g. Fora: Modelo (página não salva) e a JLC Lures (fotos não baixam: falha de TLS).
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

gravarFabricante({ id: 'hart', name: 'HART', nameJa: null, country: 'ES', website: 'https://hart-outdoor.com/',
  summary: 'Marca espanhola de pesca (HART), do Grupo Evia. A origem foi informada na pesquisa do catálogo; o site oficial não pôde ser aberto pelo importador para confirmar.', history: '' });
const af = path.join(DATA, 'manufacturers', 'hart.json'); const f = lerJson(af); f.country = 'ES'; f.countrySource = 'declarada_sem_prova'; f.manufacturingCountry = null; gravarJson(af, f);

const P = 'https://hart-outdoor.com/fishing/gb/metal-lures/lure-hart-';
const IM = 'https://hart-outdoor.com/fishing/img/cms/fishing/prodcut/';
const NOMES = { AN: 'Anchovie', BM: 'Blue Mackarel', KO: 'Korkon', MA: 'Makarela', PI: 'Pinto', SA: 'Sardina', VE: 'Verdel', BMG: 'Blue Mackarel (Glow)', NIG: 'Natural Iwashi (Glow)', NMU: 'Natural Mullet', PIG: 'Pinkie (Glow)', PIW: 'Pink Iwashi' };
const m = (w, l) => ({ weightG: w, lengthMm: l });
// [slug, nome, pagina, imagem, tamanhos, cores: {codigo: [pesos]} ]
const todos = (cs, ws) => Object.fromEntries(cs.map(c => [c, ws]));
const FAM = [
  ['bony', 'Bony', P + 'bony', 'https://hart-outdoor.com/fishing/9081-f_large_default/lure-hart-bony.jpg', [m(10, 41), m(18, 60), m(28, 70), m(40, 80)], todos(['01', '02', '03', '04', '05', '06', 'SMA'], [10, 18, 28, 40])],
  ['slim-bony', 'Slim Bony', P + 'slim-bony', IM + 'IHSBO.jpg', [m(15, 72), m(28, 85), m(40, 98)], todos(['01', '02', '04', '05', 'BM', 'SMA'], [15, 28, 40])],
  ['barri-jig', 'Barri Jig', P + 'barri-jig', IM + 'IHBA.jpg', [m(30, 60), m(50, 70)], { '942': [30, 50], '945': [30, 50], '950': [30, 50], '982': [30, 50], '01': [50] }],
  ['glaze', 'Glaze', P + 'glaze', IM + 'IHJGZ.jpg', [m(40, 80), m(60, 90)], todos(['B', 'BM', 'P', 'S', 'SMA', 'V'], [40, 60])],
  ['real-r', 'Real-R', P + 'real-r', IM + 'IHRR.jpg', [m(20, 63), m(40, 75), m(60, 80)], { AN: [20, 40], BM: [20], KO: [20, 40, 60], MA: [20, 40], PI: [20, 40, 60], SA: [20, 40], VE: [20] }],
  ['real-a', 'Real-A', P + 'real-a', IM + 'IHRA.jpg', [m(30, 66), m(40, 70)], todos(['AN', 'BM', 'KO', 'MA', 'PI', 'SA', 'VE'], [30, 40])],
  ['rotar', 'Rotar', P + 'rotar', 'https://hart-outdoor.com/fishing/9798-f_large_default/lure-hart-rotar.jpg', [m(30, 70)], todos(['05', '941', '2094', '5016', '5021', 'X34'], [30])],
  ['shane', 'Shane', P + 'shane', 'https://hart-outdoor.com/fishing/9875-f_large_default/lure-hart-shane.jpg', [m(12, 50), m(17, 51), m(30, 70), m(40, 76), m(60, 88)], { '44': [12, 30, 40, 60], '70': [12, 30, 40, 60], '01': [17, 30, 40, 60], '13': [17, 30, 40, 60], '23': [17, 30, 40, 60], '43': [17, 30, 40, 60] }],
  ['palito', 'Palito', P + 'palito', IM + 'IHPA.jpg', [m(20, 67), m(40, 85)], todos(['941', '952', '953', '954', '955', '5016'], [20, 40])],
  ['bad-boy', 'Bad Boy', P + 'bad-boy', IM + 'IHBB60.jpg', [m(60, 98)], todos(['01', '21', '52', '101B', '105Y'], [60])],
  ['tungsten-bony', 'Tungsten Bony', P + 'tungsten-bony', 'https://hart-outdoor.com/fishing/9977-f_large_default/lure-hart-tungsten-bony.jpg', [m(15, 44.5), m(24, 52), m(30, 55)], todos(['BMG', 'NIG', 'NMU', 'PIG', 'PIW'], [15, 24, 30])],
];
const fmt = w => String(w).replace('.', ',');
for (const [slug, name, url, img, sizes, cores] of FAM) {
  const colors = Object.entries(cores).map(([c, ws]) => ({ code: c, name: NOMES[c] || c, nameJa: null, weightsG: ws }));
  await gravarModelo({ fab: 'hart', slug, name, nameJa: null, url, urls: [url], sizes, colors, galeria: [img], description: '', features: [] });
  const a = path.join(DATA, 'jigs', 'hart', slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: `${name}: ${sizes.map(s => fmt(s.weightG)).join(', ')} g, em ${colors.length} cores (códigos da HART). Pesos, comprimentos e cores seguem a tabela da página oficial; os tamanhos acima de 60 g não foram cadastrados. A foto é a imagem do produto no site da HART.` };
  j.discontinued = false; gravarJson(a, j);
}
