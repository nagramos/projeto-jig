// DUO: acrescenta a versão "Swimmer" (NEW VARIATION, 25/33/40 g, lançamento previsto 2026-12) ao Drag Metal Cast.
// Origem: a página oficial https://www.duo-inc.co.jp/product/46 (versão "Swimmer"), lida com ferramentas/ler-versoes-navegador.cjs;
// o resultado cru da versão está em ferramentas/brutos/duo-swimmer/versao-swimmer.json (fotos em public/images/jigs/duo/drag-metal-cast/swimmer/).
// O leitor reescreveria também as outras versões; por isso aqui só entra a versão nova, o resto da ficha fica como está.
// Comprimentos (45/50/55 mm) e anzóis (#6/#5/#4) vêm do texto oficial da versão e do anúncio da DUO.   Rodar:  node ferramentas/novos/duo-swimmer.js  (pode ser repetido)
import path from 'node:path';
import { DATA, RAIZ, lerJson, gravarJson, hoje } from '../lib/comum.js';

const ficha = path.join(DATA, 'jigs', 'duo', 'drag-metal-cast.json');
const j = lerJson(ficha);
const v = lerJson(path.join(RAIZ, 'ferramentas/brutos/duo-swimmer/versao-swimmer.json'));
const MM = { 25: 45, 33: 50, 40: 55 }, ANZOL = { 25: '#6', 33: '#5', 40: '#4' };
v.sizes = v.sizes.map(s => ({ ...s, lengthMm: MM[s.weightG] ?? s.lengthMm, hooks: { ja: `フック #${ANZOL[s.weightG].slice(1)}`, pt: `Anzol ${ANZOL[s.weightG]} (tamanho para peixes grandes)` } }));
v.description.pt = 'Basta lançar e recolher: a ação marcante de balanço de cauda (tail swing) chama a atenção do alvo e é bem sentida na mão. Já sai de fábrica com anzóis para peixes grandes, indicados para peixes azuis e ōnibe (corvina-gigante), e os anzóis podem ser trocados conforme o local e o alvo. Item novo para quem pesca peixes de porte. 25 g com 45 mm e anzol #6, 33 g com 50 mm e #5, 40 g com 55 mm e #4. Lançamento previsto para dezembro de 2026.';

// data e hora em que a versão entrou no site (conta como novidade em "Atualizações" e "Últimos jigs"); preservada se o script rodar de novo
v.addedTs = j.versions.find(x => x.id === 'swimmer')?.addedTs || new Date().toISOString();
// a versão entra logo depois da versão padrão (Cast), que continua sendo a primeira da ficha; sem duplicar se o script rodar de novo
const outras = j.versions.filter(x => x.id !== 'swimmer');
j.versions = [outras[0], v, ...outras.slice(1)];

// listas gerais da ficha (usadas nos cartões e filtros): pesos, cores e nomes das versões
for (const s of v.sizes) {
  if (!j.sizes.some(x => x.weightG === s.weightG)) j.sizes.push({ weightG: s.weightG, lengthMm: null, widthMm: null, priceJpy: null, hooks: null });
}
j.sizes.sort((a, b) => a.weightG - b.weightG);
for (const c of v.colors) {
  const velha = j.colors.find(x => x.code === c.code);
  if (velha) velha.weightsG = [...new Set([...(velha.weightsG || []), ...c.weightsG])].sort((a, b) => a - b);
  else j.colors.push(c);
}
if (!j.variants.includes('Swimmer')) j.variants = [j.variants[0], 'Swimmer', ...j.variants.slice(1)];
if (!j.links.additional.includes(v.url)) j.links.additional.unshift(v.url);
j.source = { ...j.source, fetchedAt: hoje() };
gravarJson(ficha, j);
console.log(`Drag Metal Cast: ${j.versions.length} versões; Swimmer ${v.sizes.map(s => s.weightG).join('/')} g, ${v.colors.length} cores`);
