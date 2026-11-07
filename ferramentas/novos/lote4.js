// 4º lote de fabricantes: deps, DreemUp, DRESS, FIELD HUNTER, FISHERMAN, Fujiwara, FunTool e GEECRACK.
// Páginas salvas em NOVOS_RAW (nomes: deps-bladejig, dreem-*, dress, fh-*, fisher-andaman-r.html, fuji-*, fun-*, gee*).
// Uso: NOVOS_RAW=<pasta> node ferramentas/novos/lote4.js
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { texto } from './texto.js';
const RAW = process.env.NOVOS_RAW;
const linhas = arq => texto(fs.readFileSync(path.join(RAW, arq), 'utf8'), { img: true }).normalize('NFKC').split('\n').map(s => s.trim()).filter(Boolean);
const cores = (lista, extra = {}) => lista.map(([code, nameJa, name, image, weightsG]) => ({ code, nameJa, name: name || nameJa, image, ...(weightsG ? { weightsG } : {}), ...extra }));

// ───────── deps ─────────
gravarFabricante({ id: 'deps', name: 'deps', nameJa: 'デプス', website: 'https://www.depsweb.co.jp/' });
{
  const p = JSON.parse(fs.readFileSync(path.join(RAW, 'deps-bladejig.json'), 'utf8')).product;
  const img = id => p.images.find(i => i.id === id).src;
  const cor = (ja, en) => { const v = p.variants.find(x => x.title.endsWith(ja)); return [ja, en, img(v.image_id)]; };
  await gravarModelo({ fab: 'deps', slug: 'b-custom-head-blade-jig', name: 'B Custom Head Blade Jig', nameJa: 'Bカスタムヘッド・ブレードジグ',
    url: 'https://webshop.depsweb.co.jp/products/bcustomhead-bladejig',
    sizes: [{ weightG: 30, priceJpy: 1210 }, { weightG: 40, priceJpy: 1210 }, { weightG: 50, priceJpy: 1320 }, { weightG: 60, priceJpy: 1320 }],
    colors: cores([cor('オレンジゴールド', 'Orange Gold'), cor('グリーンゴールド', 'Green Gold'), cor('パープルシルバー', 'Purple Silver'), cor('ピンクシルバー', 'Pink Silver'), cor('ブルーシルバー', 'Blue Silver'), cor('ホワイトシルバー', 'White Silver')].map((c, i) => [String(i + 1), ...c])),
    description: '速さを支配する、ブレードジグ。\nデプスを代表するスピナーベイト"Bカスタム"譲りの低重心ヘッドが、超高速リトリーブでも軌道を乱さない高い直進安定性を実現した『Bカスタムヘッド』。高速域で起こりやすい浮き上がりや姿勢の乱れを抑え、狙ったレンジを安定してトレースすることで、広範囲に回遊するサワラへ効率よくアプローチ。サワラや青物ゲームにおいて求められる"速さ"と"安定性"を高次元で両立しています。\nまたコンパクトなヘッドが適度な水押しを発生させることで心地良い引き感を生み出し、潮流の変化や流れのヨレなど刻々と変化するフィールドの状況を感じ取らせてくれます。\nヘッドのフラット面が生み出す明滅効果、ブレードによる強烈なフラッシングとの相乗効果により、遠く離れたターゲットに存在を強くアピールしバイトを誘発します。',
    features: ['ブレード：超高速リトリーブ時もスイベル接続で軽快に立ち上がる #2コロラドブレード', 'フック：高強度の太軸シングルフック（60g・50g：#3/0、40g・30g：#1/0）', 'ヘッド：Bカスタム譲りの低重心ヘッド（フラット面の明滅効果）'],
    galeria: [img(45041390223518)] });
}

// ───────── DreemUp ─────────
gravarFabricante({ id: 'dreem-up', name: 'DreemUp', nameJa: 'ドリームアップ', website: 'https://dreem-up.com/' });
{
  const U = 'https://dreem-up.com/wp-content/uploads/2021/06/';
  // lê "[IMG ...cNN.jpg] nome" da página e devolve [{arq, nome, nota}]
  const chart = (arq, prefixo) => {
    const L = linhas(arq); const out = [];
    L.forEach((l, i) => { const m = l.match(new RegExp(`^\\[IMG (\\S*/${prefixo}\\d*(?:_c)?\\d+\\.jpg)\\]$`)); if (m && L[i + 1] && !L[i + 1].startsWith('[IMG')) out.push({ url: m[1], nome: L[i + 1], nota: /のみ/.test(L[i + 2] || '') ? L[i + 2] : '' }); });
    return out;
  };
  const desc = (arq, topo) => { const L = linhas(arq); const i = L.findIndex(l => l.includes(topo)); const r = []; for (const l of L.slice(i + 1)) { if (/^●サイズ比較|^\[IMG|^Color Chart/.test(l)) break; r.push(l); } return r.join('\n'); };
  const url = s => `https://dreem-up.com/item/${s}/`;
  // Fenlly: duas cartelas (43 mm/8 g e 60 mm/14 g)
  const f43 = chart('dreem-fenlly', 'fen43_c'), f60 = chart('dreem-fenlly', 'fen60_c');
  await gravarModelo({ fab: 'dreem-up', slug: 'fenlly', name: 'Fenlly', nameJa: 'フェンリー', url: url('fenlly'),
    sizes: [{ weightG: 8, lengthMm: 43 }, { weightG: 14, lengthMm: 60 }],
    colors: [...f43.map((c, i) => ({ code: `43-${String(i + 1).padStart(2, '0')}`, nameJa: c.nome, image: c.url, weightsG: [8] })), ...f60.map((c, i) => ({ code: `60-${String(i + 1).padStart(2, '0')}`, nameJa: c.nome, image: c.url, weightsG: [14] }))],
    description: desc('dreem-fenlly', 'fen_top.jpg'), galeria: [U + 'fen_top.jpg', U + 'fen_size.png'] });
  const k = chart('dreem-kodou', 'kodo_c');
  await gravarModelo({ fab: 'dreem-up', slug: 'kodou-vib', name: 'Kodou VIB', nameJa: '鼓動 VIB', url: url('kodou-vib'),
    sizes: [{ weightG: 7, lengthMm: 45 }], colors: k.map((c, i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: c.nome, image: c.url })),
    description: desc('dreem-kodou', 'kodo_top.jpg'), galeria: [U + 'kodo_top.jpg'] });
  const pd = chart('dreem-pd', 'pd_c');
  await gravarModelo({ fab: 'dreem-up', slug: 'petit-ducker', name: 'Petit Ducker', nameJa: 'プチダッカー', url: url('petit-ducker'),
    sizes: [7, 9, 13, 16].map(weightG => ({ weightG })), colors: pd.map((c, i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: c.nome, image: c.url, weightsG: c.nota ? [13, 16] : [7, 9, 13, 16] })),
    description: desc('dreem-pd', 'pd_top.jpg'), galeria: [U + 'pd_top.jpg', U + 'pd_size.png'] });
  const ps = chart('dreem-pds', 'pds');
  await gravarModelo({ fab: 'dreem-up', slug: 'petit-ducker-slim', name: 'Petit Ducker Slim', nameJa: 'プチダッカー スリム', url: url('petit-ducker-slim'),
    sizes: [{ weightG: 25 }, { weightG: 35 }], colors: ps.map((c, i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: c.nome, image: c.url })),
    description: desc('dreem-pds', 'pds_top.jpg'), galeria: [U + 'pds_top.jpg'] });
}

// ───────── DRESS ─────────
gravarFabricante({ id: 'dress', name: 'DRESS', nameJa: 'ドレス', website: 'https://f-dress.jp/' });
{
  const p = JSON.parse(fs.readFileSync(path.join(RAW, 'dress.json'), 'utf8')).product;
  await gravarModelo({ fab: 'dress', slug: 'hatsune-miku-metal-jig', name: 'Hatsune Miku Metal Jig 30g+40g Set (R-Sardine)', nameJa: '初音ミク×DRESS 初音ミクのメタルジグ 30g+40gセット（Rサーディンコラボモデル）',
    url: 'https://f-dress.jp/products/4570189749565', sizes: [{ weightG: 30, priceJpy: 2420 }, { weightG: 40, priceJpy: 2420 }],
    colors: [],
    description: p.body_html.replace(/<br\s*\/?>|<\/p>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\n{2,}/g, '\n').trim().replace(/\nhttps:\/\/zeake\.jp\S*/, '').replace(/元の製品はコチラ\s*/, ''),
    features: ['フック 30g：フロント シングルフック S／リア トリプルフック #6', 'フック 40g：フロント シングルフック M／リア トリプルフック #4', '価格は30g+40gのセット', '製造協力：Zeake Inc.（元の製品：R-SARDINE）'],
    galeria: p.images.map(i => i.src), urls: ['https://zeake.jp/items/r-sardine/'] });
}

// ───────── FIELD HUNTER ─────────
gravarFabricante({ id: 'field-hunter', name: 'FIELD HUNTER', nameJa: 'フィールドハンター', website: 'https://field-hunter.jp/' });
{
  const fh = (arq, rx) => {
    const L = linhas(arq); const out = [];
    L.forEach((l, i) => { const m = l.match(/^\[IMG (https:\/\/i0\.wp\.com\/field-hunter\.jp\/\S+?)(?:\?\S*)?\]$/); const c = (L[i + 1] || '').match(/^(\d\d) (.+)$/); if (m && c) out.push({ code: c[1], nameJa: c[2], image: m[1].replace('i0.wp.com/', '') }); });
    return out;
  };
  const tam = precos => [[60, 18], [67, 28], [71, 35], [74, 40]].map(([lengthMm, weightG], i) => ({ lengthMm, weightG, priceJpy: precos[i] }));
  const ft = ['フックレス（リング S.#2：18g／S.#3：28g／S.#4：35g・40g）', '表記：G=ゴールド／S=シルバー／B=ベース', '価格は税抜'];
  await gravarModelo({ fab: 'field-hunter', slug: 'c-mission-kiwami', name: 'C.MISSION Kiwami', nameJa: 'C.MISSION 極', url: 'https://field-hunter.jp/c-mission-%E6%A5%B5/',
    sizes: tam([1500, 1600, 1700, 1800]), colors: fh('fh-kiwami'),
    description: '「C.MISSION・極(きわみ)」は、C.MISSIONが到達した、まさに「極み」の領域。\n非常に高度な技術と手間を要する両面シェルにより、360度どこから見ても圧倒的な存在感を放つ。\n両面から放たれる天然日本シェルの妖しい輝きは、海アメ、海サクラの警戒心を打ち砕き、まさに「Catch」へと導く使命を果たすでしょう。\n※11月・4月 年2回 受注生産限定商品（11月分：10月末受注〆切、4月分：3月末受注〆切）',
    features: ft });
  await gravarModelo({ fab: 'field-hunter', slug: 'c-mission-shell-2027', name: 'C.MISSION SHELL 2027 Limited (New Zealand shell)', nameJa: '2027限定 C.MISSION SHELL（ニュージー仕様）', url: 'https://field-hunter.jp/2027%E9%99%90%E5%AE%9A-c-mission-shell%E3%83%8B%E3%83%A5%E3%83%BC%E3%82%B8%E3%83%BC%E4%BB%95%E6%A7%98/',
    sizes: tam([1200, 1300, 1400, 1500]), colors: fh('fh-shell'),
    description: '2027年だけの特別仕様、高級ニュージーシェルを纏ったC.MISSION SHELL。\nハードコーティングが引き立てるグリーンとブルーで妖しく変化するフラッシングは、圧倒的なアピール力を誇ります。\nニュージーならではの煌めきが海アメ・海サクラの本能を強烈に刺激し、「Catch」へと導く使命を果たします。\n※2026年11月北海道先行発売',
    features: ft });
}

// ───────── FISHERMAN ─────────
gravarFabricante({ id: 'fisherman', name: 'FISHERMAN', nameJa: 'フィッシャーマン', website: 'https://www.fisherman.ne.jp/' });
{
  // cores: recortadas da imagem da tabela (2340×2408); centros e tamanho em frações da imagem exibida (1904×1959)
  const arq = path.join(RAW, 'fa-normal.png'); const esc = 2340 / 1904, dir = path.join(RAW, 'fa-recortes'); fs.mkdirSync(dir, { recursive: true });
  const X = [333, 952, 1570];
  const grade = [[0, 245, 'ノーマルうろこ', 'Normal scale'], [0, 470, 'ノーマルうろこ', 'Normal scale'], [0, 910, '波うろこ', 'Wave scale'], [0, 1135, '波うろこ', 'Wave scale']];
  const nomes = [['ピンク', 'Pink'], ['クリアレッド＆ゴールド', 'Clear Red & Gold'], ['ブルー', 'Blue'], ['ピンク＆グリーン', 'Pink & Green'], ['オレンジ＆ゴールド', 'Orange & Gold'], ['ベーシック', 'Basic']];
  const lista = []; let n = 0;
  const cel = async (cx, cy) => { const w = Math.round(640 * esc), h = Math.round(120 * esc); const left = Math.max(0, Math.round(cx * esc - w / 2)), top = Math.max(0, Math.round(cy * esc - h / 2));
    const f = path.join(dir, `c${++n}.png`); await sharp(arq).extract({ left, top, width: Math.min(w, 2340 - left), height: Math.min(h, 2408 - top) }).toFile(f); return f; };
  const base = { 'ノーマルうろこ': 'N', '波うろこ': 'W' };
  for (const [esc0, cy, ja, en] of grade) for (const [i, x] of X.entries()) { const [nj, ne] = nomes[(cy === 245 || cy === 910 ? 0 : 3) + i]; const k = lista.filter(c => c.code.startsWith(base[ja])).length + 1; lista.push({ code: `${base[ja]}${k}`, nameJa: `${ja} ${nj}`, name: `${en} ${ne}`, image: await cel(x, cy) }); }
  lista.push({ code: 'G1', nameJa: '蓄光 ピンク', name: 'Glow Pink', image: await cel(952, 1570) });
  const preco = [3200, 3400, 3900, 4500, 5200, 5800, 6200, 7000], peso = [150, 185, 210, 250, 310, 400, 600, 720], comp = [145, 175, 185, 190, 200, 205, 215, 220];
  await gravarModelo({ fab: 'fisherman', slug: 'andaman', name: 'Andaman', nameJa: 'アンダマン', url: 'https://www.fisherman.ne.jp/lure/andaman',
    sizes: peso.map((weightG, i) => ({ weightG, lengthMm: comp[i], priceJpy: preco[i] })), colors: lista,
    description: '海水抵抗が小さい大物用ジグ\nアンダマンジグの名称は、インド洋アンダマン諸島でテストしたことに由来しています。大物用として開発されたアンダマンジグの特徴は、海水の抵抗を極小した魚形状のシンプルなデザインです。アンダマンジグはワンピッチジギングで大きな威力を発揮します。アングラーのだれしもが使いこなせるワンピッチジギングは、ハイピッチからスローまで巻く速度をコントロールすることで大魚を誘えます。数々の実績に裏付けられているアンダマンジグです。アンダマン150g〜250gは、超扁平ボディーを採用し、サイドスライド系ジグとしても力を発揮します。\nアンダマン250g〜720gはカンパチ・イソマグロなど大物系ジグとして開発されました。水深200ｍを越えるスーパーディープゾーンへ素早く到達し、負担の少ない軽いリーディングとシャープな動きがカンパなどを魅了します。',
    features: ['価格は税抜', '上記のカラー以外にスペシャルカラーもあり（要問い合わせ）'], galeria: [path.join(RAW, 'fa-hero.png')] });
}

// ───────── Fujiwara ─────────
gravarFabricante({ id: 'fujiwara', name: 'Fujiwara', nameJa: 'フジワラ', website: 'https://fishing-fujiwara.com/' });
{
  const B = 'https://fishing-fujiwara.com/wp-content/uploads/';
  const intro = arq => { const L = linhas(arq); const i = L.indexOf('商品紹介'); if (i < 0) return ''; const r = []; for (const l of L.slice(i + 1)) { if (l === 'カテゴリ' || /^『Real Ovation』|^Real Ovation 特集/.test(l)) break; r.push(l); } return r.join('\n'); };
  const lista = (s, sep) => s.split(sep).map(x => x.trim()).filter(Boolean);
  const mk = (slug, name, nameJa, pesos, nomes, galeria, extra = {}) => gravarModelo({ fab: 'fujiwara', slug, name, nameJa, url: `https://fishing-fujiwara.com/product/${extra.pagina || slug}/`,
    sizes: pesos.map(weightG => ({ weightG })), colors: nomes.map((c, i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: c })), description: extra.desc || '', galeria, features: extra.features || [] });
  await mk('tarabow-sp', 'Tarabow SP', 'タラボーSP', [200, 250, 300], ['赤', '黒', 'シルバー'], [B + '2022/10/6e53dd395415c47db7c9803326baca60.jpg'], { features: ['対象魚：タラ', '釣り場：船'] });
  await mk('kamui-555', 'Kamui 555', 'カムイ555', [555], lista('アカG / ブルピンイワシ / アカキンY / クロキンY', '/'), [B + '2015/05/e46e49dcaf7db6867428024d9b22640b1.jpg', B + '2015/05/49f2c08e76131ac0703d9da9778df56c1.jpg'], { pagina: 'kamui555', features: ['対象魚：タラ・ブリ', '釣り場：船'] });
  await mk('gratz', 'Gratz', 'グラッツ', [130, 160], lista('グリーンピンク / レッドゴールド / ファンキーブルピン / オールシルバー / ブルピン', '/'), [B + '2015/05/gratz.jpg', B + '2015/05/gratz-lineup.jpg'], { desc: intro('fuji-gratz'), features: ['ブランド：Real Ovation'] });
  await mk('servant', 'Servant', 'サーバント', [17, 21, 25, 30, 35], lista('グリーンバック / ブラックバック / ピンクグロー / グリーンゴールド / ギンケヤマメ / ブルピン/ イワシ / ピンクバック / オオナゴ / アカキン / フェイクアカキン / グリーングリーン / カラス / ssyレッド', '/'),
    ['2015/05/servant.jpg', '2015/05/servant-move.jpg', '2015/05/servant-lineup1.jpg', '2015/05/4d1cf1c3a94c017f7e6d04d2023b6088.jpg'].map(x => B + x), { desc: intro('fuji-servant'), features: ['ブランド：Real Ovation'] });
  await mk('lyric', 'Lyric', 'リリック', [32, 42, 52], lista('イワシ / グリーンパック / オオナゴ / ゲンケヤマメ / ブラックバック / ブルピン / ピンクバック / ピンクグロー / アカキン / グリーンゴールド / アワビニウム / フェイクアカキン / グリーングリーン / カラス / ssyレッド', '/'),
    ['2015/05/lyric-side.jpg', '2015/05/lyric-move.jpg', '2015/05/lyric-lineup.jpg', '2015/05/abdbd748f899a3dd96c8694b49a7d986.jpg'].map(x => B + x), { desc: intro('fuji-lyric'), features: ['ブランド：Real Ovation'] });
}

// ───────── FunTool (Lure Philia) ─────────
gravarFabricante({ id: 'funtool', name: 'FunTool', nameJa: null, website: 'https://funtool.jp/' });
{
  const F = 'https://funtool.jp/wp-content/uploads/2020/06/';
  const desc = arq => { const L = linhas(arq); const i = L.findIndex(l => l.startsWith('カテゴリー:')); const j = L.findIndex(l => l.startsWith('JAN ')); return L.slice(i + 2, j).join('\n'); };
  const url = s => `https://funtool.jp/funtool/${s}/`;
  const T = { jig: 'lure-philia%e3%80%80%e3%82%b8%e3%82%b0%e3%83%9f%e3%83%8e%e3%83%bc', heavy: 'lure-philia-%e3%83%98%e3%83%93%e3%83%bc%e3%82%a6%e3%82%a7%e3%82%a4%e3%83%88%e3%83%9f%e3%83%8e%e3%83%bc', curve: 'lure-philia-%e3%82%ab%e3%83%bc%e3%83%96%e3%82%b8%e3%82%b0' };
  await gravarModelo({ fab: 'funtool', slug: 'lure-philia-jig-minnow', name: 'Lure Philia Jig Minnow', nameJa: 'ルアーフィリア ジグミノー', url: url(T.jig),
    sizes: [{ weightG: 30, lengthMm: 85, priceJpy: 649 }, { weightG: 40, lengthMm: 90, priceJpy: 704 }],
    colors: cores([['1', 'イワシ', null, F + '9578c40219a1813c3c9c6bec3602b6c5-scaled.jpg', [30, 40]], ['3', 'ブルピン', null, F + '05ab90e0100468b47e2ba529fa20cae1-scaled.jpg', [30, 40]], ['4', '赤金', null, F + 'fef8204742505bd60b12e68353efe450-scaled.jpg', [30, 40]],
      ['5', '緑金', null, F + 'b154300973103bb10de0fb12fbdb8612-scaled.jpg', [30, 40]], ['6', 'シルバー', null, F + 'ba9543338b216edc66c354f5c1de6c45-scaled.jpg', [40]], ['10', 'カタクチグローベリー', null, F + '5502a1f4c4522604d302f34693a1233f-scaled.jpg', [30, 40]]]),
    description: desc('fun-jigminnow'), features: ['アシストフック付き', '価格は税込'], galeria: [F + '8050b5c1b3d7d1d5327d37eec35652d8-scaled.jpg'] });
  await gravarModelo({ fab: 'funtool', slug: 'lure-philia-heavy-weight-minnow', name: 'Lure Philia Heavy Weight Minnow', nameJa: 'ルアーフィリア ヘビーウェイトミノー', url: url(T.heavy),
    sizes: [{ weightG: 28, lengthMm: 90, priceJpy: 768 }],
    colors: cores([['10', 'サゴシミラー', null, F + '1ae58b7730c5491c8955a93bcdd0a4cb.jpg'], ['11', 'トビウオ', null, F + 'd10b345feac6f0525b3fd4bb48bdb0fe.jpg']]),
    description: desc('fun-heavy'), features: ['タイプ：シンキング', '価格は税込', '大型青物にはルアーが破損する場合あり'],
    galeria: ['2ff26e66867e07c6530540cc0fddab8f-scaled.jpg', '78fa0018246b17008c309c9a4c36c79d-scaled.jpg', 'ba6d2a77bf5a9370f940979dd2c3713d-scaled.jpg', 'e30f379420e884427adf002ce5eccedf-scaled.jpg', '4562340728526.jpg'].map(x => F + x) });
  const W = { 1: [100, 140, 160], 2: [100, 140, 160], 3: [100, 140, 160], 10: [100, 140, 160], 4: [100, 160], 5: [100, 160], 6: [100, 160] };
  await gravarModelo({ fab: 'funtool', slug: 'lure-philia-curve-jig', name: 'Lure Philia Curve Jig', nameJa: 'ルアーフィリア カーブジグ', url: url(T.curve),
    sizes: [{ weightG: 100, lengthMm: 110, priceJpy: 979 }, { weightG: 140, lengthMm: 130, priceJpy: 1034 }, { weightG: 160, lengthMm: 140, priceJpy: 1078 }],
    colors: [['1', 'イワシ', '5085ce5a72d3222eb618a5e980a6eb8f'], ['2', 'ブリモドキ', 'd887c902b0a7c2952dfdcdce6b724053'], ['3', 'ブルピン', '537ce1d3b7aed6e02cb1a288717366c1'], ['4', '赤金', 'ea95ad31d2883c059a9e25a1526648d5'],
      ['5', 'グリーンゴールド'], ['6', 'シルバー'], ['10', 'カタクチグローベリー', '5856c7287a2cc4948650c84c244d7c54']].map(([code, nameJa, f]) => ({ code, nameJa, name: nameJa, image: f ? `${F}${f}-scaled.jpg` : null, weightsG: W[code] })),
    description: desc('fun-curve'), features: ['価格は税込'], galeria: [F + '678b4cdd9142a8b63b48a02a3129b9b2-scaled.jpg'] });
}

// ───────── GEECRACK ─────────
gravarFabricante({ id: 'geecrack', name: 'GEECRACK', nameJa: 'ジークラック', website: 'https://www.geecrack.com/' });
{
  const G = 'https://www.geecrack.com';
  const pagina = (arq, idCor) => { const L = linhas(arq); const out = []; L.forEach((l, i) => { const m = l.match(/^\[IMG (\/img_save\/product_ja\/variation\/\S+)\]$/); const c = (L[i + 1] || '').match(/^#(\d+) (.+)$/); if (m && c) out.push({ code: c[1], nameJa: c[2], image: G + m[1] }); }); return out; };
  const main = arq => { const L = linhas(arq); return G + L.find(l => /^\[IMG \/img_save\/product_ja\/\d+\/main\/\w+\.(jpg|png)\]$/.test(l)).match(/\[IMG (\S+)\]/)[1]; };
  const L1 = linhas('gee169'), L2 = linhas('gee156');
  await gravarModelo({ fab: 'geecrack', slug: 'ankh-jig', name: 'Ankh Jig', nameJa: 'アンクジグ', url: `${G}/saltwater/product/detail/?id=169`,
    sizes: [{ weightG: 30 }, { weightG: 40 }], colors: pagina('gee169'),
    description: '左右非対称ボディー！ひらひらアクションでフラッシングアピール！\nキャスティング用メタルジグボディーは左右非対称ボディー。重心はセンターやや後方に設定したことで安定した飛距離を確保。本体にフラット面に作ったことで面で光を放つため、ひらを打った時にフラッシングで魚にしっかりアピールしてくれます。\nタダ巻き、ジャーク、リフト&フォール等、あらゆるテクニックにしっかり応じてくれます',
    features: ['アシストフック：フッ素コーティング仕様 国産針', 'トリプルフック：#5（国産針）', '入り数：1個', '販売価格：¥803〜858（税込）'], galeria: [main('gee169')] });
  await gravarModelo({ fab: 'geecrack', slug: 'tiger-dragon', name: 'Tiger Dragon', nameJa: 'タイガードラゴン', url: `${G}/saltwater/product/detail/?id=156`,
    sizes: [{ weightG: 50 }, { weightG: 60 }, { weightG: 80 }, { weightG: 100 }], colors: pagina('gee156'),
    description: 'タチウオ用！テンヤルアー！\nしゃくって、しゃくってピタッと止める。そしてアタる！すなわち『シャクる+テンヤ=シャクテン』 シャクテン釣法。優しく誰にでも簡単に楽しく太刀魚ゲームが楽しめる釣り方です。\n素早いフォールでターゲットレンジまで急降下。そして、巻いて止めるたびに水平姿勢で確実にバイトチャンスを作り捕食が上手でない太刀魚もしっかりと掛ける事ができる。\nフックはトリプルフックとアシストのダブルフックも標準装備されており、パッケージから出してそのまま使用可能。',
    features: ['80g・100g：付属ワームL（全長約140mm×2本入り）／フック #1/0（トリプル）・#3/0（ダブル）［オーナー社製］', '50g・60g：付属ワームM（全長約110mm×2本入り）／フック #1（トリプル）・#2/0（ダブル）［オーナー社製］', '販売価格：¥1,210〜1,320（税込）', 'スペアワーム別売り 500円（税別）'], galeria: [main('gee156')] });
}
