// Ajustes finais das novidades JP (nov/2026): pesos ≤60 g, Metal Adict 05 (foto grande, cores por tabela), Okashira (peso em oz → g) e textos em português.
// Rodar depois de novidades-jp.js e dos leitores:  node ferramentas/novos/novidades-jp-ajustes.js
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { DATA, PUBLIC, lerJson, gravarJson, baixar, pausa } from '../lib/comum.js';
const arq = (f, s) => path.join(DATA, 'jigs', f, s + '.json');
const NOTA = ' (Entrou por decisão do Nik, mesmo fora do padrão do site, que é metal jig.)';
const pt = {
  'daiwa/hirametal-z-blade': 'Jig com lâmina (blade) no rabo, para surf finesse e robalo-flecha/linguado (hirame) arisco. O corpo não tem ação própria: quem atrai é só a vibração da lâmina girando, como uma sardinha nadando sem defesa. Com a recolhida lenta, a resistência da lâmina dá flutuação e deixa o jig rente ao fundo; centro de gravidade muito baixo, fica estável com correnteza ou mar mexido. Tem placa do olhal deslocada para evitar enrosco do anzol e disposição deslocada da lâmina para não embolar e lançar melhor. Lançamento novo da Daiwa em 2026.',
  'jackall/bigbacker-rush-blade': 'Jig de recolhida simples com lâmina, para qualquer pesqueiro e espécie: peixes pelágicos grandes do molhe, linguados na praia e rockfish nas pedras. Na recolhida a lâmina gira e o corpo balança; na queda livre a lâmina "bate" e o jig cai ondulando. O anzol fica logo atrás da lâmina, o que reduz perdas de pegada e evita que lâmina e anzol se enrosquem.',
  'jackall/bigbacker-e-vib': 'Vibração metálica (metal VIB) de recolhida simples, com vibração forte que se sente na mão: chama peixe de longe no amanhecer/entardecer, quando a atividade é alta. O corpo fino gera brilho forte e atrai peixes pelágicos que só olham para iscas grandes como sardinha. Alcance de metal jig, queda rápida e recolhida leve. Recolha rápida, cerca de 2 voltas por segundo. Com o sol alto, o fabricante sugere trocar por um E-Blade.' + NOTA,
  'jackall/bigbacker-forged-bait': 'Sinking pencil pesado (isca de superfície que afunda) para quando os peixes ignoram jigs. Alcance muito grande e queda lenta e natural; corpo de parede grossa, olhal de aço inoxidável sem emenda e pequena lip de aço para manter a nadada estável. Serve de molhe a costão e praia, para peixes pelágicos, linguado, hiramasu e rockfish. Ação mais lenta e natural que a do jig.' + NOTA,
  'little-jack/metal-adict-05': 'Jig longo da série METAL ADICT, inspirado no sanma (peixe-sabre do Pacífico) de ponta afilada: salta forte com pouca força no jerk e cai na horizontal, balançando e brilhando como isca fraca. Do costão ao offshore. Cores com acabamento realista. A tabela do fabricante vai até 150 g; aqui entram só os pesos de até 60 g (30, 40 e 60 g), com anzol duplo assist BKK de fábrica.',
  'megabass/okashira-head': 'Jig head de cabeça de peixe (bait face), em forma de delta, para soft baits de bass: balança e "bate" no shaking, mantém postura horizontal na queda em espiral e nada como isca viva. O soft bait entra fundo e embutido na guelra. Pesos de 1/16 a 1/4 oz (cerca de 1,8 a 7 g) em anzóis nº 2/0, 3/0 e 4/0; vem com 3 unidades.' + NOTA,
  'megabass/okashira-screw': 'Versão do Okashira com hélice assimétrica ITO (ITO-Engineering): gira mesmo em recolhida muito lenta e na queda, gerando vibração e flash irregulares. Postura boa e controle de profundidade para peixes suspensos. Pesos de 1/16 a 1/4 oz (cerca de 1,8 a 7 g) em anzóis nº 2/0, 3/0 e 4/0; vem com 3 unidades.' + NOTA,
};
for (const [id, txt] of Object.entries(pt)) {
  const [f, s] = id.split('/'); const j = lerJson(arq(f, s)); j.description.pt = txt;
  if (!/^(daiwa|jackall\/bigbacker-rush)/.test(id) && id.includes('okashira')) j.category = 'metal-jig';
  gravarJson(arq(f, s), j);
}
// Okashira: pesos em oz
for (const [s, preco] of [['okashira-head', 1080], ['okashira-screw', 1360]]) {
  const j = lerJson(arq('megabass', s));
  j.sizes = [[1 / 16, 1.8], [1 / 8, 3.5], [3 / 16, 5.3], [1 / 4, 7.1]].map(([, g]) => ({ weightG: g, lengthMm: null, widthMm: null, priceJpy: preco }));
  j.colors.forEach(c => c.weightsG = j.sizes.map(x => x.weightG));
  j.variants = []; gravarJson(arq('megabass', s), j);
}
// Metal Adict 05: só os pesos de até 60 g, cores da tabela 30–80 g, fotos grandes
{
  const j = lerJson(arq('little-jack', 'metal-adict-05'));
  j.sizes = j.sizes.filter(x => x.weightG <= 60);
  const pasta = path.join(PUBLIC, 'images/jigs/little-jack/metal-adict-05');
  for (const c of j.colors) {
    c.weightsG = c.code === '11' ? [60] : [30, 40, 60];
    const grande = c.sourceImage.replace(/-250x250(\.\w+)$/, '$1');
    try { const b = await baixar(grande, { binario: true }); await sharp(b).resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(pasta, c.code.padStart(3, '0') + '.webp')); c.sourceImage = grande; }
    catch (e) { console.log('foto pequena mantida', c.code, e.message); }
    await pausa(150);
  }
  gravarJson(arq('little-jack', 'metal-adict-05'), j);
}
console.log('ok');
