// Kenzi Fishing (ID): marca de loja indonésia (loja Shopify própria), entra por decisão do dono. Fotos e logo enviados pelo dono.
//   Salsa Metal Jig: só 60 g (a linha tem 80 e 100 g, não cadastrados), 5 cores SS1 a SS5 recortadas da tabela de cores da página.
//   As imagens do vendedor trazem marca d'água de outra loja ("PUTRI Fishing"); os recortes usados não incluem a marca d'água.
// Rodar:  node ferramentas/novos/kenzi.js   (pode ser repetido)
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, RAIZ, lerJson, gravarJson } from '../lib/comum.js';
gravarFabricante({ id: 'kenzi', name: 'Kenzi', country: 'ID', website: 'https://kenzifishing.com/', summary: 'Marca indonésia de iscas, jigs e equipamento de pesca vendida na loja Kenzi Fishing (preços em rupias). A origem empresarial e a fabricação não foram verificadas em documento independente.', history: '' });
{ const a = path.join(DATA, 'manufacturers', 'kenzi.json'); const d = lerJson(a);
  Object.assign(d, { country: 'ID', countrySource: 'declarada', manufacturingCountry: null, logo: '/images/manufacturers/kenzi/logo.png', logoBg: 'light', logoSource: 'Enviado pelo dono do projeto', links: { website: 'https://kenzifishing.com/' } }); gravarJson(a, d); }
const R = path.join(RAIZ, 'ferramentas/brutos/kenzi/salsa') + '/';
await gravarModelo({ fab: 'kenzi', slug: 'salsa', name: 'Salsa Metal Jig', url: 'https://kenzifishing.com/products/metal-jig-kenzi-salsa-60gr-80gr-100gr-umpan-pancing', urls: [],
  sizes: [{ weightG: 60 }], colors: [1, 2, 3, 4, 5].map(k => ({ code: `SS${k}`, name: `SS${k}`, nameJa: null, weightsG: [60], image: R + `ss${k}.png` })),
  galeria: [R + 'principal.png'], description: '', features: [] });
{ const a = path.join(DATA, 'jigs', 'kenzi', 'salsa.json'); const j = lerJson(a);
  j.images.main = j.images.gallery[0]; j.images.gallery = [];
  j.description = { ja: '', en: 'KENZI SALSA METAL JIG. Detailed specifications can be seen in the picture. Ready stock.', pt: 'Metal jig da Kenzi com corpo prateado de escamas e barriga luminosa (G.I.D, fosforescente), que brilha no escuro. Cadastrado só em 60 g; a linha tem também 80 e 100 g, não cadastrados. 5 cores (SS1 a SS5). A página do fabricante não informa o comprimento (as especificações estão em imagem).' };
  gravarJson(a, j); }
