// Cross Two (XⅡ): as páginas do site são só imagens. Os dados abaixo foram lidos dessas imagens
// (nomes, pesos, preços, cores). Onde há foto individual de cada cor, ela é usada; nas tabelas em grade,
// cada cor é recortada; nos demais casos a imagem com todas as cores vai para a galeria.
// Uso: NOVOS_RAW=<pasta com x2img/> node ferramentas/novos/cross-two.js
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
const IMG = path.join(process.env.NOVOS_RAW, '..', 'x2img');
const REC = path.join(process.env.NOVOS_RAW, '..', 'x2recortes'); fs.mkdirSync(REC, { recursive: true });
const U = p => `https://x2jp.co.jp/user_data/${p}.php`;
const W = n => `https://x2jp.co.jp/user_data/packages/JAMtpl/img/common/${n}`;
const local = f => path.join(IMG, f);
async function grade(arquivo, linhas, colunas, total) {
  const out = []; let i = 0;
  for (const [y0, y1] of linhas) for (const [x0, x1] of colunas) {
    if (i >= total) break;
    const f = path.join(REC, `${arquivo}-${++i}.png`);
    await sharp(local(arquivo)).extract({ left: x0, top: y0, width: x1 - x0, height: y1 - y0 }).toFile(f);
    out.push(f);
  }
  return out;
}
const cores = (lista, extra = {}) => lista.map(([code, nameJa, name, image]) => ({ code, nameJa, name, image, ...extra }));
const tam = pares => pares.map(([w, p, mm]) => ({ weightG: w, priceJpy: p ?? null, lengthMm: mm ?? null }));

gravarFabricante({ id: 'cross-two', name: 'Cross Two (XⅡ)', nameJa: 'クロスツー', website: 'https://x2jp.co.jp/' });

await gravarModelo({ fab: 'cross-two', slug: 'dragon', name: 'Dragon', nameJa: 'ドラゴン', url: U('dragon'),
  sizes: tam([[80, 600], [100, 630], [120, 660], [140, 690], [160, 780], [200, 830]]),
  colors: cores([['1', 'レッド', 'Red'], ['2', 'ディープパープル', 'Deep Purple'], ['3', 'スモークブラック', 'Smoke Black'], ['4', 'アカキン', 'Red Gold'], ['5', 'レッドピンク', 'Red Pink'],
    ['6', 'レッドヘッド', 'Red Head'], ['7', 'チャート', 'Chart'], ['8', 'イワシブルー', 'Sardine Blue'], ['9', 'シルバーグロー', 'Silver Glow'], ['10', 'フルグロー', 'Full Glow']]),
  description: 'センターバランス 太刀魚専用JIG ドラゴン。Japan Quality（浜松製）。ドラゴンサイズをつかみ取れ！圧巻のドラゴンプライス！\nプレミアムクロスツーオンラインショップにて特別カラーモデル（プレミアムドラゴン #1 フルパープル、#2 フルピンク、#3 フルシルバー、#4 フルチャート）販売中。',
  galeria: [local('dragon-04.jpg'), local('dragon-03.jpg')] });

await gravarModelo({ fab: 'cross-two', slug: 'phoenix', name: 'Phoenix', nameJa: 'フェニックス', url: U('phoenix'),
  sizes: tam([[20, 890], [30, 980], [40, 1080]]),
  colors: cores([['1', 'コットンキャンディー', 'Cotton Candy'], ['2', 'レッドキャンディー', 'Red Candy'], ['3', 'ブラックキャンディー', 'Black Candy'], ['4', 'アカキン', 'Red Gold'],
    ['5', 'レッドピンク', 'Red Pink'], ['6', 'レッドヘッド', 'Red Head'], ['7', 'ライムチャート', 'Lime Chart'], ['8', 'マイワシ', 'Sardine'], ['9', 'オーシャンブルー', 'Ocean Blue'],
    ['10', 'アジ', 'Horse Mackerel'], ['11', 'レッドブラック', 'Red Black'], ['12', 'ゴールドブラック', 'Gold Black'], ['13', 'グロー', 'Glow'], ['14', 'チャートグロー', 'Chart Glow'],
    ['15', 'ピンクグロー', 'Pink Glow'], ['16', 'マッドブラック', 'Matte Black'], ['17', 'マッドグリーン', 'Matte Green'], ['18', 'マッドピンク', 'Matte Pink'],
    ['EX1', 'ゴールドピンク', 'Gold Pink'], ['EX2', 'クラウン', 'Crown'], ['EX3', 'グリーンゴールド', 'Green Gold'], ['EX4', 'セグロ', 'Black Back'], ['EX5', 'ブラックピンク', 'Black Pink'],
    ['EX6', 'ブラックベリーレッド', 'Black Belly Red'], ['EX7', 'チャートブルー', 'Chart Blue'], ['EX8', 'グローオレンジ', 'Glow Orange'], ['EX9', 'マッドピンクブラック', 'Matte Pink Black'], ['EX10', 'マッドレッドブラック', 'Matte Red Black']]),
  description: 'CROSS TWO METAL VIBRATION。圧倒的な飛距離、微波動リアルスイム！ XII CROSS TWO VIBRATION始動！\nCROSS TWOバイブ 飛ばせば火を吹くぜ！届かなかったエリアその先まで、リアルバイブレーションスイムで完全攻略!!\nプレミアムカラー（#EX1〜#EX10）は限定生産モデル。FOOK/OWNER ST46RD#6を使用（ノーマルモデルはシルバー、プレミアムモデルはレッド針仕様）。',
  features: ['圧倒的な飛距離を叩き出すヘッド形状', 'OWNER社製のフック ST46#6使用', '計算し尽くしたボディバランスにて超リアルスイムを実現', 'つや消しマットを含む豊富なカラーラインアップ'],
  galeria: [local('phoenix-03.jpg'), local('phoenix-04.jpg')] });

await gravarModelo({ fab: 'cross-two', slug: 'xia-katsuo', name: 'XIA Katsuo', nameJa: 'エクシア 鰹', url: U('xia_katsuo'),
  sizes: tam([[35, 1750, 80], [45, 1890, 80]]),
  colors: cores([['1', 'セグロ', 'Black Back'], ['2', 'チャートブルー', 'Chart Blue'], ['3', 'マイワシ', 'Sardine'], ['4', 'カタクチイワシ', 'Anchovy'], ['5', 'ピンク', 'Pink'],
    ['6', 'アカキン', 'Red Gold'], ['7', 'ゴールドグリーン', 'Gold Green'], ['8', 'ワインレッド', 'Wine Red'],
    ['EX01', 'ライムチャート', 'Lime Chart'], ['EX02', 'レッドピンク', 'Red Pink'], ['EX03', 'レッドヘッド', 'Red Head'], ['EX04', 'ゴールドピンクRB', 'Gold Pink RB'], ['EX06', 'オーシャンブルー', 'Ocean Blue']]),
  description: 'ナブラ狙い撃ち！ XIAシリーズよりカツオ専用ジグミノー登場！ ミノーよりも飛び、ジグよりも優れたアクション！\nヘビーウェイトボディーでコンパクトなシルエットに！圧倒的な飛距離で新たな領域を攻略！\nスロー・ミディアムリトリーブでは、テールを左右に振り、逃げ惑うナチュラルベイトを演出。また、フォールにおいてローリングアクションを発生し、フラットサイドボディー＋フォログラムによりフラッシング効果絶大。\nTYPE：ジグミノー。FOOK：OWNER ST56#2。プレミアムカラーは受注生産。',
  galeria: [local('xia_katsuo-01.jpg')] });

const xl = [['1', 'アカキンTS【TSフォロ】', 'Red Gold TS'], ['2', 'エメラルドブルーTS【TSフォロ】', 'Emerald Blue TS'], ['3', 'レッドピンクTS【TSフォロ】', 'Red Pink TS'],
  ['4', 'グリーンゴールドTS【TSフォロ】', 'Green Gold TS'], ['5', 'フルレッドTS【TSフォロ】', 'Full Red TS'], ['6', 'フルシルバーTS【TSフォロ】', 'Full Silver TS'],
  ['7', 'アカキンM【マグマフォロ】', 'Red Gold M (Magma)'], ['8', 'イワシブルーM【マグマフォロ】', 'Sardine Blue M (Magma)'], ['9', 'ゴールドピンクM【マグマフォロ】', 'Gold Pink M (Magma)'], ['10', 'フルグロー', 'Full Glow']];
await gravarModelo({ fab: 'cross-two', slug: 'xlide', name: 'Xlide', nameJa: 'エックスライド', url: U('xlide'),
  sizes: tam([[120, 1300], [140, 1500], [160, 1700], [180, 1900], [200, 2100]]), colors: cores(xl),
  description: 'XIIセミロング発信！ 青物へ圧巻のスライドアクション。鋭いエッジの4面フラットボディがフラッシュアクションXlide！',
  features: ['鋭いエッジの4面フラットボディがもたらすアクションとフラッシング', '強めのジャークで勢いのある直線的なダート', 'ボディー揺らさず一気のバックスライド！', '強いフラッシングフォールを実現！', '引き重り感を軽減した圧倒的な使いやすさ'],
  galeria: [local('xlide-02.png'), local('xlide-01.jpg')] });

const fb2 = await grade('full_boost_ii-01.png', [[578, 786], [786, 994], [994, 1200]], [[0, 240], [240, 480], [480, 720], [720, 960]], 12);
await gravarModelo({ fab: 'cross-two', slug: 'xpeed-full-boost-type-ii', name: 'Xpeed Full Boost Type II', nameJa: 'エクスピード フルブースト TYPEⅡ', url: U('full_boost_ii'),
  sizes: tam([[18, 720], [28, 820], [40, 930]]),
  colors: cores([['1', 'オーシャンブルー', 'Ocean Blue'], ['2', 'コットンキャンディー', 'Cotton Candy'], ['3', 'レッドヘッド', 'Red Head'], ['4', 'アカキン', 'Red Gold'],
    ['5', 'ピンク', 'Pink'], ['6', 'ゴールドピンク', 'Gold Pink'], ['7', 'ゴールドブラック', 'Gold Black'], ['8', 'ゴールドグリーン', 'Gold Green'],
    ['9', 'フルレッド', 'Full Red'], ['10', 'ブルーピンク', 'Blue Pink'], ['11', 'マイワシ', 'Sardine'], ['12', 'アジ', 'Horse Mackerel']]).map((c, i) => ({ ...c, image: fb2[i], fonte: W('full_boost_ii_01.png') })),
  description: '完全左右対称モデルXPEED、コンパクトボディーがぶっ飛びを実現！極限までシェイプさせたボディー先端で軽い引きとタダ引きでもリアルなウォブリングアクションでターゲットを狙う。TYPEⅡではDECOY社製アシストフックを標準装備して、NEWカラー追加でリリース。',
  features: ['コンパクトボディーが飛ぶ！', '極限までシェイプされた先端がリアルウォブリングアクションを演出！', 'TYPEⅡ DECOYアシストフック標準装備'] });

await gravarModelo({ fab: 'cross-two', slug: 'xpeed-full-boost', name: 'Xpeed Full Boost', nameJa: 'エクスピード フルブースト', url: U('full_boost'),
  sizes: tam([[18, 680], [28, 780], [40, 890]]),
  colors: cores([['1', 'コットンキャンディー', 'Cotton Candy'], ['2', 'レッドヘッド', 'Red Head'], ['3', 'アカキン', 'Red Gold'], ['4', 'ゴールドピンク', 'Gold Pink'],
    ['5', 'ピンク', 'Pink'], ['6', 'ハイパーフラッシュ', 'Hyper Flash'], ['7', 'ブルーピンク', 'Blue Pink'], ['8', 'ゴールドグリーン', 'Gold Green'], ['9', 'シルバー', 'Silver'],
    ['10', 'マイワシ', 'Sardine'], ['11', 'シラス', 'Whitebait'], ['12', 'コウナゴ', 'Sand Lance']]),
  description: 'XPEEDがキャスティングモデルとなり、新たに生まれ変わって登場。オフショア用のXPEEDから、完全左右対称モデルへ！コンパクトに凝縮されたXPEEDは向かい風も気にせず、ぶっ飛びを実現！そしてダダ引きでリアルできびきびとした尻ふりアクションを起こす設計。XⅡ初のキャスティングモデル、その名はXPEED FULL BOOST！ カルティバ ST36RD 標準装備。',
  galeria: [local('full_boost-03.jpg'), local('full_boost-04.jpg')] });

await gravarModelo({ fab: 'cross-two', slug: 'xpeed', name: 'Xpeed', nameJa: 'エクスピード', url: U('xpeed'), sizes: [],
  colors: cores([['1', 'アカキン', 'Red Gold'], ['2', 'ピンク', 'Pink'], ['3', 'イワシ', 'Sardine'], ['4', 'ブルーピンク', 'Blue Pink'], ['5', 'コウナゴ', 'Sand Lance'], ['6', 'シルバー', 'Silver']])
    .map((c, i) => ({ ...c, image: local(`xpeed-0${i + 2}.jpg`) })),
  description: 'CROSS TWO HiSpeed Type Metal Jig by XⅡ。小シルエットで高速沈降・高速トリックアクションがコンセプト。クロスツー渾身の第2弾XPEED（エクスピード）。',
  features: ['ボディ強度をもたせるため、貫通ワイヤーは太い1.4φを使用。', '限界までシェイピングさせたヘッドは、水切れもよく長時間のシャクリにも対応。', 'ボディ本体は微妙な左右非対称設計で、小型ベイトのパニックアクションへ。ジャークを入れても、タダ巻きでも、多彩なアクションが生まれる優れもの。', '小シルエットで真っ直ぐに高速沈降しつつ、トリッキーなアクションが自動的に入る設計で、速い群れも逃さず First Atack! へ!'] });

await gravarModelo({ fab: 'cross-two', slug: 'queen', name: 'Queen', nameJa: 'クイーン', url: U('queen'),
  sizes: tam([[60, 900], [80, 1000], [100, 1100], [140, 1300], [160, 1500], [200, 1800], [260, 2200], [300, 2400]]),
  colors: cores([['1', 'アカキン', 'Red Gold'], ['2', 'ピンク', 'Pink'], ['3', 'ブルー', 'Blue'], ['4', 'グリーンゴールド', 'Green Gold'], ['5', 'コウナゴ', 'Sand Lance'], ['6', 'シルバー', 'Silver'],
    ['P1', 'ハイパーフラッシュ', 'Hyper Flash'], ['P2', 'マイワシ', 'Sardine'], ['P3', 'ゴールドピンク', 'Gold Pink'], ['P4', '太刀魚SP', 'Hairtail SP']]),
  description: 'XⅡ FLASH ACTION JIG。無限の可能性を秘めたQueen。安定したフォールアクションに加え、エッジの効いたボディからフラッシュアクションがバイトを誘う魅惑のスロージグ！\nしゃくり時の軽い引きに、フォールでの安定ロールアクションを備えたスロージグ。長時間の使用も楽に、そして毎回瞬時に魅惑的なフォールアクションに移行する！コントロールしやすく、QUEENの良さを生かし約束につなげられるスロージグ。ボトム付近をしっかり探れば、ハタなどの根魚やヒラメ・ホウボウにも効き、全域をしゃくりの軽さを活かしたスピードでのショートジャーク&ショートフォールを組み合わせれば、小型青物までも、すべてのジガーに無限の可能性を与える。\n2017年に60g、80g、260g、300gを加えて8サイズ。プレミアムカラー（#1〜#4）あり。',
  galeria: [local('queen-04.jpg')] });

const rx = await grade('redx_2-02.png', [[0, 210], [255, 466], [511, 720], [766, 976]], [[0, 310], [325, 635], [650, 960]], 10);
await gravarModelo({ fab: 'cross-two', slug: 'red-x', name: 'Red X', nameJa: 'レッドエックス', url: U('redx_2'),
  sizes: tam([[160, 1700], [200, 1900], [260, 2000], [300, 2200], [360, 2500], [400, 2700]]),
  colors: cores([['1', 'アカキン', 'Red Gold'], ['2', 'アカキンゼブラグロー', 'Red Gold Zebra Glow'], ['3', 'エメラルドグリーン', 'Emerald Green'], ['4', 'グリーンゴールド', 'Green Gold'],
    ['5', 'シルバー', 'Silver'], ['6', 'シルバーゼブラグロー', 'Silver Zebra Glow'], ['7', 'スモークブラック', 'Smoke Black'], ['8', 'ピンクゼブラグロー', 'Pink Zebra Glow'],
    ['9', 'レッド', 'Red'], ['10', 'レッドピンク', 'Red Pink']]).map((c, i) => ({ ...c, image: rx[i], fonte: W('img_02_redx.png') })),
  description: 'XⅡ スロージグ第2弾 RED X 堂々完成！ エッジの効いたボディが演出する圧倒的存在感。\nMOVEMENT：ストレートショートスライド。',
  features: ['ストレートショートスライド'] });

await gravarModelo({ fab: 'cross-two', slug: 'ikametal', name: 'IkaMetal', nameJa: 'イカメタル', url: U('ikametal'),
  sizes: tam([[120, 1200], [140, 1400]]),
  colors: cores([['1', 'イカナチュラル', 'Squid Natural'], ['2', 'イカスモーク', 'Squid Smoke'], ['3', 'ディープパープル', 'Deep Purple'], ['4', 'エメラルドブルー', 'Emerald Blue'],
    ['5', 'ホタルイカ（グロー）', 'Firefly Squid (Glow)'], ['6', 'パールホワイト', 'Pearl White'], ['7', 'アカキン', 'Red Gold'], ['8', 'レッドピンク', 'Red Pink']])
    .map((c, i) => ({ ...c, image: local(`ikametal-${String(i + 2).padStart(2, '0')}.jpg`) })),
  description: 'タダ巻ジグ IkaMetal【イカメタル】。CROSS TWO NEW ITEM。\n付属のケイムラクラゲベイトを装着して使用ください。※タコベイト（クラゲベイト）は1つ標準装備になります。\n140gは、標準装備のクラゲベイト（サイズ4.0）内部にお好みのタコベイト（サイズ3.0〜3.5）を取り付け、組み合わせることが可能。' });

await gravarModelo({ fab: 'cross-two', slug: 'ikametal-ii', name: 'IkaMetal II', nameJa: 'イカメタルⅡ', url: U('ikametarl_ii'),
  sizes: tam([[20, 1200], [30, 1300], [40, 1400]]),
  colors: cores([['1', 'レッドコットン', 'Red Cotton'], ['2', 'イカナチュラル', 'Squid Natural'], ['3', 'アカキン', 'Red Gold'], ['4', 'ホタルイカグロー', 'Firefly Squid Glow'], ['5', 'ピンク', 'Pink'],
    ['6', 'イカスモーク', 'Squid Smoke'], ['7', 'オーシャンブルー', 'Ocean Blue'], ['8', 'ディープパープル', 'Deep Purple'], ['9', 'チャート', 'Chart'], ['10', 'グリーンゴールド', 'Green Gold'], ['11', 'フルメタル', 'Full Metal']]),
  description: 'IKAしたIKAれたイカメタル ついに登場!! ついに!あの話題のIKA.CASTが登場！そして2WAY方式でぶっとび＆アピールと、使い方も楽しめる、IKAしたIKAれたヤツだぜ!! すべてのIKAにケイムラクリアーIKAベイトがもう1個付いてるぜ！\n2WAY TYPE：ぶっとびVer.（空気抵抗を考えた新設計イカボディーは飛ぶぜ!! 後方バランスでとにかく飛ばして飛距離UP）／アピールVer.（専用ベイトを取り付けて生命感UP）。\nIKAしたハイパーフラッシュ＆フルレッドはレアアイテム！',
  features: ['トップからボトムまで幅広いシチュエーションに対応', 'テールを振りながらの泳ぎはアピール抜群', '後方重心のバランスにより飛距離を実現', '付属の専用イカベイトにかかる抵抗、水平フォールや、バックスライドしながらのイレギュラーフォールが可能', 'ジャーク時の浮き上がりが早く、狭いレンジを繰り返し攻略できる', 'タダ巻ジグ イカメタル同様、青物から根魚、活性の低い魚まで対応'],
  galeria: [local('ikametarl_ii-01.png')] });
