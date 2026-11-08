// Tackle House (https://tacklehouse.co.jp/product/<codigo>.html)
// Lê cada página: tabela de produto (peso, comprimento, preço), carta de cores (fotos) e
// os modais de JAN (que dizem em quais pesos cada cor existe).
import { gravarModelo, gravarFabricante } from './montar.js';
import { baixar } from '../lib/comum.js';
import { traduzirCor } from '../lib/cores.js';
const BASE = 'https://tacklehouse.co.jp/';
const limpar = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const abs = r => new URL(r, BASE + 'product/').href;

// código da página -> modelos (a página ksn tem dois modelos na mesma tabela)
const PAGINAS = [
  { p: 'tj', slug: 'tai-jig', name: 'Tai Jig', series: 'Tai Jig', foto: 'productphoto/tj80.jpg' },
  { p: 'tjs', slug: 'tai-jig-slim', name: 'Tai Jig Slim', series: 'Tai Jig', foto: 'productphoto/tjs_80.jpg' },
  { p: 'nbd', slug: 'nabura-keiji', name: 'Nabura Keiji', series: 'Nabura Keiji', foto: 'productphoto/nabura.jpg' },
  { p: 'ksn', slug: 'kinkai-shigotonin', name: 'Kinkai Shigotonin', series: 'Kinkai Shigotonin', nameJa: '近海仕事人', foto: 'productphoto/shigoto.jpg', linhas: l => !/センターバランス/.test(l) },
  { p: 'ksn', slug: 'kinkai-shigotonin-center-balance', name: 'Kinkai Shigotonin Center Balance', series: 'Kinkai Shigotonin', nameJa: '近海仕事人 センターバランス', foto: 'productphoto/shigoto_cb.jpg', linhas: l => /センターバランス/.test(l) },
  { p: 'pjv', slug: 'p-boy-jig-vertical', name: 'P-Boy Jig Vertical', series: 'P-Boy Jig', nameJa: 'P-Boy Jig バーチカル', foto: 'productphoto/pb_jig_vertical.jpg', cor: img => /pjv_?115/.test(img) },
  { p: 'pjs', slug: 'p-boy-jig-standard', name: 'P-Boy Jig Standard', series: 'P-Boy Jig', nameJa: 'P-Boy Jig スタンダード', foto: 'productphoto/pb_jig_standrad.jpg' },
  { p: 'pjc', slug: 'p-boy-jig-casting', name: 'P-Boy Jig Casting', series: 'P-Boy Jig', nameJa: 'P-Boy Jig キャスティング', foto: 'productphoto/pb_jig_casting.jpg' },
  { p: 'con_cfj', slug: 'contact-flowslide', name: 'Contact Flowslide', series: 'Contact', nameJa: 'フロースライド', foto: 'productphoto/cfj300.jpg' },
  { p: 'tsuno', slug: 'tsuno', name: 'Tsuno', series: 'Tsuno', foto: 'productphoto/tsuno_01.jpg' },
];

// tradução dos nomes de cor: G = gradação (グラデーション), G/B = グローベリー
function nomeEn(ja) {
  let t = traduzirCor(ja.replace(/・/g, ' ').replace(/／/g, '/')).replace(/レモン/g, 'Lemon').replace(/サンマ/g, 'Pacific Saury').replace(/イカ/g, 'Squid ');
  t = t.replace(/G\/B$/, 'Glow Belly').replace(/(?<=[a-z])G$/, ' Gradient').replace(/ G$/, ' Gradient').replace(/\s+/g, ' ').trim();
  return t;
}
// cores que a página lista só pelo nome (sem número)
const CODIGOS = { 'イワシ': 'IW', 'アジ': 'AJ', 'サンマ': 'SM', 'ブルーピンク': 'BP', 'SSイワシ': 'SSIW', 'SSブルーピンク': 'SSBP', 'SSグリーンピンク': 'SSGP' };
const normCod = c => String(c || '').toUpperCase().replace(/^0+(?=\d)/, '');
function codNome(txt) {            // "NO.5 ピンク..." / "7G ピンク" / "イワシ" / "05.ピンクシルバーG/B"
  let t = limpar(txt).replace(/^no\.?\s*/i, '');
  const m = t.match(/^([0-9]+[A-Z]*|[A-Z]{1,3}-?\d+)\s*[.．]?\s*(.*)$/i);
  return m ? { code: normCod(m[1]), nome: m[2].trim() } : { code: null, nome: t };
}
const igual = (a, b) => (a.code && b.code && a.code === b.code) || (a.nome && b.nome && a.nome === b.nome);

function lerPagina(html, cfg) {
  const titulo = limpar((html.match(/<h2[^>]*>([\s\S]*?)<\/h2>/) || [])[1]);
  // linhas da tabela de produto + modal de JAN de cada uma
  const sp = (html.match(/id="spec"([\s\S]*?)<\/table>/) || [])[1] || '';
  const linhas = [];
  for (const tr of sp.matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
    const cel = [...tr[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(m => limpar(m[1]));
    const w = cel.find(c => /^\d+(\.\d+)?g$/.test(c)); if (!w) continue;
    const mm = cel.find(c => /^\d+(\.\d+)?mm$/.test(c));
    const preco = cel.find(c => /[¥￥]/.test(c) && /\d/.test(c));
    const modal = (tr[1].match(/data-bs-target="#(jan\d+)"/) || [])[1];
    linhas.push({ rotulo: cel[0], weightG: parseFloat(w), lengthMm: mm ? parseFloat(mm) : null, priceJpy: preco ? parseInt(preco.replace(/\D/g, ''), 10) : null, modal });
  }
  const sel = linhas.filter(l => !cfg.linhas || cfg.linhas(l.rotulo));
  // cores do modal de cada peso
  const jan = id => {
    const m = html.match(new RegExp(`id="${id}"[\\s\\S]*?<tbody>([\\s\\S]*?)</tbody>`));
    return m ? [...m[1].matchAll(/<tr><td>([^<]+)<\/td><td>\d{13}/g)].map(x => codNome(x[1])) : [];
  };
  // carta de cores (fotos)
  let carta = [...html.matchAll(/data-bs-target="#color[^"]*">\s*<small>([\s\S]*?)<\/small>[\s\S]*?<img src="([^"]+)"/g)]
    .map(m => ({ ...codNome(m[1]), img: m[2] }));
  if (cfg.cor) carta = carta.filter(c => cfg.cor(c.img));
  const colors = carta.map(c => ({ ...c, nomeJa: (c.code ? c.code + ' ' : '') + c.nome, pesos: [], so: false }));
  const todosPesos = sel.map(l => l.weightG);
  for (const l of sel) {
    const lista = l.modal ? jan(l.modal) : [];
    for (const j of lista) {
      let c = colors.find(x => igual(x, j));
      if (!c) { c = { ...j, img: null, nomeJa: (j.code ? j.code + ' ' : '') + j.nome, pesos: [] }; colors.push(c); }
      c.pesos.push(l.weightG);
    }
  }
  const texto = (html.split('id="spec"')[0].match(/<p[^>]*>[\s\S]*?<\/p>/g) || []).map(limpar).filter(t => t.length > 25);
  const videos = [...new Set([...html.matchAll(/youtube(?:-nocookie)?\.com\/embed\/([\w-]{11})/g)].map(m => m[1]))];
  return { titulo, sel, colors, todosPesos, texto, videos };
}

gravarFabricante({ id: 'tackle-house', name: 'Tackle House', nameJa: 'タックルハウス', website: BASE });
const cache = {};
for (const cfg of PAGINAS) {
  const url = `${BASE}product/${cfg.p}.html`;
  const html = cache[cfg.p] ||= await baixar(url);
  const r = lerPagina(html, cfg);
  if (!r.sel.length) { console.log('! sem linhas:', cfg.slug); continue; }
  const colors = r.colors.map((c, i) => {
    const codigo = (c.code || '').replace(/[^\w-]/g, '') || CODIGOS[c.nome] || 'N' + String(i + 1).padStart(2, '0');
    const fotos = c.img ? abs(c.img) : null;
    return { code: codigo, nameJa: c.nomeJa, name: nomeEn(c.nome), image: fotos, weightsG: c.pesos.length ? c.pesos : r.todosPesos };
  });
  // fotos extras do modelo: foto principal do produto
  await gravarModelo({ fab: 'tackle-house', slug: cfg.slug, name: cfg.name, nameJa: cfg.nameJa || r.titulo, url,
    sizes: r.sel.map(l => ({ weightG: l.weightG, lengthMm: l.lengthMm, priceJpy: l.priceJpy })),
    colors, description: r.texto.join('\n'), discontinued: /製造を終了/.test(r.texto.join(' ')), features: [], videos: r.videos, galeria: [abs('../' + cfg.foto)] });
}

// série de cada modelo (gravarModelo grava série vazia)
import { lerJson, gravarJson, DATA } from '../lib/comum.js';
import path from 'node:path';
for (const cfg of PAGINAS) {
  const arq = path.join(DATA, 'jigs/tackle-house', cfg.slug + '.json');
  const j = lerJson(arq); if (j) { j.series = cfg.series; gravarJson(arq, j); }
}
