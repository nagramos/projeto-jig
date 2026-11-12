// Preenche pesos (e comprimentos) de fichas que estavam sem tamanhos, conforme a página oficial de cada modelo (auditoria "sem-peso").
//   BlueBlue (12 modelos) e Zeake (4): tabelas conferidas nas páginas do fabricante em 11/2026. BlueBlue: as cores de cada peso vêm da tabela de estoque
//   da própria página ("#01 ... × 130g"); Zeake: todas as cores valem para todos os pesos (a página não separa).
//   Fora desta rodada: Asuka Fishing (a página não informa gramatura), Duo, Hayabusa, Cross Two (peso só em imagem/JS), Jazz (faixas ambíguas), Sammys, Seafloor, Xesta.
// Rodar:  node ferramentas/pesos-faltantes.js   (pode ser repetido; só toca nas fichas sem tamanhos)
import path from 'node:path';
import { DATA, baixar, lerJson, gravarJson, pausa } from './lib/comum.js';
const txt = h => h.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const P = (...ws) => ws.map(weightG => ({ weightG }));
const PL = (ws, ls) => ws.map((weightG, i) => ({ weightG, lengthMm: ls[i] }));
const FICHAS = [
  ['blueblue/conifer', P(130, 160, 190, 250, 310, 370)], ['blueblue/essnal', P(150, 180, 230, 280, 350, 420, 500)], ['blueblue/fallten-medium', P(90, 120, 150, 200)],
  ['blueblue/fallten-tg', PL([20, 30, 40, 60, 80], [55, 62, 67, 65, 75])], ['blueblue/fallten', P(20, 30, 40)], ['blueblue/searide-long', P(60, 80, 100, 125, 150, 180)],
  ['blueblue/searide-mini', P(3, 6, 9, 12, 15)], ['blueblue/searide', P(20, 30, 40, 60)], ['blueblue/spinbit-ii', P(120, 150, 180, 250)], ['blueblue/tg-strike', P(45)],
  ['blueblue/metal-shalldus', PL([8, 15, 25, 35], [40, 50, 60, 70])], ['blueblue/metal-shalldus-surf-custom', PL([35], [70])],
  ['zeake/b-zapper', PL([20, 30, 40], [54, 60, 67])], ['zeake/g-slasher', PL([6, 10, 15, 20, 30, 40, 60], [45, 54, 62, 67, 75, 82, 94])],
  ['zeake/r-sardine-tg', PL([30, 40, 60, 80], [62, 70, 78, 85])], ['zeake/rs-long', PL([60, 80, 100, 120, 150], [129, 142, 153, 162, 176])],
];
for (const [f, sizes] of FICHAS) {
  const a = path.join(DATA, 'jigs', f + '.json'); const j = lerJson(a);
  if (j.sizes?.length) { console.log(`${f}: já tem tamanhos`); continue; }
  const pesos = sizes.map(s => s.weightG);
  let porCor = null;
  if (f.startsWith('blueblue/') && j.links?.manufacturer && j.colors?.length) {
    const t = txt(await baixar(j.links.manufacturer)); porCor = {};
    for (const m of t.matchAll(/#(\d+)\s[^×#]*?×\s*(\d+)g/g)) (porCor[+m[1]] ||= new Set()).add(+m[2]);
    await pausa(500);
  }
  j.sizes = sizes;
  for (const c of j.colors || []) { const w = porCor?.[+c.code] ? pesos.filter(p => porCor[+c.code].has(p)) : []; c.weightsG = w.length ? w : pesos; }
  gravarJson(a, j); console.log(`${f}: ${pesos.join('/')} g`);
}
