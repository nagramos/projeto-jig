// JUMPRIZE (site em Jimdo): cartelas de cores são imagens com o nome da cor dentro; usadas como foto de cada cor.
// Uso: NOVOS_RAW=<pasta jr com bs30, bs38, momo-30-45, momo-60 e img/> node ferramentas/novos/jumprize.js
import fs from 'node:fs';
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { texto } from './texto.js';
const RAW = process.env.NOVOS_RAW;
const J = 'https://image.jimcdn.com/app/cms/image/transf/';
const P = 'path/sa8f9070ccd64f6af/image/';
const img = (dim, id, ver, ext) => `${J}${dim}/${P}${id}/version/${ver}/image.${ext}`;
const url = s => `https://www.jumprize.com/lure/metaljig/${s}/`;
const local = (pre, n) => path.join(RAW, 'img', `${pre}-${String(n).padStart(2, '0')}.img`);
const cores = (pre, lista, pesos) => lista.map(([nameJa, name], i) => ({ code: String(i + 1).padStart(2, '0'), nameJa, name, image: local(pre, i + 1), weightsG: pesos }));
const C13 = [['カタクチサンマ', 'Anchovy Saury'], ['フルシルバー', 'Full Silver'], ['リアルイワシ', 'Real Sardine'], ['ブルピン', 'Blue Pink'], ['ピンクイワシ', 'Pink Sardine'], ['バナナフラッシュレインボー', 'Banana Flash Rainbow'], ['グリーンベイト', 'Green Bait'],
  ['トウゴロウ', 'Silverside'], ['WG ゴールドフラッシュ', 'WG Gold Flash'], ['WG シルバー', 'WG Silver'], ['赤金', 'Red Gold'], ['非対称ゴールドシルバー', 'Asymmetric Gold Silver'], ['非対称ピンクシルバー', 'Asymmetric Pink Silver']];
const C10 = [['レンズキャンディー', 'Lens Candy'], ['ブルピン', 'Blue Pink'], ['ちび背黒', 'Small Black Back'], ['ちびイワシ', 'Small Sardine'], ['チャートバックパール', 'Chart Back Pearl'], ['レッドヘッド', 'Red Head'], ['フルシルバー', 'Full Silver'], ['バナナフラッシュレインボー', 'Banana Flash Rainbow'], ['赤金', 'Red Gold'], ['ゴールドチャート', 'Gold Chart']];
const desc = (arq, ini) => { const L = texto(fs.readFileSync(path.join(RAW, arq), 'utf8'), { img: true }).normalize('NFKC').split('\n').map(s => s.trim()).filter(Boolean); const i = L.indexOf(ini); const r = []; for (const l of L.slice(i + 1)) { if (/^\[IMG|^■|^※ご注意|^モモパンチ30g 45gカラー|^▶/.test(l)) break; r.push(l); } return r.join('\n'); };

gravarFabricante({ id: 'jumprize', name: 'JUMPRIZE', nameJa: 'ジャンプライズ', website: 'https://www.jumprize.com/' });

await gravarModelo({ fab: 'jumprize', slug: 'momo-punch-30-45', name: 'Momo Punch 30g/45g', nameJa: 'モモパンチ 30g・45g', url: url('momopunch30g-45g'),
  sizes: [{ weightG: 30, lengthMm: 105, priceJpy: 630 }, { weightG: 45, lengthMm: 124, priceJpy: 720 }], colors: cores('momo1', C13, [30, 45]),
  description: desc('momo-30-45', '◆説明◆') + '\n※推奨使用方法：フロントにアシストフックを装着したワンピッチジャークを始めとした、ラインスラッグを出したジャークアクション。',
  features: ['タイプ：ジグ／アクション：ウォブルスライド', '全長：30g 105mm（アイを除くと96.5mm）／45g 124mm（アイを除くと114mm）', '推奨フック：JUMPRIZEシングルフック ライトシャープアシスト MH/MMH', '価格は本体価格（税抜）'],
  galeria: [img('dimension=441x1024:format=jpg', 'ied8d0e0608a9f5d1', '1655693372', 'jpg')] });

await gravarModelo({ fab: 'jumprize', slug: 'momo-punch-60-120', name: 'Momo Punch 60g/80g/100g/120g', nameJa: 'モモパンチ 60g・80g・100g・120g', url: url('momopunch60g-80g-100g-120g'),
  sizes: [{ weightG: 60, lengthMm: 147, priceJpy: 1100 }, { weightG: 80, lengthMm: 167, priceJpy: 1200 }, { weightG: 100, lengthMm: 183, priceJpy: 1250 }, { weightG: 120, lengthMm: 192, priceJpy: 1300 }], colors: cores('momo2', C13, [60, 80, 100, 120]),
  description: desc('momo-60', '◆説明◆'),
  features: ['全長（アイを除く）：60g 135mm／80g 155mm／100g 169mm／120g 180mm', '付属フック：60g・80g 2/0、100g・120g 3/0（ショアブルージギング）', 'センター重心設計のスライド系ジグ。フロントにアシストフックを推奨', '価格は本体価格（税抜）'],
  galeria: ['i101cf6cdb22d0cf8:1611810716:dimension=889x10000:format=png', 'i920cb13741b6dcd4:1610944875', 'i70cc359e8ef8f5cd:1610944875', 'i70f619651be5a5af:1610944875', 'i38832aafecde4077:1610944875'].map(s => { const [id, v, d] = s.split(':'); return img(d || 'none', id, v, 'png'); }) });

await gravarModelo({ fab: 'jumprize', slug: 'buttobi-spoon-30', name: 'Buttobi Spoon 30g', nameJa: 'ぶっ飛びスプーン30g', url: url('buttobispoon30'),
  sizes: [{ weightG: 30, lengthMm: 53, priceJpy: 1140 }], colors: cores('bs30', C10, [30]),
  description: desc('bs30', '◆説明◆') + '\n◆対象フィールド◆\nサーフ・磯・堤防からオフショアまで\n◆対象魚◆\nシーバス・ヒラスズキ・ヒラメ・マゴチ・青物・カツオ・キハダマグロ等',
  features: ['タイプ：シンキング／アクション：ハイピッチワイドスイング／レンジ：0〜10m（スキッピング対応可）', '全長：53mm（アイは除く）', '推奨トレブル：#3〜#6／推奨シングル：JUMPRIZEシングルフック MH・MMH（キハダマグロ・青物仕様：ショアブループラグ 2/0・3/0）', '推奨リング：JUMPRIZEゴリラリング #3〜#4／アイシールは黒', '価格は本体価格（税抜）'],
  galeria: ['i97a7a3a2ee25094a:1702618483:dimension=601x10000:format=jpg', 'ife9a69dd27209cef:1776832197', 'ic130a9b3b102116e:1776832197', 'i40bfeff4a3a30a04:1776832205', 'i1983c158c2be98f3:1776832205'].map(s => { const [id, v, d] = s.split(':'); return img(d || 'none', id, v, 'jpg'); }) });

await gravarModelo({ fab: 'jumprize', slug: 'buttobi-spoon-38', name: 'Buttobi Spoon 38g', nameJa: 'ぶっ飛びスプーン38g', url: url('buttobispoon38'),
  sizes: [{ weightG: 38, lengthMm: 56, priceJpy: 1190 }], colors: cores('bs38', C10, [38]),
  description: desc('bs38', '◆説明◆'),
  features: ['タイプ：シンキング／アクション：ハイピッチワイドスイング／レンジ：0〜10m（スキッピング対応可）', '全長：56mm（アイは除く）', '推奨トレブル：#3〜#6／推奨シングル：JUMPRIZEシングルフック MH・MMH（キハダマグロ・青物仕様：ショアブループラグ 2/0・3/0）', '推奨リング：JUMPRIZEゴリラリング #3〜#4／アイシールは青', '価格は本体価格（税抜）'],
  galeria: ['i1ca78e3f4cb9cf8a:1702606708:dimension=601x10000:format=jpg', 'iaf255c311dd12d2f:1745389412:dimension=430x10000:format=jpg', 'ia5f2d5dbe2428aa4:1745389407:dimension=430x10000:format=jpg'].map(s => { const [id, v, d] = s.split(':'); return img(d || 'none', id, v, 'jpg'); }) });
