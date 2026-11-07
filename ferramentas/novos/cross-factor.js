// Cross Factor (marca da distribuidora Hamada Shokai): páginas salvas em NOVOS_RAW (hamada--<JAN>).
// A tabela traz JAN, código, peso e cor; o site não tem foto por cor, só a foto do produto.
import fs from 'node:fs';
import { gravarModelo, gravarFabricante } from './montar.js';
import { texto } from './texto.js';
gravarFabricante({ id: 'cross-factor', name: 'Cross Factor', nameJa: 'クロスファクター', website: 'https://www.hamadashokai.co.jp/goods/list.php?maker=001003&page_no=1' });
const MODELOS = [
  ['4997223501468', 'blaze-jig-se', 'Blaze Jig SE'], ['4997223500430', 'blaze-jig-mt', 'Blaze Jig MT'], ['4997223502182', 'blaze-shore-slow-mt', 'Blaze Shore Slow MT'],
  ['4997223447827', 'ride-jig', 'Ride Jig'], ['4997223502397', 'blaze-jig-se-3-set', 'Blaze Jig SE 3-Piece Set'],
  ['4997223502458', 'shore-jig-starter-set-se', 'Shore Jig Starter Set SE'], ['4997223445663', 'rikusen-jig-3-set', 'Rikusen Jig 3-Piece Set'],
];
for (const [jan, slug, name] of MODELOS) {
  const url = `https://www.hamadashokai.co.jp/goods/detail.php?match_code=${jan}`;
  const L = texto(fs.readFileSync(`${process.env.NOVOS_RAW}/hamada--${jan}`, 'utf8')).normalize('NFKC').split('\n').map(s => s.trim()).filter(Boolean);
  const iJ = L.indexOf('JANコード');
  const iC = L.slice(0, iJ).findLastIndex(l => /^CLG\d+$/.test(l));
  const codigo = L[iC], nameJa = L[iC + 1];
  const intro = L.slice(iC + 2, iJ);
  const sizes = new Map(), cores = new Map(); const variantes = [];
  for (let k = iJ; k < L.length; k++) {
    if (!/^\d{13}$/.test(L[k])) continue;
    const linha = L.slice(k + 1, k + 7).find(l => /^\d+(?:\.\d+)?g/.test(l));
    if (!linha) continue;
    const ws = [...linha.matchAll(/(\d+(?:\.\d+)?)g/g)].map(m => +m[1]);
    const cor = linha.match(/^\d+(?:\.\d+)?g\s+([A-Z0-9]+)\s+(.+)$/);
    for (const w of ws.slice(0, cor ? 1 : undefined)) if (!sizes.has(w)) sizes.set(w, { weightG: w });
    if (cor) { const c = cores.get(cor[1]) || { code: cor[1], nameJa: cor[2].trim(), weightsG: [] }; if (!c.weightsG.includes(ws[0])) c.weightsG.push(ws[0]); cores.set(cor[1], c); }
    else if (/[×・]/.test(linha)) variantes.push(linha);
  }
  await gravarModelo({ fab: 'cross-factor', slug, name, nameJa, url, sizes: [...sizes.values()].sort((a, b) => a.weightG - b.weightG),
    colors: [...cores.values()], description: intro.join('\n'), variants: [codigo, ...variantes],
    galeria: [`https://www.hamadashokai.co.jp/img/l/${jan}.jpg`] });
}
