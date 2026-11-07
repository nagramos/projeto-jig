// Mg-CRAFT: páginas em Shift-JIS; as cores aparecem só em imagens-cartela (nomes lidos delas) e entram sem foto individual:
// as cartelas e as fotos do produto vão para a galeria.
// Uso: node ferramentas/novos/mgcraft.js
import { gravarModelo, gravarFabricante } from './montar.js';
const I = 'https://mg-craft.co.jp/image/';
const g = lista => lista.map(n => I + n);
const cor = (lista, pesos) => lista.map(([ja, en], i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: ja, name: en, ...(pesos ? { weightsG: pesos } : {}) }));
const holo = (pares, base = []) => pares.map(([w, p]) => ({ weightG: w, priceJpy: p }));
const BASE = ['ベースタイプ：矢羽ホロ（Mg-CRAFTオリジナル）／グロー／アルミ／銀箔（すべて手貼り）', 'ホロパターンは矢羽のほか特注5種（ウォーター・マグマ・フラット・キンシ・タテ）', '価格は税込（ホロ基準。他のベースは別料金）'];
gravarFabricante({ id: 'mg-craft', name: 'Mg-CRAFT', nameJa: 'MGクラフト', website: 'https://mg-craft.co.jp/' });
const U = n => `https://mg-craft.co.jp/pages/products-${n}.html`;
await gravarModelo({ fab: 'mg-craft', slug: 'skill-jig', name: 'Skill Jig', nameJa: 'スキルジグ', url: U('Skill_Jig'),
  sizes: holo([[24, 1320], [42, 1980], [50, 2310], [77, 2640], [102, 2860], [128, 2970], [160, 2970], [208, 3080], [288, 3300], [350, 3300]]),
  colors: cor([['ピンク', 'Pink'], ['ブルー', 'Blue'], ['マイワシ', 'Sardine'], ['シコイワシ', 'Anchovy'], ['ダークグリーン', 'Dark Green'], ['ピンクブルー', 'Pink Blue'], ['ムロ', 'Muro']]),
  description: '前方定重心デザインのフラッグシップモデル\nスキルジグはMg-CRAFTのフラッグシップモデル。今ではフロントヘビータイプの定番ジグとなっています。\nしかしその特徴は前方定重心だけではありません。得意のアクションは水中でのドッグウォーキング。ジャークから次のジャークへの立ち上がりが良いようにデザインされています。\nThis front heavy metal jig is our flagship product.',
  features: [...BASE, '15gは製造中止'], galeria: g(['skill01.gif', 'skill02.jpg', 'skill03-01.jpg', 'skill03-02.jpg', 'sj-7colors01.gif', 'sj-7colors02.gif']) });
await gravarModelo({ fab: 'mg-craft', slug: 'skill-l', name: 'Skill-L', nameJa: 'スキル-L', url: U('Skill-L'),
  sizes: holo([[90, 1980], [120, 2200], [150, 2750], [180, 2970], [240, 3300], [320, 3520], [380, 3740], [520, 5390]]), colors: [],
  description: 'スキルジグのロングタイプ\nヒラマサをメインターゲットに開発された、ロングボディのスキルジグ。\n横引きでも縦引きでもスライドでアピール。\n2016年2月 150gモデル登場。\nThis Long body Skill Jig is designed for Yellowtail jigging, but you can use it for any other predators around the world.',
  features: BASE, galeria: g(['skill-L01.gif', 'skill-L02-01.jpg', 'skill-L02-02.jpg', 'skill-L02-03.jpg', 'SLA7-520MA.gif', 'SLA7-380SD.gif', 'SLA7-320PK.gif', 'SLA7-240AC.gif', 'SLA7-180DG.gif', 'SLA7-120BU.gif', 'SLA7-090PB.gif']) });
await gravarModelo({ fab: 'mg-craft', slug: 'skill-lc', name: 'Skill-LC', nameJa: 'スキル-L.C', url: U('Skill-LC'),
  sizes: [{ weightG: 35, lengthMm: 94, priceJpy: 1430 }, { weightG: 63, lengthMm: 126, priceJpy: 1760 }, { weightG: 90, lengthMm: 140, priceJpy: 2090 }],
  colors: cor([['ピンク', 'Pink'], ['ブルー', 'Blue'], ['キビナゴ', 'Sprat'], ['シコイワシ', 'Anchovy'], ['コウナゴ', 'Sand Lance'], ['マイワシ', 'Sardine']]),
  description: 'Skill-Lのキャスティングモデル\nスキル-Lのシルエットそのままに、サーフェイスゲームに対応。\n反りのある5面シェイプカットが、回転することのない安定した泳ぎと、ウォブリングによるフラッシング効果をもたらし、あらゆる角度からアピールします。\nキビナゴ、コウナゴをイメージしてデザインしたボディは、縦の釣りにも対応します。\n新登場の90gもアクション、バランスはそのままで、さらなる飛距離を得ました。',
  features: ['ベースタイプ：矢羽ホロ／銀箔（手貼り）', 'ホロパターンは矢羽のほか特注5種', '価格は税込', '40gは生産中止'], galeria: g(['LC01.jpg', 'LC90g.jpg', 'LC02-01.jpg', 'LC02-02.jpg', 'lc-6colors01.gif', 'lc-6colors02.gif']) });
const GG = ['ピンク', 'ブルー', 'グリーン', 'チャート', 'パープル', 'イワシ'];
await gravarModelo({ fab: 'mg-craft', slug: 'skill-gamma', name: 'Skill Gamma', nameJa: 'スキルガンマ', url: U('gamma'),
  sizes: holo([[130, 2200], [150, 2640], [180, 3080], [220, 3520], [280, 3960]]),
  colors: [...cor([['サーベルシルバー', 'Saber Silver'], ['ピンク', 'Pink'], ['ブルー', 'Blue'], ['グリーン', 'Green'], ['チャート', 'Chartreuse'], ['パープル', 'Purple'], ['イワシ', 'Sardine'], ['ピンクゴールド', 'Pink Gold'], ['グリーンゴールド', 'Green Gold'], ['オレンジゴールド', 'Orange Gold']]),
    ...[['グロー', 'Glow'], ['グローピンク', 'Glow Pink'], ['グローブルー', 'Glow Blue'], ['グローグリーン', 'Glow Green'], ['グローチャート', 'Glow Chartreuse'], ['グローパープル', 'Glow Purple'], ['グローイワシ', 'Glow Sardine']].map(([ja, en], i) => ({ code: 'G' + (i + 1), nameJa: ja, name: en, weightsG: [280] }))],
  description: '「MGクラフト」の技術と「ホッツ」の知識が生み出した究極のコラボレーション\n左右非対称のセンターバランスボディを持つロングスライドジグ。\n極限まで薄くシェイブしたヘッド部とハンプバックが生み出すアクションは、スローピッチにおいても確実に水流を捉え、横方向へのスライドを開始します。\nフォール時はイレギュラーな水平フォールで「食わせの間」を長時間持続、スレた青物を魅了します。\n2015年にはグローボディとともに280gも登場です。\nボディ裏面に貼り付けたワンポイントの「アワビ」が魅惑的な反射光を演出、バイトポイントとなってアピールします。',
  features: ['130g〜220gのベース：ホロ／アルミ／銀箔の3種（各10色）', '280g：矢羽ホロ／銀箔／グロー（グローボディは280gのみ・全7色）', '価格は税込（ホロ基準。アルミ・銀箔・グローは別料金）'],
  galeria: g(['gamma01.gif', 'gamma02.jpg', 'gamma03.jpg', 'gamma04.jpg', 'gamma05-01.gif', 'gamma05-02.gif', 'gamma06-288.jpg']) });
await gravarModelo({ fab: 'mg-craft', slug: 'skill-leon', name: 'Skill Leon', nameJa: 'スキルレオン', url: U('Leon'),
  sizes: holo([[40, 1540], [55, 1760], [75, 1870], [115, 2200], [150, 2750], [275, 3850]]),
  colors: cor([['シルバー', 'Silver'], ['ピンク', 'Pink'], ['ブルーバックピンクベリー', 'Blueback Pinkbelly'], ['マイワシ', 'Sardine'], ['シコイワシ', 'Anchovy'], ['アジ', 'Jack Mackerel'], ['ムロ', 'Muro'], ['レッドゴールド', 'Red Gold'], ['グリーンゴールド', 'Green Gold']]),
  description: 'エッジシェイプのセンターバランス\nMg-CRAFTのスタッフデザイナー須藤幸司が、自らフィールドテストを重ねてデザイン。\n側面のエッジがアクションとフラッシング効果を生み、引き重りも軽減。食い渋りや限られたゾーンでのバイトチャンスを増やします。',
  features: ['ベースタイプ：矢羽ホロ／アルミ／銀箔（手貼り）。アルミ275gは製造なし', 'ホロパターンは矢羽のほか特注5種。グローベリーは特注（税込+216円）', '価格は税込（ホロ基準）'], galeria: g(['leon01.gif', 'leon03-01.jpg', 'leon03-02.jpg', 'leon03-03.jpg', 'leon02.jpg', 'leon-colors01.gif', 'leon-colors02.gif']) });
