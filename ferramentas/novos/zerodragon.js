// Zerodragon (ゼロドラゴン): https://zerodragon.jp/metaljig/<modelo>/  — páginas pequenas, dados conferidos à mão na página:
//   Valgo (80/120/150/200 g, 6 cores com foto), Denjig Mimic (185/230/280 g + 330/450 g glow), Denjig Leaf (270/400 g).
// Preços da Mimic: sem imposto (a página mostra também o valor com imposto).
import { gravarModelo, gravarFabricante } from './montar.js';
const B = 'https://zerodragon.jp/metaljig/';
gravarFabricante({ id: 'zerodragon', name: 'Zerodragon', nameJa: 'ゼロドラゴン', website: 'https://zerodragon.jp/' });

await gravarModelo({ fab: 'zerodragon', slug: 'valgo', name: 'Valgo', nameJa: 'Valgo', url: B + 'valgo/',
  sizes: [80, 120, 150, 200].map(weightG => ({ weightG })),
  colors: [['アカキン', 'Red Gold', 'akakin'], ['ブルーピンク', 'Blue Pink', 'bluepink'], ['イワシ', 'Sardine', 'iwashi'], ['オレンジホロ', 'Orange Holo', 'orangeholo'], ['パールピンク', 'Pearl Pink', 'perlpink'], ['ピンク', 'Pink', 'pink']]
    .map(([nameJa, name, f], i) => ({ code: String(i + 1).padStart(2, '0'), nameJa, name, isNew: f === 'perlpink', image: `${B}valgo/image/valgo_color_${f}.jpg` })),
  description: '鉛なのにタングステン並み。ただ巻き専用Valgo。これはジグ？鯛ラバ？インチク？？いいえ答えはValgoです！\nValgo最大の特徴はそのフォールスピードにあります。Valgoは鉛製ですが、下部に重心を置くことで、体感速度はタングステン並みのフォールスピードを実現。また、Valgoはジグとして使用するだけではなく、鯛ラバ、インチク、ブレードジグと数種類の使い方ができる、今までには無いルアーです。\n使い方は、使用したいセッティングに変更するだけで、後はどのセッティングでも「ただ巻くだけ」の誰でも出来る簡単操作。',
  features: [], galeria: ['valgo_bladejig', 'valgo_inchiku', 'valgo_tadamaki', 'valgo_tairubber2', 'valgo_color1', 'valgo_color2', 'valgo_color3'].map(f => `${B}valgo/image/${f}.jpg`) });

const M = B + 'mimic/image/';
await gravarModelo({ fab: 'zerodragon', slug: 'denjig-mimic', name: 'Denjig Mimic', nameJa: 'DENJIG MIMIC', url: B + 'mimic/',
  sizes: [[185, 3950], [230, 4000], [280, 4500], [330, 5850], [450, 6900]].map(([weightG, priceJpy]) => ({ weightG, priceJpy })),
  colors: [['CW', 'クリアシルバー', 'Clear Silver', 'denjig_mimic_cw'], ['GW', 'クリアゴールド', 'Clear Gold', 'denjig_mimic_gw'], ['BP', 'ブルピン', 'Blue Pink', null], ['CPL', 'センターピンクライン', 'Center Pink Line', null],
    ['SGCW', 'シルバー背腹グロー', 'Silver Back-Belly Glow', 'denjig_mimic_sgcw'], ['SGGW', 'ゴールド背腹グロー', 'Gold Back-Belly Glow', null], ['CPSG', 'センターピンク背腹グロー', 'Center Pink Back-Belly Glow', null], ['PRO', '鏡面プロ仕様', 'Mirror Pro', 'denjig_mimic_pro']]
    .map(([code, nameJa, name, f]) => ({ code, nameJa, name, image: f ? `${M}${f}.jpg` : null, weightsG: [185, 230, 280] }))
    .concat([['SZ', 'シルバーゼブラ', 'Silver Zebra', 'denjig_mimic330_silver_zebra'], ['OZ', 'オレンジゼブラ', 'Orange Zebra', 'denjig_mimic330_orange_zebra'], ['SGD', 'シルバーグロードット', 'Silver Glow Dot', null]]
      .map(([code, nameJa, name, f]) => ({ code, nameJa, name, image: f ? `${M}${f}.jpg` : null, weightsG: [330, 450] }))),
  description: '電動ジギングの革命児ここに見参。オールステンレス製ヒラマサキラーJIG。185g～450g。\nELECTRIC JIGGING専用に設計されたステンレス製のジグMIMIC (ミミック)。4つの面から成り立つMIMICはフォール時ナチュラルにそしてわざとバランスを崩しヒラをうつことでフォール中の集魚を行います。\nDENJIG MIMIC PRO仕様は塗装など一切ない鏡面仕上げのスペシャルJIGです。',
  features: [], galeria: ['denjig_mimic_cw2', 'denjig_mimic_sgcw2', 'denjig_mimic_pro2', 'item_pro', 'denjig_mimic330_shinkai', 'denjig_mimic330_silver_zebra2'].map(f => `${M}${f}.jpg`) });

const L = B + 'leaf/image/';
await gravarModelo({ fab: 'zerodragon', slug: 'denjig-leaf', name: 'Denjig Leaf', nameJa: 'DENJIG Leaf', url: B + 'leaf/',
  sizes: [270, 400].map(weightG => ({ weightG })),
  colors: [['オレンジゼブラ', 'Orange Zebra', 'leaf007'], ['シルバーゼブラ', 'Silver Zebra', 'leaf006'], ['グリーングロードット', 'Green Glow Dot', 'leaf008']].map(([nameJa, name, f], i) => ({ code: String(i + 1).padStart(2, '0'), nameJa, name, image: `${L}${f}.jpg` })),
  description: '大型魚のみにターゲットを絞り設計。ボトム付近でアジやイワシなどの、大型のベイトフィッシュを狙っているビックワンに向けて開発したジグです。ラインテンションを抜いた瞬間、大きくフラッタリングアクションが起き、まるでベイトフィッシュが側面をギラつかせる様なアクションを演出。対象魚は大型カンパチ、鰤、クエ、マハタなど。',
  features: [], galeria: [`${L}leaf009.jpg`, `${L}leaf011.jpg`] });
