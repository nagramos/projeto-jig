// Black Magic Tackle (NZ, Auckland): todos os jigs da seção "Lures and Jigs" do site oficial (blackmagictackle.com), lidos em 18/12/2026.
//   Knife, Flutter, Flipper, Deepwater Slim, Micro Flipper (metal jigs) e Sunakku (cabeça deslizante com saia, tai rubber).
// Pesos, comprimentos (mm) e cores por peso: as tabelas oficiais "2024" de cada produto (imagens na página). Fotos: as fotos oficiais de cada cor
// (sem o rótulo escrito na imagem). Fora: Squid Snatcher (isca de lula, tamanhos 2.0–3.5, não é metal jig), "Band of Angler" (pencils e poppers).
// Rodar:  NODE_USE_ENV_PROXY=1 node ferramentas/novos/black-magic.js   (pode ser repetido)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const FAB = 'black-magic', SITE = 'https://www.blackmagictackle.com', CDN = 'https://cdn.prod.website-files.com/64c871291cf9e6192ef11f7a/', HOJE = '2026-12-18';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bm-'));

// baixa a foto, apaga o rótulo escrito no canto superior esquerdo e devolve o caminho local (montar.js converte e envia ao R2)
async function foto(arq, limpar = true) {
  const url = CDN + arq;
  const buf = await baixar(url, { binario: true });
  let img = sharp(buf).flatten({ background: '#ffffff' });
  if (limpar) {
    const { width, height } = await sharp(buf).metadata();
    const branco = await sharp({ create: { width: Math.round(width * 0.52), height: Math.round(height * 0.16), channels: 3, background: '#ffffff' } }).png().toBuffer();
    img = img.composite([{ input: branco, left: 0, top: 0 }]);
  }
  const dest = path.join(tmp, arq.replace(/[^\w.]/g, '_') + '.png');
  fs.writeFileSync(dest, await img.png().toBuffer());
  return { image: dest, fonte: url };
}
const N = (fam, nome) => `${fam}%20Naming%20Images%20${nome.replace(/ /g, '%20')}.jpg`;

const M = [
  { slug: 'knife', name: 'Knife', handle: 'knife-jigs', hook: 'anzol assist 1×8/0 (150 e 200 g) e 1×9/0 (300 g)',
    sizes: [{ weightG: 150, lengthMm: 158 }, { weightG: 200, lengthMm: 177 }, { weightG: 300, lengthMm: 236 }],
    colors: [
      ['Blinky', null, [150, 200, 300], '650b65e91b0f4ed568e96f6e_' + N('Knife%20Jigs', 'BLINKY')],
      ['Fiery Tiger', null, [150, 200, 300], '650b65e92d6379836f5f86b3_' + N('Knife%20Jigs', 'FIERY TIGER')],
      ['Pilchard Blue', null, [150, 200, 300], '650b65e9afa10b736823a6da_' + N('Knife%20Jigs', 'PILCHARD BLUE')],
      ['Pink/Silver', null, [150, 200, 300], '650b65e9b1036e9ce9e9e4ac_' + N('Knife%20Jigs', 'PINK SILVER')],
      ['Silver/Red Head', null, [150, 200, 300], '650b65e9505471ad7b5e0b8f_' + N('Knife%20Jigs', 'SILVER RED HEAD')],
      ['UV Green/Gold', null, [200, 300], '650b65e9bc88f90bebd047c0_' + N('Knife%20Jigs', 'UV GREEN GOLD')],
    ],
    en: 'Our Knife jigs have been designed to be worked fast using a mechanical jigging action, which causes the jig to dart side to side on the retrieve. These jigs will attract big snapper, kingfish, hapuku, bluenose and other large predatory fish. Our jigs come in holographic colours with UV belly strips or stripes for better visibility in deep water. They\'re also pre-rigged with an extra strong 8/0 or 9/0 assist hook.',
    pt: 'Os jigs Knife foram projetados para ser trabalhados rápido, com ação mecânica de jigging, que faz o jig disparar de um lado para o outro na recolhida. Atraem snapper grandes, kingfish, hapuku, bluenose e outros grandes predadores. As cores são holográficas, com faixas ou listras UV na barriga para melhor visibilidade em águas profundas. Já vêm montados com um anzol assist extra forte 8/0 ou 9/0.',
    nota: 'Cores conforme as fotos oficiais da página do produto (Blinky, Fiery Tiger, Pilchard Blue, Pink/Silver, Silver/Red Head, UV Green/Gold); a tabela de 2024 do Knife traz os nomes de cor da linha Flutter no cabeçalho, mas só a coluna UV Green/Gold sem o 150 g é específica do Knife e foi seguida.' },
  { slug: 'flutter', name: 'Flutter', handle: 'flutter-jigs', hook: 'anzol assist 1×5/0 (60 e 80 g) e 1×7/0 (100 g)',
    sizes: [{ weightG: 60, lengthMm: 110 }, { weightG: 80, lengthMm: 125 }, { weightG: 100, lengthMm: 144 }],
    colors: [
      ['Blue/Lumo Stripe', null, [60, 80, 100], '650b66c611b77436607d8359_' + N('Flutter%20Jigs', 'BLUE LUMO STRIPE')],
      ['Pilchard Blue', null, [60, 80, 100], '650b66c6532de6fc1caf37b8_' + N('Flutter%20Jigs', 'PILCHARD BLUE')],
      ['Pink/Silver', null, [60, 80, 100], '650b66c611b77436607d838b_' + N('Flutter%20Jigs', 'PINK SILVER')],
      ['Silver/Orange/Lumo', null, [60, 80, 100], '650b66c6532de6fc1caf3793_' + N('Flutter%20Jigs', 'SILVER ORANGE')],
      ['Silver/Red Head', null, [60, 80, 100], '650b66c6dcb739bd3ae1a5a4_' + N('Flutter%20Jigs', 'SILVER RED HEAD')],
      ['UV Green/Gold', null, [60, 100], '650b66c6bc88f90bebd1113b_' + N('Flutter%20Jigs', 'UV GREEN GOLD')],
    ],
    en: 'Our Flutter jigs are designed to \'flutter\' through the water column, due to the uneven profile with a low profile scoop out of one side. They\'re ideal for fishing in fast currents and drifts. Whether fishing slowly with a "lift and flutter" technique or "dead sticking" in a current, the balance and shape of the jig produces a flutter that\'s irresistible to fish. These metal jigs are ideal for targeting everything from trout and mackerel to snapper and kingfish. Our jigs come in holographic colours with UV belly strips or stripes, and are pre-rigged with an extra strong 5/0 or 7/0 assist hook.',
    pt: 'Os jigs Flutter foram projetados para "ondular" (flutter) na coluna d\'água, graças ao perfil irregular, com um rebaixo suave em um dos lados. São ideais para pescar em correnteza forte e à deriva. Seja com a técnica lenta de "levantar e ondular" ou deixando o jig parado ("dead sticking") na correnteza, o equilíbrio e o formato produzem uma ondulação irresistível para os peixes. Esses metal jigs servem para tudo, de trout e mackerel a snapper e kingfish. As cores são holográficas, com faixas ou listras UV na barriga, e já vêm montados com um anzol assist extra forte 5/0 ou 7/0.',
    nota: '' },
  { slug: 'flipper', name: 'Flipper', handle: 'flipper-jigs', hook: 'dois anzóis assist em linha Kevlar: 2×1/0 (60 g), 2×2/0 (80 g), 2×3/0 (100 g), 2×4/0 (150 g), 2×5/0 (200 g)',
    sizes: [{ weightG: 60, lengthMm: 135 }, { weightG: 80, lengthMm: 145 }, { weightG: 100, lengthMm: 160 }, { weightG: 150, lengthMm: 185 }, { weightG: 200, lengthMm: 193 }],
    colors: [
      ['Black/Silver/Lumo', 'BM11', [60, 80, 100, 150, 200], '650b69b8a26561093a280358_' + N('Flipper%20Jigs', 'BLACK SILVER LUMO')],
      ['Blue/Lumo Stripe', 'BM9', [60, 80, 100, 150, 200], '650b69b8a9241fa262afab78_' + N('Flipper%20Jigs', 'BLUE SILVER STRIPE')],
      ['Blumo', 'BLM', [60, 80, 100, 150], '650b69b8ad0b57f3f041460d_' + N('Flipper%20Jigs', 'BLUMO')],
      ['Fiery Tiger', 'FTG', [60, 80, 100, 150], '650b69b8077d401f3400fd64_' + N('Flipper%20Jigs', 'FIERY TIGER')],
      ['Night Rider', 'NTR', [60, 80, 100, 150], '650b69b8a9241fa262afabc8_' + N('Flipper%20Jigs', 'NIGHT RIDER')],
      ['Pink/Lumo Stripe', 'BM12', [60, 80, 100, 150, 200], '650b69b8ff0eeb81bb325e84_' + N('Flipper%20Jigs', 'PINK LUMO STRIPE')],
      ['Pinky', 'PNK', [60, 80, 100, 150], '650b69b8ad0b57f3f04145e7_' + N('Flipper%20Jigs', 'PINKY')],
      ['Silver/Orange/Lumo', 'BM10', [60, 80, 100, 150, 200], '650b69b8401b8be6240bc251_' + N('Flipper%20Jigs', 'SILVER ORANGE LUMO')],
    ],
    vertical: 'A slow pitch jig, ideal for chasing down snapper, kingfish, coral trout and other predatory species.',
    en: 'Slow pitch jigging is less physical than other forms of jigging. It\'s also effective on a wide range of species and has deadly hook up rates. Our Flipper jigs are designed to imitate a wounded bait fish. Their elongated, leaf-shape body has a pronounced scoop on one side which gives the jig its unique movement. It falls with a wide and sweeping side-to-side movement and retrieves with an erratic darting action. All of the jigs have luminous areas that can be \'charged up\' with a UV torch before being deployed, while some of them also feature UV content. All are rigged with 2 x extra strong assist hooks on Kevlar® thread.',
    pt: 'O slow pitch jigging é menos cansativo que outras formas de jigging, funciona em muitas espécies e tem ótimas taxas de fisgada. Os jigs Flipper foram desenhados para imitar um peixe-isca ferido. O corpo alongado, em forma de folha, tem um rebaixo pronunciado de um lado, que dá ao jig seu movimento próprio. Ele cai com um movimento amplo e varrido de um lado para o outro e, na recolhida, tem uma ação errática e de disparos. Todos têm áreas luminescentes que podem ser "carregadas" com uma lanterna UV antes de descer, e alguns também têm conteúdo UV. Todos vêm montados com 2 anzóis assist extra fortes em linha Kevlar®.',
    nota: 'A página oficial mostra também a foto "Silhouette", que não consta na tabela de 2024; não foi cadastrada. Na tabela o nome é "Blue/Lumo Stripe" (BM9) e a foto se chama "Blue/Silver Stripe"; foram ligadas por ser a única cor azul listrada.' },
  { slug: 'deepwater-slim', name: 'Deepwater Slim', handle: 'deepwater-slim-jigs', hook: 'anzol assist 1×8/0 (200 g) e 1×9/0 (300 e 400 g)',
    sizes: [{ weightG: 200, lengthMm: 246 }, { weightG: 300, lengthMm: 266 }, { weightG: 400, lengthMm: 286 }],
    colors: [
      ['Blinky', null, [200, 300], '650b6ac8cb9f4a81a1179934_' + N('DWS', 'BLINKY')],
      ['Candy Stick', null, [200, 300], '650b6ac72f58e2807b6e52fa_' + N('DWS', 'CANDY STICK')],
      ['Extreme Pilly', null, [200, 300, 400], '650b6ac745fe3c73ccfbe3c1_' + N('DWS', 'EXTREME PILLY')],
      ['Fiery Tiger', null, [200, 300], '650b6ac7cb9f4a81a117990d_' + N('DWS', 'FIERY TIGER')],
      ['Mad Max', null, [200, 300], '650b6ac7779d325c9b9f1569_' + N('DWS', 'MAD MAX')],
      ['Mahi Magic', null, [200, 300], '650b6ac8afa10b73682759e1_' + N('DWS', 'MAHI MAGIC')],
      ['Night Rider', null, [200, 300], '650b6ac8cb9f4a81a1179946_' + N('DWS', 'NIGHT RIDER')],
      ['Pink Frost', null, [200, 300, 400], '650b6ac7a3dbab886ecc2e43_' + N('DWS', 'PINK FROST')],
    ],
    en: 'Our Deepwater Slim jigs are slim in profile and perfectly designed for targeting kingfish over the deep reefs and pinnacles. They\'re known to hook fish on both the drop and the retrieve, but it\'s on the retrieve when they really come into their own. They descend with a slight fluttering action but at a rapid pace which allows you to get to the bottom quickly and straight into vertically jigging. Match the weight of your jig to the water depth, and speed of your drift and current to keep your jig in the firing zone for as long as possible. Our Deepwater Slim jigs come "fully dressed" with an extra strong assist hook secured with Kevlar® thread.',
    pt: 'Os jigs Deepwater Slim têm perfil fino e foram feitos para kingfish sobre recifes e pináculos profundos. Fisgam peixes tanto na queda quanto na recolhida, mas é na recolhida que rendem mais. Descem com uma leve ondulação, mas em ritmo rápido, o que permite chegar logo ao fundo e já começar o jigging vertical. Escolha o peso conforme a profundidade, a velocidade da deriva e a correnteza, para manter o jig na zona de pesca pelo maior tempo possível. Vêm "totalmente montados", com um anzol assist extra forte preso com linha Kevlar®.',
    nota: 'A página oficial mostra também a foto "Silhouette", que não consta na tabela de 2024; não foi cadastrada.' },
  { slug: 'micro-flipper', name: 'Micro Flipper', handle: 'micro-flipper-jigs', hook: 'um anzol assist (20 e 30 g) ou dois (40 g), em linha Kevlar®',
    sizes: [{ weightG: 20 }, { weightG: 30 }, { weightG: 40 }],
    colors: [
      ['Fiery Tiger', null, [20, 30, 40], '66c66c32932f0c75471769ec_Micro%20Flipper%20Jig_Fiery%20Tiger_website_1300x1300.jpg'],
      ['Night Rider', null, [20, 30, 40], '66c66c326b688beeb16f3ab0_Micro%20Flipper%20Jig_Night%20Rider_website_1300x1300.jpg'],
      ['Pinky', null, [20, 30, 40], '66c66c32e972d4117ad11a68_Micro%20Flipper%20Jig_Pinky_website_1300x1300.jpg'],
    ],
    en: 'Our Micro Flipper jigs are ideal for shallow water jigging, or when bait fish around; and are perfect for targeting snapper, gurnard, flathead, kahawai/Australian salmon and smaller kingfish. The tail weighted design makes these jigs perfect for casting, meaning they can be used when fishing off the boat, or any landbased environment. They\'re rigged with super strong assist hooks that won\'t bend easily, and crystal flash dressing for added attraction. The 20g and 30g jigs have 1 x assist hook, and the 40g jig has 2 x assist hooks, all rigged on Kevlar® thread.',
    pt: 'Os jigs Micro Flipper são ideais para jigging em águas rasas ou quando há peixes-isca por perto, e servem para snapper, gurnard, flathead, kahawai/salmão-australiano e kingfish menores. O peso na cauda os torna ótimos para arremesso, então podem ser usados do barco ou de qualquer ambiente de terra. Vêm com anzóis assist superfortes, que não entortam fácil, e dressing de crystal flash para atrair mais. Os jigs de 20 e 30 g têm 1 anzol assist e o de 40 g tem 2, todos em linha Kevlar®.',
    nota: 'A tabela oficial não traz comprimentos; nenhum foi cadastrado.' },
  { slug: 'sunakku', name: 'Sunakku', handle: 'sunakku-jigs', categoria: 'tai-rubber', hook: 'anzol 1/0 (60 a 130 g) e 2/0 (200 g)',
    sizes: [{ weightG: 60 }, { weightG: 80 }, { weightG: 100 }, { weightG: 130 }, { weightG: 200 }],
    colors: [
      ['Candy Floss', null, [60, 80, 100, 130], '650a37e17875d2fec930de2d_' + N('Sunakku', 'CANDY FLOSS')],
      ['Choconana', null, [60, 80, 100, 130], '650a37e1ed380e8438d82f20_' + N('Sunakku', 'CHOCONANA')],
      ['Fiery Tiger', null, [60, 80, 100, 130, 200], '650a37e1113801a55e514fc9_' + N('Sunakku', 'FIERY TIGER')],
      ['Night Rider', null, [60, 80, 100, 130], '650a37e132f71f6790ab9428_' + N('Sunakku', 'NIGHT RIDER')],
      ['Pinky', null, [60, 80, 100, 130, 200], '650a37e1113801a55e515013_' + N('Sunakku', 'PINKY')],
      ['Black Lumo', null, [200], '650a37e1ed380e8438d82e96_' + N('Sunakku', 'BLACK LUMO')],
    ],
    en: 'Sunakku® jigs are most effective when you\'re drifting in water over 20 meters. There are 2 key parts to these jigs. The large, custom designed head creates a turbulant flow of water around it, which creates an enticing wiggle from the free flowing skirts. The head will slide up and down your leader, creating space between the head and the skirt which has the 2 super sharp hooks neatly hidden in amongst strands. You can also add thin slivers of bait to further entice your target. We\'ve packed as much lumo and UV content into our jigs as we possibly can, which improves their visibility in deeper water.',
    pt: 'Os jigs Sunakku® rendem mais quando a pesca é à deriva em águas com mais de 20 metros. Têm duas partes principais: a cabeça grande, de desenho próprio, cria um fluxo turbulento de água que faz as saias soltas ondularem de forma atraente; e a cabeça desliza para cima e para baixo no líder, abrindo espaço entre ela e a saia, onde os 2 anzóis super afiados ficam escondidos entre os fios. Também é possível acrescentar tiras finas de isca para atrair ainda mais. A marca colocou o máximo possível de conteúdo luminescente e UV nos jigs, o que melhora a visibilidade em águas mais fundas.',
    nota: 'Cabeça deslizante com saia (a Black Magic o chama de "sliding head jig"); por isso a categoria é tai rubber. As saias de reposição (5 cores retas, 3 cacheadas) não foram cadastradas como cores. A tabela oficial não traz comprimentos.' },
];

gravarFabricante({
  id: FAB, name: 'Black Magic Tackle', country: 'NZ', founded: 1991, headquarters: 'Auckland, Nova Zelândia', website: SITE + '/',
  summary: 'Marca de pesca de Auckland (Nova Zelândia), criada em 1991 a partir do anzol KS; hoje vende só por atacado, em mais de 800 revendedores. Os jigs vão de Knife, Flutter, Flipper, Deepwater Slim e Micro Flipper ao Sunakku, de cabeça deslizante.',
});
{
  const a = path.join(DATA, 'manufacturers', FAB + '.json'); const f = lerJson(a);
  f.logo = '/images/manufacturers/black-magic/logo.png'; f.logoBg = 'light'; f.logoSource = 'Enviado pelo dono do projeto';
  f.summary.en = 'Fishing tackle brand from Auckland (New Zealand), founded in 1991 around the KS hook; today it sells wholesale only, through 800+ retailers. Its jigs run from Knife, Flutter, Flipper, Deepwater Slim and Micro Flipper to the sliding-head Sunakku.';
  f.countrySource = 'declarada'; f.manufacturingCountry = null;
  gravarJson(a, f);
}

for (const m of M) {
  const url = `${SITE}/products/${m.handle}`;
  const colors = [];
  for (const [i, [name, code, weightsG, arq]] of m.colors.entries()) {
    const f = await foto(arq, m.limpar !== false); await pausa(150);
    colors.push({ code: code || String(i + 1).padStart(2, '0'), name, nameJa: null, weightsG, image: f.image, fonte: f.fonte });
  }
  await gravarModelo({ fab: FAB, slug: m.slug, name: m.name, url, urls: [`${SITE}/product-guides/jigging`], sizes: m.sizes, colors, galeria: [], description: '', features: [] });
  const a = path.join(DATA, 'jigs', FAB, m.slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: m.en, pt: m.pt };
  if (m.categoria) j.category = m.categoria;
  j.source.note = `Pesos, comprimentos e cores por peso: tabela oficial 2024 do produto no site da Black Magic Tackle (${HOJE}). Montagem: ${m.hook}. Texto em inglês: original da página do produto; português: tradução fiel. Preços não cadastrados (venda só por revendedores). ${m.nota}`.trim();
  gravarJson(a, j); await pausa(300);
}
fs.rmSync(tmp, { recursive: true, force: true });
