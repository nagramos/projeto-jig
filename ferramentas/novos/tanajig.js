// Tanajig: https://tanajig.co.jp/archive/<id>/  (uma página por modelo; pesos, comprimentos em cm, preços sem imposto e cores numeradas)
import { gravarModelo, gravarFabricante } from './montar.js';
import { baixar } from '../lib/comum.js';
import { traduzirCor } from '../lib/cores.js';
const BASE = 'https://tanajig.co.jp/';
const limpar = s => s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const MODELOS = [
  { id: 6527, slug: 'tg-aiya-custom', name: 'TG Aiya Custom' }, { id: 3693, slug: 'aiya-jig-slender', name: 'Aiya Jig Slender' },
  { id: 3698, slug: 'mini-aiya-jig', name: 'Mini Aiya Jig' }, { id: 5081, slug: 'aiya-long-kuroshio-limited', name: 'Aiya Long Kuroshio Limited' },
  { id: 4882, slug: 'aiya-long', name: 'Aiya Long' }, { id: 4378, slug: 'ababai-long', name: 'Ababai Long' }, { id: 3560, slug: 'tenpamon', name: 'Tenpamon' },
  { id: 3649, slug: 'ababai-jig', name: 'Ababai Jig' }, { id: 3659, slug: 'potchari-aiya-jig', name: 'Potchari Aiya Jig' },
  { id: 3665, slug: 'aiya-jig', name: 'Aiya Jig' }, { id: 3675, slug: 'aiya-semi-long', name: 'Aiya Semi Long' },
];
const CIRC = { '①': 1, '②': 2, '③': 3, '④': 4, '⑤': 5, '⑥': 6, '⑦': 7, '⑧': 8, '⑨': 9, '⑩': 10, '⑪': 11, '⑫': 12 };
const CHROME = /android_qr|apple-store|facebook|favicon|follow-me|footer-logo|google-play|h-facebook|h-instagram|h-x\b|instagram|ios_qr|rtt|sigle_title|twitter|logo|btn/i;
const nomeEn = ja => traduzirCor(ja.normalize('NFKC').replace(/カタクチイワシ/g, 'カタクチ '))
  .replace(/オール/g, 'All ').replace(/スーパー/g, 'Super ')
  .replace(/プレーン/g, 'Plain ').replace(/ウェーブ/g, 'Wave ').replace(/タテ/g, 'Vertical ').replace(/反面/g, 'Half ').replace(/ラウンド/g, 'Round ').replace(/レンズ/g, 'Lens ').replace(/クラッシュ/g, 'Crush ').replace(/マグマ/g, 'Magma ').replace(/マジョーラ|マージョラ/g, ' Majora ').replace(/デン/g, 'Den ').replace(/スクイッド/g, 'Squid ').replace(/リアル/g, 'Real ').replace(/金腹/g, ' Gold Belly ').replace(/小イカ/g, 'Small Squid').replace(/真鯛/g, 'Red Sea Bream ').replace(/アカキン/g, 'Red-Gold ').replace(/マウス/g, 'Mouth ').replace(/サンマ/g, 'Pacific Saury ').replace(/紫金/g, 'Purple Gold ').replace(/レッド/g, 'Red ')
  .replace(/ブルピン/g, 'Blue Pink ').replace(/テール/g, ' Tail ').replace(/グローベリー/g, ' Glow Belly ').replace(/ヘッド/g, ' Head ').replace(/アワビ/g, ' Abalone ').replace(/ライン/g, ' Line ')
  .replace(/\s+/g, ' ').trim();

gravarFabricante({ id: 'tanajig', name: 'Tanajig', nameJa: 'TANAJIG', website: BASE });
for (const m of MODELOS) {
  const url = `${BASE}archive/${m.id}/`;
  const html = await baixar(url);
  const main = html.slice(html.indexOf('<main') > 0 ? html.indexOf('<main') : 0);
  const tx = limpar(main).replace(/[①-⑫]/g, c => `(${CIRC[c]})`).normalize('NFKC');
  const titulo = limpar((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '').split(' - ')[0].replace(/\s*\d+g.*$/, '').trim();
  // a página pode ter mais de um bloco "■ 重量 / 全長 / 価格 / カラー" (ex.: Aiya Long 180–220 g e 240–400 g)
  const blocos = tx.split(/(?=■\s*重量[:：])/).slice(1);
  const pesosMap = new Map(); const cores = [];
  for (const bl of blocos) {
    const pesos = [...((bl.match(/重量[:：]\s*(.*?)\s*■/) || [])[1] || '').matchAll(/(\d+)\s*g/g)].map(x => +x[1]);
    const compr = Object.fromEntries([...((bl.match(/全長[:：]\s*(.*?)\s*■/) || [])[1] || '').matchAll(/(\d+)\s*g\s*全長\s*([\d.]+)\s*cm/g)].map(x => [+x[1], Math.round(parseFloat(x[2]) * 10)]));
    const precos = {};
    for (const x of ((bl.match(/価格[:：]\s*(.*?)\s*(?:■|$)/) || [])[1] || '').matchAll(/(\d+)\s*g\s*[￥¥]\s*([\d,]+)\s*(?:[(]\s*)?税抜/g)) if (!(+x[1] in precos)) precos[+x[1]] = parseInt(x[2].replace(/,/g, ''), 10);
    for (const w of pesos) if (!pesosMap.has(w)) pesosMap.set(w, { weightG: w, lengthMm: compr[w] ?? null, priceJpy: precos[w] ?? null });
    const corTxt = (bl.match(/カラー[:：]\s*(.*?)(?:\s*●|\s*前へ戻る|\s*CONTACT|$)/) || [])[1] || '';
    for (const x of corTxt.matchAll(/(?:[(]\s*(\d+)\s*[)]|([①-⑫]))\s*([^()①-⑫]+)/g)) {
      const n = x[1] ? +x[1] : CIRC[x[2]]; const nome = x[3].trim();
      if (nome && !cores.find(c => c.n === n)) cores.push({ n, nome, pesos });
    }
  }
  const sizes = [...pesosMap.values()].sort((a, b) => a.weightG - b.weightG);
  const desc = (tx.match(/MENU\s+.*?\s+(●.*?)\s*■\s*重量/) || [])[1] || '';
  const fotos = [...new Set([...main.matchAll(/(?:src|href)="((?:https:\/\/tanajig\.co\.jp)?\/manasys\/wp-content\/uploads\/[^"]+\.(?:jpg|png))"/g)].map(x => x[1]).filter(u => !CHROME.test(u)))].map(u => u.startsWith('http') ? u : BASE.slice(0, -1) + u);
  await gravarModelo({ fab: 'tanajig', slug: m.slug, name: m.name, nameJa: titulo, url,
    sizes,
    colors: cores.map(c => ({ code: String(c.n).padStart(2, '0'), nameJa: c.nome, name: nomeEn(c.nome), weightsG: c.pesos, image: null })),
    description: desc.replace(/●/g, '\n●').trim(), features: [], galeria: fotos });
}
