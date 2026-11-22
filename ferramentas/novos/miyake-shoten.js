// Miyake Shoten (三宅商店, Osaka), marca de iscas SenseS: blade jig Choispin (30 e 40 g, 10 cores), página oficial https://miyakesyo-ten.com/lure e cores em /lurelineup.
// Conferido em 22/11/2026 contra o site oficial. Fora do catálogo: IMPACT BAR TRICKBEAT 103 e IMPACT BAR 61H (vibrações, não jigs) e acessórios.
// ATENÇÃO: não é a "Senses Fishing" da Malásia (senses-fishing), que é outra empresa.
// Rodar:  NODE_USE_ENV_PROXY=1 node ferramentas/novos/miyake-shoten.js   (pode ser repetido)
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

const FAB = 'miyake-shoten';
const U = 'https://miyakesyo-ten.com/system_panel/uploads/images/';
gravarFabricante({ id: FAB, name: 'SenseS (Miyake Shoten)', nameJa: '三宅商店', founded: 2017, headquarters: 'Osaka, Japão', website: 'https://miyakesyo-ten.com/' });
{
  const a = path.join(DATA, 'manufacturers', FAB + '.json'); const d = lerJson(a);
  Object.assign(d, {
    country: 'JP', countrySource: 'site_japones', manufacturingCountry: null,
    logo: '/images/manufacturers/miyake-shoten/logo.png', logoBg: 'dark', logoSource: U + '20250719201003366240.png',
    summary: {
      pt: 'Fabricante japonesa de artigos de pesca (三宅商店, Miyake Shoten), sediada em Osaka e fundada em 2017 por Nobuhide Miyake. Vende iscas sob a marca SenseS, além de varas e acessórios. No catálogo da Jigpedia está o blade jig Choispin, de 30 e 40 g e 10 cores. As vibrações e os acessórios da marca ficam fora do catálogo. Não é a marca malaia Senses Fishing. O local de fabricação não é informado.',
      en: 'Japanese fishing tackle maker (三宅商店, Miyake Shoten), based in Osaka and founded in 2017 by Nobuhide Miyake. It sells lures under the SenseS brand, plus rods and accessories. Jigpedia lists the Choispin blade jig, in 30 and 40 g and 10 colors. The brand\'s vibration lures and accessories are not part of the catalog. Not related to the Malaysian brand Senses Fishing. The place of manufacture is not stated.',
    },
    summaryType: 'fonte', summarySources: ['https://miyakesyo-ten.com/about', 'https://miyakesyo-ten.com/lure'],
    links: { website: 'https://miyakesyo-ten.com/' },
  });
  gravarJson(a, d);
}

const CORES = [
  ['#01', 'ブルピンケイムラ', 'Blue-Pink Keimura (UV)', '20250730101023316411'], ['#02', 'チャートバック', 'Chartreuse Back', '20250730101038630916'],
  ['#03', 'アカキンケイムラ', 'Red-Gold Keimura (UV)', '20250730101048701123'], ['#04', 'グリーンゴールド', 'Green Gold', '20250730101100532282'],
  ['#05', 'グローゼブラ/シルバー', 'Glow Zebra / Silver', '20250730101114565126'], ['#06', 'グローゼブラ/アカキン', 'Glow Zebra / Red-Gold', '20250730101125276525'],
  ['#07', 'グローゼブラ/チャートゴールド', 'Glow Zebra / Chartreuse Gold', '20250730101135785431'], ['#08', 'ピンクバックケイムラ', 'Pink Back Keimura (UV)', '20250730101148248355'],
  ['#09', 'ピンクグローフラッシュ', 'Pink Glow Flash', '20250730101158315366'], ['#10', 'グリーンヘッドチャートフラッシュ', 'Green Head Chartreuse Flash', '20250730101205855953'],
];
const desc = '●とにかく鉛なのに小粒ボディを実現！\n●ボディは回転せずブレない姿勢で綺麗に泳ぎます！さらに巻き抵抗は超激軽で高速リトリーブでも綺麗に泳ぎ、ずっと巻き続けることが出来ます！\n●フィールドや状況によって選べる上下２つのアイを搭載！\nサワラ・サゴシゲームに超最適ブレードジグです！\n・活躍するフィールドが広がる「ダブルアイシステム」を採用。上部アイ『ディープエリア用ラインアイ』で水深のあるエリアでも浮き上がりを抑えます！下部のアイ『サーフエリア用ラインアイ』としてシャローエリアでも浮き上がりやすくなっていて、ヒラメやマゴチ、シーバスなどにも有効です。\n・引きおもりが少なく、サワラ・サゴシゲームには欠かせない、超高速リトリーブに対応しています。フロントヘビーになりすぎないフォールでもバイトを誘発するフォール姿勢にこだわり、空気抵抗の少ないボディと飛行姿勢でバツグンの飛距離を実現します。';
await gravarModelo({
  fab: FAB, slug: 'choispin', name: 'Choispin', nameJa: 'チョイスピン', url: 'https://miyakesyo-ten.com/lure', urls: ['https://miyakesyo-ten.com/lurelineup'],
  sizes: [{ weightG: 30, lengthMm: null, priceJpy: 1180 }, { weightG: 40, lengthMm: null, priceJpy: 1180 }],
  colors: CORES.map(([code, ja, en, f]) => ({ code, nameJa: ja, name: en, image: U + f + '.jpg' })),
  description: desc, features: [], galeria: [U + '20250720153527864108.jpg', U + '20250720132045624298.jpg'],
});
const arq = path.join(DATA, 'jigs', FAB, 'choispin.json'); const j = lerJson(arq);
j.howToFish = { pt: 'Blade jig de chumbo e corpo pequeno, com lâmina na traseira. Tem dois olhais de linha: o de cima, para áreas fundas, segura o jig e evita que suba; o de baixo, para áreas rasas (surf), deixa-o subir mais fácil. O corpo não gira e nada estável, com pouca resistência ao recolher, o que permite recolhimento muito rápido e contínuo. O fabricante o indica para sawara e sagoshi (cavalas-sierra), e também para linguado, robalo-japonês (seabass) e outros peixes de águas rasas.' };
j.source = { ...j.source, note: 'Pesos, preço (¥1.180 sem imposto, para os dois pesos), códigos e nomes das 10 cores e fotos copiados da página oficial; texto de ação traduzido por nós da descrição em japonês.' };
gravarJson(arq, j);
