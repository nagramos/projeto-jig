// D-3 Custom Lures: as páginas são uma imagem cada (ficha com texto, ficha técnica e cores).
// Dados lidos das imagens; cada cor é recortada da tabela de cores.
// Uso: NOVOS_RAW=<pasta raw> node ferramentas/novos/d3.js  (imagens em <pasta>/../d3img)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
const IMG = path.join(process.env.NOVOS_RAW, '..', 'd3img');
const REC = path.join(IMG, 'recortes'); fs.mkdirSync(REC, { recursive: true });
// recorta pelo centro de cada célula (frações da imagem)
async function celulas(arquivo, centros, larg, alt) {
  const m = await sharp(path.join(IMG, arquivo)).metadata();
  return Promise.all(centros.map(async ([fx, fy], i) => {
    const w = Math.round(larg * m.width), h = Math.round(alt * m.height);
    const left = Math.max(0, Math.round(fx * m.width - w / 2)), top = Math.max(0, Math.round(fy * m.height - h / 2));
    const f = path.join(REC, `${arquivo}-${i + 1}.png`);
    await sharp(path.join(IMG, arquivo)).extract({ left, top, width: Math.min(w, m.width - left), height: Math.min(h, m.height - top) }).toFile(f);
    return f;
  }));
}
gravarFabricante({ id: 'd-3-custom-lures', name: 'D-3 Custom Lures', nameJa: 'D3カスタムルアーズ', website: 'https://d-3.hokkaido.jp/d3-customlures/' });

const f34 = await celulas('f34.jpg', [[0.12, 0.58], [0.385, 0.58], [0.64, 0.58], [0.12, 0.86], [0.385, 0.86]], 0.24, 0.16);
await gravarModelo({ fab: 'd-3-custom-lures', slug: 'f-34', name: 'F-34', nameJa: 'エフサンヨン', url: 'https://d-3.hokkaido.jp/f-34/',
  sizes: [{ weightG: 34, lengthMm: 100, priceJpy: 1200 }],
  colors: [['15', 'PK-R'], ['16', 'KT-R'], ['17', 'NI-R'], ['18', 'STE'], ['19', 'STO']].map(([code, nome], i) => ({ code, nameJa: nome, name: nome, image: f34[i] })),
  description: '一般的な鉛を多く含むメタルジグよりも比重の軽い亜鉛合金をボディ素材として使用することで110mmのロングボディシルエットでありながら34gという容易なキャスティングウェイトに設定。エッジのきいた後部重心ボディが優れた遠投性能とフラッシングで沖合を回遊するターゲットを射程に捉えます。鉛製メタルジグでは難しかったスローリトリーブ域でのスイングアクションでナーバスなターゲットを魅了します。',
  features: ['TYPE：SINKING', 'HOOK：ST-46 #5'] });

const D3 = [['1', 'RG', 'アカキン', 'Red Gold'], ['2', 'PK', 'ピンクシルバー', 'Pink Silver'], ['3', 'PGP', 'ピンクゴールドピンク', 'Pink Gold Pink'], ['4', 'GSP', 'グリーンシルバーピンク', 'Green Silver Pink'],
  ['5', 'GGB', 'グリーンゴールドブラック', 'Green Gold Black'], ['6', 'KT', 'カタクチ', 'Anchovy'], ['7', 'ONG', 'オオナゴ', 'Sand Lance'], ['8', 'SGR', 'シーグリーン', 'Sea Green'],
  ['9', 'PP', 'パールホワイトピンク（グロウ）', 'Pearl White Pink (Glow)'], ['10', 'STE', 'ステルス', 'Stealth'], ['11', 'PKOB', 'フルピンクオレンジ', 'Full Pink Orange'], ['12', 'OLPB', 'オイルピンクブラック', 'Oil Pink Black']];
const grade = []; for (const fy of [0.43, 0.63, 0.83]) for (const fx of [0.13, 0.385, 0.635, 0.885]) grade.push([fx, fy]);
const jig = await celulas('jig-1.jpg', grade, 0.24, 0.17);
await gravarModelo({ fab: 'd-3-custom-lures', slug: 'd3-jig', name: 'D3 Jig', nameJa: 'D3ジグ', url: 'https://d-3.hokkaido.jp/metaibate/d3-jig/',
  sizes: [{ weightG: 18, lengthMm: 55, priceJpy: 1000 }, { weightG: 28, lengthMm: 75, priceJpy: 1200 }, { weightG: 40, lengthMm: 80, priceJpy: 1300 }],
  colors: D3.map(([code, sigla, ja, en], i) => ({ code, nameJa: `${sigla} ${ja}`, name: `${sigla} ${en}`, image: jig[i] })),
  description: 'D3ジグ18gはストレスフリーのキャストフィールによる遠投性能と大きなヒラウチアクションが最大の特徴。55mmのコンパクトボディながら振り幅の大きなワイドなアクションによるフラッシング効果でターゲットにアピールします。河川では急流の底層を直撃するメソッドに、湖ではスプーンでは狙えないブレイクラインを、そしてサーフではベイトが小さな際のサーチベイトとして、湖や河川でのトラウトゲームからソルトでのキャスティングゲームまで使用フィールドは多彩です。\n28gモデルはシャープな形状と大きなスイングアクションが特徴。軽く振るだけで飛距離を出せる遠投性能と低速から高速まで変化するリトリーブ速度の中でも安定したアクションでターゲットにアピールします。支笏湖や屈斜路湖をはじめとした湖でのキャスティングゲームからサーフの海サクラ＆アメマスまでフィールドを選ばないバーサタイルなキャスティングゲームのメインウェイトとなるでしょう。\n40gモデルは圧倒的な遠投性能とリトリーブ時のジグミノー並みのスイングアクションが最大の特徴。ボディ上部は水切り効果が高くなるよう鋭角なキール状に設計することでウネリの中での浮き上がりを抑制し、ボディ側面に刻まれた鱗模様はホログラムやメッキ等との相乗効果でフォール＆リトリーブ時に煌びやかなフラッシング効果を生みだします。キャストからアクションまでのストレスフリーな操作感は、ターゲットを海サクラマスにとどまらず鮃から青物まで射程に捉えます。',
  features: ['TYPE：SINKING', 'HOOK：D3 SWシングルL ×1', '長さはアイ部分を除く'] });
