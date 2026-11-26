// Neap Tackle (AU), catálogo completo dos jigs (o teto de 60 g foi suspenso para esta marca em 23/11).
//   Lil Dweller (60/80 g), The Fornicator (130/180 g), Bottom Dweller (150/250/350 g), Chubee (100/150/200 g), The Kaiten (100/150/200 g).
// Fonte: loja oficial Shopify (neaptackle.com/products.json), conferida em 26/11/2026. Sem preços (não verificados por peso).
// Fora: Wog Heads (cabeça com saia para trolling), Sabikis (chicote de anzóis), assist hooks, vales e roupas.
// Cores por peso: todas as combinações de cor × peso oferecidas na loja (com ou sem estoque no dia).
// Rodar:  node ferramentas/novos/neap-tackle-completo.js   (pode ser repetido)
import fs from 'node:fs';
import path from 'node:path';
import { gravarModelo } from './montar.js';
import { DATA, PUBLIC, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const HOST = 'neaptackle.com', FAB = 'neap-tackle', HOJE = '2026-11-26';
const W = s => { const m = String(s || '').match(/(\d+(?:\.\d+)?)\s*(?:g|gm)(?![a-z])/i); return m ? parseFloat(m[1]) : null; };
const limpaCor = s => String(s).replace(/^\d+\.\s*/, '').replace(/\s*\/\s*/g, '/').replace(/\bbelly\b/i, 'Belly').trim();
const produtos = (await baixar(`https://${HOST}/products.json?limit=250`).then(JSON.parse)).products;

// Descrições: `en` é o texto oficial da Neap (em inglês, a língua original), sem as listas de cores e pesos; `pt` é tradução fiel.
const M = {
  'lil-dweller': { name: 'Lil Dweller',
    en: 'The Lil Dweller is the baby brother to our popular Bottom Dweller, developed alongside our girl Stevie to get the next generation of jiggers hooked. Designed to imitate small baitfish feeding near the bottom or moving through the water column, its compact profile, flash, and holographic finish make it irresistible to predatory fish. Bounce it along the bottom and it mimics a wounded baitfish. Work it through the water column and it darts like a fleeing one. Either way, it\'s built to trigger strikes. The assist hooks and skirt add lifelike movement, creating that irresistible "easy meal" action predators can\'t ignore. Small Jig. Big bites.',
    pt: 'O Lil Dweller é o "irmão mais novo" do conhecido Bottom Dweller, desenvolvido com a Stevie, filha do fundador, para fisgar a nova geração de pescadores de jig. Foi desenhado para imitar peixinhos que se alimentam perto do fundo ou se deslocam na coluna d\'água; o perfil compacto, o brilho e o acabamento holográfico o tornam irresistível para os predadores. Quicado no fundo, imita uma isca ferida; trabalhado na coluna d\'água, dispara como uma isca em fuga. De um jeito ou de outro, foi feito para provocar ataques. Os assist hooks e a saia acrescentam movimento natural, criando a ação de "refeição fácil" que os predadores não ignoram. Jig pequeno, ataques grandes.' },
  'the-fornicator': { slug: 'fornicator', name: 'The Fornicator',
    en: 'The Fornicator is a life-like jig modelled off the humble pilchard (Mullie). They have a rear-weighted body design, which has amazing stability when free-falling. Taper the main line on the fall, and they sink like a rocket. Short, sharp lifts and twitches bring the jig into action, falling side to side. This action simulates a dying Pilchard, a pelagic and demersal fish, which finds them irresistible. Armed with our custom assist hardware, these jigs are a must have in the tackle bag.',
    pt: 'O Fornicator é um jig realista inspirado na sardinha australiana (pilchard, conhecida localmente como "Mullie"). O corpo tem o peso concentrado na traseira, o que dá grande estabilidade na queda livre. Controlando a linha na descida, ele afunda como um foguete. Levantadas curtas e secas e toques de ponta de vara colocam o jig em ação, caindo de um lado para o outro. Essa ação imita uma sardinha morrendo, que peixes pelágicos e de fundo acham irresistível. Vem armado com os assist hooks próprios da marca.' },
  'bottom-dweller': { name: 'Bottom Dweller', categoria: 'jig-hibrido', // decisão do dono em 26/11: a Neap o chama de "custom hybrid jig"
    en: 'The Bottom Dweller is our custom hybrid jig designed after our favourite bait fish, the Rosy Threadfin Bream. With its curved wide base and high tow point, the BD free falls eyes up and sits on the sea floor upright. We believe this helps the triple snelled hooks from getting caught up on any structure. Our assist hooks are made by BKK, tied with Japanese Kevlar, quality Japanese terminals and colour matched squid skirts. All with custom silver scales, and ULTRA bright lumo paint to match the colour of the BD head.',
    pt: 'O Bottom Dweller é o jig híbrido próprio da Neap, desenhado a partir da isca preferida da marca, o rosy threadfin bream (Nemipterus). Com a base larga e curva e o ponto de tração alto, o BD cai em queda livre com os olhos para cima e assenta de pé no fundo; segundo a marca, isso ajuda a evitar que os três anzóis encastoados enrosquem na estrutura. Os assist hooks são da BKK, amarrados com kevlar japonês, com terminais japoneses de qualidade e saias de lula na cor do jig. Todos têm escamas prateadas e tinta luminosa ("lumo") muito forte na cor da cabeça.' },
  'chubee': { name: 'Chubee',
    en: 'As the name suggests, this jig features a short, compact profile, built for big results. Fully rigged and ready to drop straight out of the packet, each weight class comes pre-tied with premium double squid assist hooks: 100 g and 150 g with 3/0 double squid assists; 200 g with 5/0 double squid assists. Ideal for super slow pitch jigging, this lure drives demersals into a spin. The stumpy profile gives it a wide, erratic wobble on the lift and an irresistible fall, holding perfectly in the strike zone. A firm favourite among Western Australian red fishos.',
    pt: 'Como o nome sugere, é um jig de perfil curto e compacto, feito para grandes resultados. Vem montado e pronto para descer direto da embalagem: cada peso já traz assist hooks duplos com saia de lula (100 e 150 g com 3/0; 200 g com 5/0). Ideal para super slow pitch jigging, segundo a Neap; deixa os peixes de fundo agitados. O perfil atarracado dá um rebolado largo e irregular na subida e uma queda irresistível, que segura a isca na zona de ataque. É um dos preferidos dos pescadores de peixes vermelhos (red fish) da Austrália Ocidental.',
    vertical: 'Ideal for super slow pitch jigging, this lure drives demersals into a spin.' },
  'the-kaiten': { slug: 'kaiten', name: 'The Kaiten',
    en: 'The Kaiten in Japanese means "Heaven Shaker". Engineered for serious slow pitch and high-pitch jigging, the Kaiten drops fast and flutters hard, exactly what you want when chasing snapper, kingfish, amberjack, or all manner of demersal reef species in deeper water. Its torpedo-like descent gets you to the strike zone quickly, while the exaggerated flutter on the lift creates irresistible action, even with minimal rod input. Designed with extended hang time, the Kaiten holds in the water column longer, giving predators more time to strike. Whether you\'re fishing in current, on reef edges, or slow drifting structure, this jig performs when others get ignored. Ideal for offshore jigging, boat fishing, and targeting pressured fish in both shallow and deep water.',
    pt: 'Kaiten, em japonês, significa "sacudidor do céu", segundo a Neap. Projetado para slow pitch e high pitch jigging, o Kaiten desce rápido e ondula forte: exatamente o que se quer atrás de snapper, olho-de-boi (kingfish), amberjack e todo tipo de peixe de recife em águas mais fundas. A descida de torpedo leva a isca depressa à zona de ataque, e a ondulação exagerada na subida cria uma ação irresistível mesmo com pouco trabalho de vara. Desenhado para ficar mais tempo suspenso, ele se mantém na coluna d\'água por mais tempo e dá aos predadores mais chance de atacar. Na correnteza, na borda do recife ou à deriva lenta sobre estruturas, rende quando outros são ignorados. Ideal para jigging embarcado, em mar aberto, e para peixes pressionados em águas rasas e fundas.',
    vertical: 'Engineered for serious slow pitch and high-pitch jigging, the Kaiten drops fast and flutters hard' },
};

// Lil Dweller: as fotos 002 a 004 eram cópias da Rainbow (refeitas em 26/11 com a foto de cada cor) e a galeria repetia as cores; a galeria é apagada.
const pastaLil = path.join(PUBLIC, 'images/jigs', FAB, 'lil-dweller');
for (const f of ['g01.webp', 'g02.webp', 'g03.webp']) fs.rmSync(path.join(pastaLil, f), { force: true });

for (const [handle, S] of Object.entries(M)) {
  const p = produtos.find(x => x.handle === handle); if (!p) { console.log('   ? sem produto', handle); continue; }
  const slug = S.slug || handle, url = `https://${HOST}/products/${handle}`;
  const oc = p.options.find(o => /colou?r/i.test(o.name)), ow = p.options.find(o => /size|weight/i.test(o.name));
  const porCor = new Map();
  for (const v of p.variants) {
    const cor = limpaCor(v[`option${oc.position}`]), w = W(v[`option${ow.position}`]);
    let img = v.featured_image?.src || null;
    // Lil Dweller: as fotos não estão ligadas às variantes; casar pelo nome do arquivo
    if (!img) img = p.images.find(i => i.src.toLowerCase().replace(/[_\s]/g, '').includes(cor.toLowerCase().replace(/[\/\s]/g, '')))?.src || null;
    if (!porCor.has(cor)) porCor.set(cor, { name: cor, weightsG: [], image: img });
    porCor.get(cor).weightsG.push(w);
  }
  const pesos = [...new Set([...porCor.values()].flatMap(c => c.weightsG))].sort((a, b) => a - b);
  const colors = [...porCor.values()].map((c, i) => ({ code: String(i + 1).padStart(2, '0'), name: c.name, nameJa: null, weightsG: [...new Set(c.weightsG)].sort((a, b) => a - b), image: c.image }));
  const usadas = new Set(colors.map(c => c.image));
  const galeria = p.images.map(i => i.src).filter(s => !usadas.has(s) && !/\.heic(\?|$)/i.test(s)).slice(0, 3);
  await gravarModelo({ fab: FAB, slug, name: S.name, url, urls: [], sizes: pesos.map(weightG => ({ weightG })), colors, galeria, description: '', features: [] });
  const a = path.join(DATA, 'jigs', FAB, slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: S.en, pt: S.pt };
  if (S.categoria) j.category = S.categoria;
  j.source.note = `Pesos, cores e fotos da loja oficial da Neap Tackle (${HOJE}). Texto em inglês: original da página do produto, sem as listas de cores e pesos; português: tradução fiel. Preços não cadastrados (não verificados por peso).`;
  if (S.vertical) { j.modalidade = 'vertical'; j.modalidadeFonte = { url, trecho: S.vertical }; }
  gravarJson(a, j); await pausa(300);
}
