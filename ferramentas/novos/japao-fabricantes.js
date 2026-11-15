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

// ================= 2ª rodada (dono liberou: VIB, tachiuo de barco, jigs de lula, Hitman) =================
const B2 = path.join(RAIZ, 'ferramentas/brutos/japao-2') + '/';
const FJ = 'https://fishing-fujiwara.com/product/';
const GO = 3.75; // 1号 ≈ 3,75 g (confirmado: Aquawave Fune Tachiuo Tenya Akatsuki 40号 = 150 g)

// Aquawave Michinoku Metal (VIB, 55 g)
{ const cs = [['A14G', 'イワシ', 'Sardine', 'a14g'], ['A24B', 'ホロレッドヘッド', 'Holo Red Head', 'a24b'], ['A30D', 'レッドゴールド', 'Red Gold', 'a30d'], ['A100A', 'P.B.シグナル', 'P.B. Signal', 'a100a_pb_signal'],
    ['A104C', 'グリーンゴールド', 'Green Gold', 'a104c'], ['A105A', 'マットチャート', 'Matte Chart', 'a105a'], ['A106B', 'ブルピン', 'Blue Pink', 'a106b_blupin'], ['A176', 'チャートバックティプシー', 'Chart Back Tipsy', 'a176']];
  await gravarModelo({ fab: 'aquawave', slug: 'michinoku-metal', name: 'Michinoku Metal', nameJa: 'みちのくメタル', url: 'https://vivanet.co.jp/aquawave/michinokumetal/',
    sizes: [{ weightG: 55, lengthMm: 80, priceJpy: 1000 }],
    colors: cs.map(([code, ja, name, f]) => ({ code, nameJa: ja, name, image: B2 + `mm_${f}.jpg`, weightsG: [55] })),
    galeria: [B2 + 'mm_mv_michinokumetal.jpg', B2 + 'mm_a176_hakko.jpg'], videos: [],
    description: '80mｍのショートボディに55ｇのヘビーウエイトを搭載したメタルバイブレーション。ヘビーな重量に相反して、素早い立ち上がりと軽い引き抵抗を実現するフォルムがアングラーの負担を軽減。ショートボディが生み出す適度なバイブレーションは、ロングボディと異なるアクションと波動で、捕食しやすいサイズ感との相乗効果によって、様々なフィッシュイーターを魅了します。', features: [] });
  patch('aquawave', 'michinoku-metal', j => { j.description.pt = 'Metal vibration (VIB) de corpo curto (80 mm) e muito pesado (55 g). Apesar do peso, tem subida rápida e pouca resistência na recolhida, o que cansa menos o pescador. O corpo curto dá uma vibração moderada, diferente da dos corpos longos, e um tamanho fácil de ser atacado por vários peixes predadores. Corta bem o vento no arremesso e tem dois olhais de linha para escolher conforme o uso. Entrou por decisão do dono (vibração, fora do padrão de metal jig).'; j.status = 'extracted'; }); }

// Fujiwara Hitman (jig 35 g)
await gravarModelo({ fab: 'fujiwara', slug: 'hitman', name: 'Hitman', nameJa: 'ヒットマン', url: FJ + 'hitman/', sizes: [{ weightG: 35 }],
  colors: [['アカキン', 'Red Gold'], ['チャーピングロー', 'Chart Pink Glow'], ['ピンクゴールド', 'Pink Gold'], ['サケ稚魚', 'Salmon Fry'], ['グリーンゴールド', 'Green Gold'], ['ブラックグロー', 'Black Glow'], ['ブルピン', 'Blue Pink']].map(([ja, name], i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: ja, name, weightsG: [35] })),
  galeria: [B2 + 'hitman-HP.jpg'], videos: [], description: '', features: [] });
patch('fujiwara', 'hitman', j => { j.images.main = j.images.gallery[0]; j.description.pt = 'Metal jig de 35 g da Real Ovation para pesca de costa (shore), vendido com dois assist hooks. A superfície tem sulcos como os de um disco de vinil ("グルーヴ加工", groove): pega bem a água e gera um balanço rolante (wobble roll) de ritmo rápido em qualquer velocidade de recolhida. As partes altas podem bater sem problema, pois a tinta dos sulcos dura bastante. Sete cores; a foto oficial mostra a linha toda e cada cor usa essa foto como ilustração.'; j.status = 'extracted'; });

// Fujiwara Ika Jig (chumbo para lula)
await gravarModelo({ fab: 'fujiwara', slug: 'ika-jig', name: 'Ika Jig', nameJa: 'イカジグ', url: FJ + 'ikajig/', sizes: [28, 35, 40, 50].map(g => ({ weightG: g })),
  colors: [['レッドヘッド', 'Red Head'], ['マッカレル', 'Mackerel'], ['ブルピン', 'Blue Pink'], ['レインボー', 'Rainbow'], ['ゴールドベリー', 'Gold Belly'], ['イワシ', 'Sardine']].map(([ja, name], i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: ja, name, weightsG: [28, 35, 40, 50] })),
  galeria: [B2 + 'ikajig.jpg'], videos: [], description: 'イカを一撃する、ルアーテイストのリアルカラー＆魅力的な発光の夜光ボディとサゴシ向けの金メッキタイプは、ケンサキ、ヤリイカなど全イカ類がターゲット！スーパーデープゾーンまで攻撃はもちろん、サーフィスからバーチカルまで、イカゲームを制するジグです。', features: [] });
patch('fujiwara', 'ika-jig', j => { j.images.main = j.images.gallery[0]; j.description.pt = 'Jig de chumbo com ganchos de lula (sutte) para o jogo de ika: cores reais no estilo de isca, corpo luminoso (yakō) e versão banhada a ouro para sagoshi. Mira kensaki, yariika e outras lulas, do fundo muito fundo até a superfície, vertical ou em tip run. Pesos de 28, 35, 40 e 50 g; cores ilustradas pela foto oficial da linha. Entrou por decisão do dono (jig de lula, fora do padrão de metal jig).'; j.status = 'extracted'; });

// Fujiwara Hato Tachiuo Jig (波止タチウオジグ)
await gravarModelo({ fab: 'fujiwara', slug: 'hato-tachiuo-jig', name: 'Hato Tachiuo Jig', nameJa: '波止タチウオジグ', url: FJ + 'hato-tachiuo-jig/',
  sizes: [2, 3, 5, 6].map(n => ({ weightG: Math.round(n * GO * 10) / 10 })),
  colors: [['夜光ブラックゼブラ', 'Glow Black Zebra'], ['ブラック夜光ゼブラ', 'Black Glow Zebra'], ['パープルラメ', 'Purple Lame'], ['シルバーメッキ', 'Silver Plated']].map(([ja, name], i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: ja, name, image: B2 + `hato-${i + 1}.png`, weightsG: [7.5, 11.3, 18.8, 22.5] })),
  galeria: [], videos: [], description: 'がっちりエサをキープする『斜めエサ止めキーパー』搭載。フリーフォールで喰わせる2号、3号。狙ったポイントを直撃できる5号、6号。エサ巻きステン線40㎝付。松村計吾氏監修。', features: [] });
patch('fujiwara', 'hato-tachiuo-jig', j => { j.description.pt = 'Cabeça com anzol e haste inclinada para prender a isca natural (tachiuo, cutlassfish) de molhe: o "斜めエサ止めキーパー" segura bem a isca e vem com fio de aço de 40 cm para amarrá-la. Os tamanhos 2 e 3 号são para pescar em queda livre; os 5 e 6 号, para acertar pontos exatos. Supervisão de Matsumura Keigo, lançado em setembro de 2018. Os pesos estão em 号 (gō) no site: aqui convertidos a 3,75 g por 号 (7,5; 11,3; 18,8 e 22,5 g), valor aproximado. Entrou por decisão do dono (jig head com isca natural).'; j.status = 'extracted'; });

// Fujiwara tachiuo de barco (30/40/50 号 ≈ 112,5 / 150 / 187,5 g, acima de 60 g por decisão do dono)
const fune = async (slug, name, ja, page, img, desc, pt) => {
  await gravarModelo({ fab: 'fujiwara', slug, name, nameJa: ja, url: FJ + page + '/', sizes: [30, 40, 50].map(n => ({ weightG: n * GO })),
    colors: [{ code: '01', nameJa: '緑発光', name: 'Green Glow', image: B2 + img, weightsG: [112.5, 150, 187.5] }], galeria: [], videos: [], description: desc, features: [] });
  patch('fujiwara', slug, j => { j.description.pt = pt + ' Pesos em 号 (30, 40 e 50 号), convertidos a 3,75 g por 号: 112,5, 150 e 187,5 g (aproximado). Entrou por decisão do dono (tachiuo de barco, acima de 60 g; jig head com isca natural).'; j.status = 'extracted'; });
};
await fune('fune-tachiuo-jig', 'Fune Tachiuo Jig', '船太刀魚ジグ', 'funeyou-tachiuojig', 'jig_midorihakkou.jpg', '2本のバーブドアームが、エサをがっちり固定。解凍したエサの柔らかい腹でも問題なし。超発光のヘッドは集魚力抜群！ワイヤーリーダー、エサ巻きステン線入り！', 'Jig de barco para tachiuo (cutlassfish): dois braços farpados prendem a isca com firmeza, mesmo em isca descongelada de barriga mole. A cabeça super luminosa atrai os peixes. Vem com líder de cabo de aço e fio de aço para enrolar a isca.');
await fune('fune-tachiuo-jig-fluorine', 'Fune Tachiuo Jig Fluorine Coating', '船用太刀魚ジグフッ素コート', 'funeyou-tachiuojig-fluorinecoating', '29ee7a922c7ffde8f616c2581f0488c8.jpg', '船用太刀魚ジグのフッ素コートタイプ。', 'Versão com anzol revestido de flúor do Fune Tachiuo Jig, para fisgar melhor, também de cabeça luminosa verde, com dois braços farpados para prender a isca.');
await fune('fune-tachiuo-jig-w-hook', 'Fune Tachiuo Jig W Hook', '船用太刀魚ジグW針タイプ', 'funeyou-tachiuojig-whook', 'whook.jpg', '船用太刀魚ジグのW針タイプ。', 'Versão com anzol duplo (W hook) do Fune Tachiuo Jig, de cabeça luminosa verde.');
