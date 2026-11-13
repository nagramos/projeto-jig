// Gera os mapas do cartão "País em foco" da home (SVG em public/images/mapas/<pais>.svg).
// Dados livres Natural Earth (domínio público) via pacote world-atlas. Rode UMA vez por país novo; o site só serve os SVG prontos.
//   npm i --no-save d3-geo topojson-client world-atlas      (não entra no package.json)
//   node ferramentas/mapas/gerar-mapas.mjs
// Para um país novo, acrescente uma entrada em PAISES_MAPA com: id (código ISO-2 em minúsculas), iso (código numérico ISO-3166),
// bbox [lon0, lat0, lon1, lat1] da região mostrada (parte do país com costa), nomes de mares e cidades em português.
import fs from 'node:fs';
import { geoMercator, geoPath, geoGraticule } from 'd3-geo';
import { feature } from 'topojson-client';
const topo = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
const countries = feature(topo, topo.objects.countries).features;
const land = feature(topo, topo.objects.land);
const W = 720, H = 380;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function mapa({ id, iso, bbox, mares, cidades }) {
  const [x0, y0, x1, y1] = bbox;
  const ext = { type: 'MultiPoint', coordinates: [[x0, y0], [x1, y1]] };
  const proj = geoMercator().fitExtent([[0, 0], [W, H]], ext).clipExtent([[-40, -40], [W + 40, H + 40]]);
  const path = geoPath(proj).digits(1);
  const clip = { type: 'Polygon', coordinates: [[[x0 - 8, y0 - 8], [x1 + 8, y0 - 8], [x1 + 8, y1 + 8], [x0 - 8, y1 + 8], [x0 - 8, y0 - 8]]] };
  const dLand = path(land);
  const dPais = path({ type: 'FeatureCollection', features: countries.filter(f => Number(f.id) === Number(iso)) });
  const dGrat = path(geoGraticule().step([2, 2])());
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">`;
  s += `<defs><linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6e8ef"/><stop offset="1" stop-color="#bcd8e4"/></linearGradient><clipPath id="c"><rect width="${W}" height="${H}"/></clipPath></defs>`;
  s += `<g clip-path="url(#c)"><rect width="${W}" height="${H}" fill="url(#m)"/>`;
  s += `<path d="${dGrat}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width=".6"/>`;
  for (const [w, o] of [[22, .16], [13, .22], [6, .32]]) s += `<path d="${dLand}" fill="none" stroke="#fff" stroke-opacity="${o}" stroke-width="${w}" stroke-linejoin="round"/>`;
  s += `<path d="${dLand}" fill="#ece7dc" stroke="#7f98a8" stroke-width=".7" stroke-linejoin="round"/>`;
  s += `<path d="${dPais}" fill="#f6edd3" stroke="#5f7f94" stroke-width="1" stroke-linejoin="round"/>`;
  for (const [t, lon, lat, rot = 0, sz = 17] of mares) { const [x, y] = proj([lon, lat]); s += `<text x="${x.toFixed(0)}" y="${y.toFixed(0)}" transform="rotate(${rot} ${x.toFixed(0)} ${y.toFixed(0)})" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-size="${sz}" letter-spacing="2.5" fill="#4a7189">${esc(t)}</text>`; }
  for (const [t, lon, lat, dx = 8, dy = 4, grande] of cidades) { const [x, y] = proj([lon, lat]); if (grande) s += `<path d="M${x.toFixed(0)} ${(y + 1).toFixed(0)}c-6-9-9-12-9-17a9 9 0 1 1 18 0c0 5-3 8-9 17z" fill="#d4432a" stroke="#fff" stroke-width="1.4"/><circle cx="${x.toFixed(0)}" cy="${(y - 17).toFixed(0)}" r="3" fill="#fff"/>`; else s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="3.2" fill="#0f1f3d"/>`; s += `<text x="${(x + dx).toFixed(0)}" y="${(y + dy).toFixed(0)}" font-family="system-ui,Arial,sans-serif" font-size="${grande ? 17 : 14}" font-weight="${grande ? 700 : 600}" fill="#0f1f3d" stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${esc(t)}</text>`; }
  s += `</g></svg>`;
  fs.mkdirSync('public/images/mapas', { recursive: true }); fs.writeFileSync(`public/images/mapas/${id}.svg`, s); console.log(id, (s.length / 1024).toFixed(0) + ' KB');
}
const PAISES_MAPA = [
  { id: 'jp', iso: 392, bbox: [128.2, 31.8, 142.8, 39.0],
    mares: [['Mar do Japão', 133.2, 37.7, -4, 18], ['Oceano Pacífico', 140.6, 32.6, 0, 17], ['Mar Interior', 133.6, 33.9, 0, 11]],
    cidades: [['Tóquio', 139.69, 35.69, 14, 6, 1], ['Osaka', 135.5, 34.69, 7, 14], ['Fukuoka', 130.4, 33.59, 7, 16], ['Nagoya', 136.9, 35.18, -62, -8]] },
  { id: 'it', iso: 380, bbox: [7.5, 36.2, 19.5, 44.2],
    mares: [['Mar Tirreno', 11.9, 39.6, 0, 17], ['Mar Adriático', 15.9, 43.2, -35, 15], ['Mar Jônico', 17.9, 38.3, 0, 15]],
    cidades: [['Roma', 12.5, 41.9, 8, 5, 1], ['Nápoles', 14.27, 40.85, 7, 15], ['Palermo', 13.36, 38.11, 7, 14]] },
  { id: 'fr', iso: 250, bbox: [-6.5, 42.2, 6.8, 49.6],
    mares: [['Golfo da Biscaia', -4.1, 45.6, -60, 15], ['Canal da Mancha', -2.4, 49.55, 0, 12], ['Mar Mediterrâneo', 4.4, 42.55, 0, 14]],
    cidades: [['Nantes', -1.55, 47.2, 7, 5], ['Bordeaux', -0.58, 44.84, 7, 15], ['Marselha', 5.37, 43.3, 7, 5, 1]] },
  { id: 'th', iso: 764, bbox: [96.0, 5.4, 105.6, 10.9],
    mares: [['Mar de Andamão', 96.8, 8.6, -80, 15], ['Golfo da Tailândia', 102.4, 8.6, 0, 15]],
    cidades: [['Phuket', 98.39, 7.88, 7, 5, 1], ['Songkhla', 100.6, 7.2, -6, 16], ['Surat Thani', 99.33, 9.14, 6, -8]] },
  { id: 'kr', iso: 410, bbox: [124.6, 33.0, 131.8, 38.4],
    mares: [['Mar Amarelo', 125.0, 35.6, -80, 15], ['Mar do Japão', 130.6, 37.2, -70, 15], ['Estreito da Coreia', 129.6, 33.6, 0, 11]],
    cidades: [['Seul', 126.98, 37.57, 8, 5, 1], ['Busan', 129.07, 35.18, -55, 16], ['Jeju', 126.53, 33.5, 8, 4]] },
  { id: 'es', iso: 724, bbox: [-9.6, 35.9, 4.6, 43.9],
    mares: [['Mar Cantábrico', -4.6, 43.75, 0, 13], ['Mar Mediterrâneo', 1.6, 38.4, -30, 15], ['Oceano Atlântico', -8.6, 36.7, 0, 14]],
    cidades: [['Madri', -3.7, 40.42, 8, 5, 1], ['Barcelona', 2.17, 41.39, -62, 4], ['Valência', -0.38, 39.47, 8, 14], ['Sevilha', -5.98, 37.39, -64, 4]] },
  { id: 'au', iso: 36, bbox: [144.0, -39.0, 156.8, -27.0],
    mares: [['Mar da Tasmânia', 154.6, -36.4, -75, 14], ['Oceano Pacífico', 155.6, -30.0, -80, 14]],
    cidades: [['Sydney', 151.21, -33.87, 9, 5, 1], ['Brisbane', 153.03, -27.47, -18, 14], ['Melbourne', 144.96, -37.81, 8, 4]] },
  { id: 'us', iso: 840, bbox: [-83.5, 28.0, -65.5, 43.8],
    mares: [['Oceano Atlântico', -69.4, 35.0, 0, 18]],
    cidades: [['Nova York', -74.0, 40.71, 10, 5, 1], ['Boston', -71.06, 42.36, 8, 16], ['Charleston', -79.93, 32.78, 8, 4], ['Jacksonville', -81.66, 30.33, 8, 4]] },
];
for (const p of PAISES_MAPA) mapa(p);
