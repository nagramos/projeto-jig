// RAIN CRAFT WORKS (Japão; a loja não informa a região): metal jigs artesanais Renma (錬磨, 30 g/60 mm) e ADARA (37 g/67,5 mm).
// Lido em https://raincraft.thebase.in/ em 2026-11-11. Quase tudo esgotado; as páginas seguem no ar e entram mesmo assim.
// Fica de fora: WILD HEART (jig head para soft bait, não é metal jig).
// Rodar:  node ferramentas/novos/rain-craft.js   (idempotente; baixa as fotos que faltam)
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

const SHOP = 'https://raincraft.thebase.in/';
const IMG = 'https://baseec-img-mng.akamaized.net/images/item/origin/';
gravarFabricante({ id: 'rain-craft-works', name: 'RAIN CRAFT WORKS', nameJa: 'RAIN CRAFT WORKS', country: 'JP', website: SHOP,
  summary: 'Marca artesanal japonesa de metal jigs de arremesso feitos à mão, pensados para pesca a partir da costa. Linhas Renma (錬磨) e ADARA; a loja vende em lotes e a maioria dos itens está esgotada.', history: '' });
const mp = path.join(DATA, 'manufacturers', 'rain-craft-works.json'); const md = lerJson(mp);
Object.assign(md, { country: 'JP', countrySource: 'declarada', headquarters: null, links: { website: SHOP } }); gravarJson(mp, md);

async function modelo(slug, name, nameJa, tam, cores, desc) {
  const colors = cores.map(([id, ja, nome, foto], i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: ja, name: nome, weightsG: [tam.weightG], image: IMG + foto + '.jpg', fonte: `${SHOP}items/${id}` }));
  await gravarModelo({ fab: 'rain-craft-works', slug, name, nameJa, url: SHOP + 'items/' + cores[0][0], sizes: [tam], colors, description: '', features: [], galeria: [] });
  const a = path.join(DATA, 'jigs', 'rain-craft-works', slug + '.json'); const j = lerJson(a); j.description.pt = desc; gravarJson(a, j);
}
await modelo('renma', 'Renma', '錬磨', { weightG: 30, lengthMm: 60 }, [
  [43666645, '赤と金', 'Red & Gold', '4e9e531004c574c1bc3e6bb72af3e12d'], [43522724, 'シンデレラサーディン', 'Cinderella Sardine', '3ab6c7f8ce5be8da3f7d14bb96121637'],
  [43984790, 'バックボーン', 'Backbone', 'cd135ee4195666c7d3a5ced99146c0af'], [44154165, '深海ブラック', 'Deep Sea Black', '04996ce10f0e708b4a1eb7374e3620c1'],
  [44091941, 'ピンクバックボーン', 'Pink Backbone', 'b8f489b5e74e9fd4a8ac59c409874ae9'], [44037268, 'ピンクバック', 'Pink Back', '0489c9071bec93da907a7010dad6356c'],
  [43941027, 'ベニテングダケ', 'Fly Agaric', '3305891fe623c9bb5b5164bf7f4cceb1'], [43895095, 'ライラックサーディン', 'Lilac Sardine', '508906072fe1a8d5a81b40529738cd9b'],
  [43839779, 'カワセミ', 'Kingfisher', '70d36fad23efe43eaaec73eaa613decd'], [43786546, 'ネーブルサーディン', 'Navel Sardine', '72de4e89e7b4c0ce104a39d900dcc780'],
  [43725167, 'ピンクバック+', 'Pink Back +', 'bdb626d47da41ca3d22f6dc739219e88'], [43610832, 'ブルーテール', 'Blue Tail', 'b97524e9699db560ee984a4231ac8c0d'],
], 'Metal jig artesanal que mistura a forma de um metal jig com a de um sinking pencil, de ação "slalom": o tail oscila para cima, para baixo e para os lados com a frente servindo de eixo. A proposta é pegar peixe no recolhimento simples, de lento a rápido. 30 g e 60 mm. Todas as cores aparecem esgotadas na loja.');
await modelo('adara', 'ADARA', 'ADARA', { weightG: 37, lengthMm: 67.5 }, [
  [69574653, '桜花', 'Cherry Blossom', '216457185eff8addfcca28d613663921'], [69522495, 'クイーンサーディン', 'Queen Sardine', 'acd000384d0d31ccd9f59ce2dd5aef56'],
  [69465873, 'ブルピンタイガー', 'Blue Pink Tiger', 'fe49922ff39a4dba2bcf1aa9021898dc'], [69428193, '大河タイガー', 'Taiga Tiger', '1ce956ddc59b32b81d8f74c710714c2d'],
  [69032248, 'ピンクコンゴウ', 'Pink Kongo', '8b4c19f161b94724c780f71a42b50c90'],
], 'Metal jig artesanal de corpo alto e compacto (67,5 mm, 37 ±1 g, anzol nº 5 a 6), com conceito "atacar a área inexplorada": voa mais de 100 m e, com o corpo alto, gera uma onda grande de vibração, para alcançar onde soft baits e plugs não chegam. Todas as cores aparecem esgotadas na loja.');
