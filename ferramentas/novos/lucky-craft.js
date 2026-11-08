// Lucky Craft: Wander Jig (https://www.luckycraft.co.jp/product/salt/WanderJig.html)
// Uma página, 3 pesos; cada peso tem tabela de cores com foto, código e nome (JA + EN).
import { gravarModelo, gravarFabricante } from './montar.js';
import { baixar } from '../lib/comum.js';
const URL = 'https://www.luckycraft.co.jp/product/salt/WanderJig.html';
const https = u => u.replace(/^http:/, 'https:').replace(/esg-wander\/\//, 'esg-wander/');
const limpar = s => s.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ' ').replace(/[ \t]+/g, ' ').replace(/\n\s*/g, '\n').trim();
const html = await baixar(URL);

const sizes = []; const cores = new Map();
for (const bloco of html.split('<div class="buy">').slice(1)) {
  const m = bloco.match(/長さ\s*:\s*([\d.]+)mm\s*\/\s*重さ\s*:\s*([\d.]+)g/);
  if (!m) continue;
  const w = parseFloat(m[2]); sizes.push({ weightG: w, lengthMm: parseFloat(m[1]), priceJpy: null });
  for (const tr of bloco.matchAll(/<tr><th><img src="([^"]+)"[^>]*><\/th><th>(\d+)<\/th><td[^>]*>([\s\S]*?)<\/td>/g)) {
    const [ja, en] = limpar(tr[3]).split('\n').map(s => s.trim());
    const code = tr[2].slice(-4);               // 08471648 -> 1648 (igual em todos os pesos)
    const c = cores.get(code) || { code, nameJa: ja.normalize('NFKC'), name: en, image: https(tr[1]), weightsG: [] };
    c.weightsG.push(w); cores.set(code, c);
  }
}
const texto = limpar((html.match(/<div id="section1">([\s\S]*?)<\/div>/) || [])[1] || '').split('\n').filter(Boolean);
const galeria = [https((html.match(/<img src="([^"]*main-wdjg\.jpg)"/) || [])[1])];
gravarFabricante({ id: 'lucky-craft', name: 'Lucky Craft', nameJa: 'ラッキークラフト', website: 'https://www.luckycraft.co.jp/' });
await gravarModelo({ fab: 'lucky-craft', slug: 'wander-jig', name: 'Wander Jig', nameJa: 'ワンダージグ', url: URL,
  sizes: sizes.sort((a, b) => a.weightG - b.weightG), colors: [...cores.values()],
  description: texto.slice(1).join('\n'), features: [], galeria });
