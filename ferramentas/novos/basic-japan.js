// Basic Japan: Spash (14/21/28/40 g), BayBraid (14/28 g), Metal Master Long e Micro Jig Set.
// Cada peso tem página própria; a tabela "スペック表" traz JAN, medidas e cores (sem foto por cor).
import fs from 'node:fs';
import { gravarModelo, gravarFabricante } from './montar.js';
import { texto } from './texto.js';
const URL = p => `https://basicjapan.jp/?p=${p}`;
function ler(p) {
  const L = texto(fs.readFileSync(`${process.env.NOVOS_RAW}/basic--p${p}`, 'utf8'), { img: true }).split('\n').map(s => s.trim()).filter(Boolean);
  const i0 = L.indexOf('ルアー');
  const img = L[i0 + 2].match(/\[IMG (\S+)\]/)[1];
  const iS = L.indexOf('スペック表', i0);
  const desc = L.slice(i0 + 3, iS).join('\n');
  const cab = []; let k = iS + 1;
  while (!/^\d{13}$/.test(L[k])) cab.push(L[k++]);
  const linhas = [];
  while (/^\d{13}$/.test(L[k] || '')) { linhas.push(Object.fromEntries(cab.map((c, j) => [c, L[k + j]]))); k += cab.length; }
  return { img, desc, linhas };
}
const num = s => parseFloat(String(s).normalize('NFKC').replace(/[^\d.]/g, ''));
gravarFabricante({ id: 'basic-japan', name: 'Basic Japan', nameJa: 'ベイシックジャパン', website: 'https://basicjapan.jp/' });
async function modelo(slug, name, paginas, extra = {}) {
  const sizes = [], cores = new Map(); let base;
  for (const p of paginas) {
    const d = ler(p); base ??= d;
    for (const l of d.linhas) {
      const w = num(l['重量'] || l['規格']), mm = num(l['全長'] || l['サイズmm（全長）']);
      if (!sizes.some(s => s.weightG === w)) sizes.push({ weightG: w, lengthMm: mm || null });
      const c = cores.get(l['カラー']) || { code: String(cores.size + 1).padStart(2, '0'), nameJa: l['カラー'], weightsG: [] };
      c.weightsG.push(w); cores.set(l['カラー'], c);
    }
  }
  await gravarModelo({ fab: 'basic-japan', slug, name, url: URL(paginas[0]), urls: paginas.slice(1).map(URL), sizes: sizes.sort((a, b) => a.weightG - b.weightG),
    colors: [...cores.values()], description: base.desc, galeria: [base.img], ...extra });
}
await modelo('spash', 'Spash', [3199, 3213, 3219, 3224]);
await modelo('baybraid', 'BayBraid', [506, 497]);
await modelo('metal-master-long', 'Metal Master Long', [3227]);
// Micro Jig Set: kits de 3 cores (A, B, C...)
const mj = ler(4109);
const sets = [];
for (const l of mj.linhas) {
  const code = l['規格'].replace('セット', ''); const c = sets.find(x => x.code === code);
  if (c) c.weightsG.push(num(l['重量'])); else sets.push({ code, nameJa: l['規格'] + '：' + l['カラー'], weightsG: [num(l['重量'])] });
}
await gravarModelo({ fab: 'basic-japan', slug: 'micro-jig-set', name: 'Micro Jig Set', nameJa: 'マイクロジグ セット', url: URL(4109),
  sizes: [...new Set(mj.linhas.map(l => num(l['重量'])))].map(w => ({ weightG: w, lengthMm: num(mj.linhas.find(l => num(l['重量']) === w)['全長']) })),
  colors: sets, description: mj.desc, galeria: [mj.img], variants: ['3 jigs por kit'] });
