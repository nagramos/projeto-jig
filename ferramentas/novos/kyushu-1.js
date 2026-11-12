// Japão, Kyushu e Okinawa (pacote GPT de 2026-11-12), só o que foi conferido nas páginas oficiais; pesos ≤ 60 g.
//   PUDLEE (Kitakyushu, Fukuoka): Tairaba JET Flat Side, 50 e 60 g (7 cores pelos nomes oficiais da loja; sem foto por cor).
//   LUMICA (Koga, Fukuoka): PuniRubber TG (tungstênio), 60 g, 7 cores com foto (loja Shopify).
// Fora: ZiAi/Marukin (a página do produto saiu do ar e a loja não lista mais o item), Guide Service SEVEN (o site retornou erro 503 e a loja oficial está fechada),
//   e os demais pendentes/excluídos do pacote.   Rodar:  node ferramentas/novos/kyushu-1.js   (pode ser repetido)
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson } from '../lib/comum.js';
const marca = (f, extra) => { gravarFabricante(f); const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a);
  Object.assign(d, { country: 'JP', countrySource: 'declarada', manufacturingCountry: null, logoSource: 'Site oficial da marca', ...extra, links: { website: f.website } }); gravarJson(a, d); };

// ---------- PUDLEE ----------
marca({ id: 'pudlee', name: 'PUDLEE', nameJa: 'パドリー', country: 'JP', website: 'https://pudlee.jp/fishing/', summary: 'Marca de pesca da Studio DPI, de Kitakyushu (Fukuoka), nascida da experiência de um capitão de barco de tairaba do estreito de Kanmon. A linha Tairaba JET é anunciada como feita no Japão; a fabricação das demais linhas não está comprovada.', history: '' },
  { headquarters: 'Kitakyushu, Fukuoka', logo: '/images/manufacturers/pudlee/logo.png', logoBg: 'light' });
const PU = 'https://pudlee.jp/fishing/wp-content/uploads/';
const COR = [['レッドオレンジ', 'Red Orange'], ['オレンジ', 'Orange'], ['ライムチャート', 'Lime Chart'], ['オレンジイエロー', 'Orange Yellow'], ['モスグリーン', 'Moss Green'], ['スモークグリーン', 'Smoke Green'], ['スモークレッド', 'Smoke Red']];
await gravarModelo({ fab: 'pudlee', slug: 'tairaba-jet-flat-side', name: 'Tairaba JET Flat Side', nameJa: 'タイラバJET フラットサイド', url: 'https://pudlee.jp/fishing/products/tairubber-jet/',
  urls: ['https://www.pudlee-store.jp/items/66121659', 'https://www.pudlee-store.jp/items/66186963'], sizes: [{ weightG: 50 }, { weightG: 60 }],
  colors: COR.map(([ja, en], i) => ({ code: String(i + 1).padStart(2, '0'), name: en, nameJa: ja, weightsG: [50, 60], image: null })),
  galeria: ['https://baseec-img-mng.akamaized.net/images/item/origin/abe5ac9ef6a107f45565cae7207a2c65.jpg?imformat=generic&q=90&im=Resize,width=1200,type=normal', PU + '2021/07/trj_flatside_7color.jpg', PU + '2021/04/img_01_20210429.jpg'], description: '', features: [] });
{ const a = path.join(DATA, 'jigs', 'pudlee', 'tairaba-jet-flat-side.json'); const j = lerJson(a);
  j.images.main = j.images.gallery[0]; j.images.gallery = j.images.gallery.slice(1); j.semFotoIlustrativa = true;
  j.description = { ja: '', en: '', pt: 'Tairaba (cabeça de chumbo com saia) com o "furo JET", um furo de gradiente invertido que gera uma corrente de água para trás e mantém o rig estável e sem enroscar na linha, mesmo em recolhimento rápido. Desenvolvido com um capitão de barco de tairaba do estreito de Kanmon, com tecnologia patenteada e análise de fluidos, e anunciado pelo fabricante como feito no Japão (MADE IN JAPAN). Lançado em 2017. Cadastrado em 50 g e 60 g; a linha vai a 150 g ou mais. 7 cores com os nomes da loja oficial; a foto coletiva das cores (que mostra as cabeças de 120 g) está na galeria, sem foto por cor.' }; gravarJson(a, j); }

// ---------- LUMICA ----------
marca({ id: 'lumica', name: 'LUMICA', nameJa: 'ルミカ', country: 'JP', website: 'https://lumica-shop.com/', founded: 1979, summary: 'Empresa de Koga (Fukuoka), fundada em 1979, de luzes químicas e iscas luminosas, com linha própria de pesca (a PuniRubber, de tai rubber). A fabricação no Japão da linha TG não está comprovada.', history: '' },
  { headquarters: 'Koga, Fukuoka', logo: '/images/manufacturers/lumica/logo.png', logoBg: 'light' });
const L = (await baixar('https://lumica-shop.com/products/punilaba-tg.json').then(JSON.parse)).product;
const EN = { '緑色グローラメ': 'Green Glow Lamé', '青色グローラメ': 'Blue Glow Lamé', 'パンプキン': 'Pumpkin', 'チャートリュース': 'Chartreuse', 'UV-ピンク': 'UV Pink', 'UV-オレンジ': 'UV Orange', 'UV-レッド': 'UV Red' };
const v60 = L.variants.filter(v => v.option1 === '60g');
const img = v => v.image_id ? L.images.find(i => i.id === v.image_id)?.src : null;
await gravarModelo({ fab: 'lumica', slug: 'punirubber-tg', name: 'PuniRubber TG (Tungsten)', nameJa: 'プニラバ TG（タングステン）', url: 'https://lumica-shop.com/products/punilaba-tg', urls: [],
  sizes: [{ weightG: 60, lengthMm: 52 }], colors: v60.map((v, i) => ({ code: String(i + 1).padStart(2, '0'), name: EN[v.option2] || v.option2, nameJa: v.option2, weightsG: [60], image: img(v) })),
  galeria: L.images.slice(0, 3).map(i => i.src), description: '', features: [] });
{ const a = path.join(DATA, 'jigs', 'lumica', 'punirubber-tg.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: 'Tai rubber com lastro de tungstênio, do tipo de lula de borracha superelástica (PuniRubber). O tungstênio, de alta densidade e menor tamanho, deixa a queda mais rápida e a batida no fundo mais fácil de sentir. Anzol de haste grossa, com assist hook móvel, giratório e destacável. 52 mm de comprimento total (da família), 60 g (a linha tem também 80 e 100 g, não cadastrados), 7 cores com foto. Para madai, peixes azuis e peixes de pedra.' }; gravarJson(a, j); }
