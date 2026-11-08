// Tsurugiya (剣屋): https://tsurugiya.info/lure/<modelo>/
// Cada página: cores ("Package Color"), pesos e preços (sem imposto), medidas e fotos numeradas (1 por cor, na ordem das cores).
import { gravarModelo, gravarFabricante } from './montar.js';
import { baixar } from '../lib/comum.js';
import { traduzirCor } from '../lib/cores.js';
const BASE = 'https://tsurugiya.info/';
const limpar = s => s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&#8211;/g, '–').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const MODELOS = [
  ['dragon-2', 'dragon-tr-jig', 'Dragon TR Jig'], ['gantetsu-casting', 'gantetsu-jig-casting', 'Gantetsu Jig Casting'], ['gantetsu-jig80', 'gantetsu-jig-80-150g', 'Gantetsu Jig 80-150g'],
  ['gantetsu%EF%BD%B0jig185-2', 'gantetsu-jig-185-300g', 'Gantetsu Jig 185-300g'], ['gantetsu_z', 'gantetsu-z-110-165g', 'Gantetsu Z 110-165g'], ['guntetsu_z_190', 'gantetsu-z-190g', 'Gantetsu Z 190g'],
  ['gantetsu-zin-2', 'gantetsu-jin-jig', 'Gantetsu Jin Jig'], ['gantetsu-sl', 'gantetsu-sl-jig', 'Gantetsu SL Jig'], ['gantetsu-flat', 'gantetsu-flat-jig', 'Gantetsu Flat Jig'],
  ['ittetsu85-2', 'ittetsu-jig-85-155g', 'Ittetsu Jig 85-155g'], ['ittetsu200', 'ittetsu-jig-200g', 'Ittetsu Jig 200g'], ['ittetsu240-2', 'ittetsu-jig-240g', 'Ittetsu Jig 240g'],
  ['ittetsu-premium-2', 'ittetsu-premium-jig', 'Ittetsu Premium Jig'], ['gatotsu-2', 'gatotsu-jig', 'Gatotsu Jig'],
];
const NOMES = [['赤腹鰯グロー', 'Red-Belly Sardine Glow'], ['赤金グロー', 'Red Gold Glow'], ['緑金グロー', 'Green Gold Glow'], ['赤腹鰯', 'Red-Belly Sardine'], ['夜光チャート', 'Glow Chartreuse'],
  ['妖艶紫金', 'Alluring Purple Gold'], ['妖艶太刀', 'Alluring Tachiuo'], ['ピンクギーコ', 'Pink Giko'], ['ピンクグロー', 'Pink Glow'], ['キャンディグロー', 'Candy Glow'], ['リアルアジ', 'Real Horse Mackerel'],
  ['メッキシルバー', 'Plated Silver'], ['GH赤虎ハーフ', 'GH Red Tiger Half'], ['GH赤金ハーフ', 'GH Red Gold Half'], ['ゼブラBP', 'Zebra Blue Pink'], ['ゼブラピンク', 'Zebra Pink'], ['ゼブラ赤金', 'Zebra Red Gold'],
  ['ゼブラ緑金', 'Zebra Green Gold'], ['ゼブラシルバー', 'Zebra Silver'], ['ゼブラグレープ', 'Zebra Grape'], ['ゼブラピーチ', 'Zebra Peach'], ['ゼブラ', 'Zebra'], ['グローヘッド', 'Glow Head'], ['銀月', 'Silver Moon'], ['紫月', 'Purple Moon'],
  ['赤月', 'Red Moon'], ['銀虎', 'Silver Tiger'], ['ブルピン', 'Blue Pink'], ['キャンディ', 'Candy'], ['赤金', 'Red Gold'], ['緑金', 'Green Gold'], ['ピンク', 'Pink'], ['イワシ', 'Sardine'], ['シルバー', 'Silver']];
const nomeEn = ja => { for (const [k, v] of NOMES) if (ja === k) return v; return traduzirCor(ja); };
const num = s => parseInt(String(s).replace(/[.,]/g, ''), 10);

gravarFabricante({ id: 'tsurugiya', name: 'Tsurugiya', nameJa: '剣屋', website: BASE });
for (const [path, slug, name] of MODELOS) {
  const url = `${BASE}lure/${path}/`;
  const html = await baixar(url);
  const tx = limpar(html).normalize('NFKC');
  const titulo = limpar((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '').split('｜')[0].replace(/\s*[-–]\s*/g, ' ').replace(/\s*\d+[gｇ].*$/, '').trim();
  const seg = (tx.match(/Package Color (.*?) タイプ/) || [])[1] || '';
  // pesos e preços sem imposto
  const preco = new Map();
  for (const x of tx.matchAll(/(\d+)\s*g\s*[￥¥]\s*([\d.,]+)\s*(?:\(|（)?\s*税込/g)) preco.set(+x[1], num(x[2]));
  let pesos = [...preco.keys()];
  if (!pesos.length) { const w = +(tx.match(/重量\s*(\d+)\s*g/) || tx.match(/(\d+)\s*g\s*$/) || [])[1]; pesos = [w]; const p = (tx.match(/価格[:：]\s*[￥¥]\s*([\d.,]+)/) || [])[1]; if (p) preco.set(w, num(p)); }
  const compr = new Map();
  for (const x of tx.matchAll(/(\d+)\s*g\s*[・･:：. ]+\s*(?:L\s*[=＝:]?\s*)?(\d+)\s*(?:mm|㎜)/g)) compr.set(+x[1], +x[2]);
  if (pesos.length === 1 && !compr.size) { const l = (tx.match(/L\s*[:=]\s*(\d+)\s*mm/) || [])[1]; if (l) compr.set(pesos[0], +l); }
  // cores (com observações "※60gのみ" / "※110g～190g")
  const toks = seg.replace(/※/g, ' ※').split(/\s+/).filter(Boolean);
  const cores = [];
  for (let i = 0; i < toks.length; i++) {
    let t = toks[i];
    if (t.startsWith('※')) { const c = cores.at(-1); if (c) c.nota = t + ' ' + (toks[i + 1] && /のみ|g|～/.test(toks[i + 1]) && !/[ぁ-んァ-ヶ一-龥]{3,}/.test(toks[i + 1].replace(/のみ/, '')) ? toks[++i] : ''); continue; }
    const novo = /\[New\]/i.test(t); t = t.replace(/\[New\]/i, '');
    cores.push({ nome: t, novo, nota: '' });
  }
  for (const c of cores) { const m = c.nota.match(/(\d+)\s*g?\s*[～~]\s*(\d+)\s*g/); const l = [...c.nota.matchAll(/(\d+)\s*g/g)].map(x => +x[1]);
    c.pesos = m ? pesos.filter(w => w >= +m[1] && w <= +m[2]) : (c.nota && l.length ? l.filter(w => pesos.includes(w)) : pesos); }
  // as observações grudadas ("緑金※110g～190g")
  for (const c of cores) { const g = c.nome.match(/^(.*?)※(.*)$/); if (g) { c.nome = g[1]; const m = g[2].match(/(\d+)\s*g?\s*[～~]\s*(\d+)/); if (m) c.pesos = pesos.filter(w => w >= +m[1] && w <= +m[2]); } }
  // fotos
  const imgs = [...new Set([...html.matchAll(/https:\/\/tsurugiya\.info\/wp\/wp-content\/uploads\/\d{4}\/\d{2}\/([^"'\s<>]+\.jpg)/g)].map(x => x[0]))].filter(u => !/\/[0-9a-f]{32}\.jpg$/.test(u));
  const base = u => u.split('/').pop();
  const numeradas = imgs.filter(u => !/color|package|main|front|back|size|ai-|640|e\d{10,}/i.test(base(u)) && /[_-](\d{1,2})(?:-\d{1,2})?\.jpg$/.test(base(u)))
    .map(u => ({ u, n: +base(u).match(/[_-](\d{1,2})(?:-\d{1,2})?\.jpg$/)[1] })).sort((a, b) => a.n - b.n);
  const vistos = new Set(); const porCor = numeradas.filter(x => !vistos.has(x.n) && vistos.add(x.n)).map(x => x.u);
  const gal = imgs.filter(u => /main|package|front|back|size|640/i.test(base(u)) || /color/i.test(base(u)));
  const colors = cores.map((c, i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: c.nome, name: nomeEn(c.nome), isNew: c.novo, image: porCor[i] || null, weightsG: c.pesos?.length ? c.pesos : pesos }));
  const ult = [...tx.matchAll(/税込\s*[￥¥]\s*[\d.,]+\s*\)/g)].at(-1);
  const fim = tx.search(/JAN一覧|注文書/);
  let desc = ult && fim > ult.index ? tx.slice(ult.index + ult[0].length, fim) : '';
  desc = desc.replace(/(?:[・･]\s*)?→\s*[^→]*?(?=[・･]?\s*→|$)/g, ' ').replace(/front\s*(?:and|&|＆)\s*back/gi, ' ').replace(/\s+/g, ' ').trim();
  await gravarModelo({ fab: 'tsurugiya', slug, name, nameJa: titulo, url, sizes: pesos.map(w => ({ weightG: w, lengthMm: compr.get(w) ?? null, priceJpy: preco.get(w) ?? null })), colors,
    description: desc, features: [], galeria: gal });
}
