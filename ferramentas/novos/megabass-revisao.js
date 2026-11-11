// Revisão dos jigs da Megabass contra as páginas oficiais (megabass.co.jp), em 2026-11-11.
// Corrige: cores do MAKIPPA que só existem de 10 a 40 g, 40 g do Sawara Tune, tamanhos do Makippa FFS, cores NEW do Makinotane,
// comprimentos e preços (preço de lista, sem imposto) que faltavam.
import path from 'node:path';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

const ed = (slug, fn) => { const a = path.join(DATA, 'jigs/megabass', slug + '.json'); const j = lerJson(a); fn(j); gravarJson(a, j); };
const precos = (slug, mapa, comprimentos = {}) => ed(slug, j => { for (const s of j.sizes) { if (mapa[s.weightG] != null) s.priceJpy = mapa[s.weightG]; if (comprimentos[s.weightG] != null) s.lengthMm = comprimentos[s.weightG]; } });

// MAKIPPA: as 4 últimas cores existem só de 10 a 40 g ("(10~40g)" no nome); o nome fica limpo e o peso vai no campo certo
ed('makippa', j => { for (const c of j.colors) { const m = c.name.match(/^(.*?)\s*\((\d+)~(\d+)g\)\s*$/i); if (!m) continue; const [de, ate] = [+m[2], +m[3]];
  c.name = m[1].trim(); c.weightsG = j.sizes.map(s => s.weightG).filter(w => w >= de && w <= ate); } });
// MAKINOTANE: as 4 últimas cores são NEW
ed('makinotane', j => { for (const c of j.colors) if (/^(Akakin Half Glow|Gurikin Half Glow|Killer Pink|Do Chart Ob)$/i.test(c.name)) c.isNew = true; });
// MAKIPPA SAWARA TUNE: 30 g e 40 g
ed('makippa-sawara-tune', j => { const base = j.sizes[0]; j.sizes = [{ ...base, weightG: 30, priceJpy: 820 }, { ...base, weightG: 40, priceJpy: 860 }]; for (const c of j.colors) c.weightsG = [30, 40]; });
// MAKIPPA FFS: 1/4 oz (7,1 g, 37 mm) e 3/8 oz (10,6 g, 41 mm)
ed('makippa-ffs', j => { j.sizes = [{ weightG: 7.1, lengthMm: 37, widthMm: null, priceJpy: 1100 }, { weightG: 10.6, lengthMm: 41, widthMm: null, priceJpy: 1150 }];
  for (const c of j.colors) c.weightsG = [7.1, 10.6]; j.description = { ...(j.description || {}), pt: 'Tamanhos oficiais em onças: 1/4 oz (≈ 7,1 g, 37 mm, anzol #16, ¥1.100) e 3/8 oz (≈ 10,6 g, 41 mm, anzol #12, ¥1.150). Blade nº 2,5; tipo sinking.' }; });
precos('maki-jig-drop', { 150: 1770, 180: 1850 });
precos('maki-jig-volt', { 120: 1780, 150: 1850, 180: 1950, 210: 2200, 240: 2500 });
precos('metal-x-flat-glider', { 30: 850, 40: 890 });
precos('metal-x-wavingrider', { 30: 600, 40: 620 });
precos('metal-x', { 7: 900, 14: 940, 21: 980, 28: 1000 });
const SB = { 80: 630, 100: 660, 120: 760, 150: 860, 180: 1060 };
precos('slash-beat', SB); precos('slash-beat-back-slider', SB);
precos('x-blazar-sw', { 21: 1350, 30: 1400, 40: 1450 }, { 21: 64, 30: 72, 40: 79 });
precos('x-crew', { 21: 1050, 30: 1100, 40: 1200 });
console.log('Megabass revisada.');
