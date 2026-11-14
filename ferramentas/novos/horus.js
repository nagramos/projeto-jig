// Nov/2026, a pedido do dono: HORUS (marca vendida pela loja Qareb, Arábia Saudita; nome árabe "حورس").
// Fonte: qareb.com (páginas de produto). País declarado pelo dono: Arábia Saudita (não confirmado pela loja; countrySource = 'estimada').
// A Qareb não informa fabricante nem país; a marca não tem site oficial conhecido, então os links apontam para a página da loja.
// Pesos/medidas: só os que as páginas da Qareb mostram (cada modelo tem mais pesos que os listados). Preços em SAR não entram (o campo é em ienes).
// Fotos: o servidor bloqueia o download (storage.googleapis.com, 403); as cores entram sem foto. Endereços das fotos em ferramentas/brutos/horus-fotos.json.
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

gravarFabricante({ id: 'horus', name: 'HORUS', country: 'SA', website: 'https://qareb.com/store/en/products/jig',
  summary: 'Marca de jigs metálicos vendida pela loja Qareb, da Arábia Saudita (nome árabe حورس). Linha de jigs de 20 a 250 g com olhos 3D e acabamento holográfico, para peixes de fundo e de meia-água. Origem e fabricante não confirmados.' });
{ const a = path.join(DATA, 'manufacturers/horus.json'); const d = lerJson(a);
  Object.assign(d, { country: 'SA', countrySource: 'estimada', manufacturingCountry: null, headquarters: null, logoSource: null, links: { website: 'https://qareb.com/store/en/products/jig' } }); gravarJson(a, d); }

const Q = 'https://qareb.com/store/en/product/';
const N = { P: 'Pink', BP: 'Blue Pink', PB: 'Pink Blue', PG: 'Pink Glow', OG: 'Orange Glow', SZ: 'Silver Z', OE: 'Orange', O: 'Orange', B: 'Blue', GN: 'Green', GNG: 'Green Glow', SR: 'Silver', BL: 'Pink Glow with Black', PK: 'Pink', PEL: 'Purple Glow', S: 'Silver' };
const GLOW = new Set(['PG', 'OG', 'GNG', 'PEL', 'BL']);
const cores = codes => codes.map(c => ({ code: c, name: N[c] || c, tags: GLOW.has(c) ? ['glow'] : [] }));
const T = { desc: 'Jig metálico que balança de lado a lado de forma irregular, imitando uma presa fugindo; olhos 3D e acabamento holográfico, para recolhida média e rápida, em fundo ou meia-água. Peso concentrado atrás. Vendido sem anzóis.' };

const modelos = [
  { slug: 'moza', name: 'Moza', url: Q + 'moza-110g', sizes: [[110, 110]], colors: ['P', 'BP', 'GN', 'PG', 'SZ', 'YG', 'GNG'], desc: 'Jig metálico que balança de lado a lado de forma irregular, imitando uma presa fugindo; peso atrás, ação média e rápida, olhos 3D e acabamento holográfico. Vendido sem anzóis.' },
  { slug: 'devil-eye', name: 'Devil Eye', url: Q + 'devil-eye-180g', sizes: [[65, 110], [190, 195]], colors: ['P', 'GR', 'BP', 'PG', 'PEG', 'SZ', 'YG', 'OE', 'BYG'], desc: 'Jig metálico de lados planos e peso atrás: pula na vertical em recolhida média e faz vaivém curto em recolhida rápida. Para peixes de fundo e de meia-água; acabamento holográfico e olhos 3D. Vendido sem anzóis.' },
  { slug: 'big-eye', name: 'Big Eye', url: Q + 'horus-big-eye-250g', sizes: [[180, 130], [250, 155]], colors: ['P', 'PG', 'BL'], desc: 'Jig metálico largo e simétrico dos dois lados, com peso atrás para mexer muito com pouco esforço; serve a iniciantes e experientes, em ação média e rápida. Olhos 3D e acabamento holográfico. Vendido sem anzóis.' },
  { slug: 'alien', name: 'Alien', url: Q + 'alien150g', sizes: [[55, 85], [95, 105], [150, 120], [200, 140]], colors: ['B', 'P', 'BY', 'GN', 'PB', 'PG', 'SR', 'YG'], desc: 'Jig metálico com peso atrás e curvas no corpo que ajudam a penetrar na água; muito ativo com pouco esforço, em ação média e rápida. Olhos 3D simétricos e acabamento holográfico; 8 cores. Vendido sem anzóis.' },
  { slug: 'wreck', name: 'Wreck', url: Q + 'wreck-150g', sizes: [[150, 125]], colors: ['B', 'P', 'O', 'PG', 'SZ'], desc: 'Jig metálico de corpo torcido, que se mexe sozinho na recolhida; dois lados diferentes e curvas marcadas. Para meia-água e fundo, em ação média e rápida. Acabamento holográfico e olhos 3D. Vendido sem anzóis.' },
  { slug: 'slow-one', name: 'Slow One', url: Q + 'slow-one120g', sizes: [[30, 60], [40, 70], [70], [100], [120, 110], [200, 140]], colors: ['SZ', 'BP', 'BY', 'GN', 'PG'], desc: 'Jig metálico para pesca lenta: o equilíbrio e as cavidades do corpo fazem balançar no lançamento e se mexer de forma imprevisível na recolhida, imitando isca viva. Melhor em ação lenta e média; dois lados diferentes, brilho no escuro e olhos 3D. Vendido sem anzóis.' },
  { slug: 'lablaj', name: 'Lablaj', url: Q + 'lablaj-150g', sizes: [[150, 130]], colors: ['BP', 'P', 'PG', 'SZ', 'YG', 'GNG'], desc: 'Jig metálico que balança de lado a lado; o peso atrás faz movimentos circulares na recolhida. Para meia-água e fundo, com acabamento holográfico e olhos 3D. Vendido sem anzóis.' },
  { slug: 'mira', name: 'Mira', url: Q + 'mira-50g', sizes: [[50, 70], [100, 85], [200, 145]], colors: ['P', 'BP', 'PG', 'PEG', 'YG'], desc: 'Jig metálico com peso atrás, que se mexe com agressividade com pouco esforço; dois lados diferentes. Para meia-água e fundo, em ação média e rápida; acabamento holográfico e olhos 3D. Vendido sem anzóis.' },
  { slug: 'maghazel', name: 'Maghazel', url: Q + 'maghazel-30g', sizes: [[30, 90], [150], [180, 225], [200]], colors: ['P', 'BP', 'GN', 'SZ', 'RW', 'S'], desc: 'Jig metálico que pula de lado a lado num padrão semirregular, imitando isca viva; corpo traseiro equilibrado dá boa penetração e descida vertical rápida. Para peixes grandes em meia-água e fundo, em ação média e rápida; cabeça de níquel gravada, cerca de 80% feito à mão. Vendido sem anzóis.' },
  { slug: 'storm', name: 'Storm', url: Q + 'storm50g', sizes: [[30], [50, 85], [150], [200]], colors: ['P', 'O', 'PG', 'OG', 'BYG', 'PE'], desc: 'Jig metálico com peso distribuído na frente e atrás e centro oco, que dá ação de isca viva; círculos ao longo do corpo e cabeça de níquel. Para meia-água e fundo, em ação média e rápida; acabamento holográfico. Vendido sem anzóis.' },
  { slug: 'shrimpa', name: 'Shrimpa', url: Q + 'shrimpa120g', sizes: [[55, 80], [120, 105]], colors: ['GNG'], desc: 'Jig metálico que balança de lado a lado, com a parte de trás equilibrada para movimentos circulares no lançamento; curvas no corpo ajudam a penetrar na água. Para peixes de fundo, em ação média; 6 cores, 3 delas brilham no escuro. Anzol nº 2.' },
  { slug: 'horus-eye', name: 'Horus Eye', url: Q + 'horus-eye-200g', sizes: [[20], [200, 140], [240, 175]], colors: ['PK', 'PEL'], desc: 'Jig metálico que balança de lado a lado imitando isca viva fugindo; as curvas do corpo ajudam a penetrar na água e dão movimento natural. Para meia-água e fundo.' },
  { slug: 'd-jet', name: 'D Jet', url: Q + 'djet-200g', sizes: [[200, 165]], colors: ['SR'], desc: 'Jig metálico com desenhos diferentes nos dois lados, serve a todo tipo de movimento e a iniciantes e experientes. Acabamento em níquel cromado refletivo; 7 cores. Para meia-água e fundo.' },
  { slug: 'rn', name: 'RN', url: Q + 'rn-80g', sizes: [[80, 110]], colors: ['P'], desc: 'Jig metálico que balança de lado a lado de forma irregular, imitando isca viva fugindo.' },
];
for (const m of modelos) {
  await gravarModelo({ fab: 'horus', slug: m.slug, name: m.name, url: m.url, urls: [], sizes: m.sizes.map(([w, l]) => ({ weightG: w, lengthMm: l ?? null })),
    colors: cores(m.colors).map(c => ({ ...c, weightsG: [] })), galeria: [], description: '', features: [] });
  const a = path.join(DATA, 'jigs/horus', m.slug + '.json'); const j = lerJson(a);
  j.description.pt = m.desc; j.links.whereToBuy = [{ store: 'Qareb (Arábia Saudita)', url: m.url }];
  gravarJson(a, j);
}
