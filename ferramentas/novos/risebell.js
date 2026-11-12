// RiseBell (ライズベル, Toyohashi, Aichi; operada por DFR International Trade): jig 銀麗 (Ginrei) 50 g. Loja Jimdo própria (catálogo /online/ sem página por modelo);
// as 4 cores do 50 g foram recortadas da foto oficial das quatro cores. 170 g fica de fora. Entra por decisão do dono (página compartilhada). Rodar: node ferramentas/novos/risebell.js
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, RAIZ, lerJson, gravarJson } from '../lib/comum.js';
gravarFabricante({ id: 'risebell', name: 'RiseBell', nameJa: 'ライズベル', country: 'JP', website: 'https://www.risebell.club/', summary: 'Marca nova da baía de Ise (Aichi), de Toyohashi, vendida pela DFR International Trade, com loja online própria e revendedores em lojas Tackle Berry e outras. O jig Ginrei foi pensado para jigging na baía de Ise, com a colaboração do barco de pesca Daisan Ginrōmaru.', history: '' });
{ const a = path.join(DATA, 'manufacturers', 'risebell.json'); const d = lerJson(a);
  Object.assign(d, { country: 'JP', countrySource: 'declarada', manufacturingCountry: null, headquarters: 'Toyohashi, Aichi', logo: '/images/manufacturers/risebell/logo.png', logoBg: 'light', logoSource: 'Site oficial da marca', links: { website: 'https://www.risebell.club/' } }); gravarJson(a, d); }
const B = path.join(RAIZ, 'ferramentas/brutos/risebell') + '/';
const cor = (i, ja, en, f) => ({ code: String(i).padStart(2, '0'), name: en, nameJa: ja, weightsG: [50], image: B + f });
await gravarModelo({ fab: 'risebell', slug: 'ginrei', name: 'Ginrei', nameJa: '銀麗', url: 'https://www.risebell.club/online/', urls: ['https://www.risebell.club/'],
  sizes: [{ weightG: 50 }],
  colors: [cor(1, '青', 'Blue', 'cor-azul.jpg'), cor(2, '赤金', 'Red Gold', 'cor-vermelho-ouro.jpg'), cor(3, '黒（銀狼丸モデル）', 'Black (Ginrōmaru model)', 'cor-preto.jpg'), cor(4, 'チャート', 'Chartreuse', 'cor-chartreuse.jpg')],
  galeria: [B + 'g50a.jpg'], description: '', features: [] });
const a = path.join(DATA, 'jigs', 'risebell', 'ginrei.json'); const j = lerJson(a);
if (j.images.gallery.length) { j.images.main = j.images.gallery[0]; j.images.gallery = j.images.gallery.slice(1); }
j.description = { ja: '', en: '', pt: 'Jig de centro de gravidade assimétrico e centralizado, feito para qualquer pesqueiro, a partir de testes no Pacífico e no mar do Japão: nada bonito, brilha e tem queda sedutora; um espelho na parte de trás reforça o flash para peixes que vêm por baixo e por trás. O 50 g foi calibrado para arremessos fáceis em costa e barco, com silhueta pequena compensada por muito flash; serve para bonito, dourado, peixes azuis e também peixes de fundo. A linha tem também um 170 g (fora do catálogo). A loja oficial é um catálogo com todos os produtos numa página só, sem página própria por modelo, e não informa comprimento em mm.' };
gravarJson(a, j);
