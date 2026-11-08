// Wild Gambler: https://wildgambler.jp/products/ (só imagens com legenda de pesos) e anúncio do Chibi Dyna (preços).
// Dyna 100/130/160/200 g e Zerda 250/300/400 g vêm das legendas das fotos; preços só do Chibi Dyna (sem imposto).
import { gravarModelo, gravarFabricante } from './montar.js';
import { baixar } from '../lib/comum.js';
const SITE = 'https://wildgambler.jp/';
gravarFabricante({ id: 'wild-gambler', name: 'Wild Gambler', nameJa: 'ワイルドギャンブラー', website: SITE });
const prod = await baixar(SITE + 'products/');
const todas = [...new Set([...prod.matchAll(/https:\/\/wildgambler\.jp\/wp-content\/uploads\/\d{4}\/\d{2}\/[^"'\s]+?\.(?:jpe?g|png)/g)].map(x => x[0]))];
const orig = u => u.replace(/-\d+x\d+(\.\w+)$/, '$1');
const foto = pref => { const u = todas.find(x => x.includes('/' + pref)); return u ? orig(u) : null; };

const chibi = await baixar(SITE + '2026/05/19/%e3%83%81%e3%83%93%e3%83%80%e3%82%a4%e3%83%8a%e5%86%8d%e7%94%9f%e7%94%a3%e5%ae%8c%e4%ba%86%e3%83%bb%e5%87%ba%e8%8d%b7%e9%96%8b%e5%a7%8b%e3%81%ae%e3%81%8a%e7%9f%a5%e3%82%89%e3%81%9b/');
const precos = Object.fromEntries([...chibi.matchAll(/チビダイナ\s*(\d+)g\s*([\d,]+)円/g)].map(m => [+m[1], parseInt(m[2].replace(/,/g, ''), 10)]));
await gravarModelo({ fab: 'wild-gambler', slug: 'chibi-dyna', name: 'Chibi Dyna', nameJa: 'チビダイナ', url: SITE + 'products/', urls: ['https://wildgambler.jp/2026/05/19/'],
  sizes: [45, 65].map(weightG => ({ weightG, priceJpy: precos[weightG] ?? null })), colors: [],
  description: 'SLJ（スーパーライトジギング）やショアジギングでご好評をいただいている小型メタルジグ。完全国内生産。平舘海峡・津軽海峡エリアでのタイジギングでも大型真鯛の釣果報告多数。', features: [],
  galeria: [foto('3226B123-56AF-4081-985F-DA4F2053B8CE')].filter(Boolean) });
await gravarModelo({ fab: 'wild-gambler', slug: 'dyna', name: 'Dyna', nameJa: 'ダイナ', url: SITE + 'products/',
  sizes: [100, 130, 160, 200].map(weightG => ({ weightG })), colors: [], description: '', features: [],
  galeria: ['E41AC2E9-D67C-4635-903D-76B20AC33006', 'B6792850-0DD2-4673-B4A5-F808B0925FB8', '4BE6E59F-F274-47D5-B93E-A4EB81C99158'].map(foto).filter(Boolean) });
await gravarModelo({ fab: 'wild-gambler', slug: 'zerda', name: 'Zerda', nameJa: 'ゼルダ', url: SITE + 'products/',
  sizes: [250, 300, 400].map(weightG => ({ weightG })), colors: [], description: '', features: [],
  galeria: ['242385917_4310824069024618', '1578DA93-8B25-4530-94D6-1C9EBCC5B635'].map(foto).filter(Boolean) });
