// Importa os resumos de marcas escritos pelo GPT (prompt SEO-01), já conferidos: ferramentas/brutos/seo-01/marcas.json.
// Grava em data/manufacturers/<id>.json: summary.pt, summary.en, summarySources (URLs) e summaryType ("fonte" ou "padrao").
// Idempotente. Não sobrescreve resumo que o dono escreveu à mão (marca que já tem summary.pt e não veio deste lote).
import path from 'node:path';
import fs from 'node:fs';
import { DATA, RAIZ, lerJson, gravarJson } from '../lib/comum.js';
const lote = JSON.parse(fs.readFileSync(path.join(RAIZ, 'ferramentas/brutos/seo-01/marcas.json'), 'utf8')).marcas;
let n = 0, pulou = 0;
for (const m of lote) {
  const arq = path.join(DATA, 'manufacturers', m.id + '.json');
  const f = lerJson(arq);
  if (!f) { console.log('! marca não encontrada:', m.id); continue; }
  if (f.summary?.pt && f.summaryType !== 'fonte' && f.summaryType !== 'padrao') { pulou++; continue; }
  f.summary = { ...(f.summary || {}), pt: m.resumo_pt.trim(), en: m.resumo_en.trim() };
  f.summaryType = m.tipo;
  f.summarySources = m.fontes || [];
  gravarJson(arq, f);
  n++;
}
console.log(`✓ ${n} resumos gravados; ${pulou} marcas com texto próprio mantidas`);
