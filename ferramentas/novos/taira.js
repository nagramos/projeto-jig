// Taira (Adachi Kogyo, Toyama): https://taira-metaljig.jp/product/<modelo>/
// Ligas de aço inox sem pintura (sem cores): uma foto, peso, medidas e preço (com imposto no site).
import { gravarModelo, gravarFabricante } from './montar.js';
import { baixar } from '../lib/comum.js';
const BASE = 'https://taira-metaljig.jp/';
const limpar = s => s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/&yen;/g, '¥').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const MODELOS = [
  { p: 'suttpin_bijin200', slug: 'suppin', name: 'Suppin', nameJa: 'すっぴん SUPPIN 200', chave: '素嬪' },
  { p: 'nyororin40f', slug: 'nyororin', name: 'Nyororin', nameJa: 'にょろりん NYORORIN 40', chave: 'nyororin' },
  { p: 'shiso_a65', slug: 'shiso-a', name: 'Shiso A', nameJa: '始祖A 65g（逆目）', chave: 'shiso_a' },
  { p: 'shiso_b40', slug: 'shiso-b', name: 'Shiso B', nameJa: '始祖B 40g（順目）', chave: 'shiso_b' },
  { p: 'wakaayu', slug: 'wakaayu', name: 'Wakaayu', nameJa: '若鮎 WAKAAYU 160', chave: '若鮎' },
];
gravarFabricante({ id: 'taira', name: 'Taira', nameJa: '平 taira', website: BASE });
for (const m of MODELOS) {
  const url = `${BASE}product/${m.p}/`;
  const html = await baixar(url);
  const tx = limpar(html.slice(html.indexOf('<main') > 0 ? html.indexOf('<main') : 0));
  const preco = parseInt(((tx.match(/¥\s*([\d,]+)/) || [])[1] || '').replace(/,/g, ''), 10);
  const peso = parseFloat((tx.match(/重量：\s*(\d+(?:\.\d+)?)g/) || tx.match(/(\d+)g/) || [])[1]);
  const mm = parseFloat((tx.match(/全長：\s*(\d+(?:\.\d+)?)mm/) || [])[1]);
  const corpo = (tx.match(/国内製造メタルジグ\s*(.*?)\s*関連商品/) || [])[1] || '';
  const imgs = [...new Set([...html.matchAll(/https:\/\/taira-metaljig\.jp\/wp-content\/uploads\/\d{4}\/\d{2}\/[^"'\s]+?\.(?:jpg|png)/g)].map(x => x[0]))];
  const foto = imgs.find(u => !/-300x200/.test(u) && decodeURIComponent(u).includes(m.chave));
  await gravarModelo({ fab: 'taira', slug: m.slug, name: m.name, nameJa: m.nameJa, url,
    sizes: [{ weightG: peso, lengthMm: mm || null, priceJpy: preco ? Math.round(preco / 1.1) : null }], colors: [],
    description: corpo.replace(/現在製作中のため、最終調整を行っております。\s*/, ''), features: [], galeria: foto ? [foto] : [] });
}
