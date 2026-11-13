// Jigpara High Spin (Major Craft): a ficha já existia; completa comprimentos (site europeu oficial), nomes de cor corrigidos, descrição em português e link da página europeia.
import path from 'node:path';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';
const arq = path.join(DATA, 'jigs/major-craft/jigpara-highspin.json');
const j = lerJson(arq);
const comp = { 30: 48, 40: 52, 60: 60 };
for (const s of j.sizes) if (comp[s.weightG]) s.lengthMm = comp[s.weightG];
const nomes = ['Blue Pink Sardine (UV)', 'Pink Candy (UV)', 'Red Gold Green (UV)', 'Zebra Glow (UV)', 'Pink Glow', 'Gold Lime Chart (UV)', 'Pink Silver (UV)', 'Sunset Purple (UV)'];
j.colors.forEach((c, i) => { if (nomes[i]) c.name = nomes[i]; });
j.description.pt = 'Blade jig compacto para recolhida bem rápida e variada, pensado para sawara (cavala-do-Japão) e sagoshi. O peso fica atrás, o que dá estabilidade mesmo em velocidade extrema, bom alcance de lançamento e pouca subida durante a recolhida, mantendo o jig na mesma camada por mais tempo. A silhueta pequena funciona bem com iscas miúdas. Só a lâmina (blade) gira na recolhida e os dois anzóis ficam sempre voltados para cima, o que aumenta as chances de fisgar; a lâmina atrai muitas espécies, sem limite de alvo. Disponível em 30, 40 e 60 g (comprimento do corpo de 48, 52 e 60 mm). Lançamento no Japão no início de novembro de 2026.';
const eu = 'https://www.majorcrafteurope.com/product/jigpara-high-spin/';
if (!j.links.additional.includes(eu)) j.links.additional.push(eu);
gravarJson(arq, j);
console.log(j.sizes.map(s => s.weightG + 'g/' + s.lengthMm).join(' '), j.colors.map(c => c.name).join(' | '));
