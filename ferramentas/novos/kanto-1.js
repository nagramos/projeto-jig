// Japão, Kanto (pacote GPT de 2026-11-12), conferido na loja oficial; pesos ≤ 60 g.
//   LONGIN (Ichihara, Chiba): GREED (30 e 40 g), STORM BREAKER (28, 33 e 44 g) e IRIKO (20, 28 e 35 g; com lâmina giratória na cauda).
// Fora: K-FLAT (mínimo 90 g), ITO Lures (já cadastrada), e os pendentes/excluídos do pacote.   Rodar:  node ferramentas/novos/kanto-1.js   (pode ser repetido)
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, RAIZ, lerJson, gravarJson } from '../lib/comum.js';
gravarFabricante({ id: 'longin', name: 'LONGIN', nameJa: 'ロンジン', country: 'JP', website: 'https://www.longin.jp/', founded: 2011, summary: 'Empresa de Ichihara (Chiba), fundada em 1º de agosto de 2011 (株式会社LONGIN), de iscas de pesca (jigs, sinking pencils, vibrações e outras), com loja oficial própria e fábrica própria em Aizu (Fukushima) desde 2020. Não está demonstrado em qual unidade são feitos os jigs GREED, STORM BREAKER e IRIKO.', history: '' });
{ const a = path.join(DATA, 'manufacturers', 'longin.json'); const d = lerJson(a);
  Object.assign(d, { country: 'JP', countrySource: 'declarada', manufacturingCountry: null, headquarters: 'Ichihara, Chiba', logo: '/images/manufacturers/longin/logo.png', logoBg: 'light', logoSource: 'Site oficial da marca', links: { website: 'https://www.longin.jp/' } }); gravarJson(a, d); }
const L = path.join(RAIZ, 'ferramentas/brutos/longin') + '/';
const LOJA = 'https://longin.shop-pro.jp/?pid=';
const finalizar = (slug, pt, extra = {}) => { const a = path.join(DATA, 'jigs', 'longin', slug + '.json'); const j = lerJson(a); if (j.images.gallery.length) { j.images.main = j.images.gallery[0]; j.images.gallery = j.images.gallery.slice(1); } j.description = { ja: '', en: '', pt }; Object.assign(j, extra); gravarJson(a, j); };
const cor = (i, ja, en, w, foto) => ({ code: String(i).padStart(2, '0'), name: en, nameJa: ja, weightsG: w, image: foto ? L + foto : null });

// ---------- GREED ----------
await gravarModelo({ fab: 'longin', slug: 'greed', name: 'GREED', nameJa: 'グリード', url: LOJA + '173208465', urls: [LOJA + '173208698'],
  sizes: [{ weightG: 30, lengthMm: 70 }, { weightG: 40, lengthMm: 76 }],
  colors: [cor(1, 'ブルーマイワシレッドベリー（縦ホロ）', 'Blue Sardine Red Belly (Vertical Holo)', [30], '173208465.jpg'), cor(2, 'カタクチイワシ', 'Anchovy', [30], '173208492.jpg'), cor(3, 'チャートバックキャンディー', 'Chart Back Candy', [30], '173208526.jpg'),
    cor(4, 'ゴールドチャート', 'Gold Chart', [30], '173208550.jpg'), cor(5, 'ブラックレッドキャンディー（マグマ）', 'Black Red Candy (Magma)', [40], '173208698.jpg')],
  galeria: [], description: '', features: [] });
finalizar('greed', 'Metal jig de arremesso de centro de gravidade traseiro, para jigging de molhe e casting. A projeção traseira o leva rápido ao fundo, com brilho na descida e, no puxão do fundo, dardos laterais marcantes; o desenho não deixa a água "passar" demais, o que cria o instante de pausa em que o peixe come. Funciona com recolhimento reto, puxão ou queda, para peixes azuis, linguado e robalo. 70 mm (30 g) e 76 mm (40 g). A loja lista pesos e cores em páginas separadas; 5 cores com foto (as cores listadas são as com foto na loja, não o catálogo completo).');

// ---------- STORM BREAKER ----------
await gravarModelo({ fab: 'longin', slug: 'storm-breaker', name: 'STORM BREAKER', nameJa: 'ストームブレイカー', url: LOJA + '187874289', urls: [LOJA + '187873754', LOJA + '187881113'],
  sizes: [{ weightG: 28, lengthMm: 48 }, { weightG: 33, lengthMm: 55 }, { weightG: 44, lengthMm: 65 }],
  colors: [cor(1, '金赤グローベリー（サンドホロ）', 'Gold Red Glow Belly (Sand Holo)', [28, 33, 44], '187874289.jpg'), cor(2, 'ブルピン（縦ホロ）', 'Blue Pink (Vertical Holo)', [28, 33], '187874580.jpg'), cor(3, 'グリーンゴールドチャートベリー（レンズホロ）', 'Green Gold Chart Belly (Lens Holo)', [33], '187873801.jpg')],
  galeria: [], description: '', features: [] });
finalizar('storm-breaker', 'Jig compacto de corpo de chumbo, com peso acima do tamanho, para alcance enorme em surf, foz e rios grandes. Voa estável e se alonga no fim do arremesso. O estrangulamento do corpo dá a ação de rabeada do sinking pencil, afunda rápido e deixa a pesca de profundidade fácil de controlar. O "Super Hold System" aceita anzóis grandes (recomendados #6 na frente e #8 atrás, anel 3). A loja o coloca entre os jigs, embora a ação lembre um sinking pencil. 48 mm (28 g), 55 mm (33 g) e 65 mm (44 g). 3 cores com foto (as da loja, não o catálogo completo).');

// ---------- IRIKO ----------
// As fotos oficiais das cores do IRIKO mostram só a embalagem (com o jig visível pela janela), por isso as cores ficam sem foto própria e as embalagens vão para a galeria.
await gravarModelo({ fab: 'longin', slug: 'iriko', name: 'IRIKO', nameJa: 'イリコ', url: LOJA + '180396927', urls: [LOJA + '180396999', LOJA + '180397965', LOJA + '180398057', LOJA + '180399795', LOJA + '180396848'],
  sizes: [{ weightG: 20, lengthMm: 50 }, { weightG: 28, lengthMm: 60 }, { weightG: 35, lengthMm: 68 }],
  colors: [cor(1, '金赤オレンジベリー（縦ホロ）G', 'Gold Red Orange Belly (Vertical Holo) G', [20]), cor(2, '金赤オレンジベリー', 'Gold Red Orange Belly', [28, 35]), cor(3, '金ボラ', 'Gold Mullet', [20]), cor(4, 'チャートヘッドボラ', 'Chart Head Mullet', [20, 28, 35])],
  galeria: ['180396848_o1.jpg', '180396927.jpg', '180397965.jpg', '180399795.jpg'].map(f => L + f), description: '', features: [] });
finalizar('iriko', 'Jig com lâmina giratória de latão na cauda (jig com blade), sem enroscar e que raramente solta o peixe. O "Super Hold System" (patenteado) é um furo no olhal do anzol que reduz as perdas e os emaranhados; a lâmina original foi desenhada pelo designer Jin Ito a partir de latão e gira estável, mantém a profundidade e sente a velocidade da correnteza. Aceita anzol grande (#10 no de 20 g) e serve para peixes grandes. 50 mm (20 g), 60 mm (28 g) e 68 mm (35 g). As fotos da loja são só da embalagem (o jig aparece pela janela), então as cores ficam sem foto própria e as embalagens estão na galeria.', { semFotoIlustrativa: true });
