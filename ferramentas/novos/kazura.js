// Kazura (AU), micro jigs da Cast Series ("Jigzura"): Leaf (5 g) e Gar (15 g), 5 cores cada.
// Fonte: loja oficial Shopify (kazura.com.au/collections/micro-jigs/products.json), conferida em 01/12/2026.
// A coleção tem 5 produtos: Leaf 5g, Gar 15g e três kits com os mesmos jigs (Leaf 5 cores, Gar 5 cores e Jigzura 10 peças),
// que não viram fichas. Fora da coleção a loja só vende linha (Apex 8X braid) e bonés. Sem preços (loja em AUD).
// Comprimentos não aparecem na loja. Corpo de chumbo maciço com casca de resina epóxi transparente (construção "through-wire").
// Rodar:  NODE_USE_ENV_PROXY=1 node ferramentas/novos/kazura.js   (pode ser repetido)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, PUBLIC, baixar, lerJson, gravarJson, pausa } from '../lib/comum.js';

const HOST = 'kazura.com.au', FAB = 'kazura', HOJE = '2026-12-01';
const produtos = (await baixar(`https://${HOST}/collections/micro-jigs/products.json?limit=250`).then(JSON.parse)).products;

gravarFabricante({ id: FAB, name: 'Kazura', country: 'AU', website: `https://${HOST}/` });
{
  const a = path.join(DATA, 'manufacturers', FAB + '.json'); const f = lerJson(a);
  // logo oficial do cabeçalho da loja (PNG transparente), aparado
  const logo = `https://${HOST}/cdn/shop/files/Copy_of_Copy_of_Copy_of_Kazura-removebg-preview.png`;
  const destino = path.join(PUBLIC, 'images/manufacturers', FAB, 'logo.png');
  if (!fs.existsSync(destino)) {
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    await sharp(await baixar(logo, { binario: true })).trim().png().toFile(destino);
  }
  Object.assign(f, {
    logo: `/images/manufacturers/${FAB}/logo.png`, logoBg: 'light', logoSource: logo,
    summary: {
      pt: 'Marca australiana de pesca ("Australian owned") que começou com a linha multifilamento Apex 8X, feita com fibra japonesa IZANAS, e passou aos micro jigs com a Cast Series (Jigzura): Leaf de 5 g e Gar de 15 g, de núcleo de chumbo com casca de resina epóxi. Loja própria; a cidade-sede e o local de fabricação não são informados.',
      en: 'Australian-owned fishing brand that started with the Apex 8X braid, made with Japanese IZANAS fibre, and moved into micro jigs with the Cast Series (Jigzura): the 5 g Leaf and the 15 g Gar, with a lead core inside a clear epoxy resin shell. Own online store; the home city and the place of manufacture are not stated.',
    },
    countrySource: 'declarada', manufacturingCountry: null,
    summaryType: 'fonte', summarySources: [`https://${HOST}/pages/about-us`, `https://${HOST}/collections/micro-jigs`],
  });
  gravarJson(a, f);
}

// Descrições: `en` é o texto oficial da Kazura, sem o aviso de lote limitado, a lista de cores e os links para os kits; `pt` é tradução fiel.
const M = {
  'leaf-5g-micro-jig': { slug: 'leaf', name: 'Leaf',
    en: 'Cast Series | Compact Micro Jig. Compact epoxy micro jig with a balanced lead core. Rigged with BKK assist. Flash and realism in five premium colours. Built to imitate small baitfish.\n\nThe Leaf 5g is built on a solid lead core encased in a clear epoxy resin shell with a through-wire construction — a combination that delivers a slower sink rate, a smaller lead profile, and greater water displacement than a standard cast metal micro jig. The result is more natural movement in the water, sharper realism, and stronger paint protection over time. Cast it out and let it flutter down on the drop, or work it back with a hop for a sharp, erratic dart — every colourway is finished with a flash-tipped BKK single assist hook for extra attraction on the strike.\n\nKey features: solid lead core + clear epoxy resin shell with glitter finish; through-wire construction for a slower sink rate and smaller lead profile; greater water displacement for a more natural baitfish presence; high-flash, high-realism baitfish profile; pre-rigged with a flash-tipped BKK single assist hook; increased paint protection over standard painted micro jigs.\n\nAction: drop → flutter flash; retrieve → pulsing swim; hops → sharp dart. Designed as a true micro jig for finesse presentations — perfect for imitating small baitfish and drawing strikes from fish keying in on subtle profiles.',
    pt: 'Cast Series | Micro jig compacto. Micro jig de epóxi, compacto, com núcleo de chumbo balanceado. Vem com assist hook BKK. Brilho e realismo em cinco cores. Feito para imitar peixinhos pequenos.\n\nO Leaf 5g tem um núcleo de chumbo maciço envolvido por uma casca de resina epóxi transparente, com construção "through-wire" (arame passante): uma combinação que, segundo a Kazura, dá afundamento mais lento, menos chumbo aparente e mais deslocamento de água do que um micro jig comum de metal fundido. O resultado é um movimento mais natural na água, mais realismo e uma pintura mais protegida com o tempo. Arremesse e deixe-o ondular na queda, ou recolha com toques para um disparo seco e irregular; todas as cores vêm com um assist hook simples BKK com fibra brilhante, para atrair mais no ataque.\n\nDestaques: núcleo de chumbo maciço com casca de resina epóxi transparente e acabamento com glitter; construção através de arame para afundar mais devagar com menos chumbo aparente; mais deslocamento de água, para parecer mais com um peixe de verdade; perfil de isca com muito brilho e realismo; já vem com assist hook simples BKK com fibra brilhante; pintura mais protegida que a de micro jigs pintados comuns.\n\nAção: na queda, ondula e brilha; no recolhimento, nado pulsante; com toques, disparo seco. Projetado como um micro jig de verdade para apresentações finas: ideal para imitar peixinhos pequenos e provocar ataques de peixes atentos a perfis sutis.' },
  'gar-15g-micro-jig': { slug: 'gar', name: 'Gar',
    en: 'Cast Series | Fast-Feeding Baitfish Jig. Slim epoxy-resin baitfish jig with a balanced lead core. Long casting. Fast response. Rigged with BKK treble. Built to imitate fast-feeding baitfish.\n\nThe Gar 15g pairs a solid lead core with a clear epoxy resin shell and a through-wire construction — the same build logic behind every Kazura Cast Series jig. This gives you a slimmer, more natural profile without sacrificing castability, plus increased protection against paint chipping compared to painted metal jigs. The slim, ocean-tuned body is purpose-built to mimic a fast-swimming garfish silhouette, right down to the signature deep-crimson wire-through nose carried across every colour in the range.\n\nKey features: solid lead core + clear epoxy resin shell with multi-coloured glitter finish; through-wire construction for added strength and a slimmer natural profile; signature deep-crimson wire-through nose on every colourway; slim, ocean-tuned baitfish profile built for long, accurate casting; pre-rigged with a razor-sharp BKK treble; increased paint protection over standard painted jigs.\n\nAction: steady retrieve → tight swim; twitch → erratic skitter; drop → fast quiver. Built to trigger reaction bites from fast-feeding pelagics and reef species — read the water, match the retrieve, and let the Gar 15g do the rest.',
    pt: 'Cast Series | Jig de isca para peixes em caça rápida. Jig fino de resina epóxi, com núcleo de chumbo balanceado. Arremesso longo, resposta rápida. Vem com garateia BKK. Feito para imitar peixinhos perseguidos por predadores em alimentação rápida.\n\nO Gar 15g une um núcleo de chumbo maciço a uma casca de resina epóxi transparente, com construção "through-wire" (arame passante): a mesma lógica de todos os jigs da Cast Series da Kazura. Isso dá um perfil mais fino e natural sem perder arremesso, além de proteger mais a pintura contra lascas do que nos metal jigs pintados. O corpo fino, ajustado para o mar, foi feito para imitar a silhueta de um peixe-agulha (garfish) nadando rápido, até no nariz vermelho-escuro do arame passante, presente em todas as cores da linha.\n\nDestaques: núcleo de chumbo maciço com casca de resina epóxi transparente e glitter multicolorido; construção através de arame, para mais resistência e um perfil mais fino e natural; nariz vermelho-escuro do arame passante em todas as cores; perfil fino de isca, ajustado para o mar, para arremessos longos e precisos; já vem com garateia BKK muito afiada; pintura mais protegida que a de jigs pintados comuns.\n\nAção: recolhimento constante, nado curto e rápido; toques de vara, deslizamento irregular; na queda, vibração rápida. Feito para provocar ataques de reação de pelágicos e peixes de recife em alimentação rápida: leia a água, ajuste o recolhimento e deixe o Gar 15g fazer o resto.' },
};
const W = s => { const m = String(s || '').match(/(\d+(?:\.\d+)?)\s*g\b/i); return m ? parseFloat(m[1]) : null; };

for (const [handle, S] of Object.entries(M)) {
  const p = produtos.find(x => x.handle === handle); if (!p) { console.log('   ? sem produto', handle); continue; }
  const url = `https://${HOST}/products/${handle}`, peso = W(p.title);
  const oc = p.options.find(o => /colou?r/i.test(o.name));
  const colors = p.variants.map((v, i) => ({ code: String(i + 1).padStart(2, '0'), name: v[`option${oc.position}`].trim(), nameJa: null, weightsG: [peso], image: v.featured_image?.src || null }));
  const usadas = new Set(colors.map(c => c.image));
  const galeria = p.images.map(i => i.src).filter(s => !usadas.has(s)).slice(0, 3); // foto 1: as 5 cores juntas
  await gravarModelo({ fab: FAB, slug: S.slug, name: S.name, url, urls: [], sizes: [{ weightG: peso }], colors, galeria, description: '', features: [] });
  const a = path.join(DATA, 'jigs', FAB, S.slug + '.json'); const j = lerJson(a);
  j.images.main = j.colors.find(c => c.name === 'Blue')?.image || j.images.main; // o Black some no fundo escuro das fotos
  j.description = { ja: '', en: S.en, pt: S.pt };
  j.source.note = `Peso, cores e fotos da loja oficial da Kazura (${HOJE}). Texto em inglês: original da página do produto, sem o aviso de lote limitado, a lista de cores e os links para os kits; português: tradução fiel. Preços não cadastrados (loja em dólar australiano). Comprimento não informado pela marca.`;
  gravarJson(a, j); await pausa(300);
}
