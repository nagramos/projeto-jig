// Japão, marcas incluídas por decisão do dono (fora das regiões do pacote GPT): Izari (漁工房, Hokkaido) e Lamblebait (Kakogawa, Hyogo).
//   Izari: BEYOND, SEPPARI, BLADE, RAM (pesos conforme as categorias da loja oficial); só o BEYOND53 tem foto da loja, os demais usam a miniatura do diretório asutsuri (270 px).
//   Lamblebait: 7 famílias com peso ≤ 60 g (Swimming HAOLI, CUT METAL, HAOLI JPN, Slim&Long, FLAT HAOLI, F2, Eight); cores com foto oficial, lidas do site.
// Fora: Kenturi (erro de certificado TLS), Sugar Craft (site fora do ar para o servidor) e Lures Chemist (só blog/Mercari). Rodar:  node ferramentas/novos/japao-extra-1.js
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, RAIZ, lerJson, gravarJson, baixar, pausa } from '../lib/comum.js';

const marca = (f, extra) => { gravarFabricante(f); const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a); Object.assign(d, extra); gravarJson(a, d); };
const finalizar = (fab, slug, pt, extra = {}) => { const a = path.join(DATA, 'jigs', fab, slug + '.json'); const j = lerJson(a); if (j.images.gallery.length) { j.images.main = j.images.gallery[0]; j.images.gallery = j.images.gallery.slice(1); } j.description = { ja: '', en: '', pt }; Object.assign(j, extra); gravarJson(a, j); };

// ---------------- IZARI ----------------
marca({ id: 'izari', name: 'IZARI', nameJa: '漁工房', country: 'JP', website: 'https://izarikobo.official.ec/', summary: 'Oficina artesanal de Hokkaido (漁工房, "Izari Handcraft") que faz à mão iscas de metal e jigs de chumbo duro para sakura-masu, linguado e outros peixes do mar de Hokkaido, além de colheres para salmão e montagens de pesca de arremesso. Loja oficial própria.', history: '' },
  { country: 'JP', countrySource: 'declarada', headquarters: 'Hokkaido', logo: '/images/manufacturers/izari/logo.png', logoBg: 'light', logoSource: 'Wordmark tipográfico criado para o Jigpedia (o site usa a legenda "IZARI HANDCRAFT")', links: { website: 'https://izarikobo.official.ec/' } });
const B = path.join(RAIZ, 'ferramentas/brutos/izari') + '/';
const LOJA = 'https://izarikobo.official.ec/';
const izari = [
  { slug: 'beyond', name: 'BEYOND', nameJa: 'ビヨンド', url: LOJA + 'items/71968567', pesos: [30, 40], fotos: ['beyond53.jpg', 'beyond53b.jpg', 'BEYOND.jpg'],
    pt: 'Metal jig artesanal de chumbo duro, feito à mão pela Izari (Hokkaido) para sakura-masu e outros peixes costeiros. Pesos 30 g (BEYOND53) e 40 g (BEYOND60). A loja oficial mostra só o BEYOND53 (esgotado) e o diretório asutsuri traz a miniatura da linha; a loja não lista cores com foto.' },
  { slug: 'seppari', name: 'SEPPARI', nameJa: 'セッパリ', url: LOJA, pesos: [30, 40, 50], fotos: ['SEPPARI.jpg'],
    pt: 'Linha SEPPARI da Izari: jigs artesanais de chumbo duro, longos e finos (SEPPARI83 de 30 g, SEPPARI100 de 40 e 50 g). A loja oficial lista os pesos nas categorias mas os produtos estão esgotados; a foto é a miniatura do diretório asutsuri.' },
  { slug: 'blade', name: 'BLADE', nameJa: 'ブレード', url: LOJA, pesos: [35, 45, 55], fotos: ['BLADE.jpg'],
    pt: 'Linha BLADE da Izari: jigs artesanais de chumbo duro de perfil achatado (BLADE91 de 35 g, BLADE110 de 45 e 55 g). Produtos esgotados na loja oficial; a foto é a miniatura do diretório asutsuri.' },
  { slug: 'ram', name: 'RAM', nameJa: 'ラム', url: LOJA, pesos: [30, 40, 50], fotos: ['RAM.jpg'],
    pt: 'Linha RAM da Izari: jigs artesanais de chumbo duro (RAM87 de 30 g, RAM105 de 40 e 50 g). Produtos esgotados na loja oficial; a foto é a miniatura do diretório asutsuri.' },
];
for (const m of izari) {
  await gravarModelo({ fab: 'izari', slug: m.slug, name: m.name, nameJa: m.nameJa, url: m.url, sizes: m.pesos.map(w => ({ weightG: w })), colors: [], galeria: m.fotos.map(f => B + f), description: '', features: [] });
  finalizar('izari', m.slug, m.pt, { semFotoIlustrativa: true });
}

// ---------------- LAMBLEBAIT ----------------
marca({ id: 'lamblebait', name: 'Lamblebait', nameJa: 'ランブルベイト', country: 'JP', website: 'https://www.lamble110.co.jp/', founded: 1985, summary: 'Marca de Kakogawa (Hyogo), nascida em 1985 de uma loja de iscas vivas e de plugs de madeira feitos à mão, e criadora do HAOLI, um dos jigs pioneiros do jigging japonês (mar de Seto). O site oficial lista cada modelo com pesos, comprimentos e cores.', history: '' },
  { country: 'JP', countrySource: 'declarada', headquarters: 'Kakogawa, Hyogo', logo: '/images/manufacturers/lamblebait/logo.png', logoBg: 'light', logoSource: 'Site oficial da marca', links: { website: 'https://www.lamble110.co.jp/' } });
const nf = s => (s || '').normalize('NFKC');
const tx = h => nf(h.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#038;/g, '&').replace(/\s+/g, ' ')).trim();
const familias = [
  { slug: 'swimming-haoli', page: 'swimminghaoli', name: 'Swimming HAOLI', nameJa: 'スイミングハオリ',
    pt: 'HAOLI feito para nadar: puxado em diagonal dá o movimento realista de um peixe, com ação nítida e peso de recolhimento muito leve, bom para sessões longas. Lançado em 2014. A linha vai de 34 g a 330 g; do 34 g ao 120 g serve ao jigging de costa. Aqui, os tamanhos até 60 g.' },
  { slug: 'cut-metal', page: 'cutmetal', name: 'CUT METAL', nameJa: 'カットメタル',
    pt: 'Jig original da Lamblebait para sweep jigging (puxada longa e lenta), de corte facetado afiado à mão por tamanho, com pontos luminosos e acabamento ke-imura. De 30 a 80 g é desenhado para nadar com varas spinning de 7 pés ou mais. Sob encomenda. Aqui, os tamanhos até 60 g.' },
  { slug: 'haoli-jpn', page: 'haolijigjapan', name: 'HAOLI JPN', nameJa: 'ハオリジャパン',
    pt: 'O HAOLI original, best-seller há mais de 30 anos, que criou o short-pitch jerk com equipamento baitcasting: com recolhimento reto oscila bastante de lado e com o jerk faz espiral firme. Hoje há muitas cores exclusivas de lojas. Sob encomenda. Aqui, os tamanhos até 60 g (7, 28, 34 e 50 g).' },
  { slug: 'haoli-slim-long', page: 'haolislimlong', name: 'HAOLI Slim & Long', nameJa: 'ハオリスリム＆ロング',
    pt: 'Estilo tradicional do HAOLI, com borda em "へ" e duas faces diferentes: a face voltada ao mar é a colorida e a de baixo traz um holograma listrado inspirado nas faces prata e ouro das iscas de trolling. Para spinning, spiral amplo e nado natural. Lançado em 1997. Aqui, os tamanhos até 60 g (37 e 60 g).' },
  { slug: 'flat-haoli', page: 'flathaoli', name: 'FLAT HAOLI', nameJa: 'フラットハオリ',
    pt: 'Corpo plano nos dois lados, lixado à mão, com arestas finas que reluzem em movimentos delicados. Do 90 g ao 210 g o centro de gravidade fica entre 57 e 63%, com espiral de 1 a 1,5 m e dardos curtos. Lançado em 2000. Aqui, os tamanhos até 60 g (30 e 45 g).' },
  { slug: 'haoli-f2', page: 'haolif2', name: 'HAOLI F2', nameJa: 'ハオリF2',
    pt: 'Jig que herda a ideia do FLAT HAOLI com peso na frente e quatro faces refletoras com holograma listrado, para peixes que comem iscas no fundo (ishimochi/ikanago). Ação lenta e de dardos para a puxada estilo Tango. Lançado em 2009. Aqui, os tamanhos até 60 g (33 e 57 g).' },
  { slug: 'haoli-eight', page: 'haoli8', name: 'HAOLI Eight', nameJa: 'ハオリエイト',
    pt: 'Nascido da antiga pesca em "8" (hachi-no-ji), o jig é feito para deslizar na horizontal e ficar na posição de ataque, bom para pargo (madai) e robalo. Corpo com quilha e holograma de reflexão total. Aqui, só o tamanho de 50 g (a linha vai a 110 g).' },
];
for (const f of familias) {
  const url = `https://www.lamble110.co.jp/items/${f.page}/`;
  const html = await baixar(url); await pausa(500);
  const spec = html.slice(html.indexOf('id="spec_color"'));
  const sizes = [...spec.matchAll(/<td>([^<]*)<\/td><td>([^<]*)<\/td><td>/g)].map(m => ({ weightG: parseFloat(nf(m[1])), lengthMm: parseFloat(nf(m[2])) })).filter(s => s.weightG && s.weightG <= 60);
  if (!sizes.length) { console.log('sem pesos ≤60:', f.slug); continue; }
  const colors = [...spec.matchAll(/<dt>([\s\S]*?)<\/dt><dd><div><img[^>]+src="([^"]+)"/g)].map(m => {
    const t = tx(m[1]); const mm = t.match(/^((?:[A-Za-z]{1,5}\s+)?[A-Za-z]{0,3}\d*[A-Za-z]*\d*)\s+(.*)$/) || t.match(/^([A-Za-z]{0,3}\d+)(.*)$/); const code = mm ? mm[1].replace(/\s+/g, '') : t; const nome = ((mm ? mm[2] : t) || t).trim().replace(/^\d+\s*/, '');
    return { code, nameJa: nome, name: nome, image: m[2], weightsG: sizes.map(s => s.weightG) }; });
  if (new Set(colors.map(c => c.code)).size < colors.length) colors.forEach((c, i) => { c.code = 'F2-' + String(i + 1).padStart(2, '0'); });
  const main = html.match(/contents_top_inner'><img[^>]+src="([^"]+)"/)?.[1];
  const extras = [...html.slice(0, html.indexOf('id="spec_color"')).matchAll(/contents_block_img">\s*<p><img[^>]+src="([^"]+)"/g)].map(m => m[1]);
  await gravarModelo({ fab: 'lamblebait', slug: f.slug, name: f.name, nameJa: f.nameJa, url, sizes, colors, galeria: [main, ...extras].filter(Boolean), description: '', features: [] });
  finalizar('lamblebait', f.slug, f.pt + ` ${colors.length} cores com foto oficial (comprimento ${sizes.map(s => s.lengthMm + ' mm').join(', ')}).`);
  console.log(f.slug, sizes.map(s => s.weightG).join('/'), colors.length, 'cores');
}
