// Arms: uma página com os 4 modelos (https://arms-sw.jp/?page_id=6). As fotos das cores
// são recortes das tabelas de cores (imagens image161.png e image16.png do site).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { baixar } from '../lib/comum.js';
const IMG = 'https://arms-sw.jp/wp/wp-content/themes/hpb20S20230808215533/img/';
const TMP = path.join(process.env.NOVOS_RAW, '..', 'recortes-arms'); fs.mkdirSync(TMP, { recursive: true });
async function recortes(tabela, faixas) {
  const buf = await baixar(IMG + tabela, { binario: true });
  return Promise.all(faixas.map(async ([y0, y1], i) => {
    const f = path.join(TMP, `${tabela}-${i + 1}.png`);
    await sharp(buf).extract({ left: 40, top: y0, width: 570, height: y1 - y0 }).toFile(f);
    return f;
  }));
}
const URL = 'https://arms-sw.jp/?page_id=6';
gravarFabricante({ id: 'arms', name: 'Arms', nameJa: null, website: 'https://arms-sw.jp/' });

await gravarModelo({ fab: 'arms', slug: 'ocean-bullet', name: 'Ocean Bullet', nameJa: 'オーシャンバレット', url: URL + '#spb-image-3',
  sizes: [[300, 2600], [400, 2900], [500, 3400]].map(([w, p]) => ({ weightG: w, lengthMm: 240, priceJpy: p })), colors: [],
  description: '2枚潮をも突き抜けるスピードはまさに弾丸！OCEAN BULLET(オーシャンバレット)',
  features: ['ややフロントよりの重心で軽いシャクリからの水平フォールを容易に演出', '表面側の深いスリットが水平フォールを安定させます',
    '非対称を最低限に抑えた突起のない厚みを持たせたフォルムは潮に流されにくく狙ったタナを直撃。巻抵抗も少なく早巻時や回収時の負担も軽減',
    '激流や強風での大型回遊魚狙いや、2枚潮3枚潮下での中深海ジギングにおすすめです', '特に着底感やフォールスピードを重視する場合は逆付けセッティングも可能',
    'フックセッティングを共用しやすいよう300g400g500gすべて全長240mmに統一'],
  galeria: [IMG + 'oceanbullet1000.png'] });

await gravarModelo({ fab: 'arms', slug: 'long-sword', name: 'Long Sword', nameJa: 'ロングソード', url: URL + '#spb-image-2',
  sizes: [{ weightG: 230, priceJpy: 2100 }, { weightG: 280, priceJpy: 2400 }], colors: [],
  description: '名刀の系譜に連なるLONG SWORD(ロングソード)\nSS-SWORDで好評の後方コンケーブエッジを採用したデザインにより抜けが良いだけではなく長いスライドと長時間の水平姿勢を生み出します。潮と風がそろってしまった時や潮どまり時にもミスアクションの出にくい微非対称設計。引き抵抗が少ない上に、センターバランスながら絞ったテールに厚みを持たせたデザインはフォールも早くまさにストレスフリー。\nベイトが大きい場合やアピール力重視の青物ジギングはもちろん、広いタナを手早く探りたいトンボジギングにもオススメ。瀬戸内タチパターンでのヌメッとした動きにも高次元に対応します。\n繊細なバランスをそのままユーザー様に提供するためにCAD設計と金型による生産にこだわりました。',
  galeria: [IMG + 'LONGSWORD1000.png'] });

const ss = await recortes('image161.png', [[128, 190], [248, 308], [366, 424], [490, 550], [608, 668]]);
await gravarModelo({ fab: 'arms', slug: 'ss-sword', name: 'SS-Sword', nameJa: 'エスエスソード', url: URL + '#spb-image-1',
  sizes: [[140, 1600], [170, 1800], [210, 2000]].map(([w, p]) => ({ weightG: w, priceJpy: p })),
  colors: [['01', 'ブルピンシルバー', 'Blue Pink Silver'], ['02', 'レッドゴールドグロー', 'Red Gold Glow'], ['03', 'シルバーグロー', 'Silver Glow'],
    ['04', 'ブラックピンクレッド', 'Black Pink Red'], ['05', 'グリーンゴールドレッド', 'Green Gold Red']]
    .map(([code, nameJa, name], i) => ({ code, nameJa, name, image: ss[i], fonte: IMG + 'image161.png' })),
  description: 'ARMSが放つアングラーのための新たな武器 SS-SWORD(エスエスソード)\nバーチカルからスピニングタックルによる斜め引きまで、入力方向を問わずに様々な状況に対応するために生まれたスライド系セミロングジグSSソード。スリムボディーによる引き抵抗の軽さ・フォールの速さはまさにストレスフリーだ。\n計算された左右対称上下非対称の３Dデザインはわずかなフロントバランスと相まって、軽い入力でのショートスライドから強入力によるロングスライドまでアクションミスの少ないレスポンスをみせる。また後方に配置したコンケーブドレーンと上下のデュアルエッジがボディー後方に発生する乱流をつかみ水平姿勢を保ったまま驚異のスライドをみせ食わせの間をより長くキープすることができる。ジャーク後は水平フラッシングフォールからテンションスライドフォールまで、フォールでも魚の本能を強烈に刺激。エッジレスに仕上げたフロント部は"ゆらぎ"を生み出し生命感あふれるベイトフィッシュの逃走を演出する。\n目玉シールはすべてケイムラハイアピール仕様だ！\nショート＆フォールアクションに特化したEZダガーとスライドアクションに特化したSSソード！この2つのARMS(武器)があれば戦略は無限大に！',
  features: ['フロントエッジレスデザイン', 'デュアルエッジ', '3Dデザイン', 'ストレスフリー', 'ケイムラアイシール'] });

const ez = await recortes('image16.png', [[95, 160], [208, 272], [325, 390], [440, 505], [555, 620], [670, 735], [915, 1000], [1060, 1135], [1205, 1290], [1350, 1440]]);
const EZ = [['01', 'フルシルバー', 'Full Silver', [130, 175]], ['02', 'シルバードットグロー', 'Silver Dot Glow', [130, 175, 230, 300]], ['03', 'レッドゴールドグロー', 'Red Gold Glow', [130, 175, 230, 300]],
  ['04', 'グリーンゴールド', 'Green Gold', [130, 175]], ['05', 'ピンクドットグロー', 'Pink Dot Glow', [130, 175, 230, 300]], ['06', 'ブラックドットグロー', 'Black Dot Glow', [230, 300]],
  ['07', 'アルミゼブラグロー', 'Aluminum Zebra Glow', [400]], ['08', 'レッドドットグロー', 'Red Dot Glow', [130, 300, 400]], ['09', 'オレンジドットグロー', 'Orange Dot Glow', [300, 400]], ['10', 'マットブラックグロー', 'Matte Black Glow', [130, 400]]];
await gravarModelo({ fab: 'arms', slug: 'ez-dagger', name: 'EZ-Dagger', nameJa: 'イージーダガー', url: URL + '#spb-image-4',
  sizes: [[130, 1500], [175, 1800], [230, 2100], [300, 2600], [400, 2900]].map(([w, p]) => ({ weightG: w, priceJpy: p })),
  colors: EZ.map(([code, nameJa, name, weightsG], i) => ({ code, nameJa, name, weightsG, image: ez[i], fonte: IMG + 'image16.png' })),
  description: '根魚から青物、中深海のタラ・アカムツまであらゆる魚を魅了する新世代メタルジグ EZ-DAGGER(イージー・ダガー)\nスローから早巻まであらゆるスピードでの誘いに対応する計算されたフォルムはアングラーの創造力をかきたて最強のARMS(武器)となる！\n「EZ-DAGGER」は、従来のジギングでは狙いにくかった海底周辺に潜むターゲット(美味しい白身魚)を狙って獲るために開発されたメタルジグだ。センターバランスでありながらテールが絞り込まれたデザインは狙いの水深までストレスなく到達。かるいジャークで容易に横を向くクイックな回頭性は縦方向への移動距離をおさえ、狙いの棚を重点的に攻略可能。ジャーク後は、ひらひらとした水平フォールアクションでバイトを誘発！！\n考え抜かれた絶妙の重心配置によりスローからテンポの速い釣りまであらゆる速度域において、ゆらぎをまとった直線的な動きからテンションを抜いたときにすっと水平姿勢に移行し、ひらひらとフォールする。この一連の動きは弱ったベイトフィッシュを追う魚にも、巣をつくり縄張りを持ち威嚇行動に出る魚など白身・青物問わずあらゆる魚に効果的だ。特に水平姿勢でフォールに移行するあたりでバイトが集中するのでジャーク後の糸ふけの出しすぎには注意してもらいたい。マルチなメタルジグだがジャーク後の糸ふけをコントロールしやすいベイトタックルと特に相性が良いだろう。\nEZ-DAGGERは落下が速くストレスフリー。スライドはアングラーの意図する所で止められ、ジャーク後の慣性が働く間のみバイトを得やすい水平姿勢を保持する。いわばアングラーがコントロールを楽しめる「釣った満足感」を演出してくれるメタルジグだ。',
  features: ['ターゲットはハタ類・カサゴ類・ヒラメなどの根魚、アマダイ・タイ・タチウオ・アカムツ・タラやブリ・カンパチなどの青物などなど、ルアーに反応するあらゆる魚がターゲット',
    'リアキールデザイン', 'スリムテール', 'フロントフラットデザイン', '計算された重心', '極小ドットグロー（グロー系カラー）', 'グローアイシール'] });
