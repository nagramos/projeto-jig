// Jig minnows que o próprio fabricante chama de jig minnow (nov/2026): Zipbaits ZBL Monsoon Breaker (115, 130, Sawara, Sagoshi Edition) e Tailwalk Keison Jig Minnow.
// A Smith Surger foi lida pelo leitor da Smith (npm run ler -- smith surger). Fotos/cores locais em ferramentas/brutos/zipbaits-keison/.
// Preço e JAN não são exibidos. Rodar: node ferramentas/novos/zipbaits-keison-surger.js
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, PUBLIC, RAIZ, lerJson, gravarJson } from '../lib/comum.js';
const B = path.join(RAIZ, 'ferramentas/brutos/zipbaits-keison') + '/';

// ---------- Zipbaits ----------
gravarFabricante({ id: 'zipbaits', name: 'ZIPBAITS', nameJa: 'ジップベイツ', country: 'JP', website: 'https://zipbaits.com/',
  summary: 'Fabricante japonês de iscas para bass, trutas, água salgada e light game (Bassday Japan, de Toyokawa, Aichi). A série ZBL (Zabura) reúne minnows e jig minnows para água salgada.' });
{ const a = path.join(DATA, 'manufacturers/zipbaits.json'); const d = lerJson(a);
  const dest = path.join(PUBLIC, 'images/manufacturers/zipbaits/logo.png'); fs.mkdirSync(path.dirname(dest), { recursive: true });
  await sharp(fs.readFileSync(B + 'zipbaits-logo.png')).trim().png().toFile(dest);
  Object.assign(d, { headquarters: 'Toyokawa, Aichi', logo: '/images/manufacturers/zipbaits/logo.png', logoBg: 'dark', logoSource: 'Site oficial da marca', countrySource: 'declarada', manufacturingCountry: null }); gravarJson(a, d); }

const ZU = 'https://zipbaits.com/salt_cat/';
const cor = (k, i, code, ja, en, pesos, tags) => ({ code, nameJa: ja, name: en, weightsG: pesos, image: B + `${k}-${String(i).padStart(2, '0')}.webp`, tags: tags || [] });
const lista = (k, pesos, itens, uv) => itens.map(([code, ja, en], i) => cor(k, i, code, ja, en, pesos, uv ? ['uv'] : []));
const C115 = [['251', 'クリアシラス', 'Clear Shirasu'], ['436', 'メタルピンクバック', 'Metal Pink Back'], ['437', 'メタルキャンディ・LH', 'Metal Candy LH'], ['476', '房総チャート', 'Boso Chart'], ['489', 'メタル飛魚', 'Metal Tobiuo'], ['659', 'ウルメイワシウェーブホロ', 'Urume Iwashi Wave Holo'], ['670', 'マイワシ', 'Maiwashi'], ['692', 'オールメッキシルバー/レッドアイ', 'All Plated Silver / Red Eye'], ['694', 'Gブルーバックハーフレッド/HM', 'G Blue Back Half Red / HM'], ['718', 'ホロイワシ', 'Holo Iwashi'], ['722', 'ホロピンクバック', 'Holo Pink Back'], ['786', 'カタクチイワシ', 'Katakuchi Iwashi']];
const C130 = C115.filter(([c]) => !['436', '437'].includes(c));
const SAW = [['373', 'パロットチャートUV', 'Parrot Chart UV'], ['374', 'オレキンUV', 'Orekin UV'], ['375', 'シャインライムUV', 'Shine Lime UV'], ['376', 'ローズピンクUV', 'Rose Pink UV'], ['377', 'ゴールドチェイスUV', 'Gold Chase UV'], ['378', 'アイスラベンダーUV', 'Ice Lavender UV'], ['379', 'チャートヘッドメッキUV', 'Chart Head Plated UV'], ['380', 'オーロラピンクUV', 'Aurora Pink UV']];
const SAG = [['L-160', 'サゴシケイムラゴールド', 'Sagoshi Keimura Gold'], ['L-161', 'サゴシケイムラシルバー', 'Sagoshi Keimura Silver'], ['L-162', '湾奥ピンクヘッドチャート', "Wan'oku Pink Head Chart"], ['L-163', '湾奥ブルピン', "Wan'oku Blue Pink"], ['L-164', '湾奥カタクチ', "Wan'oku Katakuchi"], ['L-180', 'サゴシチャートイワシ', 'Sagoshi Chart Iwashi']];
const modelos = [
  { slug: 'zbl-monsoon-breaker', name: 'ZBL Monsoon Breaker', nameJa: 'ザブラ モンスーンブレイカー', page: 'zblmonsoonbreaker/', mm: 115, g: 29, k: 'p115', cores: C115,
    ja: '飛びも泳ぎも常識破り、異次元のジグミノー。強烈な季節風を突き破る遠投性能の持ち主。ミノーライクで柔らかなスイミングアクション、そして食わせの間を生み出すフォーリングバイブレーション。固定重心構造。',
    pt: 'Jig minnow que a Zipbaits chama de "de outra dimensão". Como o nome diz, rompe os ventos fortes de estação com muito alcance de lançamento. Tem uma nadada macia, de minnow, e uma vibração na queda que cria o momento de mordida. Centro de gravidade fixo. Sinking, 115 mm e 29 g, com anzol Cultiva ST-46TN nº 4.' },
  { slug: 'zbl-monsoon-breaker-130', name: 'ZBL Monsoon Breaker 130', nameJa: 'ザブラ モンスーンブレイカー130', page: 'zblmonsoonbreaker-130/', mm: 130, g: 38.5, k: 'p130', cores: C130,
    ja: 'スリム＆ナチュラル、タフさまで兼ね備えたジグミノー。130mmながらボリューム・重量を感じさせないナチュラルなスラロームアクション。スキッピングにも軽快に反応し、引きおもりがない。フォーリングバイブレーションもオリジナルサイズ譲り。貫通ワイヤー1.2mm径。',
    pt: 'Versão maior do Monsoon Breaker: jig minnow esguio, natural e resistente. Com 130 mm, faz um slalom natural sem parecer pesado, reage bem ao skipping e não dá peso na recolhida. A vibração na queda é a mesma do tamanho original: logo depois de afrouxar a linha, afunda balançando, como isca sem força. Arame passante de 1,2 mm e peso bem baixo. Sinking, 130 mm e 38,5 g.' },
  { slug: 'zbl-monsoon-breaker-sawara', name: 'ZBL Monsoon Breaker Sawara', nameJa: 'ザブラ モンスーンブレイカー サワラ', page: 'zbl-monsoon-breaker-sawara/', mm: 115, g: 35, k: 'sawara', cores: SAW, uv: true,
    ja: '2026年秋新製品。サワラゲーム向けジャーキング釣法「トレジャーク」。重量を約20％UPしつつも操作性を損なわない設定。フックはオリジナル太軸＃3、スプリットリングも＃5にUP。',
    pt: 'Novidade do outono de 2026 para sawara (cavala-do-Japão): feito para o jerking "トレジャーク" (torejāku) (lançar contra o vento, deixar cair até o fundo, recolher rápido com jerks e parar às vezes para uma queda ondulante). Pesa cerca de 20% mais que o Monsoon Breaker comum, com o peso adicional vindo de uma peça plástica metalizada e banhada, para não estragar o equilíbrio da ação. Anzol original de haste grossa nº 3 e split ring nº 5. Sinking, 115 mm e 35 g.' },
  { slug: 'zbl-monsoon-breaker-sagoshi-edition', name: 'ZBL Monsoon Breaker Sagoshi Edition', nameJa: 'ザブラ モンスーンブレイカー サゴシEdition', page: 'zblmonsoon-breaker-sagoshiedition/', mm: 115, g: 30, k: 'sagoshi', cores: SAG,
    ja: 'サゴシ、サワラに特化したリミテッドエディション。3000番クラスのハイギアリールの超早巻きでもルアーが飛び出しません。ベリーの平らな形状を活かしスキッピングによるスライドアクション＆ダイビングも容易。フォール姿勢は水平。太軸＃4フック＆平打ち＃4ヘビーデューティー仕様スプリットリング、貫通ワイヤー。',
    pt: 'Edição limitada para sagoshi e sawara. Mesmo recolhido muito rápido com molinete de tamanho 3000 de recolhida alta, a isca não salta para fora da água. O ventre achatado facilita o skipping, o deslize e o mergulho; cai na horizontal, com vibração oscilante. Anzol de haste grossa nº 4, split ring achatado nº 4 de uso pesado e arame passante, para sawara de mais de um metro. Sinking, 115 mm e 30 g.' },
];
for (const m of modelos) {
  await gravarModelo({ fab: 'zipbaits', slug: m.slug, name: m.name, nameJa: m.nameJa, url: ZU + m.page, sizes: [{ weightG: m.g, lengthMm: m.mm }],
    colors: lista(m.k, [m.g], m.cores, m.uv), galeria: [], description: m.ja, features: [] });
  const a = path.join(DATA, 'jigs/zipbaits', m.slug + '.json'); const j = lerJson(a); j.description.pt = m.pt; j.status = 'extracted';
  const dest = j.colors.find(c => c.code === '670'); if (dest) j.images.main = dest.image; // destaque: Maiwashi (a cor 251 é um corpo transparente)
  gravarJson(a, j);
}

// ---------- Tailwalk Keison Jig Minnow ----------
const kc = (i, code, en) => ({ code, nameJa: null, name: en, weightsG: [18, 28], image: B + `keison-0${i}.jpg` });
await gravarModelo({ fab: 'tailwalk', slug: 'keison-jig-minnow', name: 'KEISON JIG MINNOW', url: 'https://www.tailwalk.jp/en/product/keison-jig-minnow', sizes: [{ weightG: 18, lengthMm: 85 }, { weightG: 28, lengthMm: 115 }],
  colors: [kc(1, 'PBS2', 'Pink Back Silver'), kc(2, 'YM2', 'Yamame 2'), kc(3, 'IW2', 'Sardines 2'), kc(4, 'BP', 'Blue Pink'), kc(5, 'PW', 'Pearl White'), kc(6, 'ONG3', 'Oonago 3')],
  galeria: [B + 'keison-uso.jpg'], description: 'Jig minnow from big trout for tailwalk. You can cast long even against the wind and attract fish from wide range, The steady swimming comes from the well-balanced body.', features: [] });
{ const a = path.join(DATA, 'jigs/tailwalk/keison-jig-minnow.json'); const j = lerJson(a);
  j.description.en = j.description.ja; j.description.ja = '';
  j.description.pt = 'Jig minnow da série Keison, da tailwalk, para trutas grandes. Corpo esguio e bem equilibrado: lança longe mesmo contra o vento, atrai peixes de uma área grande e nada de forma constante, com um wobbling que não perde o fluxo. Dois tamanhos (85 mm/18 g e 115 mm/28 g) e seis cores.';
  j.images.gallery = []; gravarJson(a, j); }

// ---------- Smith Surger (lido pelo leitor da Smith): texto em português ----------
{ const a = path.join(DATA, 'jigs/smith/surger.json'); const j = lerJson(a);
  j.description.pt = 'Jig com corpo de minnow (a Smith o chama de "minnow jig"): bom para deixar cair e bom para recolher. O desenho de centro de gravidade no meio faz afundar rápido na horizontal, com vibração na queda que imita um peixe pequeno oscilando. Na recolhida, a água entra pela boca e se divide à esquerda e à direita do olhal, criando um rolamento; em recolhida rápida desliza na superfície com dardos irregulares. 100 mm e 28 g.';
  j.status = 'extracted'; gravarJson(a, j); }
