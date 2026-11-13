// Ajustes do EXALIS-01 depois do leitor: código da cor 04, pesos de todas as cores (20/30/40/60 g), fotos em tamanho grande e texto em português.
import path from 'node:path';
import sharp from 'sharp';
import { DATA, PUBLIC, lerJson, gravarJson, baixar, pausa } from '../lib/comum.js';
const arq = path.join(DATA, 'jigs/little-jack/exalis-01.json');
const j = lerJson(arq);
const pasta = path.join(PUBLIC, 'images/jigs/little-jack/exalis-01');
for (const [i, c] of j.colors.entries()) {
  c.code = String(i + 1);
  if (i === 3) c.nameJa = 'BLUE PINK(UV)';
  c.weightsG = j.sizes.map(s => s.weightG);
  const grande = c.sourceImage.replace(/-250x250(\.\w+)$/, '$1');
  try {
    const b = await baixar(grande, { binario: true });
    await sharp(b).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(pasta, c.code.padStart(3, '0') + '.webp'));
    c.sourceImage = grande; c.image = `/images/jigs/little-jack/exalis-01/${c.code.padStart(3, '0')}.webp`;
  } catch (e) { console.log('foto pequena mantida', c.code, e.message); }
  await pausa(150);
}
j.images.main = j.colors[0].image;
j.description.pt = 'Metal jig compacto com lâmina (blade) achatada no rabo, a mesma do Metal Adict Zero, e anzóis BKK. A superfície do corpo tem uma textura fina que espalha a luz e amplia o brilho (flash) a mais distância. Em quatro pesos (20, 30, 40 e 60 g), o corpo compacto dá lançamento estável, queda rápida e boa manutenção de profundidade mesmo em correnteza forte; o formato esguio imita iscas pequenas e favorece a pegada. Lançamento previsto para novembro de 2026.';
gravarJson(arq, j);
console.log(j.colors.map(c => c.code + ' ' + c.nameJa).join(' | '));
