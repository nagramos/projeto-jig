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

// Sardine Metal Jig: 20, 40 e 60 g (a linha tem 80, 100 e 150 g, não cadastrados). 5 cores JC1 a JC5 (nomes da loja, em indonésio: silver, hijau = verde, pink, biru = azul, merah = vermelho).
{
  const S = path.join(RAIZ, 'ferramentas/brutos/kenzi/sardine') + '/';
  const NOMES = ['Silver', 'Green (hijau)', 'Pink', 'Blue (biru)', 'Red (merah)'];
  await gravarModelo({ fab: 'kenzi', slug: 'sardine', name: 'Sardine Metal Jig', url: 'https://kenzifishing.com/products/metal-jig-kenzi-sardine-20gr-40gr-60gr-80gr-100gr-150gr-umpan-pancing', urls: [],
    sizes: [{ weightG: 20 }, { weightG: 40 }, { weightG: 60 }], colors: NOMES.map((name, i) => ({ code: `JC${i + 1}`, name, nameJa: null, weightsG: [20, 40, 60], image: S + `jc${i + 1}.png` })),
    galeria: [S + 'principal.png'], description: '', features: [] });
  const a = path.join(DATA, 'jigs', 'kenzi', 'sardine.json'); const j = lerJson(a);
  j.images.main = j.images.gallery[0]; j.images.gallery = [];
  j.description = { ja: '', en: 'KENZI SARDINE METAL JIG. Detailed specifications can be seen in the picture. Ready stock.', pt: 'Metal jig da Kenzi com listras luminosas (G.I.D, fosforescente) que brilham no escuro e acabamento holográfico. Cadastrado em 20, 40 e 60 g; a linha tem também 80, 100 e 150 g, não cadastrados. 5 cores (JC1 a JC5). A página do fabricante não informa o comprimento (as especificações estão em imagem).' };
  gravarJson(a, j);
}

// Molly (85 mm, 20,4 g): a loja chama de "Metal Jig", mas a isca é do tipo VIB (vibração: corpo de peixe com nadadeira, olhais no dorso, na barriga e na cauda, com anzóis triplos).
// VIB normalmente fica de fora do catálogo; entra por pedido do dono, com aviso na descrição. 5 cores MO1 a MO5 recortadas da tabela da página (sem a marca d'água de outra loja).
{
  const M = path.join(RAIZ, 'ferramentas/brutos/kenzi/molly') + '/';
  await gravarModelo({ fab: 'kenzi', slug: 'molly', name: 'Molly', url: 'https://kenzifishing.com/products/kenzi-molly-85mm-20-4gr-metal-jig-umpan-pancing-lure-mancing-tiruan-ikan-air-lau', urls: [],
    sizes: [{ weightG: 20.4, lengthMm: 85 }], colors: [1, 2, 3, 4, 5].map(k => ({ code: `MO${k}`, name: `MO${k}`, nameJa: null, weightsG: [20.4], image: M + `mo${k}.png` })),
    galeria: [M + 'principal.png'], description: '', features: [] });
  const a = path.join(DATA, 'jigs', 'kenzi', 'molly.json'); const j = lerJson(a);
  j.images.main = j.images.gallery[0]; j.images.gallery = [];
  j.description = { ja: '', en: 'KENZI MOLLY 85mm 20.4gr Metal Jig - Fishing Lure, Artificial Saltwater & Freshwater Fish Hard Bait.', pt: 'ATENÇÃO: a loja chama de "Metal Jig", mas pelo formato (corpo de peixe com nadadeira dorsal, olhais no dorso, na barriga e na cauda, e anzóis triplos) parece ser uma isca de vibração do tipo VIB. Está no Jigpedia a pedido do dono. 85 mm e 20,4 g, em 5 cores (MO1 a MO5), para água salgada e doce.' };
  gravarJson(a, j);
}
