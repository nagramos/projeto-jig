// KAZ Craft (Hokkaido): jigs feitos à mão. Lido na loja oficial https://kazcraft.official.ec/ em 2026-11-11.
// Entram thin 33, distan 36, distan 26 e td 40 (um modelo por linha; cada cor é um produto da loja, com foto própria).
// Ficam de fora: Radius 90 (corpo de uretano expandido, não é jig de metal) e as linhas surge, thin43 e distan45 (sem produto publicado).
// Rodar:  node ferramentas/novos/kaz-craft.js   (pode ser repetido; baixa as fotos que faltam)
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

const SHOP = 'https://kazcraft.official.ec/';
const IMG = 'https://baseec-img-mng.akamaized.net/images/item/origin/';
gravarFabricante({ id: 'kaz-craft', name: 'KAZ Craft', nameJa: 'kaz craft', country: 'JP', website: SHOP,
  summary: 'Marca artesanal de Hokkaido que faz à mão metal jigs de chumbo duro com revestimento de uretano e aplique de abalone, para sakura-masu e amame do mar, hirame e peixes de couro, além de trutas de lago. A loja libera lotes por data e esgota rápido.', history: '' });
const mp = path.join(DATA, 'manufacturers', 'kaz-craft.json'); const md = lerJson(mp);
Object.assign(md, { country: 'JP', countrySource: 'declarada', links: { website: SHOP } }); gravarJson(mp, md);

const modelos = [
  { slug: 'thin-33', name: 'thin 33', peso: 33, mm: 90, cat: '3803342',
    d: 'Jig artesanal fino e largo, com peso atrás: wobbling curto na recolha lenta e wobble-roll maior ao acelerar. 33 g ±2, 90 mm, chumbo duro com olhal de aço de 1 mm passante e revestimento de uretano. Para sakura-masu e amame do mar, hirame e peixes de couro. Todas as cores estavam esgotadas na consulta.',
    c: [[39493184, 'ブラックシェル 日本アワビ', '4bd94089c851865dad3a09fb79e2c36a'], [41170694, 'ブラックシェル メキシコアワビ', '596e6e934fce8ccc9b9e3e3d6ce41fe8'], [73079220, 'Eグリーングロー 日本アワビ', '08d0b3ea4a48298ebfbfbefe2f197431'],
      [42638752, 'ピンクシェルPM 日本アワビ', 'ecc9018eca5337a8240a6decaaa91932'], [56524145, 'フルピンクシェル メキシコアワビ', '002835c74d18e93391144ee1451afbe4'], [43097592, 'アカキンPMピンクベリー', '9d6a7df150778084173477ac741648d9'],
      [133874396, 'ネイビーイワシケイムラ', '8d09a45a3684fc0062fa85505bce8e78'], [82661959, 'Eグリーン', 'bc13431580adea3f9441067485e627d7'], [41170749, 'オリーブブルーパープル', 'd2c87b360aa350d1807ba98042beea68']] },
  { slug: 'distan-36', name: 'distan 36', peso: 36, mm: 95, cat: '3803341',
    d: 'Jig artesanal esbelto de 95 mm e peso atrás, com cantos vivos para um nado cortante: wobbling lento e curto, mais largo com a velocidade. 36 g ±2, chumbo duro, olhal de aço de 1 mm passante, uretano e aplique de abalone. Para sakura-masu e amame do mar, hirame e peixes de couro. Todas as cores estavam esgotadas na consulta.',
    c: [[41170965, 'ブラックシェル メキシコアワビ', '03da29ef9bbed11cefda8602e43ebfbc'], [41170986, 'ブラックシェル 日本アワビ', '91998d806f1da2cd5034d8fde977516a'], [73071801, 'Eグリーングロー 日本アワビ', '32062b86831595803175dc3344a5457c'],
      [42638862, 'ピンクシェルPM 日本アワビ', '400ac0653d8e4ee1437e5d75f8dc2eb5'], [56462145, 'フルピンクシェル メキシコアワビ', '76701f233856f4af97a73125fe92d8a9'], [96946038, 'ネイビーイワシケイムラ', '66b01088eb0a4222b4e52d08559950ae'],
      [43097611, 'アカキンPMピンクベリー', 'ffbdec5963b41b899518db1582aed802'], [84608224, 'Eグリーン', 'eda830f4775e33208496c01f0632de3b'], [41170804, 'オリーブブルーパープル', '23162d838929d43261763388797636de']] },
  { slug: 'distan-26', name: 'distan 26', peso: 26, mm: 75, cat: '5695137',
    d: 'Versão pequena e larga do distan, de 75 mm e peso atrás, para trutas de lago até a beira rasa do surf; wobbling largo e boa distância de lançamento; aceita twitch e jerk curto. 26 g ±2, chumbo duro, olhal de aço de 1 mm passante, uretano e abalone. Cores em "em breve" na consulta.',
    c: [[83699156, 'ブラックシェル 日本アワビ', '06ac25d986f1aa2995569725c33fa9f4'], [165615745, 'ネイビーブラックシェル 日本アワビ', '99d33f60dd09210575018a91fc43acf3'], [91910561, 'アカキンPMピンクベリーシェル', 'efcf37b7ccdf00a6df62be0d09e81fdf'],
      [83699177, 'ピンクゴールドシェルG PM', '65e63be72d4a7eb2f9ca1a1a5740ccc1'], [165615541, 'EグリキンPMシェル', 'bd136b3f760f48b1773ad8311e434837']] },
  { slug: 'td-40', name: 'td 40', peso: 40, mm: 90, cat: '6509443',
    d: 'Híbrido das linhas thin e distan: o wobbling e a manutenção de profundidade do thin com o alcance e a operação do distan. 40 g ±2, 90 mm, peso atrás, chumbo duro, olhal de aço de 1 mm passante, uretano e abalone. Para sakura-masu e amame do mar, hirame e peixes de couro. Cores em "em breve" na consulta.',
    c: [[106549967, 'ブラックシェル メキシコアワビ', '2907a3fd76b41bf013c7278acf2f19fc'], [101051687, 'ネイビーブラックシェル 日本アワビ', 'ed60f9d7c1fb283992ee41c0022026d8'], [165614516, 'EグリキンPM', 'be6ac41ed0b9366c90ad5f805cea24f0'],
      [165617144, 'ピンクゴールドPMシェル', '9fd3e0a3c9d229657ad3086cb17455ee'], [125999838, 'アカキンシェルPMピンクベリー', '0273d15cefaeb859a81104551902d479'], [165615199, 'マジョーラパープル', '372b1f6bc79e4966e31d41c5bfa1e001'], [165615009, 'ネイビーイワシアルミ', '18f5d75b70acdea7eb42bb030a370c67']] },
];
for (const m of modelos) {
  const colors = m.c.map(([id, nome, foto], i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: nome, name: nome, image: IMG + foto + '.jpg', fonte: `${SHOP}items/${id}` }));
  await gravarModelo({ fab: 'kaz-craft', slug: m.slug, name: m.name, nameJa: m.name, url: `${SHOP}categories/${m.cat}`, sizes: [{ weightG: m.peso, lengthMm: m.mm }], colors, description: '', features: [], galeria: [] });
  const a = path.join(DATA, 'jigs', 'kaz-craft', m.slug + '.json'); const j = lerJson(a); j.description.pt = m.d; gravarJson(a, j);
}
