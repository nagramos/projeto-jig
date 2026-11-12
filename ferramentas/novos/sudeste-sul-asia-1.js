// Sudeste e Sul da Ásia (pacote GPT de 2026-11-12), só o que foi conferido nos sites oficiais; pesos ≤ 60 g.
//   Perry Fishing (TH): Sea Tiger (3/7/18/25/40/60 g; a linha vai a 175 g), 8 cores com foto.
// Fora: Perry Mod-Jig (a página e o catálogo em PDF ficam atrás de verificação de bot, não contornada), Perry Surf Rider (colher), Kenzi (a decidir),
//   Go-Strike by Versus (as fichas dos jigs estão sem peso e com foto de outro produto), Hinomiya (sem categoria de metal jig),
//   GoodCatch LEAF/LODI/BEE/LASER (já cadastrados) e demais pendentes.   Rodar:  node ferramentas/novos/sudeste-sul-asia-1.js
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, RAIZ, lerJson, gravarJson } from '../lib/comum.js';
const marca = (f, extra) => { gravarFabricante(f); const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a);
  Object.assign(d, { country: f.country, countrySource: 'declarada', manufacturingCountry: null, ...extra, links: { website: f.website } }); gravarJson(a, d); };
marca({ id: 'perry-fishing', name: 'Perry Fishing', country: 'TH', website: 'https://www.perryfishing.com/', summary: 'Marca de iscas de aço inoxidável da Perry Innovations Co., Ltd., de Bang Lamung (Chonburi, Tailândia), conhecida pela linha Sea Tiger. A fabricação na Tailândia não está comprovada.', history: '' },
  { logo: '/images/manufacturers/perry-fishing/logo.png', logoBg: 'light', logoSource: 'Site oficial da marca', headquarters: 'Bang Lamung, Chonburi, Tailândia' });
// As fotos ficam em ferramentas/brutos/perry: o site da Perry bloqueia com verificação de bot quando as imagens são pedidas em sequência, então foram baixadas devagar (uma a cada 15 s) e guardadas.
const B = path.join(RAIZ, 'ferramentas/brutos/perry') + '/';
const CORES = ['Purple / Light Blue', 'Light Blue / Lime', 'Blue / Orange', 'Pink / Yellow', 'Lime / Light Grey', 'Blue / White', 'Green / Orange', 'Grey / White / Silver'];
const T = [[3, 30], [7, 40], [18, 55], [25, 70], [40, 85], [60, 100]];
await gravarModelo({ fab: 'perry-fishing', slug: 'sea-tiger', name: 'Sea Tiger', url: 'https://www.perryfishing.com/sea-tiger.html', urls: [],
  sizes: T.map(([weightG, lengthMm]) => ({ weightG, lengthMm })),
  colors: CORES.map((name, i) => ({ code: `ST${i + 1}`, name, nameJa: null, weightsG: T.map(t => t[0]), image: `${B}color${i + 1}.jpg` })),
  galeria: [B + 'main.png', B + 'stand-st.jpg'], description: '', features: [] });
{ const a = path.join(DATA, 'jigs', 'perry-fishing', 'sea-tiger.json'); const j = lerJson(a);
  j.images.main = j.images.gallery[0];
  j.description = { ja: '', en: '', pt: 'Isca de aço inoxidável em perfil clássico de peixe-isca, para recolhimento médio a rápido com ação de passeio e zigue-zague, em praia, pedra e estuário, em água salgada e doce, para spinning, jigging e trolling. Vem com anzóis triplos VMC (há embalagem "jig pack", sem anzol). Cadastrado em 3, 7, 18, 25, 40 e 60 g (30 a 100 mm); a linha vai a 175 g. Os 8 códigos de cor (ST1 a ST8) valem para todos os pesos segundo a página, que não os separa por peso.' }; gravarJson(a, j); }
