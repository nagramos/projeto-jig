// Corrige cores ligadas a pesos que a ficha não tem (auditoria "cor-peso-invalido"), conferido nas páginas dos fabricantes.
//   - remove da cor os pesos que não existem nos tamanhos da ficha/versão; se não sobrar nenhum, a cor vale para todos os tamanhos
//     (as páginas da Major Craft listam as cores do modelo sem separar por peso).
//   Ficam de fora, por inconsistência do próprio site do fabricante: major-craft/jigpara-tg (tamanho 32 g × cores "30 g")
//   e jackall/bigbacker-e-blade-w (cores com 50 g × tamanhos 30/40/60 g).
// Rodar:  node ferramentas/corrigir-pesos-cores.js   (pode ser repetido)
import path from 'node:path';
import { DATA, lerJson, gravarJson } from './lib/comum.js';
const FICHAS = ['breaden/13islider', 'major-craft/jigpara-highspin', 'major-craft/maki-jig-slow', 'major-craft/maki-jig-micro', 'major-craft/maki-jig-jet', 'major-craft/first-jig-tachiuo', 'bozles/nobunaga-light'];
for (const f of FICHAS) {
  const a = path.join(DATA, 'jigs', f + '.json'); const j = lerJson(a); let n = 0;
  const grupos = j.versions?.length ? j.versions : [j];
  for (const g of grupos) {
    const ps = (g.sizes || []).map(s => s.weightG); if (!ps.length) continue;
    for (const c of g.colors || []) {
      const w = c.weightsG || []; const ok = w.filter(x => ps.includes(x));
      const novo = ok.length ? ok : ps;
      if (JSON.stringify(novo) !== JSON.stringify(w)) { c.weightsG = novo; n++; }
    }
  }
  if (n) gravarJson(a, j);
  console.log(`${f}: ${n} cor(es) corrigida(s)`);
}
