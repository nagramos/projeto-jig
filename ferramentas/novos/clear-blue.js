// Clear Blue (クリアブルー): Board Jig (ボードジグ), 5/7/10/15 g, 6 cores. Página oficial: clearbluejp.com/products/boardjig.
import path from 'node:path';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

gravarFabricante({ id: 'clear-blue', name: 'Clear Blue', nameJa: 'クリアブルー', country: 'JP', website: 'https://clearbluejp.com/',
  summary: 'Marca japonesa (クリアブルー) focada em ajingu, a pesca de aji (carapau) com equipamentos leves: varas, jigheads, sinkers, vermes e iscas duras. O Board Jig é o seu micro metal jig.', history: '' });
const U = 'https://clearbluejp.com/wordpress/wp/wp-content/uploads/2024/05/';
const cores = [['hologram', 'ホログラム', 'Hologram'], ['cottoncandy', 'コットンキャンディ', 'Cotton Candy'], ['iwashi', 'イワシ', 'Sardine (Iwashi)'], ['ebi', 'えび', 'Shrimp (Ebi)'], ['kingyo', '金魚', 'Goldfish (Kingyo)'], ['koinobori', '鯉のぼり', 'Carp streamer (Koinobori)']];
await gravarModelo({ fab: 'clear-blue', slug: 'board-jig', name: 'Board Jig', nameJa: 'ボードジグ', url: 'https://clearbluejp.com/products/boardjig',
  sizes: [5, 7, 10, 15].map(w => ({ weightG: w })),
  colors: cores.map(([f, ja, en], i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: ja, name: en, image: U + f + '.jpg' })),
  galeria: [U + 'all-2.jpg'], description: '', features: [] });
const a = path.join(DATA, 'jigs', 'clear-blue', 'board-jig.json'); const j = lerJson(a);
j.description = { ja: '', en: '', pt: 'Board Jig (ボードジグ), lançado em junho de 2024: micro metal jig de 5, 7, 10 e 15 g, com 6 cores, todas com brilho no verso (glow). O nome vem do desenho parecido com uma prancha de surfe. O olho da frente dá ação mais curta; o olho da cauda, ação mais ampla. Funciona com recolhimento lento e também com a queda livre depois de uma puxada.' };
j.discontinued = false; gravarJson(a, j);
const af = path.join(DATA, 'manufacturers', 'clear-blue.json'); const f = lerJson(af); f.manufacturingCountry = null; f.countrySource = 'declarada'; gravarJson(af, f);
