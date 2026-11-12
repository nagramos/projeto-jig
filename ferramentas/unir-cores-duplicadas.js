// Une cores com o mesmo nome quando cada linha é só um peso/código diferente da MESMA cor (ex.: Daiso, um código de barras por peso).
// Regra: dentro da mesma ficha/versão, cores de mesmo nome (sem diferenciar maiúsculas) viram uma só se os pesos delas não se sobrepõem
// ou se o código é igual. Se os pesos são os mesmos e os códigos diferem, podem ser cores distintas com o mesmo nome: não mexe (fica na auditoria).
// A cor unida guarda a soma dos pesos e dos códigos JAN e a primeira foto disponível. NENHUMA foto some: as fotos das outras linhas
// vão para a galeria da ficha (images.gallery), sem repetir as que já estão lá.
// Rodar:  node ferramentas/unir-cores-duplicadas.js   (pode ser repetido)
import fs from 'node:fs';
import path from 'node:path';
import { DATA, lerJson, gravarJson } from './lib/comum.js';
let fichas = 0, unidas = 0;
for (const fab of fs.readdirSync(path.join(DATA, 'jigs'))) for (const f of fs.readdirSync(path.join(DATA, 'jigs', fab)).filter(x => x.endsWith('.json'))) {
  const a = path.join(DATA, 'jigs', fab, f); const j = lerJson(a); let mexeu = false;
  const grupos = j.versions?.length ? j.versions : [j];
  for (const g of grupos) {
    if (!g.colors?.length) continue;
    const saida = []; const porNome = new Map();
    for (const c of g.colors) {
      const k = String(c.name || c.code).trim().toLowerCase(); const alvo = porNome.get(k);
      const w = c.weightsG || [];
      if (alvo && (alvo.code === c.code || !w.some(x => (alvo.weightsG || []).includes(x)))) {
        alvo.weightsG = [...new Set([...(alvo.weightsG || []), ...w])].sort((x, y) => x - y);
        alvo.jan = [...new Set([...(alvo.jan || []), ...(c.jan || [])])];
        if (!alvo.image && c.image) { alvo.image = c.image; alvo.sourceImage = c.sourceImage; }
        else if (c.image && c.image !== alvo.image) {
          j.images ||= {}; j.images.gallery ||= [];
          if (!j.images.gallery.includes(c.image)) j.images.gallery.push(c.image);
        }
        mexeu = true; unidas++;
      } else { saida.push(c); if (!alvo) porNome.set(k, c); }
    }
    g.colors = saida;
  }
  if (mexeu) { gravarJson(a, j); fichas++; }
}
console.log(`${unidas} linhas unidas em ${fichas} fichas`);
