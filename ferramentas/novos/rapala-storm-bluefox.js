// Rapala Japan: Storm (GX Jig Minnow, GX Trick Metal) e Blue Fox (Moresilda: Holographic, Nordlys, Sea Trout)
// Páginas estáticas de https://rapala.co.jp/ ; fotos de cada cor em _src/<id>/<arquivo>.jpg
import { gravarModelo, gravarFabricante } from './montar.js';
import { baixar } from '../lib/comum.js';
const limpar = s => s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
gravarFabricante({ id: 'storm', name: 'Storm', nameJa: 'ストーム', country: 'US', website: 'https://rapala.co.jp/' });
gravarFabricante({ id: 'blue-fox', name: 'Blue Fox', nameJa: 'ブルーフォックス', country: 'US', website: 'https://rapala.co.jp/' });

async function pagina(url) {
  const html = await baixar(url);
  // imagens na ordem da página, já com endereço completo e sem ?v=
  const imgs = [...html.matchAll(/<img[^>]+src="([^"]*_src\/\d+\/[^"?]+)/g)].map(m => new URL(m[1].replace(/&amp;/g, '&'), url).href);
  return { html, tx: limpar(html), imgs };
}
const pesosDe = s => s.split('/').map(n => parseInt(n, 10));
const por = (imgs, nome) => imgs.find(u => decodeURIComponent(u).toLowerCase().endsWith('/' + nome));

// ---------- STORM ----------
{
  const URL = 'https://rapala.co.jp/cn6/cn26/gxjm.html';
  const { tx, imgs } = await pagina(URL);
  const cores = [['BIW', 'イワシ', 'Sardine', 'gxjm-biw.jpg'], ['GCH', 'ゴールドチャート', 'Gold Chartreuse', 'gxjm-gch.jpg'], ['HCD', 'ホロキャンディ', 'Holo Candy', 'gxjm-hcd.jpg'],
    ['HGR', 'ホロアカキン', 'Holo Red Gold', 'gxjm-hgr.jpg'], ['KBGL', 'キビナゴグロー', 'Kibinago Glow', 'kbgl.jpg']];
  await gravarModelo({ fab: 'storm', slug: 'gx-jig-minnow', name: 'GX Jig Minnow', nameJa: 'GX ジグミノー', url: URL,
    sizes: [{ weightG: 28, lengthMm: 78 }], colors: cores.map(([code, nameJa, name, f]) => ({ code, nameJa, name, image: por(imgs, f) })),
    description: 'GX ソルトルアー第１弾！ぶっ飛びジグミノー\n・コンパクトボディでも高アピール色！メタルジグに匹敵する圧倒的飛距離！\n・クリアソリッド樹脂 × ホログラムコアインナーウェイトの煌めきで喰わせる！\n・ただ巻きでしっかりと動くミノーライクアクション\n・ナブラ打ちに最適な圧倒的飛距離と、いち早く浮上させる事が可能なヘッド形状。\n・水面スキッピング対応で逃げ惑う小魚を演出\n・煌めきを伴うフラッターフォールでターゲットを魅了。\n・ハイコストパフォーマンスな価格設定',
    features: [], videos: ['LAk0rQyU_Ho'], galeria: [por(imgs, 'gxjm-hero.jpg')].filter(Boolean) });
}
{
  const URL = 'https://rapala.co.jp/cn6/cn26/gxtm.html';
  const { tx, imgs } = await pagina(URL);
  const sizes = [...new Set([...tx.matchAll(/GXTM\d+ (\d+)g/g)].map(m => +m[1]))].sort((a, b) => a - b).map(weightG => ({ weightG }));
  const defs = [['BLPS', 'ブルピンイワシ', 'Blue Pink Sardine'], ['BSRD', 'イワシ', 'Sardine'], ['HGG', 'ホログラム グリーンゴールド', 'Hologram Green Gold'],
    ['HGR', 'ホログラム ゴールドレッド', 'Hologram Gold Red'], ['PSRD', 'ピンクイワシ', 'Pink Sardine'], ['ZGS', 'ゼブラグローシルバー', 'Zebra Glow Silver'], ['ZGSRD', 'ゼブラグローイワシ', 'Zebra Glow Sardine']];
  const colors = defs.map(([code, nameJa, name]) => ({ code, nameJa, name, image: por(imgs, `gxtm_${code.toLowerCase()}.jpg`),
    weightsG: pesosDe((tx.match(new RegExp(`${code} ${nameJa} ${code} ([\\d/]+)`)) || [])[1] || '') .filter(n => !isNaN(n)) }));
  await gravarModelo({ fab: 'storm', slug: 'gx-trick-metal', name: 'GX Trick Metal', nameJa: 'GX トリックメタル', url: URL, sizes, colors,
    description: 'Sinking 糸絡みしないマルチメタル！\nUVティンセル仕様アシストッフック標準装備！ 後方重心ロングキャスティング設計＆左右非対称デザイン\n・多彩なジャークアクションに対応し、マグマホロのフラッシングでアピール力向上\n・暴れすぎないダートにより糸がらみ、エビテン現象を回避しバイトチャンスを逃さない\n・12g以下のサイズは狭いヒットレンジをより長く誘うために後方スライド重視\n・18g以上のサイズは風や流れに影響されにくいような落下速度重視',
    features: [], galeria: [por(imgs, 'gxtm_hero.jpg')].filter(Boolean) });
}

// ---------- BLUE FOX: Moresilda ----------
{
  const URL = 'https://rapala.co.jp/cn7/moresilda.html';
  const { imgs } = await pagina(URL);
  const desc = 'The simpler, the better.\nサクラマス・アメマスなどのトラウト系は勿論、サゴシや青物、ヒラメ・シーバスなどさまざまな魚種で活躍中のモアシルダ。ライトゲーム全般に使えて、ただ巻きとフォールの組み合わせだけで釣れる扱いやすいスプーンの代表。';
  const hero = [por(imgs, 'msh_hero.jpg')].filter(Boolean);
  const iL = imgs.findIndex((u, i) => /msn_gl\.jpg$/.test(u)); const fotoL = imgs.slice(iL + 1).find(u => /msh_04\.jpg$/.test(u));
  const holo = [['H-01', 'シルバーブラック', 'Silver Black', 'msh_01.jpg'], ['H-02', 'シルバーレッド', 'Silver Red', 'msh_02.jpg'], ['H-03', 'ゴールドレッド', 'Gold Red', 'msh_03.jpg'],
    ['H-04', 'コパーブラック', 'Copper Black', 'msh_04.jpg'], ['H-05', 'シルバーブルー', 'Silver Blue', 'msh_05.jpg']];
  const nord = [['B', 'ブラウン', 'Brown', 'msn_b.jpg'], ['BL', 'ブルー', 'Blue', 'msn_bl.jpg'], ['G', 'グリーン', 'Green', 'msn_g.jpg'], ['GL', 'イエロー', 'Yellow', 'msn_gl.jpg'], ['L', 'パープル', 'Purple', null], ['R', 'レッド', 'Red', 'msn_r.jpg']];
  const sea = [['BFLU', 'ブルーファイア UV', 'Blue Fire UV', 'msst_bflu.jpg'], ['BLPS', 'ブルーピンクシルバー', 'Blue Pink Silver', 'msst_blps.jpg'], ['CRBF', 'コパーレッド ブラックフレーク', 'Copper Red Black Flake', 'msst_crbf.jpg'],
    ['GRFU', 'グリーンファイア UV', 'Green Fire UV', 'msst_grfu.jpg'], ['SBLG', 'シルバーブラックレッド', 'Silver Black Red', 'msst_sblg.jpg']];
  const cor = l => l.map(([code, nameJa, name, f]) => ({ code, nameJa, name, image: f ? por(imgs, f) : fotoL }));
  const tres = [{ weightG: 6, lengthMm: 48 }, { weightG: 10, lengthMm: 60 }, { weightG: 22, lengthMm: 75 }];
  await gravarModelo({ fab: 'blue-fox', slug: 'moresilda-holographic', name: 'Moresilda Holographic', nameJa: 'モアシルダ ホログラフィック', url: URL, sizes: tres, colors: cor(holo), description: desc, features: [], galeria: hero });
  await gravarModelo({ fab: 'blue-fox', slug: 'moresilda-nordlys', name: 'Moresilda Nordlys', nameJa: 'モアシルダ ノーリス', url: URL, sizes: tres, colors: cor(nord), description: desc, features: [], galeria: [] });
  await gravarModelo({ fab: 'blue-fox', slug: 'moresilda-sea-trout', name: 'Moresilda Sea Trout', nameJa: 'モアシルダ シートラウト', url: URL, sizes: [{ weightG: 22, lengthMm: 75 }], colors: cor(sea), description: desc, features: [], galeria: [] });
}
