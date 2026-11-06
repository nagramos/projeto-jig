// Tradução automática dos nomes das cores, usada por todos os leitores.
// É só um ponto de partida: os nomes ficam marcados como "não revisados"
// (nameReviewed: false) até você conferir.

const DICIONARIO = [
  ['2TONE', '2-Tone '], ['ライブ', 'Live '], ['ダメージ', 'Damage '], ['ケイムラ', 'Keimura (UV) '], ['腹グロー', 'Belly-Glow '],
  ['セグロイワシ', 'Black-Back Sardine'], ['キャンディイワシ', 'Candy Sardine'], ['マイワシ', 'Sardine '], ['イワシ', 'Sardine '], ['カタクチ', 'Anchovy'],
  ['キビナゴ', 'Silver-Stripe Herring'], ['アジ', 'Horse Mackerel'], ['サバ', 'Mackerel'], ['タチウオ', 'Hairtail '], ['イカナゴ', 'Sand Lance '],
  ['シラス', 'Whitebait '], ['ブルピン', 'Blue-Pink '], ['アカキン', 'Red-Gold '], ['グリキン', 'Green-Gold '], ['赤金', 'Red-Gold '], ['コパー', 'Copper '], ['カッパー', 'Copper '], ['バック', 'Back '], ['銀ピカ', 'Shiny Silver '],
  ['ゼブラ', 'Zebra '], ['グロー', 'Glow '], ['ピンク', 'Pink '], ['レッド', 'Red '], ['ゴールド', 'Gold '], ['ブルー', 'Blue '],
  ['グリーン', 'Green '], ['シルバー', 'Silver '], ['パープル', 'Purple '], ['ディープ', 'Deep '], ['チャート', 'Chartreuse '],
  ['キャンディ', 'Candy '], ['ダークナイト', 'Dark Knight'], ['エッジ', 'Edge '], ['ブラック', 'Black '], ['オレンジ', 'Orange '],
  ['ホワイト', 'White '], ['イエロー', 'Yellow '], ['オリーブ', 'Olive '], ['ブラウン', 'Brown '], ['クリア', 'Clear '],
  ['ホロ', 'Holo '], ['マット', 'Matte '], ['フラッシュ', 'Flash '], ['ベイト', 'Bait '], ['ナチュラル', 'Natural '],
  ['レインボー', 'Rainbow '], ['ミラー', 'Mirror '], ['パール', 'Pearl '], ['フル', 'Full '], ['テイル', 'Tail '], ['テール', 'Tail '], ['ヘッド', 'Head '], ['ラメ', 'Glitter '], ['スモーク', 'Smoke '], ['ベリー', 'Belly '], ['ダブル', 'Double '],
  ['金', 'Gold '], ['銀', 'Silver '], ['赤', 'Red '], ['黒', 'Black '], ['夜光', 'Glow '], ['蛍光', 'Fluorescent '],
];

export function traduzirCor(ja) {
  let s = String(ja || '');
  for (const [a, b] of DICIONARIO) s = s.split(a).join(b);
  // prefixos de acabamento ("ML", "PH", "CH", "3D"...) separados do nome: "MLBlue" -> "ML Blue"
  return s.replace(/^([A-Z0-9]{2,3})(?=[A-Z][a-z])/, '$1 ').replace(/\s+/g, ' ').trim();
}
