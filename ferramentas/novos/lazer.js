// Lazer Lures (AU, Nerang, Queensland): loja própria (PrestaShop). Entram só o Lazer Micro-Jig (3 cores; o site não publica o peso)
// e o Slow Jig (40 e 60 g; o de 80 g fica de fora). Lazer, Lazer Slug e Twisty Lazer são colheres de metal (spoons): fora, por decisão do dono.
// Lazer Jig 125 g e 170 g: acima de 60 g, fora.   Rodar:  node ferramentas/novos/lazer.js   (pode ser repetido)
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';
const H = 'https://www.lazerlures.com.au';
gravarFabricante({ id: 'lazer-lures', name: 'Lazer Lures', country: 'AU', website: H + '/', summary: 'Fabricante australiano de iscas de metal de Nerang (Queensland), há mais de 40 anos, com loja própria. Produz em território australiano.', history: '' });
const af = path.join(DATA, 'manufacturers', 'lazer-lures.json'); const f = lerJson(af);
Object.assign(f, { country: 'AU', countrySource: 'declarada', manufacturingCountry: 'AU', headquarters: 'Nerang, Queensland, Austrália', logo: '/images/manufacturers/lazer-lures/logo.png', logoBg: 'light', logoSource: 'Site oficial da marca', links: { website: H + '/' } }); gravarJson(af, f);
const img = id => `${H}/img/cutout/${id}-0.png`;
await gravarModelo({
  fab: 'lazer-lures', slug: 'micro-jig', name: 'Lazer Micro-Jig', url: `${H}/shop/18-lazer-micro-jig`, urls: [],
  sizes: [], galeria: [],
  colors: [['Pink Pearl', 111], ['Prawn', 112], ['Whitebait', 113]].map(([name, id], i) => ({ code: String(i + 1).padStart(2, '0'), name, nameJa: null, weightsG: [], image: img(id) })),
  description: '', features: [],
});
await gravarModelo({
  fab: 'lazer-lures', slug: 'slow-jig', name: 'Slow Jig', url: `${H}/shop/jigging-lures/60-slow-jigs-932569200120.html`, urls: [],
  sizes: [{ weightG: 40 }, { weightG: 60 }], galeria: [],
  colors: [{ code: '01', name: 'Único', nameJa: null, weightsG: [40, 60], image: img(60) }],
  description: '', features: [],
});
for (const [slug, pt] of [['micro-jig', 'Micro jig de metal australiano, para estuários, baixios e canais; fita holográfica metálica e perolada. A página oficial não informa o peso, e ele não foi inferido. Preço de referência: A$ 11,95.'], ['slow-jig', 'Slow pitch jig australiano com assist hook (4/0 nos de 40 e 60 g). A linha tem também 80 g, não cadastrado (acima de 60 g).']]) {
  const a = path.join(DATA, 'jigs', 'lazer-lures', slug + '.json'); const j = lerJson(a); j.description = { ja: '', en: '', pt }; gravarJson(a, j);
}
