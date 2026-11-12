// Blue Marlin (HK, Central): "Super Tuna", conjunto de 3 iscas de trolling de alumínio (3 × 150 mm, 285 g o conjunto, com anzóis Mustad Big Game).
// ENTRA POR DECISÃO DO DONO, como exceção: é isca de TROLLING para marlim e atum (não é metal jig de arremesso) e passa de 60 g (o conjunto pesa 285 g; ~95 g por isca).
// Dados da página oficial; fotos 1 e 2 enviadas pelo dono (a 3ª, de um pescador no barco, parece gerada por IA e não foi usada).
// Rodar:  node ferramentas/novos/blue-marlin.js   (pode ser repetido)
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, RAIZ, lerJson, gravarJson } from '../lib/comum.js';
gravarFabricante({ id: 'blue-marlin', name: 'Blue Marlin', country: 'HK', website: 'https://bluemarlin-fishing.com/', summary: 'Marca de equipamento de pesca de mar ("Saltwater Fishing Tackle. Since 1955") com loja própria e endereço em Central, Hong Kong; linhas de molinetes, varas, iscas de trolling e de pesca vertical. A fabricação não está confirmada.', history: '' });
{ const a = path.join(DATA, 'manufacturers', 'blue-marlin.json'); const d = lerJson(a);
  Object.assign(d, { country: 'HK', countrySource: 'declarada', manufacturingCountry: null, headquarters: 'Central, Hong Kong', logo: '/images/manufacturers/blue-marlin/logo.png', logoBg: 'light', logoSource: 'Site oficial da marca (enviado pelo dono)', links: { website: 'https://bluemarlin-fishing.com/' } }); gravarJson(a, d); }
const R = path.join(RAIZ, 'ferramentas/brutos/blue-marlin') + '/';
await gravarModelo({ fab: 'blue-marlin', slug: 'super-tuna', name: 'Super Tuna', url: 'https://bluemarlin-fishing.com/product/trolling-lures-blue-marlin-tuna-150-mm-230-g/', urls: [],
  sizes: [{ weightG: 285, lengthMm: 150 }], colors: [], galeria: [R + 'super-tuna-1.webp', R + 'super-tuna-2.png'], description: '', features: [] });
{ const a = path.join(DATA, 'jigs', 'blue-marlin', 'super-tuna.json'); const j = lerJson(a);
  j.images.main = j.images.gallery[0]; j.images.gallery = j.images.gallery.slice(1); j.semFotoIlustrativa = true;
  j.description = { ja: '', en: 'Blue Marlin Super Tuna: a school of three 150 mm squid-shaped trolling lures on a 1.80 mm super line (150 lb), with three 10/0 Mustad Big Game hooks. The bait weighs 285 g.', pt: 'ATENÇÃO: é uma isca de TROLLING para marlim e atum, não um metal jig de arremesso, e o conjunto pesa 285 g (cerca de 95 g por isca), bem acima do limite de 60 g do catálogo. Está no Jigpedia por decisão editorial. Conjunto de 3 iscas de alumínio prateadas em forma de lula, de 150 mm cada, em 2 m de linha de 1,80 mm (150 lb), com 3 anzóis Mustad Big Game 10/0. Para trolling em água doce e salgada, até 18 km/h e 12 m de profundidade. O endereço da página do produto indica 230 g, mas o título e o texto dizem 285 g.' };
  gravarJson(a, j); }
