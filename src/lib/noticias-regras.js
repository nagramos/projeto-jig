// Regras compartilhadas (site e coletor): em que "linha" da página Notícias cada item entra e se ele é do nosso assunto.
// Só JavaScript puro, sem dependências: o coletor semanal (ferramentas/noticias/coletar.js) usa este mesmo arquivo.

export const LINHAS = [
  { id: 'novos-jigs', nome: 'Novos jigs', kanji: '新' },
  { id: 'equipamento', nome: 'Varas, molinetes e linhas', kanji: '竿' },
  { id: 'avaliacao', nome: 'Avaliações e testes', kanji: '試' },
  { id: 'fabricante', nome: 'Vídeos dos fabricantes', kanji: '社' },
  { id: 'evento', nome: 'Eventos e lojas', kanji: '祭' },
  { id: 'tecnica', nome: 'Técnica e dicas', kanji: '技' },
  { id: 'geral', nome: 'Mais notícias', kanji: '他' },
];

// Palavras (japonês, inglês, português) para decidir a linha; a primeira regra que bater vence.
const REGRAS = [
  ['evento', /展示|即売会|フェスタ|フェス|イベント|試投会|試釣会|セミナー|開催|ミーティング|キャンペーン|限定\d+名|\b(event|festa|festival|expo|exhibition|show|meet)\b|evento|feira/i],
  ['avaliacao', /インプレ|レビュー|検証|比較|実釣|使ってみ|投げてみ|正直|\b(review|test(ed|ing)?|vs\.?|versus|hands[- ]on|impression)\b|avalia|teste/i],
  ['equipamento', /ロッド|リール|ライン|PEライン|リーダー|ベイトリール|スピニング|\b(rod|reel|line|braid|leader|combo)\b|vara|molinete|carretilha|linha/i],
  ['tecnica', /釣り方|コツ|基本|解説|講座|入門|ノウハウ|キャスト|しゃくり|\b(how to|tips?|technique|basics?|beginner|guide)\b|dicas?|técnica|como /i],
  ['novos-jigs', /新製品|新発売|新作|発売|登場|ニューモデル|リリース|\b(new|release|launch(ed)?|introducing|arrives?)\b|lançamento|novo/i],
];

// O item é do nosso assunto? (para portais que falam de tudo)
const ASSUNTO = /ジグ|ジギング|メタル|ショア|サーフ|ヒラメ|シンペン|シンキングペンシル|ブレード|青物|ブリ|イナダ|サワラ|スロー|SLJ|\b(jig|jigs|jigging|shore|slow|metal|surf|blade|pencil|ssj|lsj|sls)\b/i;
const FORA = /エギング|アジング|メバリング|バス釣り|ワカサギ|渓流|フライ|シーバス|投げ釣り|投げキス|キス釣り|サビキ|ちょい投げ|エサ釣り|ヘチ|イカメタル|タイラバ|ティップラン|チニング|\b(seabass|sea bass)\b|\b(egi|eging|ajing|mebaru|bass|trout|fly fishing|crappie|carp)\b/i;

export const relevante = (titulo, forcar = false) => forcar || (ASSUNTO.test(titulo) && !FORA.test(titulo));

/** Linha de um item. `padrao` = linha fixa da fonte (ex.: vídeos de fabricante). */
export function classificar(titulo, padrao = null) {
  if (padrao && padrao !== 'auto') return padrao;
  for (const [linha, re] of REGRAS) if (re.test(titulo)) return linha;
  return 'geral';
}

/** Idioma provável do título: japonês, português ou inglês. */
export function idiomaDoTitulo(t) {
  if (/[぀-ヿ一-鿿]/.test(t)) return 'ja';
  if (/[ãõçáéíóúâêô]| (de|do|da|para|com|uma|um) /i.test(t)) return 'pt';
  return 'en';
}

/** Marca citada no título: procura o nome (ou o nome em japonês) de cada fabricante do catálogo. */
export function acharMarca(titulo, fabricantes) {
  const baixo = titulo.toLowerCase();
  let melhor = null;
  for (const f of fabricantes) {
    const nomes = [f.name, f.nameJa, f.id?.replace(/-/g, ' ')].filter(n => n && n.length >= 3);
    for (const n of nomes) {
      const ok = /[a-z]/i.test(n) ? new RegExp(`(^|[^a-z0-9])${n.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z0-9])`).test(baixo) : titulo.includes(n);
      if (ok && (!melhor || n.length > melhor.len)) melhor = { id: f.id, len: n.length };
    }
  }
  return melhor?.id || null;
}

export const JANELA_DIAS = 183; // "até 6 meses atrás"
