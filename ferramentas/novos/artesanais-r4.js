// Rodada 4 de artesanais/regionais japoneses: só os sites que responderam e que têm foto própria.
// FULL HOUSE, BLUE YARD (Kaikō Gyogu), Atoll, Garage Nagi e ING co. (MIKAZUKI).
import fs from 'node:fs';
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';
const ajusta = (fab, slug, fn) => { const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };

// ---------- FULL HOUSE ----------
gravarFabricante({ id: 'full-house', name: 'FULL HOUSE', nameJa: 'フルハウス', website: 'https://fullhouse-lure.com/',
  summary: 'Marca independente de iscas de Sapporo (Hokkaido), criada por Masayuki Tajima. A produção integralmente artesanal não está comprovada nas páginas.', history: '' });
const FH = 'https://fullhouse-lure.com/';
await gravarModelo({ fab: 'full-house', slug: 'maxima', name: 'Maxima', nameJa: 'マキシマ', url: FH + 'product1.html',
  sizes: [{ weightG: 33, lengthMm: 95 }, { weightG: 38, lengthMm: 95 }], colors: [], galeria: [FH + 'images/product1.jpg'],
  description: '全長95mm 自重33g/38g。低重心、センターバランス、ワイドヘッドによりスローなただ巻でもよく泳ぎます。テンションフォール時には回転しながらスライドアクションを誘発し魚を魅了します。ストップ＆ゴー、リフト＆フォール、ジャークなど魚種によってアクションを変えられるマルチアクションジグです。', features: [] });
ajusta('full-house', 'maxima', j => { j.description.pt = 'Jig de corpo largo, centro de gravidade baixo e balanceado no meio, que nada bem até em recolhimento lento. Em queda com a linha tensa gira e desliza. Multiação (para e anda, levanta e deixa cair, jerk). Pesos 33 e 38 g, comprimento 95 mm. A foto mostra a linha de cores.'; });
await gravarModelo({ fab: 'full-house', slug: 'maxima-zangi', name: 'Maxima Zangi', nameJa: 'マキシマ斬戯', url: FH + 'product4.html',
  sizes: [{ weightG: 35, lengthMm: 75 }], colors: [], galeria: [FH + 'images/product4.jpg'],
  description: '一年半以上のテスト期間を経てついに発売。マキシマ斬戯は、75mm 35gのボディーから生みだすハイピッチタイトウォブンロールアクションを得意とします。海が荒れている時や、波が高い状況下などで特に力を発揮します。', features: [] });
ajusta('full-house', 'maxima-zangi', j => { j.description.pt = 'Versão de ação mais rápida do Maxima: 75 mm e 35 g, com balanço apertado em alta frequência. Indicado para mar agitado e ondas altas. A foto mostra a linha de cores.'; });

// ---------- BLUE YARD / Kaikō Gyogu ----------
gravarFabricante({ id: 'kaiko-gyogu', name: 'BLUE YARD', nameJa: '海幸漁具', website: 'https://kaiko-inc.com/', headquarters: 'Nakatsu, Oita',
  summary: 'Empresa de artigos de pesca e de pesca profissional de Nakatsu (Oita). A marca de iscas BLUE YARD pertence à empresa Kaikō Gyogu (海幸漁具; linha NONKEY, TANKEY, MASKEY e outras).', history: '' });
const KU = 'https://kaiko-inc.com/lure/junbi3/', KW = 'https://kaiko-inc.com/wp-content/uploads/';
const kcores = [['pink', 'ピンク', 'Pink (silver base)', null, [477321, 477420, 477529, 477628, 477727, 477826]], ['bluepink', 'ブルピン', 'Blue Pink (silver base)', 'DSC_0340', [477925, 478021, 478120, 478229, 478328, 478427]],
  ['iwashi', 'イワシ', 'Sardine (silver base)', 'DSC_0341', [478526, 478625, 478724, 478823, 478922, 479028]], ['akakin', 'アカキン', 'Red Gold (gold base)', 'DSC_0342', [479127, 479226, 479325, 479424, 479523, 479622]],
  ['midokin', 'ミドキン', 'Green Gold (gold base)', 'DSC_0343', [479721, 479820, 479929, 480024, 480123, 480222]], ['silver', 'シルバー', 'Silver (silver base)', 'DSC_0344', [480321, 480420, 480529, 480628, 480727, 480826]],
  ['silverglow', 'シルバーグロー', 'Silver Glow (silver base)', 'DSC_0345', [480925, 481021, 481120, 481229, 481328, 481427]], ['goldglow', 'ゴールドグロー', 'Gold Glow (gold base)', 'DSC_0346', [481526, 481625, 481724, 481823, 481922, 482028]],
  ['redglow', 'レッドグロー', 'Red Glow (red base)', 'DSC_0347', [482127, 482226, 482325, 482424, 482523, 482622]]];
const kp = [20, 30, 40, 50, 60, 80];
await gravarModelo({ fab: 'kaiko-gyogu', slug: 'nonkey-light', name: 'NONKEY =Light=', nameJa: 'NONKEY =Light=', url: KU,
  sizes: kp.map(w => ({ weightG: w })), galeria: [KW + 'DSC_0312.jpg'],
  colors: kcores.map(([code, ja, name, img]) => ({ code, nameJa: ja, name, weightsG: kp, image: img ? KW + img + '.jpg' : null, fonte: KU })),
  description: 'オフショアで活躍しているNONKEYをサイズダウンし、キャスティングやライトジギング用としてフィードバック！ヒラヒラとフラッシングしながら、ゆっくりフォールし魚にアピールします。中層の青物、回遊魚に威力を発揮。真鯛の実績多く、もちろん根魚にも効果あり。水深の浅いライトジギングに最適です！ 60g・80gも加わり、ツインアシストフック（フラッシャー付）になりました。', features: [] });
ajusta('kaiko-gyogu', 'nonkey-light', j => {
  j.description.pt = 'Versão leve do NONKEY de barco, para arremesso e light jigging. Cai devagar piscando, bom para peixes de meia-água. Pesos 20, 30, 40, 50, 60 e 80 g, com assist hook duplo com flasher (também há sem assist). A cor Pink não tem foto na página; o 80 g tem a mesma família.';
  for (const c of j.colors) { const k = kcores.find(x => x[1] === c.nameJa); c.jan = []; c.sourceNote = 'Códigos de produto por peso (20/30/40/50/60/80 g): ' + k[4].join(', '); }
});

// ---------- Atoll ----------
gravarFabricante({ id: 'atoll', name: 'Atoll', nameJa: 'アトール', website: 'https://www.atoll.ne.jp/',
  summary: 'Marca japonesa independente (Atoll Inc.) de iscas de madeira, minnows, vibrações e metal jigs. Aqui estão só os metal jigs da página oficial.', history: '' });
const AT = 'https://www.atoll.ne.jp/', AI = AT + 'images/';
await gravarModelo({ fab: 'atoll', slug: 'gj-talassa', name: 'GJ TALASSA', nameJa: 'GJ タラッサ', url: AT + 'gjtalassa/',
  sizes: [{ weightG: 30, lengthMm: 65 }], colors: [], galeria: [AI + 'gjtalassa-img01.png'],
  description: 'バーティカルの最適なスペックを供す。ストラクチャー直近を叩ける“ブレない”フォール。良型やスレた魚にも口を使わせる高速イレギュラーフォール。ディープエリアの岸ジギやボートジギングに最適。ウエイト：30g サイズ：65mm', features: [] });
ajusta('atoll', 'gj-talassa', j => { j.description.pt = 'Jig vertical de 30 g e 65 mm. Cai reto, junto de estruturas, e faz queda rápida e irregular que atrai peixes arredios. Indicado para jigging de píer e de barco em águas fundas. A página mostra uma foto (cor azul); as demais cores não estão listadas.'; });
const cK = [['1', 'チェリーブロッサム', 'Cherry Blossom'], ['3', 'ブルピン', 'Blue Pink'], ['6', '蒼蒼（そうそう）', 'Sou Sou (Deep Blue)'], ['7', 'アカキン', 'Red Gold'], ['8', 'シルバー', 'Silver'], ['9', 'ブルーシェイク/グロー', 'Blue Shake / Glow']];
await gravarModelo({ fab: 'atoll', slug: 'konoha', name: 'Konoha', nameJa: 'コノハ', url: AT + 'konoha35/',
  sizes: [{ weightG: 15 }, { weightG: 35 }], galeria: [AI + 'konoha35-img01.png'],
  colors: cK.map(([code, ja, name]) => ({ code, nameJa: ja, name, weightsG: [15, 35], image: null, fonte: AT + 'konoha35/' })),
  description: 'konoha15・35 メタルジグ。konoha A 35: 岸壁ジギングでの逆付け、イレギュラーなフォールアクション、低活性時のデッドスローでの巻き上げで威力を発揮。スプーンの様なアクションを具体化。konoha B 15 / B 35: スプーンの様なアクションでただ巻きで喰わせます。フォールスピードが遅いので食わせる間を演出できます。【No.9 ブルーシェイク/グロー】のみ、グロータイプです。', features: [] });
ajusta('atoll', 'konoha', j => {
  j.versions = [{ id: 'a35', name: 'Konoha A 35', nameJa: null, isNew: false, image: j.images.main, sourceImage: AI + 'konoha35-img01.png', url: AT + 'konoha35/', sizes: [{ weightG: 35, lengthMm: null, widthMm: null, priceJpy: null }], colors: [] },
    { id: 'b', name: 'Konoha B 15 / 35', nameJa: null, isNew: false, image: j.images.main, sourceImage: AI + 'konoha35-img01.png', url: AT + 'konoha35/', sizes: [15, 35].map(w => ({ weightG: w, lengthMm: null, widthMm: null, priceJpy: null })), colors: j.colors.map(c => ({ ...c })) }];
  j.description.pt = 'Metal jig de ação "folha": cai balançando e desliza, e no recolhimento imita uma colher. Konoha A 35 g (forma para jigging de paredão, usado com a ponta invertida, indicado para peixes com pouca atividade) e Konoha B 15 g e 35 g (queda lenta, que dá tempo à mordida). A página não diz a qual versão cada cor pertence e traz uma única foto; as cores listadas valem para o Konoha B.';
});
await gravarModelo({ fab: 'atoll', slug: 'konoha-62', name: 'Konoha 62', nameJa: 'コノハ62', url: AT + 'konoha62/',
  sizes: [{ weightG: 62, lengthMm: 82 }], galeria: [AI + 'konoha62-img01.png'],
  colors: [['1', 'チェリーブロッサム', 'Cherry Blossom'], ['2', 'チェリーボンボン', 'Cherry Bonbon'], ['3', 'ブルピン', 'Blue Pink'], ['4', '茶葉', 'Cha-ba (Tea Leaf)'], ['5', 'ピンクチャート/グロー', 'Pink Chart / Glow']].map(([code, ja, name]) => ({ code, nameJa: ja, name, weightsG: [62], image: null, fonte: AT + 'konoha62/' })),
  description: 'ヒラヒラ舞い散る木の葉のイレギュラーアクションを水中で具体化。自然な喰わせの間を演出します。巻き上げの抵抗値は少なく、スプーンのようなアクション。上下逆付けしフォールスピードを上げて使えば1本2役。ウエイト：62g サイズ：82mm 乗り合い船用: 目玉ブルーアイ／チャータ船用。', features: [] });
ajusta('atoll', 'konoha-62', j => { j.description.pt = 'Konoha de 62 g e 82 mm para barco. Queda balançando como folha, resistência baixa no recolhimento, e pode ser usado invertido para cair mais rápido. A página dá 5 cores em duas versões (barco de linha regular, com olho Blue Eye, e barco fretado) e uma foto (cor rosa).'; });
await gravarModelo({ fab: 'atoll', slug: 'spumante', name: 'Spumante', nameJa: 'スプマンテ', url: AT + 'spumante/',
  sizes: [{ weightG: 45 }], colors: [], galeria: [AI + 'spumante-img01.png'],
  description: '新サイズ45ｇが追加により更なる飛距離アップ。キャスト時はバズの羽がロックされることにより圧倒的な飛距離。バズの泡とサウンドでカツオナブラを攻略。ターゲットはカツオ、青物他。イレギュラーダートで口を使わす。安定した姿勢で飛行、良く飛ぶ。', features: [] });
ajusta('atoll', 'spumante', j => { j.description.pt = 'Metal jig com hélice de buzz na frente (híbrido). A hélice trava no arremesso, dando grande alcance, e gira na recolhida produzindo bolhas e som. Alvo: bonito, peixes de cardume. Cadastrado o peso de 45 g, que a página diz ser a nova adição; outros pesos não estão confirmados.'; });

// ---------- Garage Nagi ----------
gravarFabricante({ id: 'garage-nagi', name: 'GARAGE NAGI', nameJa: 'ガレージナギ', website: 'https://garagenagi.com/',
  summary: 'Marca japonesa de metal jigs e varas. O SHOW é o 4º jig da marca; DREPPER, KENTZ e GENI também existem, mas seus pesos ainda não foram conferidos.', history: '' });
const GN = 'https://garagenagi.com/', gnc = [['01', 'シルバー', 'Silver'], ['02', 'ピンクヘッド', 'Pink Head'], ['03', 'タイガー', 'Tiger'], ['04', 'ミドキン', 'Green Gold'], ['05', 'ゼブラグロー', 'Zebra Glow'], ['06', 'パープルFBグロー', 'Purple FB Glow'], ['07', 'オールグローFB', 'All Glow FB']];
const gnp = [[150, 2100], [200, 2300], [250, 2500], [300, 2800], [400, 3200], [600, 3800]];
await gravarModelo({ fab: 'garage-nagi', slug: 'show', name: 'SHOW', nameJa: 'ショー', url: GN + 'show.htm',
  sizes: gnp.map(([w, p]) => ({ weightG: w, priceJpy: p })),
  colors: gnc.map(([code, ja, name], i) => ({ code, nameJa: ja, name, weightsG: gnp.map(x => x[0]), image: GN + `file/0012/${i === 6 ? '20220620j1c7' : '20201203j1c' + (i + 1)}_l.jpg`, fonte: GN + 'show.htm' })),
  description: 'ガレージナギのメタルジグ第4弾。「ナチュラルなアクションで食わせのショートジグ」。「テーマは静」小さなシルエットとナチュラルなアクションでバイトを誘います。ショートピッチジャークからのピッチングフォールで活性の低い魚に口を使ってもらいます。', features: [] });
ajusta('garage-nagi', 'show', j => { j.description.pt = 'Primeiro jig curto da marca: silhueta pequena e ação natural, para peixes pouco ativos. Pesos 150 a 400 g e 600 g; o 500 g está previsto para dezembro de 2026 e não foi cadastrado. Preços sem imposto; cores glow custam ¥100 a mais.'; });

// ---------- ING co. (MIKAZUKI) ----------
gravarFabricante({ id: 'ing-co', name: 'ING co.', nameJa: 'ING co.', website: 'https://www.ing-co-ilight.com/',
  summary: 'Empresa japonesa que lança a série "Yumi Metal" (弓メタル): a MIKAZUKI combina características de metal jig, yumi-kaku, spoon e jig head.', history: '' });
const ids = fs.readFileSync(new URL('../brutos/ing-mikazuki-imagens.txt', import.meta.url), 'utf8').split('\n');
const W = i => `https://static.wixstatic.com/media/${ids[i]}`;
const html = fs.readFileSync(new URL('../brutos/ing-yumimetal.html', import.meta.url), 'utf8');
const t = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|[\u00a0\u200b]/g, ' ').replace(/\s+/g, ' ');
const lin = [...t.matchAll(/MIKAZUKI ([SW])型 (\d+)g #(\d+) (\S+)\s+(\d{13})/g)].map(m => ({ tipo: m[1], w: +m[2], n: m[3], ja: m[4], jan: m[5] }));
if (lin.length !== 36) throw new Error('esperava 36 linhas MIKAZUKI: ' + lin.length);
const NOME = { 'チャート': 'Chartreuse', 'イワシ': 'Sardine', '赤金': 'Red Gold', 'キャンディ': 'Candy', 'ブルピン': 'Blue Pink', '金アジ': 'Gold Horse Mackerel' };
await gravarModelo({ fab: 'ing-co', slug: 'mikazuki', name: 'MIKAZUKI', nameJa: '弓メタル MIKAZUKI', url: 'https://www.ing-co-ilight.com/yumimetal',
  sizes: [20, 30, 40].map(w => ({ weightG: w })), galeria: [W(9), W(4)],
  colors: [...new Set(lin.map(l => l.n))].map(n => { const l = lin.find(x => x.n === n); return { code: n, nameJa: l.ja, name: NOME[l.ja] || l.ja, weightsG: [20, 30, 40], image: null, fonte: 'https://www.ing-co-ilight.com/yumimetal' }; }),
  description: '新ルアー "弓メタル" シリーズ【MIKAZUKI】。流体力学によって計算された形状により、安定した『ウォブリング＆ローリング』効果。ホログラムによる『フラッシング』と『波動』。S/W型による動きや沈下速度の違い。メタルジグ・弓角・スプーン・ジグヘッドの良い点を1つに。S型 (20g/30g/40g)・W型 (20g/30g/40g)。', features: [] });
ajusta('ing-co', 'mikazuki', j => {
  for (const c of j.colors) c.jan = lin.filter(l => l.n === c.code).map(l => String(l.jan));
  const tipos = { S: ['s', 'S型 (sharp)', 'Mais estreito, afunda mais rápido; indicado para chegar fundo ou em corrente forte.'], W: ['w', 'W型 (wide)', 'Corpo largo, afunda mais devagar; verso em cor luminosa (glow).'] };
  j.versions = Object.entries(tipos).map(([k, [id, nome]]) => ({ id, name: nome, nameJa: null, isNew: false, image: null, sourceImage: null, url: 'https://www.ing-co-ilight.com/yumimetal',
    sizes: [20, 30, 40].map(w => ({ weightG: w, lengthMm: null, widthMm: null, priceJpy: null })),
    colors: j.colors.map(c => ({ ...c, jan: lin.filter(l => l.tipo === k && l.n === c.code).map(l => `${l.w} g: ${l.jan}`) })) }));
  j.description.pt = 'Híbrido de metal jig, yumi-kaku, colher e jig head, com forma que gira e balança estável e com holograma. Dois corpos: S (estreito, afunda mais rápido) e W (largo, afunda mais devagar, verso luminoso), cada um em 20, 30 e 40 g e 6 cores (cada combinação tem seu código JAN). As fotos do site são o quadro de cores e esquemas, não fotos por peso. Categoria híbrida: revisar se deve ficar como metal jig.';
});
