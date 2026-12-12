/* 検索とお気に入り。保護者設定の保存キー・内容には触れない。 */
(function (root) {
  'use strict';
  const KEY = 'univa-kids.favorites.v1';
  function normalize(text) {
    return String(text ?? '').normalize('NFKC').toLowerCase()
      .replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60))
      .replace(/\s+/gu, '');
  }
  function search(items, query) {
    const term = normalize(query);
    if (!term) return [];
    return items.filter(item => [item.officialName, item.childName, item.reading,
      ...(item.searchAliases || []), ...(item.searchKeywords || []), item.area,
      item.shortDescription, item.detailedDescription].some(text => normalize(text).includes(term)));
  }
  function load(storage, validIds) {
    try {
      const text = storage().getItem(KEY);
      if (text === null) return { ids: [], warning: '' };
      const data = JSON.parse(text);
      if (!data || data.version !== 1 || !Array.isArray(data.ids) || data.ids.some(id => typeof id !== 'string')) throw Error('invalid');
      return { ids: [...new Set(data.ids.filter(id => validIds.includes(id)))], warning: '' };
    } catch {
      return { ids: [], warning: 'おきにいりを よみこめなかったよ。もういちど あつめてね。' };
    }
  }
  function save(storage, ids) {
    try { storage().setItem(KEY, JSON.stringify({ version: 1, ids: [...new Set(ids)] })); return true; } catch { return false; }
  }
  const api = { KEY, normalize, search, load, save };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.UNIVA_DISCOVERY = api;
})(typeof window !== 'undefined' ? window : globalThis);
