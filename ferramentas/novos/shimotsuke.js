// Shimotsuke / TM TuringMonkey (Ohashi Gyogu): https://www.shimotsukeor.com/product/<id>
// Cada página é um modelo; a foto principal mostra todas as cores juntas (não há foto por cor).
import { gravarModelo, gravarFabricante } from './montar.js';
import { baixar } from '../lib/comum.js';
import { traduzirCor } from '../lib/cores.js';
const BASE = 'https://www.shimotsukeor.com/';
const limpar = s => s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
gravarFabricante({ id: 'shimotsuke', name: 'Shimotsuke', nameJa: '大橋漁具', website: BASE });

const MODELOS = [
  { id: 1374, slug: 'tm-metal-jigmix', name: 'TM Metal JigMix', nameJa: 'TM METAL JIGMIX 3個set' },
  { id: 1313, slug: 'tm-tobimaru', name: 'TM Tobimaru', nameJa: 'TM メタルジグ 飛丸 TOBIMARU' },
  { id: 1315, slug: 'tm-tobizaru', name: 'TM Tobizaru', nameJa: 'TM メタルジグ 飛猿 TOBIZARU' },
];
for (const m of MODELOS) {
  const url = `${BASE}product/${m.id}`;
  const html = await baixar(url);
  const tx = limpar(html.split('<body')[1] || html);
  const corpo = tx.slice(tx.indexOf('ソルト > ルアー') + 8);
  // JigMix: tabela "3g <cores> <JAN>"; os demais: "<cor> <JAN>" e peso no título
  let sizes = [], colors = [];
  if (m.id === 1374) {
    sizes = [...corpo.matchAll(/(\d+(?:\.\d+)?)g\s+\S+・\S+・\S+\s+\d{13}/g)].map(x => ({ weightG: parseFloat(x[1]) }));
    colors = ['ブルピンイワシ', 'キャンディー', 'ピンクイワシ'].map((ja, i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: ja, name: ['Blue Pink Sardine', 'Candy', 'Pink Sardine'][i] }));
  } else {
    const w = parseFloat((tx.match(/(\d+)g\s*-\s*SHIMOTSUKE/) || tx.match(/(\d+)g\s+へら/) || [])[1]);
    sizes = [{ weightG: w || parseFloat((corpo.match(/(\d+)g/) || [])[1]) }];
    colors = [...corpo.matchAll(/(ブルーピンク|ブルー|ピンク)\s+\d{13}/g)].map((x, i) => ({ code: String(i + 1).padStart(2, '0'), nameJa: x[1], name: traduzirCor(x[1]) }));
  }
  const desc = corpo.replace(/^.*?希望小売価格（税別）\s*[¥￥]オープン/, '').replace(/お問い合わせ ご不明.*$/, '').trim();
  const fotos = [...new Set([...html.matchAll(/https:\/\/www\.shimotsukeor\.com\/cms\/wp-content\/uploads\/[^"']+?-736x736\.jpg/g)].map(x => x[0]))];
  await gravarModelo({ fab: 'shimotsuke', slug: m.slug, name: m.name, nameJa: m.nameJa, url, sizes, colors, description: desc, features: [], galeria: fotos });
}
