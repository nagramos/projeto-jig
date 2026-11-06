// Versões de um modelo (ex.: Drag Metal Cast -> Cast, Slim, Shot, TG...).
// Alguns fabricantes mostram várias versões na mesma página, cada uma com pesos,
// medidas, anzóis e cores próprios. Este módulo transforma o que foi lido de cada versão
// (formato "bruto", igual ao que ler-versoes-navegador.cjs grava) em jig.versions[].
//
// Bruto de uma versão:
//   { n: nome, m: foto principal, p: texto dos preços, i: texto das especificações,
//     d: descrição em japonês, novo: true|false, c: [[ "CÓDIGO nome(pesos)", foto, "grow,uv" ], ...] }
import { slug } from './comum.js';
import { traduzirCor } from './cores.js';

const NOMES = [['ヒラメセレクション', 'Hirame Selection'], ['タチウオ', 'Tachiuo']];
const nomeEn = s => NOMES.reduce((t, [a, b]) => t.split(a).join(b), s).replace(/\s+/g, ' ').trim();

const ANZOL = [
  ['トレブルフック&ブレード', 'garateia com blade'], ['トレブルフック＆ブレード', 'garateia com blade'],
  ['ブレードフックシングル', 'anzol simples com blade'], ['ブレードフック', 'anzol com blade'],
  ['アシストフック＆ティンセル', 'assist com tinsel'], ['アシストフック&ティンセル', 'assist com tinsel'],
  ['シングルアシスト', 'assist simples'], ['アシストフック', 'assist'], ['トレブルフック', 'garateia'],
  ['※フックは付属しておりません', 'vendido sem anzóis'], ['段差ブレード', ' · assist duplo com blade'],
  ['ブレード', 'blade'], ['・', ' · '],
  ['フロント', 'Frente'], ['リア', 'Traseira'], ['なし', 'sem anzol'], ['＃', '#'], ['：', ': '], ['/', ': '],
];
export const traduzirAnzol = s => {
  let t = ANZOL.reduce((x, [a, b]) => x.split(a).join(b), s.normalize('NFKC'))
    .replace(/:(\S)/g, ': $1').replace(/,\s*Traseira/g, ' · Traseira').replace(/\s+Traseira/g, ' · Traseira')
    .replace(/·\s*·/g, '·').replace(/([a-z])#/g, '$1 #').replace(/^\s*·\s*/, '').replace(/\s+/g, ' ').trim();
  // algumas páginas omitem "フロント" no começo: "assist com tinsel #11 · Traseira: ..."
  if (/Traseira/.test(t) && !/^Frente/.test(t)) t = 'Frente: ' + t;
  t = t.replace(/(Frente|Traseira)\s*(?!:)/g, '$1: ').replace(/·\s*·/g, '·').replace(/\s+/g, ' ');
  return t;
};

const n = s => parseFloat(String(s).replace(/,/g, ''));

/** "[15g]¥825税込[20g]¥880税込" -> Map(peso -> preço sem imposto) */
function precos(txt = '') {
  const m = new Map();
  for (const x of txt.normalize('NFKC').matchAll(/\[(\d+(?:\.\d+)?)g\]\s*¥\s*([\d,]+)\s*(\(?税込)?/g)) {
    const v = n(x[2]);
    m.set(n(x[1]), x[3] ? Math.round(v / 1.1) : v);
  }
  return m;
}

/** "Length [15g]43.5mm,[20g]49mm Weight ... Hook [15g]フロント:...[20g]..." */
function especificacoes(txt = '') {
  const t = txt.normalize('NFKC');
  const comp = new Map([...t.matchAll(/[\[【](?:TG)?(\d+(?:\.\d+)?)g[\]】]\s*(\d+(?:\.\d+)?)\s*mm/g)].map(x => [n(x[1]), n(x[2])]));
  const pesosTxt = (t.match(/Weight\s+([\d.,g\s/]+?)(?=\s+[A-Z][a-z]|$)/) || [])[1] || '';
  const pesos = [...pesosTxt.matchAll(/(\d+(?:\.\d+)?)\s*g/g)].map(x => n(x[1]));
  const anz = new Map();
  let geral = null;
  // o bloco de anzóis vai até o próximo campo da ficha (Ring, Range...) ou até o fim
  const FIM = /(?=\s+(?:Ring|Range|Material|Line|Color|Pieces|Type)\b|$)/.source;
  const bloco = (t.match(new RegExp('Hook\\s+(.*?)' + FIM)) || t.match(new RegExp('Type\\s+(.*?)' + FIM.replace('|Type', ''))) || [])[1];
  if (bloco && /#\s*\d+\s*\([^)]*\d\s*g/.test(bloco)) {
    // "#12(10g), #8(15g, 20g), #7(26g)": o anzol vem antes dos pesos
    for (const x of bloco.matchAll(/(#\s*\d+)\s*\(([^)]*)\)/g))
      for (const w of x[2].matchAll(/(\d+(?:\.\d+)?)/g)) anz.set(n(w[1]), x[1].replace(/\s/g, ''));
  } else if (bloco) {
    const partes = bloco.split(/[\[【]((?:TG)?[\d.,g\s]+)[\]】]/);
    if (partes.length === 1) geral = bloco.trim();
    for (let k = 1; k < partes.length; k += 2) {
      const txtAnz = partes[k + 1].replace(/^[,\s]+|[,\s]+$/g, '');
      for (const w of partes[k].matchAll(/(\d+(?:\.\d+)?)/g)) anz.set(n(w[1]), txtAnz);
    }
  }
  // medidas sem [peso]: "Length 59mm Weight 33g" ou "Length 50mm, 55mm, 65mm Weight 10g, 15g, 20g" (na mesma ordem)
  if (!comp.size && pesos.length) {
    const txtLen = (t.match(/Length\s+(.*?)(?=\s+Weight\b|$)/) || [])[1] || '';
    const mm = [...txtLen.matchAll(/(\d+(?:\.\d+)?)\s*mm/g)].map(x => n(x[1]));
    if (mm.length === pesos.length) pesos.forEach((w, k) => comp.set(w, mm[k]));
  }
  return { comp, pesos, anz, geral };
}

/** "PGH0564 リアル金ナゴGB (20, 30g, 40g)" -> { code, nameJa, weightsG } */
function cor(txt) {
  const t = txt.normalize('NFKC').trim();
  const m = t.match(/^([A-Z]{2,4}\d{3,5}[A-Z]?)\s*(.*)$/);
  let code = m ? m[1] : null, nome = m ? m[2] : t;
  let weightsG = [];
  const p = nome.match(/\(([^)]*\d[^)]*)\)\s*$/);
  if (p) { weightsG = [...p[1].matchAll(/(\d+(?:\.\d+)?)/g)].map(x => n(x[1])); nome = nome.slice(0, p.index).trim(); }
  return { code, nameJa: nome.replace(/[－-]$/, 'ー'), weightsG };
}

/** brutos[] -> versions[] (fotos ficam com o endereço do fabricante até serem baixadas) */
export function montarVersoes(brutos, { url = null, fotosLocais = {} } = {}) {
  return brutos.map(b => {
    const pr = precos(b.p);
    const es = especificacoes(b.i);
    // preço único sem peso ("¥1,045税込"): vale para todos os pesos da versão
    if (!pr.size) {
      const x = [...(b.p || '').normalize('NFKC').matchAll(/¥\s*([\d,]+)\s*(\(?税込)?/g)];
      if (x.length === 1) for (const w of new Set([...es.pesos, ...es.comp.keys()])) pr.set(w, x[0][2] ? Math.round(n(x[0][1]) / 1.1) : n(x[0][1]));
    }
    const pesos = [...new Set([...es.pesos, ...pr.keys(), ...es.comp.keys()])].sort((a, c) => a - c);
    const sizes = pesos.map(w => {
      const ja = es.anz.get(w) || es.geral;
      return {
        weightG: w, lengthMm: es.comp.get(w) ?? null, widthMm: null, priceJpy: pr.get(w) ?? null,
        hooks: ja ? { ja, pt: traduzirAnzol(ja) } : null,
      };
    });
    const vistos = new Set();
    const colors = [];
    for (const [txt, foto0, marcas, novaCor] of b.c) {
      const foto = /\.svg($|\?)/.test(foto0 || '') ? null : foto0; // selo, não foto
      const c = cor(txt);
      if (vistos.has(c.code || c.nameJa)) continue;
      vistos.add(c.code || c.nameJa);
      const tags = (marcas || '').split(',').map(s => s.trim().replace('grow', 'glow')).filter(Boolean);
      colors.push({
        code: c.code || String(colors.length + 1).padStart(2, '0'),
        nameJa: c.nameJa,
        name: traduzirCor(c.nameJa),
        nameReviewed: false,
        tags,
        isNew: !!novaCor,
        weightsG: (c.weightsG.length ? c.weightsG : pesos).slice().sort((a, d) => a - d),
        image: fotosLocais[foto] || foto || null,
        sourceImage: foto || null,
      });
    }
    return {
      id: slug(nomeEn(b.n)),
      name: nomeEn(b.n),
      nameJa: /[ぁ-んァ-ヶ一-龠]/.test(b.n) ? b.n : null,
      isNew: !!b.novo,
      image: b.m || colors.find(c => c.image)?.image || null,
      sourceImage: b.m || null,
      url,
      sizes,
      colors,
      description: { ja: b.d || '', pt: '' },
    };
  });
}

/** Aplica versions[] no jig e recalcula os campos gerais (pesos, cores, variantes) usados no catálogo. */
export function aplicarVersoes(jig, versions) {
  // mantém nomes de cor e textos já revisados por você
  const antigas = new Map((jig.versions || []).map(v => [v.id, v]));
  for (const v of versions) {
    const a = antigas.get(v.id);
    if (!a) continue;
    if (a.description?.pt) v.description.pt = a.description.pt;
    const rev = new Map((a.colors || []).filter(c => c.nameReviewed).map(c => [c.code, c]));
    for (const c of v.colors) { const r = rev.get(c.code); if (r) { c.name = r.name; c.nameReviewed = true; } }
    for (const c of v.colors) { const o = (a.colors || []).find(x => x.code === c.code && x.sourceImage === c.sourceImage); if (o?.image && !/^https?:/.test(o.image)) c.image = o.image; }
  }
  const todos = new Map();
  for (const v of versions) for (const s of v.sizes) if (!todos.has(s.weightG)) todos.set(s.weightG, { weightG: s.weightG, lengthMm: null, widthMm: null, priceJpy: null });
  const cores = new Map();
  for (const v of versions) for (const c of v.colors) {
    const a = cores.get(c.code);
    if (!a) cores.set(c.code, { ...c, weightsG: [...c.weightsG], jan: [] });
    else for (const w of c.weightsG) if (!a.weightsG.includes(w)) a.weightsG.push(w);
  }
  return {
    ...jig,
    versions,
    variants: versions.map(v => v.name),
    sizes: [...todos.values()].sort((a, b) => a.weightG - b.weightG),
    colors: [...cores.values()].map(c => ({ ...c, weightsG: c.weightsG.sort((a, b) => a - b) })),
  };
}
