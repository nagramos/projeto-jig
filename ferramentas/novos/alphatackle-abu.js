// Alpha Tackle (Crazee) e Abu Garcia: lê as páginas salvas em NOVOS_RAW e grava os modelos.
import fs from 'node:fs';
import { gravarModelo, gravarFabricante } from './montar.js';
const RAW = process.env.NOVOS_RAW;
const ler = f => fs.readFileSync(`${RAW}/${f}`, 'utf8');
const texto = h => h.replace(/<(script|style|svg|noscript)\b[\s\S]*?<\/\1>/gi, '').replace(/<br\s*\/?>|<\/(p|div|li|tr|td|th|h\d)>/gi, '\n').replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#0?39;|&rsquo;/g, "'").replace(/&nbsp;/g, ' ').replace(/[ \t　]+/g, ' ');
const tit = s => s.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());

// ---------- Alpha Tackle ----------
gravarFabricante({ id: 'alphatackle', name: 'Alpha Tackle', nameJa: 'アルファタックル', website: 'https://www.alphatackle.com/', headquarters: null });
const ALPHA = [
  ['crazee-casjig', 'Crazee Casjig'], ['crazee-longjig', 'Crazee Long Jig'], ['crazee-saltspintail', 'Crazee Salt Spin Tail'],
  ['crazee-saltvibration', 'Crazee Salt Vibration'], ['crazee-saltmetalvib', 'Crazee Salt Metal Vib'], ['crazee-metalviblomg', 'Crazee Metal Vib Long'],
  ['crazee-jigheadswimmer', 'Crazee Jig Head Swimmer'],
];
for (const [slug, name] of ALPHA) {
  const h = ler('alpha--' + slug);
  const url = `https://www.alphatackle.com/product/${slug}/`;
  const t = texto(h);
  const ini = t.indexOf('製品検索');
  const corpo = t.slice(ini, t.indexOf('LINE UP', ini));
  const nameJa = corpo.split('\n').map(s => s.trim()).filter(Boolean)[1];
  const linhasDesc = corpo.split('\n').map(s => s.trim()).filter(Boolean);
  const iDesc = linhasDesc.findIndex((l, i) => i > 5 && !/^(トップ|ルアー|／)/.test(l) && l !== nameJa && !/^[A-Z ]+$/.test(l));
  const desc = linhasDesc.slice(iDesc).filter(l => !/^(トップ|ルアー) ?／?$|^／$/.test(l));
  const tabela = t.slice(t.indexOf('LINE UP')).split(/お問い合わせ/)[0].replace(/\s+/g, ' ');
  const cores = new Map(), tam = new Map();
  for (const m of tabela.matchAll(/#0?(\d+) ([A-Z][A-Z \-]+?) (\d+(?:\.\d+)?) (?:(\d+)(?: \([^)]*\))? )?([\d,]+) 4516508/g)) {
    const [, code, nome, w, mm, preco] = m;
    const c = cores.get(code) || { code, nameJa: nome.trim(), name: tit(nome.trim()), weightsG: [] };
    c.weightsG.push(+w); cores.set(code, c);
    tam.set(+w, { weightG: +w, lengthMm: mm ? +mm : null, priceJpy: +preco.replace(/,/g, '') });
  }
  const imgs = [...new Set([...h.matchAll(/src="(https:\/\/www\.alphatackle\.com\/wp\/wp-content\/uploads\/20\d\d\/\d\d\/[^"]+\.(?:jpg|png))"/g)].map(m => m[1]))]
    .filter(u => !/logo|footer|SP_menu|234/.test(u));
  const lista = [...cores.values()];
  const porCor = imgs.length === lista.length;
  lista.forEach((c, i) => { if (porCor) c.image = imgs[i]; });
  await gravarModelo({ fab: 'alphatackle', slug, name, nameJa, url, sizes: [...tam.values()].sort((a, b) => a.weightG - b.weightG),
    colors: lista, description: desc.join('\n'), galeria: porCor ? [] : imgs });
}

// ---------- Abu Garcia ----------
gravarFabricante({ id: 'abu-garcia', name: 'Abu Garcia', nameJa: 'アブガルシア', country: 'SE', website: 'https://abugarcia.jp/' });
const ABU_EN = { AKA: 'Red Gold', BLH: 'Black Hologram', BPKIW: 'Blue Pink Sardine', GDCDY: 'Gold Candy', GRG: 'Green Gold', GSVR: 'Green Silver', MXPK: 'Max Pink', OLVBK: 'Olive Back', PGL: 'Pink Glow', PKSV: 'Pink Silver', RIWS: 'Real Sardine', GLWSR: 'Glow Silver', SDPKZ: 'Side Pink Zebra' };
const ABU = [['surf-slayer', 'Surf Slayer'], ['nuts-blade', 'Nuts Blade']];
for (const [slug, name] of ABU) {
  const d = JSON.parse(ler('abu--' + slug));
  const t = texto(d.description);
  const linhas = t.split('\n').map(s => s.trim()).filter(Boolean);
  const iFim = linhas.findIndex(l => /^(仕様|スペック|ディティール)$/.test(l));
  const desc = linhas.slice(0, iFim > 0 ? iFim : undefined).filter(l => !/^(特徴|■?ボディ|■?テール＆フック)$/.test(l));
  const cores = new Map(), tam = new Map();
  for (const v of d.variants) {
    const [cor, peso] = v.title.split(' / ');
    const w = parseFloat(peso);
    const m = cor.match(/^(\w+)\s*[（(](.+?)[）)]/);
    const code = m ? m[1] : cor;
    const c = cores.get(code) || { code, nameJa: m ? m[2] : cor, name: ABU_EN[code], weightsG: [], image: v.featured_image?.src };
    c.weightsG.push(w); cores.set(code, c);
    tam.set(w, { weightG: w, priceJpy: v.price / 100 });
  }
  // comprimento: "30g：約33.5mm" / "●30g ボディー全長：85mm"
  for (const m of t.matchAll(/(\d+)g[：:\s]*(?:ボディー全長[：:])?\s*約?(\d+(?:\.\d+)?)mm/g)) if (tam.has(+m[1])) tam.get(+m[1]).lengthMm = +m[2];
  for (const m of t.matchAll(/●(\d+)g ボディー全長：(\d+)mm/g)) if (tam.has(+m[1])) tam.get(+m[1]).lengthMm = +m[2];
  await gravarModelo({ fab: 'abu-garcia', slug, name, nameJa: d.title.match(/[（(](.+)[）)]/)?.[1] || null, url: `https://abugarcia.jp/collections/saltwaterlure/products/${slug}`,
    sizes: [...tam.values()].sort((a, b) => a.weightG - b.weightG), colors: [...cores.values()], description: desc.join('\n') });
}
