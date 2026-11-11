// Hokkaido, lojas BASE próprias: 17LURES (shu-A 45 g, 14 cores, todas esgotadas) e ITO Lures (flounder32 e flounder40, pré-venda dez/2026).
// Rodar:  node ferramentas/novos/lures-hokkaido-17-ito.js   (pode ser repetido; baixa as fotos que faltam)
// Fora: 17LURES HIT/FTS/Darts e ITO Ramble/storm (sem página própria na loja da marca; só revenda).
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson } from '../lib/comum.js';

const marca = (id, name, site, sede, summary, bg) => { gravarFabricante({ id, name, nameJa: null, country: 'JP', website: site, summary, history: '' });
  const a = path.join(DATA, 'manufacturers', id + '.json'); const d = lerJson(a);
  Object.assign(d, { country: 'JP', countrySource: 'declarada', manufacturingCountry: 'JP', headquarters: sede, logo: `/images/manufacturers/${id}/logo.png`, logoBg: bg, logoSource: 'Arquivo enviado pelo dono do catálogo', links: { website: site } }); gravarJson(a, d); };

// ---------- 17LURES ----------
marca('17lures', '17LURES', 'https://17lures.base.shop/', 'Abashiri, Hokkaido', 'Ateliê de Abashiri (Hokkaido) que faz iscas à mão: o protótipo é moldado à mão, tirado em molde e cada isca é pintada uma a uma. Por isso, poucas iscas por mês.', 'dark');
const ids = [155963612, 155962195, 155962131, 115808075, 88968418, 115808011, 115808197, 115808464, 115808501, 115808321, 115808383, 88968389, 88968372, 88968354];
const cores = [];
for (const [i, id] of ids.entries()) {
  const h = await baixar(`https://17lures.base.shop/items/${id}`);
  const linha = (h.match(/カラー：([^<]*?)重\s*量/) || [])[1] || '';
  const partes = linha.replace(/17LURESロゴ/g, ' ').split(/[\s\u3000]+/).filter(Boolean);
  const nome = partes[0] || ((h.match(/<title>shu-A\s*([^|]+)\|/) || [])[1] || '').trim();
  const nota = partes.find(x => x.startsWith('裏面')) || '';
  const foto = (h.match(/property="og:image" content="([^"?]+)/) || [])[1];
  cores.push({ code: String(i + 1).padStart(2, '0'), nameJa: nome.trim(), name: nome.trim(), tags: nota ? [nota] : [], image: foto, fonte: `https://17lures.base.shop/items/${id}` });
}
await gravarModelo({ fab: '17lures', slug: 'shu-a', name: 'shu-A', url: 'https://17lures.base.shop/', sizes: [{ weightG: 45 }], colors: cores, galeria: [], description: '', features: [] });
{ const a = path.join(DATA, 'jigs/17lures/shu-a.json'); const j = lerJson(a);
  j.discontinued = true;
  j.description = { ja: '鮭用ルアー。17LURESではルアーの原型を手で作り上げ、型をとり、一つ一つ丁寧に塗装しております。', en: '', pt: 'Jig para salmão (鮭用ルアー), feito à mão: o protótipo é moldado à mão, tirado em molde e cada peça é pintada uma a uma, com o logo da 17LURES. 45 g, 14 cores (a maioria com o verso totalmente glow). A loja mostra todas as cores esgotadas.' }; gravarJson(a, j); }

// ---------- ITO Lures ----------
marca('ito-lures', 'ITO Lures', 'https://itolures.official.ec/', 'Hokkaido', 'Ateliê de Hokkaido (Hokkaido handmade lure) que faz iscas de chumbo à mão, com acabamento em muitas camadas. Vende na loja própria em lotes de pré-venda.', 'light');
const IMG = 'https://baseec-img-mng.akamaized.net/images/item/origin/';
await gravarModelo({ fab: 'ito-lures', slug: 'flounder', name: 'flounder', url: 'https://itolures.official.ec/items/165741349', urls: ['https://itolures.official.ec/items/165741522'],
  sizes: [{ weightG: 32, lengthMm: 80 }, { weightG: 40, lengthMm: 82 }], colors: [],
  galeria: ['69d738b89ce93d90cb4cd49efc3132d1', '8d027ebd0a28d17f8c13435c95f4f1e4', '020e1a40b62d36fb854670a4a907f387', '6657651f049f15d970ecea9460a69608'].map(x => IMG + x + '.jpg'), description: '', features: [] });
{ const a = path.join(DATA, 'jigs/ito-lures/flounder.json'); const j = lerJson(a);
  j.description = { ja: 'ユーザーみんなでヒラメ100枚チャレンジ達成記念モデル。潮噛みがよく、リフトすると手元に伝わる波動でリフトのしすぎを制御しレンジキープしやすく、フォール時はラインスラッグを作ることでヒラヒラとスローに落ちていく仕様。', en: '',
    pt: 'Modelo comemorativo da campanha "100 linguados pelos usuários" (flounder = hirame). De chumbo duro, com olhal de aço inox de 1,0 mm passante e 9 demãos de revestimento. 32 g (80 mm) e 40 g (82 mm), com tolerância de ±2 g. Pega bem a maré; ao levantar, a vibração que chega à mão ajuda a não levantar demais e a manter a profundidade; na queda faz folga na linha e desce lento, ondulando. Recomendado anzol simples de olho lateral ou triplo #6, split ring #3, recolhida de lenta a média-rápida; pode ser montado ao contrário para uma ação natural. Duas cores na loja: Complex Transfer "Zettai Hirame" e "Hirame no Kōbutsu" (as fotos da galeria mostram as duas, com a legenda). Pré-venda de 1 a 8 de dezembro de 2026, com envio a partir de 11/01/2027.' };
  j.status = 'extracted'; gravarJson(a, j); }
