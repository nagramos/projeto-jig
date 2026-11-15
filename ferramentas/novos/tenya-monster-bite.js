// CSV "jigs-novos 2026-11-14", itens de tenya/inchiku com até 60 g (exceção autorizada pelo dono): dados mínimos (peso e foto) da loja europeia monster-bite.com,
// porque não achei página oficial de cada um. Ficam de fora os que passam de 60 g e as marcas sem site confirmado (Compass, Decoy).
import { gravarModelo } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';
import path from 'node:path';
const MB = 'https://www.monster-bite.com/en/';
const IMG = 'https://bunny-wp-pullzone-33ldujmef9.b-cdn.net/wp-content/uploads/';
const itens = [
  { fab: 'daiwa', slug: 'kohga-free-rig-tenya-ss', name: 'Kohga Free Rig Tenya SS', nameJa: '紅牙 フリーリグ テンヤ SS', page: 'daiwa-kohga-free-rig-tenya-ss-free-rig-45g-2/', img: '2026/08/4550133687396.jpg', sizes: [45], cores: [],
    pt: 'Tenya (tai-rabá de cabeça de chumbo) para pargo-vermelho da linha Kohga, da Daiwa, em montagem free rig. Peso de 45 g. Entrou por decisão do dono (fora do padrão de metal jig); dados e foto vêm de uma loja europeia, porque a página oficial não foi encontrada.' },
  { fab: 'hayabusa', slug: 'se105-muso-snapper-tenya-inchiku', name: 'SE105 Muso Snapper Tenya-Inchiku', nameJa: '無双真鯛 貫撃遊動テンヤ SE105', page: 'hayabusa-se-105-muso-snapper-tenya-inchiku-56g-2/', img: '2026/04/SE105-6.png', sizes: [11, 56], cores: [],
    pt: 'Tenya móvel (inchiku) para pargo da série Muso Snapper, da Hayabusa. Pesos de 11 e 56 g (a linha também tem mais pesos). Entrou por decisão do dono (fora do padrão de metal jig); dados e foto vêm de uma loja europeia, porque a página oficial não foi encontrada.' },
  { fab: 'jackall', slug: 'namarishiki-binbin-tenya-taimu', name: 'Namarishiki Binbin Tenya Taimu', nameJa: '鉛式 ビンビン テンヤ タイム', page: 'jackall-namarishiki-binbin-tenya-taimu-56g-chart-glow-gold-flake-2/', img: '2026/04/4525807274424.jpg', sizes: [56], cores: [['Chart Glow Gold Flake']],
    pt: 'Tenya de chumbo (namari-shiki) da série Binbin, da Jackall, para pargo. Peso de 56 g. Entrou por decisão do dono (fora do padrão de metal jig); dados e foto vêm de uma loja europeia, porque a página oficial não foi encontrada.' },
  { fab: 'jlc-lures', slug: 'nautilus-1-0-tenya', name: 'Nautilus 1.0 Tenya', nameJa: null, page: 'jlc-nautilus-1-0-tenya-60g-2/', img: '2026/05/NAUTILUS-TENYA-10-ROJO.jpg', sizes: [60], cores: [['Pink'], ['Green'], ['Red Shiny']],
    pt: 'Tenya da linha Nautilus 1.0, da JLC. Peso de 60 g, em três cores. Entrou por decisão do dono (fora do padrão de metal jig); dados e foto vêm de uma loja europeia, porque a página oficial não foi encontrada.' },
  { fab: 'damiki-japan', slug: 'big-mouse', name: 'Big Mouse', nameJa: null, page: 'damiki-big-mouse-50g-04-2/', img: '2026/04/4571261491563-damiki-big-mouse-50g-04.jpg', sizes: [50], cores: [],
    pt: 'Jig da Damiki Japan, em 50 g (a loja lista também 80 e 120 g, que ficam acima do limite do catálogo). Dados mínimos: peso e foto de uma loja europeia, porque a página oficial não foi encontrada.' },
];
for (const it of itens) {
  await gravarModelo({ fab: it.fab, slug: it.slug, name: it.name, nameJa: it.nameJa, url: MB + it.page, sizes: it.sizes.map(weightG => ({ weightG })),
    colors: it.cores.map(([name], i) => ({ code: String(i + 1).padStart(2, '0'), name, nameJa: null, weightsG: it.sizes })), galeria: [IMG + it.img], description: '', features: [] });
  const a = path.join(DATA, 'jigs', it.fab, it.slug + '.json'); const j = lerJson(a);
  j.images.main = j.images.gallery[0] || j.images.main; j.images.gallery = []; j.description.pt = it.pt; j.status = 'extracted'; gravarJson(a, j);
}
