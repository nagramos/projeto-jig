// HAYABUSA Jack Eye (FS412 Shot, FS413 KickTail, FS414 Finder, FS416 Groggy): dados do pacote do GPT (brutos/hayabusa-jackeye/*.json),
// fotos de cor e galeria baixadas do site oficial (hayabusa.co.jp) e vídeos oficiais. Idempotente.
// Observação: em 18/11/2026 as páginas FS412, FS413 e FS414 davam 404 no site oficial; FS416 abria. As fotos de cor seguiam no ar.
import fs from 'node:fs';
import path from 'node:path';
import { gravarModelo } from './montar.js';
import { DATA, RAIZ, lerJson, gravarJson } from '../lib/comum.js';
const B = path.join(RAIZ, 'ferramentas/brutos/hayabusa-jackeye');
const pk = c => JSON.parse(fs.readFileSync(path.join(B, c + '.json'), 'utf8'));
const OF = c => `https://www.hayabusa.co.jp/hayabusa/products/${c}/`;
const HEAT = 'https://heat-hayabusa.com/2019/06/24/metaljiggs/';
const M = [
  { cod: 'FS412', slug: 'jack-eye-shot', name: 'JACK EYE SHOT', nameJa: 'ジャックアイショット', galeria: [], videos: [['HTrT9COeaMg', 'JACKEYE SHOT 水中映像']],
    pt: 'Jig padrão da linha Jack Eye, de uso geral no shore jigging, com assist de série. Segundo a descrição oficial, no jerk não fica violento, no recolhimento faz uma ondulação regular e na queda oscila como uma folha, com brilho. 20, 30, 40 e 60 g, em 9 cores. Pesos e JAN vêm do catálogo oficial 2018–2019; em 18/11/2026 a página do produto no site oficial não abria (404), então a disponibilidade atual não está confirmada.' },
  { cod: 'FS413', slug: 'jack-eye-kicktail', name: 'JACK EYE KICKTAIL', nameJa: 'ジャックアイキックテール', galeria: [], videos: [],
    pt: 'Segundo a descrição oficial, combina inchiku e metal jig, com uma isca em forma de ikanago (peixe-lançador) que chama atenção de vários alvos; no recolhimento o corpo nada em linha reta e a silhueta aparece bem. 20, 30, 40 e 60 g, em 9 cores. O fabricante o apresenta como híbrido de inchiku e metal jig; entra no catálogo por decisão do dono. Pesos e JAN vêm do catálogo oficial 2018–2019; em 18/11/2026 a página do produto no site oficial não abria (404).' },
  { cod: 'FS414', slug: 'jack-eye-finder', name: 'JACK EYE FINDER', nameJa: 'ジャックアイファインダー', galeria: [], videos: [['iL0ClUSHzTs', 'JACKEY FINDER 水中映像']], manterPesos: true,
    pt: 'Jig leve da linha Jack Eye para light game (aji, mebaru e outros alvos pequenos). Segundo a descrição oficial, o corpo tem uma parte plana que escoa a água e uma fenda que perturba o fluxo; no recolhimento faz um wobbling irregular para os lados. 5 cores. Os pesos (3, 5, 7 e 12 g) vêm da Hayabusa HEAT; a página oficial não abria (404) em 18/11/2026, por isso pesos oficiais, medidas e JAN ainda não foram conferidos.' },
  { cod: 'FS416', slug: 'jack-eye-groggy', name: 'JACK EYE GROGGY', nameJa: 'ジャックアイグロッキー',
    galeria: ['FS416.png', 'FS416-f1-1.jpg', 'FS416-f2.jpg', 'FS416-f3.jpg'], videos: [['N0FPeuFsOZk', 'ジャックアイグロッキーPV'], ['atL3NK8Wbp0', 'ショアジギング｜水中アクション映像｜ジャックアイ グロッキー'], ['1ljSJCSq9RI', 'JACKEYE GROGGY 水中映像']],
    pt: 'Slow jig compacto de longo alcance: nas palavras do fabricante, "arremesso longo × lento" para o fundo com peixe pouco ativo. Cai oscilando como folha, serve para recolhimento e jerk e vem com assist com isca tipo sabiki e holograma que muda o brilho dos dois lados. 20, 30 e 40 g, em 9 cores. A grafia oficial é GROGGY (a ficha antiga dizia "Grocky"). Os preços variam por cor em 30 e 40 g; não foram importados.' },
];
for (const m of M) {
  const p = pk(m.cod);
  const velho = lerJson(path.join(DATA, 'jigs/hayabusa', m.slug + '.json'));
  const base = `https://www.hayabusa.co.jp/wp/wp-content/themes/hayabusa2019/web_img/him_img/${m.cod}`;
  const sizes = m.manterPesos ? velho.sizes.map(s => ({ weightG: s.weightG, lengthMm: s.lengthMm })) : p.tamanhos.map(t => ({ weightG: t.peso_g, lengthMm: t.comprimento_mm }));
  const colors = p.cores.map(c => ({ code: c.codigo, nameJa: c.nome_ja, name: c.nome_ja, image: `${base}-${Number(c.codigo)}.png`, weightsG: c.pesos_g?.length ? c.pesos_g : undefined }));
  await gravarModelo({ fab: 'hayabusa', slug: m.slug, name: m.name, nameJa: m.nameJa, url: OF(m.cod), urls: [HEAT], sizes, colors,
    galeria: m.galeria.map(g => path.join(B, g)), videos: m.videos.map(v => v[0]),
    description: p.descricao_ja || '', features: (p.caracteristicas_ja || []).map(f => f.replace(/\n/g, ' ')) });
  const a = path.join(DATA, 'jigs/hayabusa', m.slug + '.json'); const j = lerJson(a);
  j.description.pt = m.pt; j.status = 'extracted'; j.discontinued = false;
  j.videos = j.videos.map((v, i) => ({ ...v, title: m.videos[i][1] }));
  for (const c of j.colors) { const o = p.cores.find(x => x.codigo === c.code); c.jan = o?.jan ? Object.entries(o.jan).sort((x, y) => x[0] - y[0]).map(e => e[1]) : []; }
  j.source = { reader: 'novos/hayabusa-jackeye', url: OF(m.cod), fetchedAt: '2026-11-18', reviewedAt: null };
  gravarJson(a, j);
}
