// Japão, Kansai (pacote GPT de 2026-11-12), conferido nas páginas oficiais; pesos ≤ 60 g.
//   KAIYU (Kobe, Hyogo): tairabas montados Shanks Kaikyō-shiki (60 g) e Shanks II & Souther (45 e 60 g), com cores e fotos do site.
//   MAD PIRATES (Higashi-Osaka): H-KILLER (60 g, 133 mm) e KING FALL SHORT (60 g, 80 mm); fotos das cores da própria loja (mostram exemplares de 150/170 g).
// Fora: cabeças soltas de tairaba (KAIYU, ACTIVE, Brizm), ORCA e Brizm Dave (sem acesso), marcas fora de Kansai e demais pendentes.
// Rodar:  node ferramentas/novos/kansai-1.js   (pode ser repetido)
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, RAIZ, lerJson, gravarJson } from '../lib/comum.js';
const marca = (f, extra) => { gravarFabricante(f); const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a);
  Object.assign(d, { country: 'JP', countrySource: 'declarada', manufacturingCountry: null, logoSource: 'Site oficial da marca', ...extra, links: { website: f.website } }); gravarJson(a, d); };
const finalizar = (fab, slug, pt, grava = {}) => { const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); j.images.main = j.images.gallery[0]; j.images.gallery = j.images.gallery.slice(1); j.description = { ja: '', en: '', pt }; Object.assign(j, grava); gravarJson(a, j); };

// ---------- KAIYU ----------
marca({ id: 'kaiyu', name: 'KAIYU', nameJa: '海遊', country: 'JP', website: 'https://kai-yu.com/', founded: 2018, summary: 'Marca de tairaba (iscas para madai) da empresa 株式会社海遊, de Kobe (Hyogo), fundada em dezembro de 2018. A página da empresa não afirma onde os modelos são fabricados.', history: '' },
  { headquarters: 'Kobe, Hyogo', logo: '/images/manufacturers/kaiyu/logo.png', logoBg: 'light' });
const K = path.join(RAIZ, 'ferramentas/brutos/kansai/kaiyu') + '/';
await gravarModelo({ fab: 'kaiyu', slug: 'shanks-kaikyo-shiki', name: 'Shanks Kaikyō-shiki', nameJa: 'シャンクス 海峡式', url: 'https://kai-yu.com/product/shanks-kaikyou/', urls: [],
  sizes: [{ weightG: 60 }], colors: [['インパクトレッド/ISオレンジアワビ', 'Impact Red / IS Orange Abalone'], ['ベッコウ/シマシマレッドアワビ', 'Tortoiseshell / Striped Red Abalone'], ['インパクトオレンジ/ISシマシマオレンジアワビ', 'Impact Orange / IS Striped Orange Abalone']]
    .map(([ja, en], i) => ({ code: String(i + 1).padStart(2, '0'), name: en, nameJa: ja, weightsG: [60], image: K + `k1_c${i + 1}.png` })),
  galeria: [K + 'k1_top.jpg', K + 'k1_s1.jpg'], description: '', features: [] });
finalizar('kaiyu', 'shanks-kaikyo-shiki', 'Tairaba montado, pronto para usar assim que sai da embalagem (cabeça, neck tie/saia, anzóis e acessórios). Cabeça de formato novo para dominar a correnteza forte dos estreitos, com rebaixo atrás do furo do tubo para firmar o neck tie e unidade de contas para tirar a ação ideal do neck tie curly. Anzol Cultiva Jigger Light Madai (Owner) e o "Change Stopper" para trocar saias e neck ties. Cadastrado em 60 g; a linha tem também 80 e 100 g, não cadastrados. 3 cores com foto. A página não informa o comprimento.');
await gravarModelo({ fab: 'kaiyu', slug: 'shanks-2-souther', name: 'Shanks II & Souther (set)', nameJa: 'シャンクスII&サウザー（セット）', url: 'https://kai-yu.com/product/shanks2-thouther/', urls: [],
  sizes: [{ weightG: 45 }, { weightG: 60 }], colors: [['インパクトレッド/IS オレンジ ドット', 'Impact Red / IS Orange Dot'], ['インパクトレッド/IS オレンジ KAIYU ゼブラ', 'Impact Red / IS Orange KAIYU Zebra'], ['ベッコウ/IS オレンジドット', 'Tortoiseshell / IS Orange Dot'], ['ベッコウ/IS オレンジ KAIYU ゼブラ', 'Tortoiseshell / IS Orange KAIYU Zebra']]
    .map(([ja, en], i) => ({ code: String(i + 1).padStart(2, '0'), name: en, nameJa: ja, weightsG: [45, 60], image: K + `k2_c${i + 1}.png` })),
  galeria: [K + 'k2_main.jpg', K + 'k2_s1.jpg'], description: '', features: [] });
finalizar('kaiyu', 'shanks-2-souther', 'Conjunto montado de cabeça de chumbo Shanks II com o neck tie "Souther": peso gravado em relevo que não apaga, tubo duro que não se desgasta com a linha e furo traseiro com trava que prende a unidade. A unidade tem tamanho de anzol e distância de haste pensados, e a posição de montagem muda a ação. Novo (publicado em 24/08/2026). Cadastrado em 45 e 60 g; a linha tem também 80 e 100 g, não cadastrados. 4 cores com foto. A página não informa o comprimento.');

// ---------- MAD PIRATES ----------
marca({ id: 'mad-pirates', name: 'MAD PIRATES', country: 'JP', website: 'https://mad-pirates.com/', summary: 'Marca de jigs de ferro e aço inox, com loja oficial operada pela Three Piece International Co., Ltd., de Higashi-Osaka (Osaka). O local de fabricação não é informado e o "feito no Japão" não está confirmado.', history: '' },
  { headquarters: 'Higashi-Osaka, Osaka', logo: '/images/manufacturers/mad-pirates/logo.png', logoBg: 'light' });
const M = path.join(RAIZ, 'ferramentas/brutos/kansai/mad-pirates') + '/';
const CORES = [['シルバー', 'Silver'], ['ミドキン', 'Midokin'], ['アカキン', 'Akakin'], ['ブルピン', 'Blue Pink']];
await gravarModelo({ fab: 'mad-pirates', slug: 'h-killer', name: 'H-KILLER', nameJa: 'エイチキラー', url: 'https://mad-pirates.com/?pid=165015925', urls: [],
  sizes: [{ weightG: 60, lengthMm: 133 }], colors: CORES.map(([ja, en], i) => ({ code: String(i + 1).padStart(2, '0'), name: en, nameJa: ja, weightsG: [60], image: M + `165015925_o${i + 3}.jpg` })),
  galeria: [M + '165015925.jpg', M + '165015925_o2.jpg'], description: '', features: [] });
finalizar('mad-pirates', 'h-killer', 'Jig longo de ferro e aço inox em tamanho pequeno para shore e SLJ (super light jigging), pensado para peixes azuis (o "H" é de hiramasa) e também para peixes de fundo. O corpo longo e fino quase não sofre resistência da correnteza e, ao deslizar bastante, gera um forte efeito de brilho. O desenho limita movimentos desnecessários e permite controlar bem a queda, o deslize e a pausa (freeze). Cadastrado em 60 g (133 mm); a linha tem também 80 g (157 mm) e versões mais pesadas em outra página. 4 cores (Silver, Midokin, Akakin e Blue Pink). As fotos das cores da loja mostram exemplares de peso maior (170 g, com o peso gravado), então não são do exemplar de 60 g.');
await gravarModelo({ fab: 'mad-pirates', slug: 'king-fall-short', name: 'KING FALL SHORT', nameJa: 'キングフォールショート', url: 'https://mad-pirates.com/?pid=165015591', urls: [],
  sizes: [{ weightG: 60, lengthMm: 80 }], colors: [['シルバー', 'Silver', 'o3'], ['ミドキン', 'Midokin', 'o4'], ['アカキン', 'Akakin', 'o6'], ['ブルピン', 'Blue Pink', 'o7']]
    .map(([ja, en, o], i) => ({ code: String(i + 1).padStart(2, '0'), name: en, nameJa: ja, weightsG: [60], image: M + `165015591_${o}.jpg` })),
  galeria: [M + '165015591.jpg', M + '165015591_o2.jpg'], description: '', features: [] });
finalizar('mad-pirates', 'king-fall-short', 'Modelo carro-chefe da MAD PIRATES, em tamanho pequeno para shore e SLJ. Compacto, mas com peso sensível, serve para o shore slow e atrai peixes de baixa atividade. O tempo de queda mais longo valoriza a ação na queda, e a cavidade característica no centro do jig recebe a resistência da água e produz uma ação vistosa, como a de pequenos peixes fugindo. Cadastrado em 60 g (80 mm); a linha tem também 80 g (92 mm) e versões pesadas em página separada. 4 cores (Silver, Midokin, Akakin e Blue Pink). As fotos das cores da loja mostram exemplares de 150 g, então não são do exemplar de 60 g.');

// ORCA (オルカ): colaboração com os barcos "Toramaru" e "Kaitora" (Kishu, Wakayama); jig de balanço frontal de ferro e aço inox. 60 g (95 mm) cadastrado; a linha vai a 250 g.
// A página da MAD PIRATES usa codificação EUC-JP, por isso o GPT não conseguiu abri-la; foi lida decodificando.
await gravarModelo({ fab: 'mad-pirates', slug: 'orca', name: 'ORCA', nameJa: 'オルカ', url: 'https://mad-pirates.com/?pid=184308961', urls: [],
  sizes: [{ weightG: 60, lengthMm: 95 }], colors: [['虎ゼブラ(ブラック＆イエロー)', 'Tiger Zebra (Black & Yellow)', 'o1'], ['虎ゼブラ(ブラック＆ゴールド)', 'Tiger Zebra (Black & Gold)', 'o2'], ['シルバー(サイドグロー)', 'Silver (Side Glow)', 'o3'], ['アカキン', 'Akakin', 'o6'], ['ミドキン', 'Midokin', 'o7']]
    .map(([ja, en, o], i) => ({ code: String(i + 1).padStart(2, '0'), name: en, nameJa: ja, weightsG: [60], image: M + `184308961_${o}.jpg` })),
  galeria: [M + '184308961.jpg', M + '184308961_o4.jpg', M + '184308961_o5.jpg'], description: '', features: [] });
finalizar('mad-pirates', 'orca', 'Jig de ferro e aço inox de balanço frontal, criado em colaboração com os barcos de pesca esportiva "Toramaru" e "Kaitora", de Kishu (Wakayama), e desenvolvido pela MAD PIRATES. O nome vem da orca, o "demônio" que varre os peixes da costa. Funciona em recolhimento lento ou de alto ritmo e atrai com ação de deslize. Serve do SLJ à pesca de peixes grandes, por isso a linha vai de 60 a 250 g. Cadastrado em 60 g (95 mm); 100 g (133 mm), 150, 200 e 250 g não cadastrados. 5 cores: duas "tiger zebra" originais do ORCA (preto e amarelo, preto e dourado), prata com brilho lateral (side glow, que acende no escuro), Akakin e Midokin. As fotos das cores da loja mostram os exemplares de peso maior.');
