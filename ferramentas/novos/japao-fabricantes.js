// CSV "jigpedia_jigs_japao_fabricantes_oficiais" (nov/2026) + modelos achados nos sites dos mesmos fabricantes.
// Entra: Fujiwara ZAMS Lyric (14/20/28/32 g) e Aquawave Datchak (tairaba, só o peso 60 g).
// Já no catálogo: Aquawave MetalMagic Mini. Fora: Legit Design SKUAD TG Natsume (80/100/120 g, acima de 60 g).
// Fotos das cores: recortes das tabelas oficiais da Fujiwara (ferramentas/brutos/zams-lyric/). Rodar: node ferramentas/novos/japao-fabricantes.js
import path from 'node:path';
import { gravarModelo } from './montar.js';
import { DATA, RAIZ, lerJson, gravarJson } from '../lib/comum.js';
const B = path.join(RAIZ, 'ferramentas/brutos/zams-lyric') + '/';
const patch = (fab, slug, fn) => { const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };

const T = [14, 20, 28, 32];
const z = (f, code, ja, name, pesos) => ({ code, nameJa: ja, name, image: B + f + '.png', weightsG: pesos });
await gravarModelo({ fab: 'fujiwara', slug: 'zams-lyric', name: 'ZAMS Lyric', nameJa: 'ZAMSリリック',
  url: 'https://fishing-fujiwara.com/product/zams-lyric/', urls: ['https://fishing-fujiwara.com/product/zams-lyric-2/'],
  sizes: [{ weightG: 14 }, { weightG: 20 }, { weightG: 28 }, { weightG: 32 }],
  colors: [
    z('katakuchi-gold-belly', '2025-1', '銀粉カタクチゴールドベリー', 'Silver Powder Anchovy Gold Belly', T),
    z('lime-holo-sand', '2025-2', 'ライムホログラムサンド', 'Lime Hologram Sand', T),
    z('redhead-pearl', '2025-3', 'レッドヘッドパール', 'Red Head Pearl', T),
    z('lime-gold-chart', '2025-4', 'ライムゴールドチャート', 'Lime Gold Chart', T),
    z('ayu', '01', '銀粉アユ', 'Silver Powder Ayu', [14]),
    z('burupin', '02', '銀粉ブルピンイワシ', 'Silver Powder Blue-Pink Sardine', [14]),
    z('kibinago', '03', '銀粉キビナゴ', 'Silver Powder Kibinago', [14]),
    z('shirasu', '04', '銀粉シラス', 'Silver Powder Shirasu', [14]),
    z('chapin', '05', '銀粉チャーピン', 'Silver Powder Chart-Pink', [14]),
    z('gold-rainbow', '06', '銀粉ゴールドレインボー', 'Silver Powder Gold Rainbow', [14]),
    z('pink-iwashi', '07', '銀粉ピンクイワシ', 'Silver Powder Pink Sardine', [14]),
    z('agano', '08', '阿賀野川カラー', 'Agano River Color', [14]),
    z('pinkhead-chart', '09', 'ピンクヘッドチャート', 'Pink Head Chart', [14]),
    z('b1', 'B-1', 'バチ抜けカラー B-1', 'Bachinuke B-1', [14]),
    z('b2', 'B-2', 'バチ抜けカラー B-2', 'Bachinuke B-2', [14]),
    z('b3', 'B-3', 'バチ抜けカラー B-3', 'Bachinuke B-3', [14]),
  ].map((c, i) => (c.code === '09' ? { ...c, tags: ['uv'] } : c)),
  galeria: [], videos: [],
  description: 'キビナゴ・カタクチ等細いシルエットや小さいシルエットのベイトを捕食しているときに有効。ジグでの攻略が難しかった干潟や河口・サーフ等のシャロ―エリアでの使用が可能。細身なので海藻や藻の中もすり抜けやすい。流れや潮を感知しやすく魚群の探知にも有効。使用フックはフロント・リアともにアシストフックを推奨。テイルをしっかり振るアクションなのでデイゲームにも有効。', features: [] });
patch('fujiwara', 'zams-lyric', j => {
  j.description.pt = 'Metal jig bem fino, de material duro e de baixa densidade (mais leve que o chumbo), o que deixa a silhueta maior e quase não deforma ao bater em estruturas. Funciona quando os peixes comem iscas finas e pequenas, como kibinago e katakuchi (anchovas). Permite pescar áreas rasas que o jig costuma não alcançar: bancos de maré, bocas de rio e surf. Por ser esguio, passa fácil por algas. Sente bem a corrente e a maré, útil também para achar cardumes. O fabricante recomenda assist hooks na frente e atrás. Balança bem a cauda, por isso rende também de dia. Os rótulos de cor: "Silver Powder" é a série de cores clássicas do pescador Masaya Konuma; "Agano River" é a cor focada no robalo do rio Agano; "Pink Head Chart" brilha inteira sob luz UV. As cores de 14 g são as da tabela oficial; as quatro cores novas de 2025 existem em todos os pesos. Foto de cada cor recortada das tabelas do fabricante.';
  j.features = []; j.status = 'extracted'; });

// ---------- Aquawave Datchak (tairaba / tai rubber, só 60 g) ----------
const D = 'https://vivanet.co.jp/aquawave/datchak/';
await gravarModelo({ fab: 'aquawave', slug: 'datchak', name: 'Datchak', nameJa: 'ダッチャク', url: D,
  sizes: [{ weightG: 60, priceJpy: 1050 }],
  colors: [['TS01', 'レッドオレンジ', 'Red Orange'], ['TS02', 'グリーンゴールド', 'Green Gold'], ['TS03', 'レッドゴールド', 'Red Gold'], ['TS04', 'ブラックパール', 'Black Pearl'], ['TS05', 'オレンジゴールド', 'Orange Gold']]
    .map(([code, ja, name], i) => ({ code, nameJa: ja, name, image: B + `dat_ts0${i + 1}_2.jpg`, weightsG: [60] })),
  galeria: [B + 'dat_mv_datchak-1.jpg', B + 'dat_size_datchakhead_60g.jpg'], videos: [],
  description: '重量の変更が楽に！最適なウエイトで真鯛攻略！分離型パイプを採用し、パイプをヘッド本体の下側から引き抜き、別ウエイトに取付けることで違う重さのヘッドと交換が可能。ヘッド形状はリトリーブ時に潮噛みしやすく、且つフォールスピードが速くなるようデザイン。分厚いシングルカーリーラバーを標準装備。', features: [] });
patch('aquawave', 'datchak', j => {
  j.description.pt = 'Tairaba (tai rubber, isca de pescaria de pargo vermelho/madai) com cabeça tipo gota (teardrop) e pipe removível: dá para trocar a cabeça por outro peso rapidamente, conforme vento e correnteza, sem cortar a linha. O formato pega a maré na recolhida e cai rápido, bom para ficar no fundo no "dotera-nagashi" (deriva de barco) e em arremessos. Vem com rubber single curly grosso (1 mm) e anzol BKK com assist line macia. Entrou como exceção do tairaba (≤60 g): a linha tem 60, 80, 100 e 120 g, e só a de 60 g está no catálogo.';
  j.status = 'extracted'; });
