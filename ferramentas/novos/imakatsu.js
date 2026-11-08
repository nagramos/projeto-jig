// Imakatsu: Wakasagi Magic Spoon (site principal) e Killer Tail Spin (salt.imakatsu.co.jp)
import { gravarModelo, gravarFabricante } from './montar.js';
import { baixar } from '../lib/comum.js';
import { traduzirCor } from '../lib/cores.js';
const limpar = s => s.replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/[ \t　]+/g, ' ').replace(/\n\s*/g, '\n').trim();
// nomes de cor que a tradução automática não cobre
const NOMES = { 'ガンメタ': 'Gunmetal', 'レイクマジック': 'Lake Magic', 'ワカサギ': 'Wakasagi (Smelt)', 'メッキグリーンバックアユ': 'Plated Green Back Ayu', 'メタルハス': 'Metal Hasu', 'シルバーシャッド': 'Silver Shad', 'コットンキャンディー': 'Cotton Candy' };
const nomeEn = ja => NOMES[ja] || traduzirCor(ja);
gravarFabricante({ id: 'imakatsu', name: 'Imakatsu', nameJa: 'イマカツ', website: 'https://www.imakatsu.co.jp/' });

// ---- Wakasagi Magic Spoon: 40 g, 12,5 cm; 8 cores com foto
{
  const URL = 'https://www.imakatsu.co.jp/other-lure/wakasagi-magic-spoon/';
  const h = await baixar(URL);
  const spec = h.match(/Length\s*:\s*([\d.]+)cm\s*Weight\s*:\s*([\d.]+)/);
  const cores = [...h.matchAll(/<a class="fancybox" title="#(SP-\d+)\s+([^"]+)" href="([^"]+)"/g)]
    .map(m => ({ code: m[1], nameJa: m[2].trim(), name: nomeEn(m[2].trim()), image: m[3] }));
  const texto = limpar((h.match(/<div class="explain_block">([\s\S]*?)<\/div><!-- \/\.explain_block -->/) || [])[1] || '');
  await gravarModelo({ fab: 'imakatsu', slug: 'wakasagi-magic-spoon', name: 'Wakasagi Magic Spoon', nameJa: 'ワカサギ マジックスプーン', url: URL,
    sizes: [{ weightG: parseFloat(spec[2]), lengthMm: Math.round(parseFloat(spec[1]) * 10) }], colors: cores,
    description: texto, features: [], galeria: [(h.match(/<div class="main_img">\s*<img src="([^"]+)"/) || [])[1]].filter(Boolean) });
}

// ---- Killer Tail Spin: 30 g, 60 mm; 5 cores (fotos a010..a014 na ordem da tabela)
{
  const URL = 'https://salt.imakatsu.co.jp/products/salt_pro_a004.html';
  const h = await baixar(URL);
  const spec = h.match(/Length：(\d+)mm\s*Weight：(\d+)g/);
  const cores = [...h.matchAll(/<img src="images\/(k_tail_spin_a01\d\.jpg)" alt="[^"]*#(SS-\d+)\s+([^"]+)"/g)]
    .map(m => ({ code: m[2], nameJa: m[3].trim(), name: nomeEn(m[3].trim()), image: 'https://salt.imakatsu.co.jp/products/images/' + m[1] }));
  const corpo = (h.match(/Weight：\d+g([\s\S]*?)使用上の注意/) || [])[1] || '';
  const texto = limpar(corpo.split('<img').join('').replace(/(?:alt|src|width|height)="[^"]*"/g, '').replace(/#SS-[\s\S]*$/, '')).split('\n').filter(l => !/^[>\s]*$/.test(l)).map(l => l.replace(/^>+\s*/, '')).join('\n');
  await gravarModelo({ fab: 'imakatsu', slug: 'killer-tail-spin', name: 'Killer Tail Spin', nameJa: 'キラーテールスピン', url: URL,
    sizes: [{ weightG: parseInt(spec[2], 10), lengthMm: parseInt(spec[1], 10) }], colors: cores,
    description: texto, features: [], galeria: ['https://salt.imakatsu.co.jp/products/images/k_tail_spin_a001.jpg'] });
}
