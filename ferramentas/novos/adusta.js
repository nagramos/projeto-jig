// Adusta: dados lidos das páginas (site Wix) em 06/11/2026.
import { gravarModelo, gravarFabricante } from './montar.js';
const W = id => `https://static.wixstatic.com/media/${id}`;
gravarFabricante({ id: 'adusta', name: 'Adusta', nameJa: 'アダスタ', website: 'https://www.adusta.jp/' });
await gravarModelo({
  fab: 'adusta', slug: 'saryu', name: 'Saryu', nameJa: 'サリュー', url: 'https://www.adusta.jp/saryu',
  sizes: [{ weightG: 15, priceJpy: 1870 }, { weightG: 22, priceJpy: 1870 }, { weightG: 30, priceJpy: 1925 }],
  colors: [
    ['820', 'パステルピンク', 'Pastel Pink', 'dedf3a_665444e69aed44398bb3099741eb0b61~mv2.png'],
    ['821', 'バンノーオレンジ', 'Banno Orange', 'dedf3a_a80878e32e854ee0906052a8e4dc522a~mv2.png'],
    ['822', 'ジェイドグリーン', 'Jade Green', 'dedf3a_cef54b9bd5c249d5bf0e65fedc742965~mv2.png'],
    ['823', '白銀', 'White Silver', 'dedf3a_b580920a83f448c0848f4c3de6e1cbd1~mv2.png'],
    ['825', 'デイパープル', 'Day Purple', 'dedf3a_bf58ddfde93a4d88a42ce835a0122eef~mv2.png'],
    ['826', 'ドーンエッジ', 'Dawn Edge', 'dedf3a_c0eb7ca90a414b25b20d054e61fe8deb~mv2.png'],
  ].map(([code, nameJa, name, img]) => ({ code, nameJa, name, image: W(img), isNew: true })),
  description: '「圧倒的な飛距離」をテーマに開発したサリュー。飛ばすことを徹底的に追求したヘッド形状と遊動式ラインアイを採用。空気抵抗を極限まで減らしたスリムなワーム形状とのコンビネーションで90m Over（30gタイプ）のキャストを実現。安定した飛行姿勢はアキュラシーキャストにも優れ、狙ったピンスポットへ正確にアプローチすることも可能です。さらに、特徴的なヘッド形状はシャローエリアでもレンジキープし易く、水面下をリトリーブできるように設計しています。比類なきサリューの性能は、今まで届かなかったあのブレイクの向こう側【未開の地】へアングラーを導きます。',
  features: ['すき間を大きくとった設計で砂がみしにくい', '遠心力を最大化する長めの誘導式アイ', '前方重心の設計', '細く張りのあるワーム', 'テールをカットすることでアクションの強弱が付けられる'],
  galeria: [W('dedf3a_a777ef8da7194a7d980a11cf346933c1~mv2.jpg')],
});
await gravarModelo({
  fab: 'adusta', slug: 'uragano', name: 'Uragano', nameJa: 'ウラガノ', url: 'https://www.adusta.jp/uragano',
  sizes: [{ weightG: 32, lengthMm: 68, priceJpy: 1265 }, { weightG: 42, lengthMm: 75, priceJpy: 1320 }],
  colors: [
    ['132', 'MEROMERO MERON', 'Meromero Melon', 'b762d9_3a875b71ed564b53b20e889739499e45~mv2.jpg'],
    ['133', 'KING LION', 'King Lion', 'b762d9_ae06ce38dde34a3f9202bbb854a9a2cb~mv2.jpg'],
    ['134', 'SAKURA GLOW', 'Sakura Glow', 'b762d9_a6e153bc317c4f8a9128389c0c1fbe18~mv2.jpg'],
    ['136', 'HARAGURO ORANGE', 'Haraguro Orange', 'b762d9_d440b0fa0cd44d9096c6855bcfeac61a~mv2.jpg'],
    ['142', 'PINK JOKER', 'Pink Joker', 'b762d9_685bdf4d58264d00bc75bfc9d0e49cc1~mv2.jpg'],
    ['148', 'WHITE OUT', 'White Out', 'b762d9_a46cc6697ac345cbbe919495a2fbcc92~mv2.jpg'],
    ['152', 'DAWN EDGE', 'Dawn Edge', 'b762d9_82e96fdf7918428c970441caf16f1132~mv2.jpg'],
    ['153', 'UV SARDINE', 'UV Sardine', 'b762d9_590f511e8a7441a28dc12d7f90b25032~mv2.jpg'],
  ].map(([code, nameJa, name, img]) => ({ code, nameJa, name, image: W(img) })),
  description: '開発で意識したのはしっかりとした釣獲力と懐の広さを持たせる事の2点。釣れるアクションを出すのはもちろんの事、扱い易さ、スピード領域の広さを出す為にリヤ寄りのバランスに設定。巻きジグの「釣れる」と「使い勝手」を突き詰めたのが「URAGANO(ウラガノ)」です。',
  features: ['拡張性を高めるチューニング専用アイ：ブレードやタコベイト、スカート等アングラーの好みに合わせたアレンジ出来る仕様'],
  videos: ['xJMJ29ALZfk'],
});
