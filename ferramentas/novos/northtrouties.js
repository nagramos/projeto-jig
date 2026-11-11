// NorthTrouties (Otaru, Hokkaido): jigs feitos à mão. Lido na loja oficial https://northtrout.theshop.jp/ em 2026-11-11.
// Entram BIRCH (20/30/40 g) e TRERON (15/25/35 g). Ficam de fora: RHODODEN (6/12/18 g, é jig-spoon), ChumSpoon (spoon) e 斬華 (90 g).
// Comprimentos e pesos vêm de cada página de produto; cada cor é um produto da loja (foto própria). Esgotadas também entram.
// Rodar:  node ferramentas/novos/northtrouties.js   (pode ser repetido; baixa as fotos e o logo que faltam)
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';
import path from 'node:path';

const SHOP = 'https://northtrout.theshop.jp/';
const IMG = 'https://baseec-img-mng.akamaized.net/images/item/origin/';
gravarFabricante({ id: 'northtrouties', name: 'NorthTrouties', nameJa: 'ノーストラウティーズ', country: 'JP', website: SHOP,
  summary: 'Fabricante artesanal de Otaru (Hokkaido): faz as iscas à mão na própria oficina, para trutas de lago (Shikotsu, Toya), sakura-masu e salmão do mar, e também para hirame e peixes de couro. Metal jigs BIRCH e TRERON.', history: '' });
const mp = path.join(DATA, 'manufacturers', 'northtrouties.json'); const md = lerJson(mp);
Object.assign(md, { country: 'JP', countrySource: 'declarada', headquarters: 'Otaru, Hokkaido, Japão', links: { website: SHOP } }); gravarJson(mp, md);

// Códigos curtos da loja -> nome da cor (confirmado pelos nomes por extenso nas páginas BIRCH40).
const NOME = { SB: 'ブラックシェル', SR: 'レッドシェル', SC: 'チャートシェル', CSB: 'クラッシュシェル', PH: 'ホロピンク', BH: 'ホロブラック', RG: 'アカキン', GG: 'グリーンゴールド', BG: 'ブラックゴールド', PS: 'ピンクシルバー' };
const limpa = t => {
  let s = t.replace(/\s*[（(](?:バーチ|トレロン)\s*\d+[）)]\s*$/, '').replace(/\s*\(web限定\)/, ' (web限定)').replace(/\s+/g, ' ').trim();
  s = s.replace(/^(レッドシェル|チャートシェル|クラッシュシェル|グリーンゴールド|ブラックゴールド|ピンクシルバー)\s*(SR|SC|CSB|GG|BG|PS)$/, '$1');
  s = s.replace(/^ピンクシルバー\s*PS$/, 'ピンクシルバー').replace(/^シルバー\s*(?:2代目)?\s*[SＳ][VＶ]\s*(?:2代目)?$/, 'シルバー2代目').replace(/^シルバー2代目\s*[SＳ][VＶ]$/, 'シルバー2代目');
  s = s.replace(/^シルバー[SＳ][VＶ] 2代目$/, 'シルバー2代目');
  return NOME[s] || s;
};
const ROMA = { 'ブラックシェル': 'Black Shell', 'レッドシェル': 'Red Shell', 'チャートシェル': 'Chart Shell', 'クラッシュシェル': 'Crush Shell', 'ホロピンク': 'Holo Pink', 'ホロブラック': 'Holo Black', 'アカキン': 'Aka Kin (red gold)', 'グリーンゴールド': 'Green Gold', 'ブラックゴールド': 'Black Gold', 'ピンクシルバー': 'Pink Silver', 'シルバー2代目': 'Silver (2nd gen)', 'ブルーシルバー': 'Blue Silver', 'ネオン': 'Neon', 'グローレッド': 'Glow Red', 'グローピンクホワイト': 'Glow Pink White', 'グローイエロー': 'Glow Yellow', 'グローブルーバック': 'Glow Blue Back', 'グローブラウンバック': 'Glow Brown Back' };

// [peso, comprimento, [ [id, cor, foto], ... ]]
const BIRCH = [
  [20, 84, [[58271515, 'SB', '7018c03789f6da39f848df959c526d94'], [63864490, 'レッドシェル SR', 'eaa6d4d80c3d1bd4733e7f2955e28e3d'], [63864541, 'チャートシェル SC', 'a9f779dd62eecdc74670e21ec63f8626'], [61638340, 'クラッシュシェル CSB', '50daf41794b3197e9af4a9ef8f3dd798'],
    [58003078, 'PH', 'dc789cf98cfb95477a625c017ca1f9b9'], [58003081, 'BH', 'eecec9bbf3db65ffc60cccf7cb5a1817'], [57759534, 'RG', '4d6e63db7f1af97bea32f7b762158301'], [61638235, 'ピンクシルバーPS', '068883426427df6489ef48bb0c379fd1'],
    [58003071, 'GG', '86de20258abb8156e39789edfb8149b0'], [63950981, 'BG', 'ababb27272743efb2e0dd11a1a7a3115'], [61638264, 'シルバー2代目 SＶ', '523cf29523f2514780117b055f668719'],
    [58390605, '限定レモン', '517e99c06b0e316775559febe1d67430'], [58390595, '限定オレンジ', 'a8b31ecdddaefda1832b4925d9e68bec']]],
  [30, 84, [[136930263, 'ミラーピンクグロー (web限定)', '1d3b28761b251d2d1db17cf2891739d8'], [107613206, 'ミラーヤマグチブラック 2 (web限定)', '1e6dcec931fa2cf3f93151d12eebdbbd'], [104232841, 'ミラーレッド 2(web限定)', '07dc79601130f61210be1ceab5f5cf3a'],
    [87267025, 'ミラーブルー 2(web限定)', '3d3a16162848b6f959db374ee7a9542f'], [112347563, "M'Cゴールドミラー", '6d4c1dae5e6b100880a7e844a2ce73b4'], [112347410, "M'Cグリピン", '086caf41904c2d55bc4bd2df5c525c8c'], [112346659, "M'Cパープル", '6483f3f30f18fe61f2f78bfa4c0a383a'],
    [59919635, '桜 限定 3代目', 'af5c7945e4d13bb3e74fe74052df41dc'], [58271599, 'SB', '3d020b266ef44de5781d8799003ce86f'], [61638371, 'クラッシュシェル CSB', 'fcdf5db0de2a110f467865b2bc80ac9a'], [63862842, 'レッドシェル SR', '1a239f5824218b68fc1c0910892b6876'],
    [63777279, 'チャートシェル SC', 'f72f4f2cdf5a8bc8225ca07e627092ea'], [58144510, 'PH', 'f6105062ba4f10944e7b0721680dbf18'], [58003093, 'BH', 'f4c1715c9c78b0bad84d4834001ebb68'], [58114885, 'RG', 'eb1b270b108ddaef62fbe89e85762da3'],
    [61638288, 'シルバー2代目 ＳＶ', '138e2e83b351b207123fd4d666b4a251'], [84181909, 'ブルーシルバー', 'a6d90bc202b8a8222de2d0d06991b6a1'], [62430652, 'ピンクシルバーPS', '1ebe72a2a7c860c5d5accddfb966210b'], [58144405, 'GG', '21cf22de370f13e330c2e37336056a60'],
    [63951226, 'BG', '6d8802ffd06d36a8d75357554eccd88f'], [58390550, '限定レモン', 'a015bafca59b793c02d5efbe3a09a5a9'], [58390497, '限定オレンジ', '7ef9c761bedda1e2602622d9731358f2']]],
  [40, 92, [[136934881, 'ミラーピンクグロー (web限定)', '6ebaab78655392f198fa3ec495990d64'], [108234444, 'ミラーヤマグチブラック 2 (web限定)', 'c783dfea80c643d2c520e65d052fa67d'], [136935012, 'ミラーブルー 2 (web限定)', '3808a07c2d4b96db7367996c63cfa5c5'],
    [136934930, 'ミラーレッド 2 (web限定)', 'b2864ad761cb88361c217ac9b3e0ed47'], [79802627, 'ブラックシェル', '2fd820508dec14ddf8fd8e0bb27c7fe8'], [79802537, 'レッドシェル', '6a2e61ffa62099b16413060b3fc2bc8e'], [112345044, "M'Cゴールドミラー", 'f235a211a43655b7330a48e8390ee8ad'],
    [112338256, "M'Cグリピン", 'a335f538cbbf3eac1e8e041119c1c315'], [112027433, "M'Cパープル", 'fd5a89650f0bd2a5217ad6609cc8162e'], [79802498, 'チャートシェル', '41305a0807e61d2e561cb560e51f15de'], [79802412, 'ホロピンク', '25a909487534378f5bbe2b3d8d1df94b'],
    [88931926, 'シルバー2代目', 'a60c84848069c08f0179df46f0a398bb'], [79802441, 'ホロブラック', '1e6c77da6871e47e3f725dbec07316c3'], [66953672, 'アカキン', '1a84323651392459970b72cc829de197'], [84366762, 'ブルーシルバー', '295c7fbb0c04452fdc80a3b6f5c68580'],
    [66953687, 'ピンクシルバー PS', '84001754a1703e5af8a71213e6f4e762'], [66630985, 'グリーンゴールド GG', '83fe2137e9ea19559875dec9b0fafdad'], [66953679, 'ブラックゴールド BG', '4b8ece54bf92842114c5461aa18e1b57']]],
];
const TRERON = [
  [15, 69, [[71018703, 'ネオン', 'c5ccd39a38db982c17a517c1973f4146'], [71020893, 'ホロピンク', '9dd45458605ccf8f19ab1a4c15e3ca7a'], [71020948, 'ブラックシェル', '6fe1fe1f161204154bf321a304689b88'], [71023324, 'グローレッド', 'a185bd3b9e6bb7b1e4a7a75859d7746b'],
    [71021574, 'グローピンクホワイト', '8518c9bbffb3241c5c7aaf0de7de0856'], [71023376, 'グローイエロー', '594beb073278fbaf81213d8d6431d538'], [84431283, 'グローブルーバック', '4e85d504506fa23dc7039c9dbaac761b'], [84431309, 'グローブラウンバック', 'bdcb62f25223044ed6e2b5eed56a4796']]],
  [25, 82, [[71070676, 'ネオン', '0281b0005acfce2ebce814411bc05c36'], [71070600, 'ホロピンク', '07ca0ecf7eb2ad2a6ea0e1bce51c29eb'], [71070190, 'ブラックシェル', '5c47ff4c520353967e98c01284cbc9ca'], [71069975, 'グローピンクホワイト', 'e66c0e2f3b30443f20a83c32929a5de4'],
    [71069909, 'グローレッド', '6a93ff2871c1597cde0c0af029d8d9e3'], [71023676, 'グローイエロー', 'bd2320bcaff5e59c4019ad32db5710ff'], [84431236, 'グローブラウンバック', 'c752af80d7de039678a8640d46c22b95'], [84431210, 'グローブルーバック', '402e3a0e956f70de431058efc1cb15f8']]],
  [35, 90, [[71071279, 'ネオン', '14da16e4e99c42754b908f425317e7e0'], [71071193, 'ホロピンク', '463c2db75b4c6afcb894a36c46abe63a'], [71071153, 'ブラックシェル', '9eb1918187e99fd947de81c2316c7ec3'], [71071124, 'グローピンクホワイト', '7e0a762ae29694b2b457be58d7d208b5'],
    [71071081, 'グローレッド', '24cac36a242720c77132440797ae58a8'], [71071063, 'グローイエロー', '14d00737c8e3ed01d755e72998be1818'], [84431126, 'グローブラウンバック', '611e4f4b771e50ab23d3343048781bca'], [84430983, 'グローブルーバック', 'a43a9b25bc44731fb993d560981a5ed5']]],
];

async function modelo(slug, name, cats, desc, urlCat) {
  const mapa = new Map();
  for (const [w, , itens] of cats) for (const [id, cor, foto] of itens) {
    const nome = limpa(cor); const k = nome;
    if (!mapa.has(k)) mapa.set(k, { nome, pesos: [], img: null, fonte: `${SHOP}items/${id}`, foto });
    const c = mapa.get(k); c.pesos.push(w); if (!c.foto) c.foto = foto;
  }
  const colors = [...mapa.values()].map((c, i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: c.nome, name: ROMA[c.nome] || c.nome, weightsG: c.pesos, image: IMG + c.foto + '.jpg', fonte: c.fonte }));
  await gravarModelo({ fab: 'northtrouties', slug, name, nameJa: name, url: urlCat, sizes: cats.map(([w, l]) => ({ weightG: w, lengthMm: l })), colors, description: '', features: [], galeria: [] });
  const a = path.join(DATA, 'jigs', 'northtrouties', slug + '.json'); const j = lerJson(a); j.description.pt = desc; gravarJson(a, j);
}
await modelo('birch', 'BIRCH', BIRCH, 'Jig artesanal fino e chato, com corpo de ponta fina e leve peso atrás, para voos estáveis; atua no recolhimento lento e cai rolando. O 20 g (84 mm) é para trutas nativas; o 30 g (84 mm), para sakura-masu e amame do mar; o 40 g (92 mm) serve para light shore jigging, com hirame e peixes de couro. Cores com abalone japonês; várias esgotadas (a loja repõe em lotes).', SHOP + 'categories/4925338');
await modelo('treron', 'TRERON', TRERON, 'Jig artesanal fino, com peso atrás, voo estável com vento e queda rápida. O 15 g (69 mm) é para trutas de lago (Shikotsu, Toya); o 25 g (82 mm), para lago e sakura-masu/amame do mar; o 35 g (90 mm), para mar agitado. 8 cores iguais nos 3 pesos; algumas esgotadas.', SHOP + 'categories/4929084');
