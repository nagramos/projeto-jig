// Rodada 3 de artesanais japoneses (lista de revisão do usuário): só os sites que responderam e que têm foto própria.
// Hassaku Kōbō, FCLLABO, Koufugou (広布号) e K's Garage. Dados e fotos vêm das páginas da própria marca/loja.
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

const ajusta = (fab, slug, fn) => { const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };

// ---------- Hassaku Kōbō ----------
gravarFabricante({ id: 'hassaku-kobo', name: 'Hassaku Kōbō', nameJa: 'ハッサク工房', website: 'https://hassaku.jp/',
  summary: 'Oficina japonesa (ハッサク工房) que produz iscas originais, repinta iscas e conserta e customiza varas. Os jigs são feitos para a região de Ishikawa (baía de Nanao, costa de Wajima e Suzu e baía de Toyama, segundo a própria oficina).',
  history: '' });
const HP = 'https://hassaku.jp/menu/795571';
await gravarModelo({ fab: 'hassaku-kobo', slug: 'hassaku-jig', name: 'Hassaku Jig', nameJa: 'ハッサクジグ', url: HP,
  sizes: [[30, 1100], [45, 1210], [60, 1320], [100, 1760], [150, 2200], [200, 2750], [270, 3300], [350, 3850], [500, 4950]].map(([w, p]) => ({ weightG: w, priceJpy: p })),
  colors: [], galeria: ['https://cdn.goope.jp/90842/200515032102-5ebd8c0edd8ff_l.jpg'],
  description: '根魚を狙うために製作したメタルジグ！ 使い方は、底まで落とし、巻き上げてはまた落とす。回収のただ巻き時に青物にも効果的です。潮の動かないときに特に強いジグです！ ルアーの頭と尻に絡まない長さでアシストフックを２本取り付けてご使用ください。 七尾湾カサゴ、キジハタ狙い ３０ｇ～１５０ｇ／輪島沖マハタ狙い １００ｇ～２００ｇ／輪島沖アラ狙い ２７０ｇ～３５０ｇ／富山湾沖、珠洲沖タラ狙い ２７０ｇ～３５０ｇ／潮が緩い時の青物狙い １００ｇ～２００ｇ',
  features: [] });
ajusta('hassaku-kobo', 'hassaku-jig', j => { j.description.pt = 'Metal jig artesanal da oficina Hassaku, pensado para peixes de fundo (cabrinha, garoupa) e, no recolhimento, também para peixes de cardume. Pesos de 30 a 500 g conforme o peixe-alvo; a página da oficina não informa cores nem medidas.'; });

// ---------- FCLLABO ----------
gravarFabricante({ id: 'fcllabo', name: 'FCLLABO', nameJa: 'FCLLABO', website: 'https://overseas.fcllabo.net/',
  summary: 'Marca japonesa de varas e iscas (loja oficial para clientes no exterior). Os metal jigs aparecem em uma linha ampla; o KU.JI.RA é um spin tail jig produzido sob encomenda.', history: '' });
const FP = n => `https://overseas.fcllabo.net/kujira${n}/`;
const UP = 'https://overseas.fcllabo.net/wp-content/uploads/2023/08/';
const gal = { 26: ['080.jpg', '080__1.jpg', '080__2.jpg'], 45: ['081__1.jpg', '081__2.jpg'].slice(1).length ? ['081.jpg', '081__2.jpg'] : [], 72: ['090__1.jpg', '090__2.jpg', '090__3.jpg'], 120: ['106__1.jpg', '106__2.jpg', '106__3.jpg', '106__4.jpg'] };
// 45: 081.jpg e 081__2.jpg são específicas da página; 081__1.jpg é a foto de grupo repetida nas páginas 45/72/120 e não entra.
const precos = { 26: 2340, 45: 2590, 72: 2870, 120: 3070 };
const cores = [['SL', 'Silver'], ['SLP', 'Silver Pink'], ['SAR', 'Sardine'], ['SGSL', 'Slit Glow Silver']];
const pesosKj = [26, 45, 72, 120];
const galeria = pesosKj.flatMap(w => gal[w].map(f => UP + f));
await gravarModelo({ fab: 'fcllabo', slug: 'ku-ji-ra', name: 'KU.JI.RA', nameJa: null, url: FP(45), urls: pesosKj.map(FP),
  sizes: pesosKj.map(w => ({ weightG: w, priceJpy: precos[w] })),
  colors: cores.map(([code, name]) => ({ code, name, nameJa: null, weightsG: pesosKj, image: null, fonte: FP(45) })),
  galeria, description: 'Spin tail jig for root fish. (26g is basically for seabass) As for what it is used for, it is used instead of INCHIKU or for Shore casting. A horizontal lure that can be bottomed with small grains is quite active in basic bottom fishing. When the current is fast and the INCHIKU enters at an angle.', features: [] });
ajusta('fcllabo', 'ku-ji-ra', j => {
  let k = 0; const imgs = {};
  for (const w of pesosKj) imgs[w] = gal[w].map(() => j.images.gallery[k++]);
  j.versions = pesosKj.map(w => ({ id: `${w}g`, name: `KU.JI.RA ${w}`, nameJa: null, isNew: false, image: imgs[w][0], sourceImage: UP + gal[w][0], url: FP(w),
    sizes: [{ weightG: w, lengthMm: null, widthMm: null, priceJpy: precos[w] }],
    colors: j.colors.map(c => ({ ...c, weightsG: [w], image: null, jan: [] })) }));
  j.images.main = imgs[26][0];
  j.description.pt = 'Spin tail jig (jig com lâmina giratória na cauda) para peixes de fundo, usado no lugar do inchiku ou em arremesso da praia. Quatro pesos (26, 45, 72 e 120 g), cada um com sua página; produção sob encomenda. As fotos de cada peso vêm da página da própria marca. A cor SGSL custa ¥300 a mais no 45 g.';
});

// ---------- Koufugou (広布号) ----------
gravarFabricante({ id: 'koufugou', name: 'Koufugou', nameJa: '広布号', website: 'https://www.koufugou.com/',
  summary: 'Barco de pesca japonês (広布号) que também vende tackles de criação própria, como metal jigs "totalmente artesanais" pensados pelo capitão. É um produto de embarcação, não um fabricante de escala; os modelos não têm nome.', history: '' });
const KP = 'https://www.koufugou.com/goods/';
await gravarModelo({ fab: 'koufugou', slug: 'jig-original', name: 'Jig original (広布号)', nameJa: '広布号オリジナルメタルジグ', url: KP,
  sizes: [{ weightG: 40 }, { weightG: 135 }], colors: [], galeria: ['https://www.koufugou.com/images/img_original.jpg'],
  description: '広布号オリジナルメタルジグ。お値段 2400円から。40gから135gまで色々バージョンあり。船長が考えた絶妙なアクションを繰り出すメタルジグ。完全ハンドメイド。コーティングも厚くハイクオリティ。朝、受付にて販売中。', features: [] });
ajusta('koufugou', 'jig-original', j => { j.description.pt = 'Metal jig original do barco Koufugou, feito à mão. A página indica "de 40 g a 135 g, várias versões" e preço a partir de ¥2.400; só os dois extremos (40 e 135 g) estão cadastrados, os pesos intermediários não são detalhados.'; });
await gravarModelo({ fab: 'koufugou', slug: 'tungsten', name: 'Tungsten (広布号)', nameJa: '広布号タングステン', url: KP,
  sizes: [{ weightG: 45 }], colors: [], galeria: ['https://www.koufugou.com/images/img_tungsten.jpg'],
  description: '広布号タングステン。シルエットが小さく、セグロイワシにシルエットが似ていて、マッチザベイトです。45g 2400円から。朝受付にて販売中。アワビ貼りの物は人気で良く売り切れてしまう。', features: [] });
ajusta('koufugou', 'tungsten', j => { j.sizes[0].priceJpy = 2400; j.description.pt = 'Jig de tungstênio do barco Koufugou, 45 g (preço a partir de ¥2.400). Silhueta pequena, parecida com a da sardinha; as versões com aplique de abalone esgotam rápido.'; });

// ---------- K's Garage ----------
gravarFabricante({ id: 'ks-garage', name: "K's Garage", nameJa: 'Ksガレージ', website: 'https://www.ksgarage.shop/',
  summary: 'Loja japonesa de iluminação, itens náuticos e acessórios de pesca que vende metal jigs "Ksガレージオリジナル". A fabricação artesanal não está comprovada na página.', history: '' });
const KS = id => `https://www.ksgarage.shop/view/item/${id}`;
const IM = 'https://makeshop-multi-images.akamaized.net/ksgarage/itemimages/';
const hien = [
  { w: 120, c: 'Silver', ja: 'シルバー', id: '000000000124', img: '000000000124_MXEHoE8', p: 1332 }, { w: 120, c: 'Glow Black', ja: 'グローブラック', id: '000000000123', img: '000000000123_80C3zq4', p: 1332 },
  { w: 210, c: 'Silver', ja: 'シルバー', id: '000000000126', img: '000000000126_smiw2fs', p: 1782 }, { w: 210, c: 'Glow Black', ja: 'グローブラック', id: '000000000125', img: '000000000125_r5DewVi', p: 1782 },
  { w: 320, c: 'Silver', ja: 'シルバー', id: '000000002326', img: '000000002326_p7SqYjl', p: 2628 }, { w: 400, c: 'Silver', ja: 'シルバー', id: '000000002327', img: '000000002327_DvCAl6M', p: 3042 },
  { w: 500, c: 'Silver', ja: 'シルバー', id: '000000000127', img: '000000000127_2emAUIP', p: 3312 }, { w: 750, c: 'Silver', ja: 'シルバー', id: '000000000128', img: '000000000128_YAQQKHZ', p: 3960 },
];
await gravarModelo({ fab: 'ks-garage', slug: 'hien', name: 'HIEN', nameJa: '飛燕', url: KS('000000000124'), urls: hien.map(h => KS(h.id)),
  sizes: [...new Set(hien.map(h => h.w))].map(w => ({ weightG: w, priceJpy: hien.find(h => h.w === w).p })),
  colors: hien.map(h => ({ code: String(+h.id), name: h.c, nameJa: h.ja, weightsG: [h.w], image: IM + h.img + '.jpg', fonte: KS(h.id) })),
  description: 'Ksガレージオリジナル メタルジグ 飛燕 -HIEN-。120g〜400gと、電動ジギング用の500g・750g（ナナハンJIG）。', features: [] });
ajusta('ks-garage', 'hien', j => { j.description.pt = 'Metal jig longo e fino de 120 a 750 g (500 e 750 g indicados para jigging elétrico e águas profundas). Cada cor/peso tem a própria página na loja, com preço com imposto incluído.'; });
const kk = [{ c: 'Red', ja: 'レッド', id: '000000000089', img: '000000000089_lZXVxdq' }, { c: 'Blue', ja: 'ブルー', id: '000000000088', img: '000000000088_DkIw9Ri' }, { c: 'Silver', ja: 'シルバー', id: '000000000090', img: '000000000090_42DuEid' }];
await gravarModelo({ fab: 'ks-garage', slug: 'kamikaze', name: 'Kamikaze', nameJa: '神風', url: KS('000000000089'), urls: kk.map(h => KS(h.id)),
  sizes: [{ weightG: 80, priceJpy: 1080 }],
  colors: kk.map(h => ({ code: String(+h.id), name: h.c, nameJa: h.ja, weightsG: [80], image: IM + h.img + '.jpg', fonte: KS(h.id) })),
  description: 'Ksガレージオリジナル メタルジグ 神風-jinfu- 80g。', features: [] });
ajusta('ks-garage', 'kamikaze', j => { j.description.pt = 'Metal jig de 80 g, em três cores. A imagem da cor listada como レッド (vermelho) traz o rótulo "Pink"; mantive o nome da página da loja.'; });
