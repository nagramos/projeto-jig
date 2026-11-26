// JLC Lures (ES): pesos completos dos 4 jigs (o teto de 60 g foi suspenso para esta marca em 23/11), comprimentos oficiais,
// descrição PT/EN traduzida do texto em espanhol das páginas oficiais e Nautilus 1.0 Tenya com a página oficial (antes vinha de uma loja).
// Conferido em 26/11/2026 em www.jlclures.com (seletor de peso e cor de cada página + texto da descrição). Sem preços.
// As cores por peso não aparecem na página (variações por AJAX): todas as cores ficam em todos os pesos, como já estava.
// Rodar:  node ferramentas/novos/jlc-completo.js   (pode ser repetido)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { DATA, PUBLIC, baixar, lerJson, gravarJson } from '../lib/comum.js';

const B = 'https://www.jlclures.com/tienda-de-pesca/', HOJE = '2026-11-26';
const NOTA = `Pesos, comprimentos e cores conferidos na página oficial da JLC Lures (${HOJE}); descrição em português e inglês traduzida do texto oficial em espanhol. Nomes das cores em espanhol, como na loja da JLC. Preços não cadastrados.`;
const M = {
  'real-jig': { url: B + 'real-jig-jlc/',
    pesos: [[3, null], [7, 54], [15, 69], [30, 87], [60, 109], [90, 124], [120, 136], [160, 145], [200, 158], [250, 173]],
    vertical: 'Real Jig JLC: El nuevo jig de JLC para slow jigging es otro nivel',
    pt: 'Segundo a JLC, o Real Jig é o novo jig da marca para slow jigging, de alto rendimento e versátil, para águas rasas ou profundas. A silhueta é estilizada e afilada; ao ser solto, o jig desce em posição vertical, o que facilita o ataque; no recolhimento, nada com vigor e com movimento irregular. Vem com um assist simples na frente e um anzol simples BKK atrás, e tem um terceiro ponto de engate na barriga para um acessório (anzol extra ou palheta de colher). Todas as cores têm reflexos holográficos e barriga glow. Os pesos de 3, 7, 15 e 30 g vêm montados; de 60 a 250 g, sem montagem. O comprimento do peso de 3 g (novidade) não é informado.',
    en: 'According to JLC, the Real Jig is the brand\'s new slow jigging jig: high-performance and versatile, for shallow or deep water. Its silhouette is slim and sharp; when dropped, the jig falls in a vertical position, making it easier for fish to strike, and on the retrieve it swims vigorously with an erratic movement. It comes with a single front assist and a single BKK rear hook, plus a third attachment point on the belly for an accessory (an extra hook or a spoon blade). All colours have holographic flashes and a glow belly. The 3, 7, 15 and 30 g sizes come rigged; 60 to 250 g come unrigged. The length of the new 3 g size is not stated.' },
  'real-slow-jig': { url: B + 'real-slow-jig-jlc/',
    pesos: [[60, 80], [100, 95], [150, 110], [200, 120]],
    pt: 'Segundo a JLC, o Real Slow Jig segue os padrões de qualidade e realismo da marca. Pode ser comprado só o jig ou com uma de três montagens, com anzóis muito afiados e resistentes: anzol simples em cima (M&W Ghost Blade GB-1), anzol duplo em cima e embaixo (M&W Ghost Blade GB-1) ou tipo inchiku (polvinho glow). Todas as cores têm reflexos holográficos e barriga glow. Comprimentos: 60 g, 8 cm; 100 g, 9,5 cm; 150 g, 11 cm; 200 g, 12 cm.',
    en: 'According to JLC, the Real Slow Jig follows the brand\'s standards of quality and realism. It can be bought as the jig alone or with one of three rigs using very sharp, strong hooks: a single top hook (M&W Ghost Blade GB-1), double hooks top and bottom (M&W Ghost Blade GB-1) or an inchiku-style rig (glow octopus skirt). All colours have holographic flashes and a glow belly. Lengths: 60 g, 8 cm; 100 g, 9.5 cm; 150 g, 11 cm; 200 g, 12 cm.' },
  'slow-drop': { url: B + 'slow-drop-montaje-jlc/',
    pesos: [[5, 28.1], [10, 35.4], [20, 44.3], [35, 53.6], [50, 60.5], [70, 67.5], [100, 77], [150, 87]],
    vertical: 'ofrece la posibilidad de realizar la práctica tanto de SLOW JIGGING o JIGGING, así como SPINNING, e incluso ROCK FISHING',
    pt: 'Segundo a JLC, o Slow Drop serve tanto para slow jigging ou jigging quanto para spinning e até rock fishing. Vem pronto para usar, montado com anzóis M&W com franjas refletivas coloridas: Selina S-1 nº 6 (5 e 10 g), S-1 nº 8 (20 g), S-2 nº 8 (35 g) e Ghost Blade GB-1 de 2/0 a 5/0 (50 a 150 g). Os oito pesos, de 5 a 150 g, explicam a versatilidade nessas modalidades. A JLC pode mudar as montagens sem aviso.',
    en: 'According to JLC, the Slow Drop can be used for slow jigging or jigging as well as spinning and even rock fishing. It comes ready to fish, rigged with M&W hooks with coloured reflective tinsel: Selina S-1 #6 (5 and 10 g), S-1 #8 (20 g), S-2 #8 (35 g) and Ghost Blade GB-1 from 2/0 to 5/0 (50 to 150 g). Its eight weights, from 5 to 150 g, explain its versatility across these techniques. JLC may change the rigging without notice.' },
  'nautilus-1-0-tenya': { url: B + 'nautilus-jlc-1-0-tenya/', categoria: 'tai-rubber', // decisão do dono em 26/11 (categoria da própria JLC)
    pesos: [[60, null], [100, null], [150, null], [200, null]],
    cores: ['Rosa Glow', 'Amarillo Glow', 'Azul Glow', 'Naranja Glow', 'Negro Glow', 'Verde Glow', 'Rojo Brillos'],
    foto: 'https://www.jlclures.com/wp-content/uploads/2025/05/gama-color-tenya-nautilus-10-800x600-1.jpg',
    vertical: 'Diseñado para pesca vertical con cebo natural',
    pt: 'Segundo a JLC, o Nautilus 1.0 Tenya foi desenhado para pesca vertical com isca natural. Com a montagem Tenya da JLC, permite pescar com camarão ou tiras de choco como isca e atrair predadores de fundo. A técnica, tradicional no Japão, é muito eficaz para esparídeos (sargos, douradas, dentões, pargos e bicas). Usos: jigging, light jigging e pesca vertical com isca natural. Montagem tenya com assist hook duplo e efeito glow (menos a cor nº 7, Rojo Brillos). Como pescar: descer até o fundo e trabalhar devagar e com controle (levantar, deixar cair, segurar), mantendo contato com o fundo. Pela própria JLC, o Nautilus fica na categoria "Tai Rubber", não na seção de jigs.',
    en: 'According to JLC, the Nautilus 1.0 Tenya is designed for vertical fishing with natural bait. With JLC\'s Tenya rig, it lets anglers fish with prawns or strips of cuttlefish as bait and attract bottom predators. The technique, traditional in Japan, is very effective for sea breams (white bream, gilthead bream, dentex, red porgy and pandora). Uses: jigging, light jigging and vertical fishing with natural bait. Tenya rig with double assist hook and glow effect (except colour #7, Rojo Brillos). How to fish it: drop it to the bottom and work it slowly and under control (lift, let fall, hold), keeping contact with the bottom. JLC itself lists the Nautilus under "Tai Rubber", not in its jig section.' },
};

for (const [slug, S] of Object.entries(M)) {
  const a = path.join(DATA, 'jigs', 'jlc-lures', slug + '.json'); const j = lerJson(a);
  const pesos = S.pesos.map(([w]) => w);
  j.sizes = S.pesos.map(([weightG, lengthMm]) => ({ weightG, lengthMm, widthMm: null, priceJpy: null }));
  if (S.cores) j.colors = S.cores.map((name, i) => ({ code: String(i + 1), nameJa: null, name, nameReviewed: false, tags: [], isNew: false, weightsG: pesos, image: null, sourceImage: null, jan: [] }));
  else for (const c of j.colors) c.weightsG = pesos;
  if (S.foto) {
    const dest = path.join(PUBLIC, 'images/jigs/jlc-lures', slug, 'g01.webp');
    const buf = await baixar(S.foto, { binario: true });
    await sharp(buf).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 84 }).toFile(dest + '.tmp');
    fs.renameSync(dest + '.tmp', dest);
  }
  j.description = { ja: '', pt: S.pt, en: S.en };
  if (S.categoria) j.category = S.categoria;
  j.links.manufacturer = S.url;
  j.source = { ...j.source, url: S.url, fetchedAt: HOJE, note: NOTA };
  if (S.vertical) { j.modalidade = 'vertical'; j.modalidadeFonte = { url: S.url, trecho: S.vertical }; }
  gravarJson(a, j);
  console.log(`✓ jlc-lures/${slug}: ${pesos.join(', ')} g; ${j.colors.length} cores${S.vertical ? '; vertical' : ''}`);
}
