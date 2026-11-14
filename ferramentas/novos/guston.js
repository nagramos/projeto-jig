// Nov/2026: GUSTON (Japão), jigs artesanais "Handmade in Japan". Fontes: guston.jimdofree.com (Tare Jig, Z2),
// Monster Bite (cores e modelos V3), AC-Rise (Tare Minnow Jig de alumínio) e Head & Tail (Tare 90 35 g).
// Sem fotos (downloads bloqueados). Preços não entram (ienes só em alguns, e sem confirmar imposto).
// Comprimento só onde a fonte informa; V3 e Tare 90 ficam sem comprimento.
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

gravarFabricante({ id: 'guston', name: 'Guston', country: 'JP', website: 'https://guston.jp/',
  summary: 'Marca japonesa de jigs e plugs feitos à mão no Japão. Linha de jigs: Tare Jig, Z2 (zinco) e a série V3 (Sardine, Anchovy, Kibinago, Urume).' });
{ const a = path.join(DATA, 'manufacturers/guston.json'); const d = lerJson(a);
  Object.assign(d, { country: 'JP', countrySource: 'declarada', manufacturingCountry: 'JP', headquarters: null, links: { website: 'https://guston.jp/' } }); gravarJson(a, d); }

const MB = 'https://www.monster-bite.com/en/guston-handmade-in-japan-';
const cor = (name, weightsG = []) => ({ code: null, name, tags: [], weightsG });
const tareCores = [35, 45, 60];
const modelos = [
  { slug: 'tare-jig', name: 'Tare Jig', nameJa: 'タレジグ', url: 'https://guston.jimdofree.com/news/jig/%E3%82%BF%E3%83%AC%E3%82%B8%E3%82%B0/',
    sizes: [[35, 80], [45, 98], [60, 103], [80, 115], [100, 125]],
    colors: ['Blue Pink Sardine', 'Blue Pink', 'Orange Gold', 'Pink Gold', 'Pink Silver', 'Purple Silver', 'Sardine', 'Silver'].map(n => cor(n, tareCores)),
    desc: 'Jig que se move naturalmente em todas as direções e mantém o peixe interessado; serve para arremesso e jigging vertical. Tem equilíbrio horizontal: recolhida lenta ou rápida dá nado, e também dá para trabalhar em deslize. Cores conferidas na loja Monster Bite para 35, 45 e 60 g.',
    buy: [['Monster Bite 35 g', MB + 'tare-jig-35g/'], ['Monster Bite 45 g', MB + 'tare-jig-45g/'], ['Monster Bite 60 g', MB + 'tare-jig-60g/']] },
  { slug: 'z2', name: 'Z2', url: 'https://guston.jimdofree.com/product/jig/z2/', sizes: [[60, 115], [110, 140]], colors: [],
    desc: 'Jig de corpo de liga de zinco, pensado como alternativa aos jigs de chumbo: no mesmo tamanho pesa mais de 30% menos, então dá para usar vara mais leve e girar menos a carretilha. Corpo simétrico e com equilíbrio no centro; ações indicadas: nado, dardo e queda em pêndulo.', buy: [] },
  { slug: 'v3-anchovy', name: 'V3 Anchovy', url: MB + 'v3-anchovy-50g-jig/', sizes: [[50, null]], colors: [],
    desc: 'Jig de 50 g para arremesso e jigging em água salgada, com padrão realista de anchova.', buy: [['Monster Bite 50 g', MB + 'v3-anchovy-50g-jig/']] },
  { slug: 'v3-sardine', name: 'V3 Sardine', url: MB + 'v3-sardine-50g-jig/', sizes: [[50, null]], colors: [],
    desc: 'Jig feito à mão que imita o movimento da sardinha, para predadores como atum e wahoo; serve para arremesso e jigging vertical, em água rasa ou funda.', buy: [['Monster Bite 50 g', MB + 'v3-sardine-50g-jig/']] },
  { slug: 'v3-kibinago', name: 'V3 Kibinago', url: MB + 'v3-kibinago-30g-jig/', sizes: [[30, null], [40, null]], colors: [],
    desc: 'Jig para cavala, atum e outros pelágicos, que imita o movimento de pequenos peixes-isca; o peso dá alcance e estabilidade no arremesso do costão e do barco.', buy: [['Monster Bite 30 g', MB + 'v3-kibinago-30g-jig/'], ['Monster Bite 40 g', MB + 'v3-kibinago-40g-jig-2/']] },
  { slug: 'v3-urume', name: 'V3 Urume', url: MB + 'v3-urume-50g-jig/', sizes: [[50, null]], colors: [],
    desc: 'Jig de arremesso de 50 g, feito à mão no Japão, para várias espécies de água salgada. A loja não traz mais detalhes.', buy: [['Monster Bite 50 g', MB + 'v3-urume-50g-jig/']] },
  { slug: 'tare-minnow-jig', name: 'Tare Minnow Jig (alumínio)', url: 'https://ac-rise.com/?pid=4362964', sizes: [[35, null], [45, 120]],
    colors: [cor('Sardine', [35, 45]), cor('Anchovy', [35]), cor('Anchovy Foil', [45]), cor('Pink Back Foil', [45]), cor('Blue Pink', [45])],
    desc: 'Minnow jig de alumínio feito para distância de arremesso e nado estável, cobrindo da superfície à meia-água; útil com peixe desanimado, em pontos distantes e com vento forte. Três jeitos de trabalhar: queda planando com balanço, recolhida rápida em rolagem e a técnica "tare" (queda, puxões e pausas). A versão 35 g vem da loja Head & Tail ("Tare 90 35g"); o comprimento dela não é informado.',
    buy: [['AC-Rise (Japão), 45 g', 'https://ac-rise.com/?pid=4362964'], ['Head & Tail (Japão), 35 g', 'https://head-tail.com/?pid=175320117']] },
];
for (const m of modelos) {
  await gravarModelo({ fab: 'guston', slug: m.slug, name: m.name, nameJa: m.nameJa || null, url: m.url, urls: [],
    sizes: m.sizes.map(([w, l]) => ({ weightG: w, lengthMm: l })), colors: m.colors, galeria: [], description: '', features: [] });
  const a = path.join(DATA, 'jigs/guston', m.slug + '.json'); const j = lerJson(a);
  j.description.pt = m.desc; j.links.whereToBuy = m.buy.map(([store, url]) => ({ store, url })); gravarJson(a, j);
}
