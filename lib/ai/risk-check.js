// サーバーサイドでの正規表現によるリスクチェック（Layer 2）
// AI 出力テキストに対して実行し、フラグを返す

const YAKKI_PATTERNS = [
  /治[るった]/,
  /治療|完治|治癒/,
  /育毛|発毛|養毛/,
  /若返[りる]/,
  /アンチエイジング効果/,
];

const KEIHYO_PATTERNS = [
  /No\.?1|ナンバーワン|ナンバー1/i,
  /最高品質|業界最高|業界最安|最安値/,
  /効果(?:を)?保証|保証(?:し|する|します)/,
  /絶対に(?:効|改|良)/,
  /必ず(?:効|改|良)/,
  /〇〇より|他店より|競合より/,
];

/**
 * @param {string} text — AI が生成したテキスト
 * @param {string[]} ngWords — 店舗設定の NG ワード
 * @returns {{ yakki_law: boolean, keihyo_law: boolean, ng_word_hit: string|null }}
 */
export function checkRisks(text, ngWords = []) {
  const yakkiHit = YAKKI_PATTERNS.some(p => p.test(text));
  const keihyoHit = KEIHYO_PATTERNS.some(p => p.test(text));

  let ngWordHit = null;
  for (const word of ngWords) {
    if (word && text.includes(word)) {
      ngWordHit = word;
      break;
    }
  }

  return {
    yakki_law:   yakkiHit,
    keihyo_law:  keihyoHit,
    ng_word_hit: ngWordHit,
  };
}

/**
 * リスクチェック結果をまとめて「要確認か否か」を返す
 */
export function hasRisk(riskCheck) {
  return riskCheck.yakki_law || riskCheck.keihyo_law || riskCheck.ng_word_hit !== null;
}
