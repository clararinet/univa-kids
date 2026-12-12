/* 好みの順位と参考情報を身体条件の判定から分離する。 */
(function(root) {
  'use strict';
  const features = typeof module !== 'undefined' && module.exports ? require('./features.js') : root.UNIVA_FEATURES;
  const KEY = 'univa-kids.preferences.v1';
  const likes = [ ['speed','🚀 スピード'],['adventure','🧭 ぼうけん'],['characters','🌟 キャラクター'],['magic','🪄 まほう'],['dinosaurs','🦕 きょうりゅう'],['water','💧 みずあそび'],['funny','😄 おもしろい'],['music','🎵 おんがく'],['relaxed','🌿 のんびり'] ];
  const dislikes = Object.entries(features.dislikeLabels);
  const levels = [['calm','🌿 のんびり たのしみたい'],['some','💛 すこし ドキドキしたい'],['lots','❤️ いっぱい ドキドキしたい'],['any','🌈 なんでも みてみたい']];
  const defaults = () => ({ likes: [], dislikes: [], intensity: 'any', dislikeAction: 'warn' });
  function validate(raw) {
    if (!raw || !Array.isArray(raw.likes) || !Array.isArray(raw.dislikes) || raw.likes.some(x=>!likes.some(([id])=>id===x)) || raw.dislikes.some(x=>!dislikes.some(([id])=>id===x)) || !levels.some(([id])=>id===raw.intensity) || !['warn','hide'].includes(raw.dislikeAction)) return null;
    return { likes: [...new Set(raw.likes)], dislikes: [...new Set(raw.dislikes)], intensity: raw.intensity, dislikeAction: raw.dislikeAction };
  }
  function load(storage) {
    try {
      const text = storage().getItem(KEY);
      if (text === null) return { value: defaults(), warning: '' };
      const data = JSON.parse(text);
      const value = data.version === 1 && validate(data.value);
      if (!value) throw Error('invalid');
      return { value, warning: '' };
    } catch { return { value: defaults(), warning: 'このみを よみこめなかったよ。もういちど えらんでね。' }; }
  }
  function save(storage, value) { try { storage().setItem(KEY, JSON.stringify({version:1,value})); return true; } catch { return false; } }
  function reset(storage) { try { storage().removeItem(KEY); return true; } catch { return false; } }
  const confirmed = field => field && field.status === 'verified' && field.basis === 'official' && field.checkedAt && Array.isArray(field.sources) && field.sources.length > 0 && Number.isInteger(field.value) && field.value >= 0 && field.value <= 3;
  function evaluate(item, preferences) {
    const profile = item.preferenceProfile || {};
    const matched = (profile.tags || []).filter(tag => preferences.likes.includes(tag.id) && (tag.basis === 'editorial' && tag.status === 'reference' || tag.basis === 'official' && tag.status === 'verified' && tag.checkedAt && tag.sources?.length));
    const warnings = [];
    const unknown = [];
    let visible = true;
    for (const [id,label] of dislikes) {
      const field = profile.features?.[id];
      const states = (features.dislikeMap[id] || []).map(key=>features.get(item,key).state);
      const canonical = !!item.officialFeatures;
      const hit = canonical ? states.includes('present') : confirmed(field) && field.value >= 1;
      const uncertain = canonical ? !hit && !states.every(state=>state==='absent') : !confirmed(field);
      if (uncertain) unknown.push(id);
      if (preferences.dislikes.includes(id) && hit) {
        const evidence = canonical ? (features.dislikeMap[id]||[]).filter(key=>features.get(item,key).state==='present').map(key=>features.labels[key]) : [features.dislikeLabels[id]];
        warnings.push(...evidence);
        if (preferences.dislikeAction === 'hide') visible = false;
      }
      if (id==='wetness' && preferences.dislikes.includes(id) && uncertain && features.get(item,'waterEffect').state==='present') warnings.push('💧 みずの えんしゅつ：ぬれるかは かくにん');
    }
    const strength = profile.intensity;
    if (!confirmed(strength)) unknown.push('intensity');
    else if (preferences.intensity !== 'any' && strength.value > ({calm:1,some:2,lots:3})[preferences.intensity]) visible = false;
    return { visible, score: matched.length, matched, warnings: [...new Set(warnings)], unknown };
  }
  function rank(items, preferences) {
    return items.map((item,index)=>({item,index,result:evaluate(item,preferences)})).filter(row=>row.result.visible).sort((a,b)=>b.result.score-a.result.score || a.index-b.index).map(row=>row.item);
  }
  const api={KEY,likes,dislikes,levels,defaults,validate,load,save,reset,evaluate,rank};
  if(typeof module!=='undefined' && module.exports) module.exports=api; else root.UNIVA_PREFERENCES=api;
})(typeof window!=='undefined'?window:globalThis);
