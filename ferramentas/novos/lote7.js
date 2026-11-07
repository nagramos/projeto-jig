// 7º lote: OZ Design, Pozidrive, Predge, Hamada Shokai, RISE JAPAN, Sammys e SAURUS (Yahoo Shopping).
// Páginas salvas em NOVOS_RAW (oz, pdg-*, pr-*, hm-*, rise-*, sm-*, sa-*).
// Uso: NOVOS_RAW=<pasta raw3> node ferramentas/novos/lote7.js
import fs from 'node:fs';
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { texto } from './texto.js';
import { baixar } from '../lib/comum.js';
const RAW = process.env.NOVOS_RAW;
const lerBruto = n => texto(fs.readFileSync(path.join(RAW, n), 'utf8'), { img: true }).split('\n').map(s => s.trim()).filter(Boolean); // sem NFKC: endereços de imagem têm de ficar como estão
const ler = (n, img = true) => texto(fs.readFileSync(path.join(RAW, n), 'utf8'), { img }).normalize('NFKC').split('\n').map(s => s.trim()).filter(Boolean);
const html = n => fs.readFileSync(path.join(RAW, n), 'utf8');
const num = s => +String(s).replace(/[^\d.]/g, '');

// ───────── OZ Design ─────────
gravarFabricante({ id: 'oz-design', name: 'OZ Design', nameJa: null, website: 'https://www.oz-tackle.jp/' });
{
  const B = 'https://www.oz-tackle.jp';
  const zebra = ['ピンクゼブラグロー', 'パープルゼブラグロー', 'ブルピンゼブラグロー', 'シルバーフラッシュゼブラグロー'];
  const normal = ['ブラッディーカシス', 'ライブイワシ', 'ピンクイワシ', 'ブルピン', 'ゴールドフラッシュ', 'シルバーフラッシュ', 'シャイニーブルー', 'マヅメピンク', 'ムラアカキン'];
  await gravarModelo({ fab: 'oz-design', slug: 'zz-stap', name: 'ZZ-STAP', nameJa: 'ジージースタップ', url: 'https://www.oz-tackle.jp/pdt/pdt03_zz-stap.html',
    sizes: [20, 30, 40].map(weightG => ({ weightG })),
    colors: [...zebra.map((n, i) => ({ code: 'Z' + (i + 1), nameJa: n, image: `${B}/image/product/zz-stap_z0${i + 1}.jpg`, weightsG: [30] })), ...normal.map((n, i) => ({ code: '0' + (i + 1), nameJa: n, image: `${B}/image/product/zz-stap_0${i + 1}.jpg`, weightsG: [20, 30, 40] }))],
    description: 'オンスタックル初のキャスティングジグ。『ZZ-STAP』はこれまでワインドでは届かなかった遠くのナブラや、マヅメ帯の低活性時にも使って頂けます。\nバランスは若干リアウエイトで、ワインドロッドで操作します。\nZZ-STAP 30g にゼブラグローシリーズ登場。カラーはターゲットやフィールド、使用状況を考えた厳選の4色（ピンク・パープル・ブルピン・シルバーフラッシュ）で両面ゼブラグローになっています。ゼブラグローはZZ-STAPが移動するスピードの違いによる残像の変化でターゲットにアピールします。',
    features: ['タイプ：ジグ／レンジ：フルレンジ', '対象魚：タチウオ・サワラ(サゴシ)・青物・シーバス ほか', '半面超ケイムラコーティング（ノーマルカラーのみ）／ゼブラグロー（ゼブラグローシリーズのみ）', 'アイはアワビ製／ホログラムは国産品', 'フック：20g #6／30g #3（ゼブラグローは #2）／40g #2'],
    galeria: [`${B}/image/product/zz-stap_title.jpg`, `${B}/image/product/zz-stap_size.jpg`] });
}

// ───────── Pozidrive ─────────
gravarFabricante({ id: 'pozidrive', name: 'Pozidrive Garage', nameJa: 'ポジドライブガレージ', website: 'https://pdg.co.jp/' });
for (const [arq, slug, name, nameJa, pe, size, hook, ring, preco] of [['pdg-mf23', 'metal-flutter-23g', 'Metal Flutter 23g', 'メタルフラッター23g', 23, 23, '#8×2', '#3', 1375], ['pdg-mf43', 'metal-flutter-43g', 'Metal Flutter 43g', 'メタルフラッター43g', 43, 43, '#5×2', '#4', 1485]]) {
  const L = ler(arq);
  const i0 = L.findIndex(l => /^金属ボディ/.test(l)), iS = L.indexOf('SPEC');
  const desc = L.slice(i0, iS).join('\n');
  const JSONURL = `https://pdg.co.jp/_assets/js/json/${encodeURIComponent(nameJa)}.json`;
  const cores = JSON.parse(await baixar(JSONURL));
  await gravarModelo({ fab: 'pozidrive', slug, name, nameJa, url: `https://pdg.co.jp/product/${arq === 'pdg-mf23' ? 'mf23g' : 'mf43g'}/`, sizes: [{ weightG: pe, lengthMm: size, priceJpy: preco }],
    colors: cores.map(c => { const m = c.name.match(/^#(\d+) (.+)$/); return { code: m[1], nameJa: m[2], image: `https://pdg.co.jp/_assets/img/product/color/${c.jan}.png`, isNew: false }; }),
    description: desc, features: [`フック：${hook}`, `リング：${ring}`, 'タイプ：メタルボディ／水平フラッシングフォール', '価格は税込'] });
}

// ───────── Predge ─────────
gravarFabricante({ id: 'predge', name: 'PREDGE', nameJa: 'プレッジ', website: 'https://predge-fishing.com/' });
for (const [id, slug, name] of [['1405', 'edge-blade', 'Edge Blade'], ['399', 'cross-dagger', 'Cross Dagger'], ['375', 'tg-shouhashi', 'TG Shouhashi'], ['130', 'tg-hornet', 'TG Hornet'], ['112', 'bachelor', 'Bachelor'], ['101', 'bachelor-type-deep', 'Bachelor Type Deep']]) {
  const L = ler('pr-' + id);
  const nameJa = L[0].split(' | ')[0];
  const iL = L.indexOf('LINE UP'), iFim = L.indexOf('一覧へ戻る');
  const B = L.slice(iL + 1, iFim);
  const imgs = [...new Set(B.map(l => (l.match(/^\[IMG (\S+uploads\S+\.(?:png|jpg))\]$/) || [])[1]).filter(Boolean))].filter(u => !/アートボード|_logo|_co\.png|-title|a_7/.test(decodeURIComponent(u)));
  const desc = B.find(l => !l.startsWith('[IMG') && l.length > 40);
  const sizes = B.map(l => l.match(/^(\d+)g \/ (\d+)mm 販売価格 ¥([\d,]+)$/)).filter(Boolean).map(m => ({ weightG: +m[1], lengthMm: +m[2], priceJpy: num(m[3]) }));
  const iC = B.indexOf('カラー'); const nomes = []; for (const l of B.slice(iC + 1)) { if (/^(ACTION|アクション|※)/.test(l) || l.startsWith('[IMG')) break; nomes.push(l); }
  const mat = B[B.findIndex(l => /^素\s?材$/.test(l)) + 1];
  const norm = s => decodeURIComponent(s).replace(/\s|-scaled|-1(?=\.)|\.\w+$/g, '');
  const colors = nomes.map((n, i) => { let img = id === '1405' ? imgs[i] : imgs.find(u => norm(u.split('/').pop()).includes(n.replace(/\s/g, ''))); return { code: String(i + 1).padStart(2, '0'), nameJa: n, image: img || null }; });
  const usadas = new Set(colors.map(c => c.image)); 
  const galeria = imgs.filter(u => !usadas.has(u));
  await gravarModelo({ fab: 'predge', slug, name, nameJa, url: `https://predge-fishing.com/product/${id}`, sizes, colors, description: desc,
    features: [`素材：${mat}`, '価格はメーカー希望本体価格（税抜）／寸法は本体部分の長さ（フック部を除く）'], galeria });
}

// ───────── Hamada Shokai ─────────
gravarFabricante({ id: 'hamada-shokai', name: 'Hamada Shokai', nameJa: '浜田商会', website: 'https://hamadashokai.co.jp/' });
const HM = { CLA032: 'Blaze Spin Tail', CLA042: 'Blaze Bean', CLA043: 'Blaze Bean MT', CLA028: 'Blaze Vibe', CLA041: 'Blaze Blade MT' };
for (const jan of ['4997223477787', '4997223500928', '4997223501161', '4997223437507', '4997223465715']) {
  const L = ler('hm-' + jan);
  const cod = L[0], nameJa = L[1];
  const iI = L.findIndex(l => /^\[IMG \/img\/m\/\d+\.jpg\]$/.test(l));
  const desc = L.slice(L.indexOf(cod, 1) + 2, iI).join('\n');
  const rows = []; L.forEach((l, k) => { const m = l.match(/^([A-Z]+) (\S+) (\d+)mm (\d+)g (\S+)$/); if (m) rows.push({ cc: m[1], nome: m[2], mm: +m[3], g: +m[4], tipo: m[5], pn: L[k - 1] }); });
  const sizes = [...new Map(rows.map(r => [r.g, { weightG: r.g, lengthMm: r.mm }])).values()];
  const cores = new Map(); for (const r of rows) { const c = cores.get(r.cc) || { code: r.cc, nameJa: r.nome, weightsG: [] }; c.weightsG.push(r.g); cores.set(r.cc, c); }
  await gravarModelo({ fab: 'hamada-shokai', slug: HM[cod].toLowerCase().replace(/ /g, '-'), name: HM[cod], nameJa, url: `https://hamadashokai.co.jp/goods/detail.php?match_code=${jan}`, sizes, colors: [...cores.values()], description: desc,
    features: [`品番：${cod}`, `タイプ：${rows[0].tipo}`], galeria: [`https://hamadashokai.co.jp/img/m/${jan}.jpg`] });
}

// ───────── RISE JAPAN ─────────
gravarFabricante({ id: 'rise-japan', name: 'RISE JAPAN', nameJa: 'ライズ', website: 'https://rise-japan.jp/' });
const dec = s => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, ' ').trim().normalize('NFKC');
for (const [arq, slug, name] of [['rise-blade-hunger', 'rise-jig-blade-hunger', 'RISE JIG BLADE HUNGER'], ['rise-blade', 'rise-jig-blade', 'RISE JIG BLADE'], ['rise-slj-slim', 'rise-jig-slj-slim', 'RISE JIG SLJ SLIM'], ['rise-flat', 'rise-jig-flat', 'RISE JIG FLAT'], ['rise-jig', 'rise-jig', 'RISE JIG'], ['rise-slj', 'rise-jig-slj', 'RISE JIG SLJ'], ['rise-slj-tg', 'rise-jig-slj-tg', 'RISE JIG SLJ TG']]) {
  const h = html(arq), L = ler(arq), LB = lerBruto(arq);
  const tb = h.match(/<table class="c-table">([\s\S]*?)<\/table>/)[1];
  const heads = [...tb.match(/<thead>([\s\S]*?)<\/thead>/)[1].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map(m => dec(m[1])).slice(1);
  const iCor = heads.map((x, i) => /^[A-Z]+\d+\./.test(x) ? i : -1).filter(i => i >= 0), iOut = heads.map((x, i) => /^[A-Z]+\d+\./.test(x) ? -1 : i).filter(i => i >= 0);
  const cores = iCor.map(i => { const m = heads[i].match(/^([A-Z]+\d+)\.(.+)$/); return { code: m[1], nameJa: m[2].trim(), weightsG: [] }; });
  const sizes = []; const extras = new Set();
  for (const tr of tb.match(/<tbody>([\s\S]*)<\/tbody>/)[1].matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)) {
    const cells = [...tr[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map(m => dec(m[1]));
    const w = num(cells[0]); if (!w) continue;
    const data = cells.slice(1); iCor.forEach((i, k) => { if (/○/.test(data[i])) cores[k].weightsG.push(w); });
    const pr = data[data.length - 1].match(/[￥¥]([\d,]+)/); sizes.push({ weightG: w, priceJpy: pr ? num(pr[1]) : null });
    const ex = iOut.slice(0, -1).map(i => `${heads[i]}：${data[i]}`).join('／'); if (ex) extras.add(`${w}g ${ex}`);
  }
  // fotos das cores: "[IMG url]" seguido de "CODE.nome"
  const img = {}; LB.forEach((l, k) => { const m = l.match(/^\[IMG (\S+)\]$/); const c = (L[k + 1] || '').match(/^([A-Z]+\d+)[.-]/); if (m && c && !img[c[1]]) img[c[1]] = m[1]; });
  const iD = L.findIndex(l => l === name + 'について'), iC = L.findIndex((l, k) => k > iD && l === 'カラーバリエーション');
  const desc = L.slice(iD + 1, iC).filter(l => !l.startsWith('[IMG')).join('\n');
  const galeria = [...new Set(L.slice(iD - 3, iC).map(l => (l.match(/^\[IMG (\S+)\]$/) || [])[1]).filter(Boolean))].slice(0, 6);
  await gravarModelo({ fab: 'rise-japan', slug, name, nameJa: null, url: `https://rise-japan.jp/${arq.replace('rise-', 'rise-jig-').replace('rise-jig-jig', 'rise-jig')}/`.replace('rise-jig-blade-hunger', 'rise-jig-blade-hunger'), sizes,
    colors: cores.map(c => ({ ...c, image: img[c.code] })), description: desc, features: [...extras, '価格は税抜（税込は表記のとおり）'], galeria });
}

// ───────── Sammys ─────────
gravarFabricante({ id: 'sammys', name: 'Sammys', nameJa: 'サミーズ', website: 'https://www.sammys.jp/' });
{
  const U = s => `https://www.sammys.jp/item-cat/${s}/`;
  const W = 'https://www.sammys.jp/wp/wp-content/uploads/';
  const nm = lista => lista.map((n, i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: n }));
  await gravarModelo({ fab: 'sammys', slug: 'muso', name: 'Muso', nameJa: '無双（ムソウ）', url: U('metal-jig-muso'), sizes: [{ weightG: 140, lengthMm: 120 }],
    colors: nm(['ブラックゼブラ', 'パープルGドット', 'アルミカタクチ', 'ブルーピンク', 'ピンクゴールド', 'グリーンピンク', 'グリーンゴールド']),
    description: 'シンプルな形で様々な状況に対応。\n北海道伝統漁具しゃくり棒からヒントを得て開発した『猛者(モサ)』と『MOSA+F(モサプラスエフ)』では効かない状況時があり、テストは北海道から。フォールに反応が悪い時に上げ重視の誘いや、リアクションで喰わせたい時など。またイワシなどベイトが小さい時におすすめです。',
    features: ['スペック：120mm／140g', 'ジグ＞オフショア（メタル）'], galeria: [W + '2022/12/FEBE9DA8-6D13-4E09-B54D-007994BB8857-scaled.jpeg', W + '2022/12/6ADC7756-92D6-406C-946D-AEB89144AADD-scaled.jpeg'] });
  await gravarModelo({ fab: 'sammys', slug: 'mosa', name: 'Mosa', nameJa: '猛者（モサ）', url: U('hybrid-jig-mosa'), sizes: [], colors: [], discontinued: true,
    description: '北海道の伝統漁具しゃくり棒からヒントを得たハイブリッドジグ。\n※現在製作ストップしております。少量一部在庫あり。\n注）ハイブリッド仕様のため、強い衝撃を与えると接合部にひびが入る原因になります。', features: ['ジグ＞オフショア（ハイブリッド）'] });
  await gravarModelo({ fab: 'sammys', slug: 'mosa-plus-f', name: 'MOSA+F', nameJa: 'モサプラスエフ', url: U('hybrid-jig-mosa-plus-f'), sizes: [{ weightG: 150, lengthMm: 185 }, { weightG: 230, lengthMm: 210 }],
    colors: nm(['グリーンゴールド', 'グリーンピンク', 'ピンクゴールド', 'パープルGドットファイヤー', 'WブルーGドット', 'アルミオオナゴ', 'ブラックゼブラ']),
    description: 'フォールに特化したハイブリッドジグ。\n北海道伝統漁具しゃくり棒からヒントを得て開発した『MOSA+F』は『猛者(モサ)』より寄りしゃくり棒の形状に近くフォールに特化したジグです。鉛(下部3割):アルミ(上部7割)シャクリを入れると飛ぶ距離は短く、フォールする距離が長いため、フォールに反応が良い時に抜群に効果を発揮します。',
    features: ['スペック：210mm/230g・185mm/150g', 'アルミ材を一部に使用のため、重さに±10g程度の製造上の幅あり', '強い衝撃で接合部にひびが入る場合あり'], galeria: [W + '2022/12/D0559E33-9ACC-4B51-86F7-D0F45E922D7F-scaled.jpeg', W + '2022/12/27A41A51-DBE3-43D8-A14F-973AD2C4108F-scaled.jpeg'] });
  await gravarModelo({ fab: 'sammys', slug: 'charenka', name: 'Charenka', nameJa: 'チャレンカ', url: U('metal-jig-charenka'), sizes: [{ weightG: 230 }], colors: [],
    description: '潮の流れが速い時や、その潮の影響を最小限に開発したオフショアルアーです。\nベイトが細身の時にもおすすめ。後方寄りの重心で狙った棚に素早く到達します。\n潮目の早いシーズンで投入したい1本として細長く後方寄りの重心で、早いジャークからスローまで幅広く対応します。',
    features: ['製品番号：CH230-001〜003', 'ジグ＞オフショア（メタル）'] });
  await gravarModelo({ fab: 'sammys', slug: 'flow', name: 'Flow', nameJa: 'フロー', url: U('metal-jig-flow'), sizes: [{ weightG: 170 }, { weightG: 210 }], colors: [],
    description: '2000年頃を境に北海道では温暖化の影響で釣れなかった魚が釣れるようになる環境の下、そのうちの一つのブリ・青物をターゲットにしたルアーです。当初前方バランスで開発しましたが少々マニアック過ぎた為再考し、センターバランスへ変更したのが現在の形です。\n頭が平たく、左右非対称のほぼセンターバランスで、全方向にアピールするルアーです。引き重りが少ないので扱い易く長時間振り続けられ、ワンピッチやロングジャークなどあらゆるアクションに対応するオールマイティなオフショアジグです。',
    features: ['製品番号：FL170-001〜011／FL210-001〜011', 'ジグ＞オフショア（メタル）'] });
  await gravarModelo({ fab: 'sammys', slug: 'deep-stream', name: 'Deep Stream', nameJa: 'ディープストリーム', url: U('metal-jig-deep-stream'), sizes: [{ weightG: 40 }], colors: [],
    description: 'Sammys誕生のきっかけとなったSurf-trip 40g以前に誕生していたルアー。やわらかい鉛でプロトを製作、形を整えながら実釣を繰り返し、スプーンのような理想のS字カーブにたどり着きました。サミーズ誕生から10周年、2013年にリメイク登場。\n向かい風、横風関係なく飛距離とアピール力はSammys No.1ルアー。横風の時も浮き上がりづらく、かつレンジキープしやすいので強風時でも釣りになります。',
    features: ['製品番号：DS40-001〜007', '意匠登録番号 1513695号', 'ジグ＞ショア（メタル）'] });
  await gravarModelo({ fab: 'sammys', slug: 'phat', name: 'Phat', nameJa: 'ファット', url: U('metal-jig-phat'), sizes: [{ weightG: 35 }],
    colors: nm(['赤金', 'グリーンゴールド', 'グリーンシルバー', 'サクラライム', 'フルブラック', 'ピンクシルバー', 'ピンクピンク', 'ピンクパール']),
    description: 'Sammysメンバーで海サクラマス向きのルアーをみんなで作ろうと開発したルアー。PHAT=格好いい、いかした、粋な…の意味から。プレリリース2018年、正式発売2019年。\n形状：左右対称、センターよりの後方重心。断面がV型でアイから重心を下げることにより低重心で水中姿勢が安定。\n操作：ただ巻きでウオブリングアクション、ジグミノー的な使い方が可能です。',
    features: ['JAN：赤金 4571410331139／グリーンゴールド 4571410331313／グリーンシルバー 4571410331344／サクラライム 4571410331306／フルブラック 4571410331290／ピンクシルバー 4571410331146／ピンクピンク 4571410331320／ピンクパール 4571410331337', 'ジグ＞ショア（メタル）'], galeria: [W + '2019/05/IMG_92331-1.jpg', W + '2016/05/IMG_9224.jpg'] });
}

// ───────── SAURUS (Yahoo Shopping) ─────────
gravarFabricante({ id: 'saurus', name: 'SAURUS', nameJa: 'サウルス', website: 'https://www.saurus50.jp/' });
{
  const item = n => JSON.parse(html(n).match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)[1]).props.pageProps.item;
  const Y = id => `https://item-shopping.c.yimg.jp/i/n/${id}`;
  const a = item('sa-00002'), b = item('sa-00003'), c = item('sa-00004');
  const sizes = [[a, 10], [b, 20], [c, 30]].map(([it, w]) => ({ weightG: w, priceJpy: it.taxExcludedApplicablePrice }));
  const cores = a.stockTableOneAxis.firstOption.choiceList.map((x, i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: x.choiceName, image: Y(x.individualItemImage.id), weightsG: [10, 20, 30] }));
  const descr = a.information.replace(/<br\s*\/?>/g, '\n').replace(/　+/g, ' ').trim();
  await gravarModelo({ fab: 'saurus', slug: 'micro-hirajigura-long', name: 'Micro Hirajigura Long', nameJa: 'マイクロ・ヒラジグラ ロング', url: 'https://store.shopping.yahoo.co.jp/saurus-direct-shop/sa00002.html',
    urls: ['https://store.shopping.yahoo.co.jp/saurus-direct-shop/sa00003.html', 'https://store.shopping.yahoo.co.jp/saurus-direct-shop/sa00004.html'], sizes, colors: cores,
    description: `${a.catchCopy}\n${descr}`, features: ['10g・20g・30gの3サイズ／5カラー', '価格は税抜（Yahoo!ショッピング SAURUS Direct Shop）'],
    galeria: a.images.itemImageList.filter(x => !x.firstOptionChoiceName).map(x => Y(x.id)) });
}
