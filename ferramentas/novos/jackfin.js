// Nov/2026, a pedido do dono: JACK FIN (Itália), iscas artesanais feitas à mão. Fonte: jackfin.it (página de cada modelo).
// ATENÇÃO: não são jigs metálicos (são stickbaits, lápis/pencils e poppers); o dono pediu para cadastrar mesmo assim.
// O campo "category" recebe o tipo real (stickbait, pencil, popper) em vez de 'metal-jig'. O site não usa esse campo hoje.
// Cores: o site só mostra miniaturas sem nome, então as cores ficam vazias. Fotos: não baixadas (sem acesso).
// Preços em euros não entram (o campo é em ienes).
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

gravarFabricante({ id: 'jack-fin', name: 'Jack Fin', country: 'IT', website: 'https://www.jackfin.it/',
  summary: 'Empresa artesanal italiana que faz iscas à mão, feitas na Itália: stickbaits, pencils e poppers para atum, GT, bluefish e robalo. Os modelos não são jigs metálicos.' });
{ const a = path.join(DATA, 'manufacturers/jack-fin.json'); const d = lerJson(a);
  Object.assign(d, { country: 'IT', countrySource: 'declarada', manufacturingCountry: 'IT', headquarters: null, links: { website: 'https://www.jackfin.it/' } }); gravarJson(a, d); }

const S = 'https://www.jackfin.it/';
// [slug, nome, url, comprimento mm, peso g, categoria, descrição]
const m = [
  ['pelagus-200f', 'Pelagus 200F', 'pelagus-200f', 200, 82, 'stickbait', 'Stickbait flutuante esguio para atum e GT grandes. Trabalha com jerks longos, curtos ou walk-the-dog; o nado sinuoso chama peixes de águas fundas e o corpo aerodinâmico dá lançamentos longos. Fio de aço de 1,8 mm e acabamento brilhante em várias camadas.'],
  ['pelagus-165f', 'Pelagus 165F', 'pelagus-165f', 165, 50, 'stickbait', 'Stickbait flutuante para atum-azul. Nado variável com jerks longos, curtos e walk-the-dog; funciona em cardumes em frenesi e em peixes isolados ou letárgicos. Fio de aço de 1,6 mm.'],
  ['pelagus-165s', 'Pelagus 165S', 'pelagus-165s', 165, 75, 'stickbait', 'Stickbait de afundamento para atum-azul. Balança ao afundar e atrai atuns de longe; bom em frenesi e aceita várias recolhidas. Fio de aço de 1,8 mm.'],
  ['pelagus-140s', 'Pelagus 140S', 'pelagus-140s', 140, 45, 'stickbait', 'Stickbait de afundamento para pesca média a pesada: atum e bonito-listrado em frenesi, e também leerfish e anchova do costão. Responde a puxões longos e curtos e balança ao afundar.'],
  ['pelagus-120s', 'Pelagus 120S', 'pelagus-120s', 120, 36, 'stickbait', 'Stickbait de afundamento pequeno para frenesi de bonito, dourado, anchova e atum-azul que come iscas pequenas. Equilibrado para lançamentos longos e precisos.'],
  ['pelagus-90s', 'Pelagus 90S', 'pelagus-90s', 90, 30, 'stickbait', 'Stickbait pequeno de afundamento para atum-azul que se alimenta de cardumes de anchova ou sardinha; também pega atuns menores, bonitos e outros pelágicos. Balança e reflete forte ao afundar. (Novo em 2023.)'],
  ['pelagus-75s', 'Pelagus 75S', 'pelagus-75s', 75, 17, 'stickbait', 'Stickbait versátil e pequeno, para offshore e para robalo do costão, quando se precisa de lançamento longo. Bom em lagoas e águas rasas, com recolhida lenta ou rápida e forte balanço na queda.'],
  ['pelagus-65s', 'Pelagus 65S', 'pelagus-65s', 65, 12, 'stickbait', 'Stickbait de afundamento que imita um peixe-isca, para água salgada e doce. Balança visivelmente na queda e solta lampejos; corpo fino dá lançamentos longos.'],
  ['stylo-240', 'Stylo 240', 'stylo-240', 240, 45, 'pencil', 'Pencil flutuante versátil que imita o peixe-agulha, para anchova. Funciona em recolhida rápida (peixe ativo) ou lenta (peixe menos agressivo); lança longe. Fio de aço passante. Desenho registrado no mundo todo.'],
  ['stylo-225', 'Stylo 225', 'stylo-225', 225, 36, 'pencil', 'Pencil flutuante que imita o peixe-agulha, para anchova; recolhida rápida ou lenta. Fio de aço de 1,2 mm passante. Desenho registrado.'],
  ['stylo-210', 'Stylo 210', 'stylo-210', 210, 30, 'pencil', 'Pencil flutuante que imita o peixe-agulha, para anchova; recolhida rápida ou lenta. Fio de aço de 1,2 mm passante. Desenho registrado.'],
  ['stylo-175', 'Stylo 175', 'stylo-175', 175, 21, 'pencil', 'Pencil flutuante que imita o peixe-agulha, para anchova e robalo. O site cita 21 g na ficha e 30 g na descrição (conferir). Fio de aço de 1,2 mm passante.'],
  ['stylo-150', 'Stylo 150', 'stylo150', 150, 15, 'pencil', 'O menor Stylo, pencil flutuante que imita o peixe-agulha; para robalo e anchova, e bom também para dourado e outros pelágicos.'],
  ['stylo-4-20', 'Stylo 4:20', 'stylo-4-20', 240, 45, 'pencil', 'Edição especial limitada sobre o corpo do Stylo 240, feita na Itália e tratada como peça de colecionador, com embalagem especial e isqueiro personalizado. Pedido por e-mail à marca. Flutuante.'],
  ['stylo-jointed-255', 'Stylo Jointed 255', 'stylo-jointed', 255, 33, 'pencil', 'Isca de três seções que imita o nado do peixe-agulha, com cauda tipo paddle. Anel de PVC antiemaranhamento nos anzóis, juntas em V e boa para costão, barco e trolling. Afunda. Para barracuda, anchova e robalo.'],
  ['stylo-jointed-210', 'Stylo Jointed 210', 'stylo-jointed-210', 210, 27, 'pencil', 'Isca de três seções que imita o peixe-agulha, com cauda paddle e juntas em V; afunda. Para barracuda, anchova e robalo, do costão ou do barco, e também em trolling.'],
  ['stylo-jointed-150', 'Stylo Jointed 150', 'stylo-jointed-150', 150, 10, 'pencil', 'Isca de três seções que copia o nado do peixe-agulha, com cauda paddle; afunda. Para anchova e robalo, do costão, do barco e em trolling.'],
  ['lara-135s', 'Lara 135S', 'lara-135s', 135, 53, 'stickbait', 'Stickbait de afundamento que imita a anchova, presa comum do atum. Nado curto e nervoso; funciona quando os peixes estão passivos comendo iscas pequenas. Para equipamento pesado de atum.'],
  ['kronos-220', 'Kronos 220', 'kronos-220', 220, 170, 'popper', 'Popper robusto para GT, com forma e equilíbrio que permitem ajustar a ação: puxões curtos levantam muita água e puxões longos deixam rastro de bolhas barulhento. Para pesca tropical pesada.'],
  ['kronos-180', 'Kronos 180', 'kronos-180', 180, 88, 'popper', 'Popper flutuante para atum e GT, com bom controle da ação e lançamento longo mesmo com multifilamento grosso. Recolhida lenta deixa rastro de bolhas; puxões fortes fazem respingos.'],
  ['argo-240f', 'Argo 240F', 'argo-240f', 240, 175, 'stickbait', 'Stickbait flutuante para GT, atum grande e outros pelágicos: o rastro de bolhas na superfície atrai de longe e as folhas de alumínio dão brilho. Jerks curtos, longos e walk-the-dog. Para pesca pesada.'],
  ['argo-180f', 'Argo 180F', 'argo-180f', 180, 75, 'stickbait', 'Stickbait flutuante para atum e GT. Com puxões longos fica logo abaixo da superfície; as nadadeiras peitorais dão brilho e o rastro de bolhas atrai de longe. Fio de aço de 1,8 mm.'],
  ['salty-dog-100', 'Salty Dog 100', 'salty-dog-100', 100, 20, 'pencil', 'Walk-the-dog de manejo fácil e preciso, para anchova e robalo; velocidade fácil de variar e lançamento longo.'],
  ['salty-dog-85', 'Salty Dog 85', 'salty-dog-85', 85, 13, 'pencil', 'Walk-the-dog compacto, fácil e preciso, para anchova e robalo; velocidade fácil de variar e lançamento longo.'],
];
for (const [slug, name, pagina, len, peso, cat, desc] of m) {
  await gravarModelo({ fab: 'jack-fin', slug, name, url: S + pagina, sizes: [{ weightG: peso, lengthMm: len }], colors: [], galeria: [], description: '', features: [] });
  const a = path.join(DATA, 'jigs/jack-fin', slug + '.json'); const j = lerJson(a);
  j.category = cat; j.description.pt = desc; gravarJson(a, j);
}
