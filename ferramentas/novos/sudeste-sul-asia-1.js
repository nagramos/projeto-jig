// Sudeste e Sul da Ásia (pacote GPT de 2026-11-12), só o que foi conferido nos sites oficiais; pesos ≤ 60 g.
//   Perry Fishing (TH): Sea Tiger (3/7/18/25/40/60 g; a linha vai a 175 g), 8 cores com foto.
// Fora: Perry Mod-Jig (a página e o catálogo em PDF ficam atrás de verificação de bot, não contornada), Perry Surf Rider (colher), Kenzi (a decidir),
//   Go-Strike by Versus (as fichas dos jigs estão sem peso e com foto de outro produto), Hinomiya (sem categoria de metal jig),
//   GoodCatch LEAF/LODI/BEE/LASER (já cadastrados) e demais pendentes.   Rodar:  node ferramentas/novos/sudeste-sul-asia-1.js
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, RAIZ, lerJson, gravarJson } from '../lib/comum.js';
const marca = (f, extra) => { gravarFabricante(f); const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a);
  Object.assign(d, { country: f.country, countrySource: 'declarada', manufacturingCountry: null, ...extra, links: { website: f.website } }); gravarJson(a, d); };
marca({ id: 'perry-fishing', name: 'Perry Fishing', country: 'TH', website: 'https://www.perryfishing.com/', summary: 'Marca de iscas de aço inoxidável da Perry Innovations Co., Ltd., de Bang Lamung (Chonburi, Tailândia), conhecida pela linha Sea Tiger. A fabricação na Tailândia não está comprovada.', history: '' },
  { logo: '/images/manufacturers/perry-fishing/logo.png', logoBg: 'light', logoSource: 'Site oficial da marca', headquarters: 'Bang Lamung, Chonburi, Tailândia' });
// Fotos do Sea Tiger: pacote enviado pelo dono (ferramentas/brutos/perry/sea-tiger). O site da Perry bloqueia com verificação de bot quando as imagens
// são pedidas em sequência, por isso as fotos ficam guardadas aqui. A tabela de tamanhos (tabela-de-tamanhos.png) é a oficial.
const B = path.join(RAIZ, 'ferramentas/brutos/perry/sea-tiger') + '/';
const CORES = ['Purple / Light Blue', 'Light Blue / Lime', 'Blue / Orange', 'Pink / Yellow', 'Lime / Light Grey', 'Blue / White', 'Green / Orange', 'Grey / White / Silver'];
const T = [[3, 30], [7, 40], [18, 55], [25, 70], [40, 85], [60, 100]];
await gravarModelo({ fab: 'perry-fishing', slug: 'sea-tiger', name: 'Sea Tiger', url: 'https://www.perryfishing.com/sea-tiger.html', urls: [],
  sizes: T.map(([weightG, lengthMm]) => ({ weightG, lengthMm })),
  colors: CORES.map((name, i) => ({ code: `ST${i + 1}`, name, nameJa: null, weightsG: T.map(t => t[0]), image: `${B}color${i + 1}.jpg` })),
  galeria: [B + 'tamanhos.jpg', B + 'main.png', B + 'embalagens.jpg'], description: '', features: [] });
{ const a = path.join(DATA, 'jigs', 'perry-fishing', 'sea-tiger.json'); const j = lerJson(a);
  j.images.main = j.images.gallery[0]; j.images.gallery = j.images.gallery.slice(1); // a principal não se repete na galeria
  j.description = { ja: '', en: '', pt: 'Isca de aço inoxidável em perfil clássico de peixe-isca, para recolhimento médio a rápido com ação de passeio e zigue-zague, em praia, pedra e estuário, em água salgada e doce, para spinning, jigging e trolling. Vem com anzóis triplos VMC (há embalagem "jig pack", sem anzol). Cadastrado em 3, 7, 18, 25, 40 e 60 g (30 a 100 mm); a linha vai a 175 g. Os 8 códigos de cor (ST1 a ST8) valem para todos os pesos segundo a página, que não os separa por peso.' }; gravarJson(a, j); }

// Mod-Jig: a página e o catálogo da Perry ficam atrás de verificação de bot; os dados e as fotos foram enviados pelo dono em 12/11/2026, tirados da página oficial.
// Tabela oficial: 118 g/140 mm (em breve), 75 g/120 mm, 52 g/100 mm, 30 g/80 mm, 17 g/60 mm, 7 g/40 mm (em breve). Só os disponíveis até 60 g: 17, 30 e 52 g.
// Cores MJ1 a MJ8 (catálogo), com foto de cada uma (enviadas pelo dono).
{
  const R = path.join(RAIZ, 'ferramentas/brutos/perry') + '/';
  const pesos = [17, 30, 52];
  await gravarModelo({ fab: 'perry-fishing', slug: 'mod-jig', name: 'Mod-Jig', url: 'https://perryfishing.com/mod-jig.html', urls: [],
    sizes: [{ weightG: 17, lengthMm: 60 }, { weightG: 30, lengthMm: 80 }, { weightG: 52, lengthMm: 100 }],
    colors: Array.from({ length: 8 }, (_, i) => ({ code: `MJ${i + 1}`, name: `MJ${i + 1}`, nameJa: null, weightsG: pesos, image: R + `mod-jig-mj${i + 1}.jpg` })),
    galeria: [R + 'mod-jig-4.png', R + 'mod-jig-3.png', R + 'mod-jig-embalagem.jpg'], description: '', features: [] });
  const a = path.join(DATA, 'jigs', 'perry-fishing', 'mod-jig.json'); const j = lerJson(a);
  j.images.main = j.images.gallery[0]; j.images.gallery = j.images.gallery.slice(1); // a principal não se repete na galeria j.semFotoIlustrativa = true;
  j.description = { ja: '', en: 'Mod Jigs are designed for medium to high speed retrieves in many varied environments. The Mod-Jig series are a versatile metal lure made from high quality stainless steel.', pt: 'Isca de metal versátil de aço inoxidável, para recolhimento médio a rápido em ambientes variados (praia, pedra e estuário, água salgada e doce), com ação de passeio e zigue-zague que atrai peixes que perseguem iscas pequenas. O uso principal é arremesso e spinning de barco ou da costa; o peso atrás também funciona bem em jigging, com ataques na queda ondulante. Cadastrado em 17 g (60 mm), 30 g (80 mm) e 52 g (100 mm). A linha tem 75 g (120 mm) e, em breve, 7 g (40 mm) e 118 g (140 mm), não cadastrados. As fotos incluem as embalagens, inclusive a nova de 2026. As 8 cores têm código MJ1 a MJ8, com foto de cada uma.' };
  gravarJson(a, j);
}
