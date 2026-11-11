// JLC Lures (ES, Chiclana de la Frontera, Cádiz): site correto www.jlclures.com (o domínio jlc-lures.com usado antes não abria).
// Real Jig JLC, Real Slow Jig JLC e Slow Drop Montaje JLC, só pesos <= 60 g conferidos nas opções de peso da página.
// Fora: Slow Jig / Zebra (90 g+), Nautilus (sem peso nas opções), M&W (outra marca), inchikus e montagens.
import path from 'node:path';
import fs from 'node:fs';
import { gravarModelo, gravarFabricante } from './montar.js';
import { DATA, lerJson, gravarJson } from '../lib/comum.js';

gravarFabricante({ id: 'jlc-lures', name: 'JLC Lures', nameJa: null, country: 'ES', website: 'https://www.jlclures.com/',
  summary: 'Marca espanhola de iscas e material de pesca (JLC Lures), de Chiclana de la Frontera (Cádiz), com linha própria de jigs de jigging e slow jigging.', history: '' });
const af = path.join(DATA, 'manufacturers', 'jlc-lures.json'); const f = lerJson(af);
f.country = 'ES'; f.countrySource = 'declarada'; f.manufacturingCountry = null;
fs.copyFileSync('ferramentas/brutos/logos/jlc-lures-logo.png', 'public/images/manufacturers/jlc-lures/logo.png');
Object.assign(f, { logo: '/images/manufacturers/jlc-lures/logo.png', logoBg: 'dark', logoSource: 'Arquivo enviado pelo dono do catálogo (capturado do site jlclures.com)' });
gravarJson(af, f);

const B = 'https://www.jlclures.com/';
const REAL = ['Jampuga', 'Sepia', 'Caballa', 'Doncella', 'Calamar', 'Sardina', 'Julia', 'Jurel', 'Tarpón Rosa', 'Pink Gold'];
const FAM = [
  ['real-jig', 'Real Jig JLC', B + 'tienda-de-pesca/real-jig-jlc/', B + 'wp-content/uploads/2024/06/REAL-JIG-GAMA-COLOR2.webp', [3, 7, 15, 30, 60], REAL,
    'Os tamanhos de 3 a 30 g são vendidos montados (com assist hook) e o de 60 g sem montar; os de 90 a 250 g não foram cadastrados.'],
  ['real-slow-jig', 'Real Slow Jig JLC', B + 'tienda-de-pesca/real-slow-jig-jlc/', B + 'wp-content/uploads/2021/08/MiConv.com__GAMA-COLORES-REAL-SLOW_N-800X600.webp', [60], REAL.slice(0, 9),
    'A página oferece também 100, 150 e 200 g e as montagens simples, dupla e inchiku, que não foram cadastrados.'],
  ['slow-drop', 'Slow Drop JLC', B + 'tienda-de-pesca/slow-drop-montaje-jlc/', B + 'wp-content/uploads/2019/01/gama-colores-slop-drop_N-800X600.webp', [5, 10, 20, 35, 50], ['Verde-Oro', 'Rosa-Plata', 'Rainbow', 'Naranja-Oro', 'Azul-Plata', 'Amarillo/Rosa Glow'],
    'A página oferece também 70, 100 e 150 g, que não foram cadastrados.'],
];
for (const [slug, name, url, img, pesos, cores, nota] of FAM) {
  await gravarModelo({ fab: 'jlc-lures', slug, name, nameJa: null, url, urls: [url], sizes: pesos.map(w => ({ weightG: w })), colors: cores.map((c, i) => ({ code: String(i + 1), name: c, nameJa: null })), galeria: [img], description: '', features: [] });
  const a = path.join(DATA, 'jigs', 'jlc-lures', slug + '.json'); const j = lerJson(a);
  j.description = { ja: '', en: '', pt: `${name}: ${pesos.join(', ')} g, em ${cores.length} cores (nomes em espanhol, como na loja da JLC). ${nota} Dados e foto da página da JLC Lures.` };
  j.discontinued = false; gravarJson(a, j);
}
