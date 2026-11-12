// Japão, Tohoku (pacote GPT de 2026-11-12), conferido nas lojas oficiais; pesos ≤ 60 g.
//   TopRange (Sendai, Miyagi): TAIMETAL, jig para pargo (madai), 20 a 60 g (a linha vai a 200 g); 18 cores regulares + 7 limitadas de primavera 2026, cada uma com foto oficial (Shopify).
//   Nakai Tsuriguten 中居釣具店 (Katagami, Akita; desde 1954): YAMADA, jig head de penas (kebari), 1 a 21 g. Entra como jig head com penas (categoria admitida); não é metal jig integral.
// Fora: Iwaki Tsurigu (jigs de terceiros ou >60 g), BURI STYLE da TopRange (>60 g), e os pendentes/excluídos do pacote.   Rodar:  node ferramentas/novos/tohoku-1.js   (pode ser repetido)
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, RAIZ, lerJson, gravarJson, baixar, pausa } from '../lib/comum.js';

const marca = (f, extra) => { gravarFabricante(f); const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a); Object.assign(d, extra); gravarJson(a, d); };
const finalizar = (fab, slug, pt, extra = {}) => { const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); if (j.images.gallery.length) { j.images.main = j.images.gallery[0]; j.images.gallery = j.images.gallery.slice(1); } j.description = { ja: '', en: '', pt }; Object.assign(j, extra); gravarJson(a, j); };

// ---------------- TOPRANGE ----------------
marca({ id: 'toprange', name: 'TopRange', nameJa: 'トップレンジ', country: 'JP', website: 'https://toprange-fishing.com/', summary: 'Marca e loja próprias de Sendai (Miyagi) de equipamentos de pesca no mar ("Original Saltwater Fishing Gear"). O TAIMETAL, seu jig para pargo (madai), é vendido com 18 cores regulares e edições limitadas, em pesos de 20 a 200 g. Local de fundição e fabricação não divulgado.', history: '' },
  { country: 'JP', countrySource: 'declarada', manufacturingCountry: null, headquarters: 'Sendai, Miyagi', logo: '/images/manufacturers/toprange/logo.png', logoBg: 'dark', logoSource: 'Site oficial da marca (logo branco sobre transparente)', links: { website: 'https://toprange-fishing.com/' } });
const colecao = async (c) => JSON.parse(await baixar(`https://toprange-fishing.com/collections/${c}/products.json?limit=250`)).products;
const regulares = await colecao('taimetal'); await pausa(400); const limitadas = await colecao('taimetal_2026spring');
const colors = []; const vistos = new Set();
for (const [lim, lista] of [[false, regulares], [true, limitadas]]) for (const p of lista) {
  const nomeJa = p.title.replace(/^TAIMETAL\s*/, '').trim(); if (vistos.has(nomeJa)) continue; vistos.add(nomeJa);
  const w = p.variants.map(v => parseFloat(v.title)).filter(x => x && x <= 60);
  colors.push({ code: String(colors.length + 1).padStart(2, '0'), nameJa: nomeJa, name: nomeJa, image: p.images[0]?.src, weightsG: w, isNew: lim, tags: lim ? ['edição limitada primavera 2026'] : [] });
}
await gravarModelo({ fab: 'toprange', slug: 'taimetal', name: 'TAIMETAL', nameJa: 'タイメタル', url: 'https://toprange-fishing.com/collections/taimetal', urls: ['https://toprange-fishing.com/collections/taimetal_2026spring'],
  sizes: [20, 30, 40, 50, 60].map(w => ({ weightG: w })), colors, galeria: [], description: '', features: [] });
finalizar('toprange', 'taimetal', 'Metal jig feito para pargo (madai), da superfície a correntezas fortes e águas fundas: nada firme mesmo com recolhimento morto e lento, e a escolha do peso ajusta a profundidade. 20 e 30 g são um pouco mais fusiformes, caem mais rápido e servem também para mebaru e aji; de 20 a 40 g para pargo de superfície e meia-água (ukidai) e shore; 50 e 60 g são o peso-base para 40 a 60 m de água. A linha vai a 200 g (o 80 g é o padrão para o estreito de Tsugaru), mas aqui entram só os pesos até 60 g. Cada cor tem foto oficial: ' + colors.filter(c => !c.isNew).length + ' regulares e ' + colors.filter(c => c.isNew).length + ' da edição limitada de primavera 2026 (que tem só 40 g ou mais). O site não informa comprimento.');

{ const a = path.join(DATA, 'jigs', 'toprange', 'taimetal.json'); const j = lerJson(a); if (!j.images.main) { j.images.main = j.colors.find(c => c.image)?.image || null; gravarJson(a, j); } }

// ---------------- NAKAI TSURIGUTEN ----------------
marca({ id: 'nakai-tsuriguten', name: 'Nakai Tsuriguten', nameJa: '中居釣具店', country: 'JP', website: 'https://www.nakaitsurigu.shop/', founded: 1954, summary: 'Loja e ateliê familiar de Katagami (Akita), fundado em 1954 pelo ex-pescador Yutarō Nakai. Faz à mão iscas de penas (kebari) tradicionais, hoje na terceira geração, e vende pela loja BASE própria.', history: '' },
  { country: 'JP', countrySource: 'declarada', manufacturingCountry: null, headquarters: 'Katagami, Akita', logo: '/images/manufacturers/nakai-tsuriguten/logo.png', logoBg: 'light', logoSource: 'Wordmark tipográfico criado para o Jigpedia (a loja só usa o nome em texto)', links: { website: 'https://www.nakaitsurigu.shop/' } });
const N = path.join(RAIZ, 'ferramentas/brutos/nakai') + '/';
const cores = [['白', 'White'], ['緑', 'Green'], ['青', 'Blue'], ['赤', 'Red', 'aa0ce1c13f46ef0e8ef2132bce94a4cf.jpg'], ['ピンク', 'Pink']];
await gravarModelo({ fab: 'nakai-tsuriguten', slug: 'yamada', name: 'YAMADA', nameJa: 'YAMADAモデル ジグヘッド毛針', url: 'https://www.nakaitsurigu.shop/items/143739135',
  sizes: [1, 3.5, 5, 10, 14, 21].map(w => ({ weightG: w })),
  colors: cores.map(([ja, en, f], i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: ja, name: en, weightsG: [1, 3.5, 5, 10, 14, 21], image: f ? N + f : null })),
  galeria: ['996f64f96bb6be015154bc4d7b11bd02.jpg', '279af6a34bd808de54577543d71566a4.jpg', 'e3ea3d495741501f487793188edc49b0.jpg'].map(f => N + f), description: '', features: [] });
finalizar('nakai-tsuriguten', 'yamada', 'Jig head com penas (kebari): cabeça de chumbo com anzol e fibras coloridas amarradas à mão, versão atual de uma isca tradicional criada pelo fundador da loja, ex-pescador, e adaptada pela terceira geração. Tem o "olho" para amarrar a linha, serve a iniciantes, pode ser usado sozinho, como peso sob um sabiki ou com worm no anzol. 5 cores (branco, verde, azul, vermelho e rosa) e seis pesos de 1 a 21 g, vendido em pacote de 5. Não é um metal jig integral (entra como jig head com penas). Só a cor vermelha tem foto individual; a galeria mostra o conjunto de cores. O site não informa comprimento.', { semFotoIlustrativa: true });
