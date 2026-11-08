// Lote internacional 02 (IT, ES, TW, MY): metal jigs até 60 g com pesos confirmados na página oficial e fotos oficiais.
// Dados extraídos por ferramentas/brutos/extrair-internacional-02.py para ferramentas/brutos/internacional-02.json.
// País = ORIGEM DA MARCA (campo country do fabricante); país de fabricação fica nulo (não comprovado).
import fs from 'node:fs';
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

const dados = JSON.parse(fs.readFileSync(new URL('../brutos/internacional-02.json', import.meta.url), 'utf8'));
const FAB = [
  { id: 'molix', name: 'Molix', country: 'IT', website: 'https://www.molix.com/', summary: 'Marca italiana de iscas artificiais. A origem está na página institucional da marca; o local de fabricação de cada jig não é inferido.' },
  { id: 'seaspin', name: 'Seaspin', country: 'IT', website: 'https://seaspin.com/', summary: 'Marca italiana de iscas artificiais de mar (spinning). A origem está na página institucional; o local de fabricação não é inferido.' },
  { id: 'fishus-lures', name: 'Fishus Lures', country: 'ES', website: 'https://www.fishuslures.com/', summary: 'Marca espanhola de iscas e varas (ArtFishing S.L., Sitges, Barcelona). A origem está no aviso legal do site; o local de fabricação não é inferido.' },
  { id: 'hearty-rise', name: 'Hearty Rise', country: 'TW', website: 'https://hearty-rise.com/', summary: 'Marca de Taiwan (HR) de varas, iscas e acessórios de pesca. Origem editorial da marca; o local de fabricação não é inferido.' },
  { id: 'eupro-international', name: 'Eupro International', country: 'MY', website: 'https://euprointernational.com/', summary: 'Empresa malaia de equipamentos de pesca (sede em Johor). O site não permite concluir onde cada jig é fabricado.' },
  { id: 'senses-fishing', name: 'Senses Fishing', country: 'MY', website: 'https://sensesfishing.com/', summary: 'Marca malaia de iscas, jigs e acessórios de pesca. O local de fabricação de cada jig não é inferido.' },
];
for (const f of FAB) {
  gravarFabricante({ ...f, nameJa: null, history: '' });
  const a = path.join(DATA, 'manufacturers', f.id + '.json'); const d = lerJson(a); d.country = f.country; d.manufacturingCountry = null; gravarJson(a, d);
}

const NOMES = {
  'umiko-casting-jig': { 'AN': 'Anchovy', 'JU': 'Jurel', 'MA': 'Mackerel', '08': 'Glow (08)' },
  'espejig': { AN: 'Anchovy', BC: 'Black Chrome', CA: 'Chrome Ayu', CH: 'Chartreuse Rainbow', GR: 'Golden Red Striped', HM: 'Horse Mackerel', P: 'Pink', PB: 'Pink Blue', SG: 'Silver Glitter Glow', M: 'Mackerel', S: 'Sardine' },
  'anka-slow': { MA: 'Mackerel' },
};
const PT = {
  'jugulo-wide': 'Micro jig de perfil largo para spinning moderno e ultra light jigging: nada de forma irregular e natural, e o perfil largo dá queda lenta. Bom com predadores inativos ou caçando pequenas presas. Cores com acabamento UV; vem com garatéia e assist hook. Pesos 3 a 60 g, com comprimento por peso.',
  'jugulo-casting-jig': 'Jig de arremesso de corpo aerodinâmico e distribuição de peso que imita um peixe forrageiro no meio do cardume. Pesos 5 a 60 g (a página também tem 80 g, não cadastrado).',
  'jugulo-plus-casting-jig': 'Versão Plus do Jugulo, para pesca costeira e offshore, com arremesso longo. Pesos 10 a 60 g (80 g existe, não cadastrado).',
  'jugulo-fast-sinking': 'Jig de afundamento rápido: chega rápido à zona de ataque e permite recolhimentos rápidos logo abaixo da superfície. Pesos 22, 33, 42 e 52 g.',
  'theos-shore-jigging': 'Versão do Theos para shore jigging, em liga de zinco (corpo de menor densidade que o chumbo, com mais "flicker" na queda). Cadastrado só o 60 g; 80 e 100 g existem e não foram cadastrados.',
  'leppa-jig': 'Casting metal jig de arremesso longo e preciso, para shore jigging e também para barco em cardumes de predadores pelágicos. Pesos 11, 22 e 55 g (uma página por peso na loja, mas uma só família). As cores são códigos da marca; os nomes não são dados na página.',
  'umiko-casting-jig': 'Jig de arremesso com assist hook incluso, em 3, 5, 8, 12, 20, 40 e 60 g (o de 60 g vem com polvo de borracha). Cores por código; o nome só é dado para as realistas (AN, JU, MA).',
  'espejig': 'Jig de pesca vertical em liga extra grossa, com queda controlada, ação de jigging rápida e cauda de aço inox que dá brilho e vibração. Cadastrados 7 a 60 g (80 e 150 g existem, não cadastrados).',
  'anka-slow': 'Jig de slow jigging da Fishus. Cadastrados 40 e 60 g (a página também tem 80, 100 e 115 g). Página oficial em francês.',
  'slow-deep-ii': 'Jig de slow jigging da Hearty Rise. Pesos 5 a 60 g cadastrados (a tabela oficial vai até 650 g). Nomes das cores derivados dos nomes oficiais em chinês (白夜光 etc.); as fotos são as do produto, não por cor.',
  'slow-deep-iii': 'Versão mais recente do Slow Deep, com 25 e 30 g novos. Pesos 5 a 60 g cadastrados (a tabela vai até 800 g). Nomes das cores derivados dos nomes oficiais em chinês; a foto é a do produto, não por cor.',
  'power-jig-pj-63': 'Power Jig PJ-63 em 30, 40 e 60 g (também 80 a 150 g, não cadastrados). Cores identificadas por número (03, 07, 14, 25, 30), com foto de cada.',
  'candy-metal-bait-sardinia': 'Jig com forma de sardinha. Pesos 20, 30, 40 e 60 g (80 g existe, não cadastrado). Cores com código e nome; as fotos de cada cor vêm da página oficial.',
  'candy-metal-bait-sardinia-2': 'Segunda geração do Candy Metal Bait Sardinia, para cavalinha, com anzóis de fio inox que lembram pequenas escamas verdes. Cadastrados 30, 40 e 50 g (65 e 80 g existem, não cadastrados). A página não permite ligar cada foto a uma cor, então só a foto do produto está cadastrada.',
  'metal-jack': 'Jig Senses Metal Jack em 8, 12, 20, 28, 40 e 60 g (80 g existe, não cadastrado). As variantes SAH (anzol simples) e DAH (anzol duplo) são configurações de anzol dentro da mesma família. Cores com código e nome; algumas não têm foto na página.',
};

for (const m of dados) {
  const nomes = NOMES[m.slug] || {};
  let colors, sizes, versions = null;
  if (m.per_weight) {
    sizes = m.per_weight.map(p => ({ weightG: p.w, lengthMm: p.len }));
    colors = m.per_weight.flatMap(p => p.colors.map(c => ({ code: `${p.w}-${c.code}`, name: c.name, nameJa: null, weightsG: [p.w], image: c.image, fonte: p.url })));
  } else {
    const ws = m.sizes.map(s => s.w);
    sizes = m.sizes.map(s => ({ weightG: s.w, lengthMm: s.len }));
    colors = m.colors.map(c => ({ code: c.code, name: nomes[c.code] || c.name || c.code, nameJa: null, weightsG: ws, image: c.image || null, fonte: m.url }));
  }
  await gravarModelo({ fab: m.fab, slug: m.slug, name: m.name, nameJa: null, url: m.url, urls: m.per_weight ? m.per_weight.map(p => p.url) : [],
    sizes, colors, galeria: m.gallery || [], description: '', features: [] });
  const a = path.join(DATA, 'jigs', m.fab, m.slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: m.desc_en || '', pt: PT[m.slug] || '' };
  j.discontinued = false;
  if (m.per_weight) {
    j.versions = m.per_weight.map(p => { const cs = j.colors.filter(c => c.weightsG[0] === p.w); return { id: `${p.w}g`, name: `${p.w} g`, nameJa: null, isNew: false, image: cs.find(c => c.image)?.image || null, sourceImage: null, url: p.url,
      sizes: [{ weightG: p.w, lengthMm: p.len, widthMm: null, priceJpy: null }], colors: cs }; });
    const por = new Map();
    for (const c of j.colors) { const k = c.name; if (!por.has(k)) por.set(k, { ...c, weightsG: [] }); const u = por.get(k); u.weightsG.push(...c.weightsG); if (!u.image && c.image) u.image = c.image; }
    j.colors = [...por.values()].map(c => ({ ...c, weightsG: [...new Set(c.weightsG)].sort((x, y) => x - y) }));
  }
  gravarJson(a, j);
}
