(() => {
  'use strict';
  const { categories, attractions: rides } = window.UNIVA_DATA;
  const settingsApi = window.UNIVA_SETTINGS;
  const catalog = window.UNIVA_PORTAL.create(rides, window.UNIVA_PORTAL_DATA, settingsApi);
  const attractions = catalog.all;
  const categoryFilters = {};
  const categoryIcon = id => categories.find(c=>c.id===id)?.icon || '📚';
  const storage = () => window.localStorage;
  const featureApi = window.UNIVA_FEATURES;
  const discovery = window.UNIVA_DISCOVERY;
  const validIds = attractions.map(item => item.id);
  const favoriteLoaded = discovery.load(storage, validIds);
  let favoriteIds = new Set(favoriteLoaded.ids);
  let favoriteWarning = favoriteLoaded.warning;
  let searchQuery = '';
  let toastTimer;
  const scrollPositions = new Map();
  let detailOrigin = null;
  let renderedRoute = location.hash || '#home';
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('scroll', () => { if (renderedRoute === (location.hash || '#home')) scrollPositions.set(renderedRoute, window.scrollY); }, {passive:true});
  document.addEventListener('click', event => { if (event.target.closest('a[href^="#"]')) scrollPositions.set(renderedRoute, window.scrollY); }, true);
  const preferenceApi = window.UNIVA_PREFERENCES;
  const preferenceLoaded = preferenceApi.load(storage);
  let preferences = preferenceLoaded.value;
  let preferenceMessage = preferenceLoaded.warning;
  const eligible = item => catalog.evaluate(item, settings).visible && preferenceApi.evaluate(catalog.preferenceRecord(item), preferences).visible;
  const loaded = settingsApi.load(storage);
  let settings = loaded.value;
  let settingMessage = loaded.warning;
  const assessments = () => attractions.map(item => {
    const physical = catalog.evaluate(item, settings);
    const taste = preferenceApi.evaluate(catalog.preferenceRecord(item), preferences);
    return {item, result: {...physical, visible: physical.visible && taste.visible, reasons: [...physical.reasons, ...(!taste.visible ? ['好み設定の確認済み特徴・刺激の条件により非表示です。'] : [])]}};
  });
  const main = document.getElementById('main');
  const illustration = `<svg class="adventure" viewBox="0 0 420 240" fill="none" aria-hidden="true"><path d="M30 190C90 135 280 148 396 199" stroke="#97d2df" stroke-width="2" stroke-dasharray="6 8"/><ellipse cx="234" cy="210" rx="155" ry="17" fill="#c4e6f0"/><path d="M112 200V125h38v75m120 0v-75h38v75" fill="#61b2df"/><path d="m105 125 26-42 26 42m106 0 26-42 26 42" fill="#3079c7"/><path d="M155 200v-94h110v94" fill="#fff7df"/><path d="m147 107 63-59 63 59" fill="#ffbf51"/><path d="M195 200v-36a15 15 0 0 1 30 0v36" fill="#3184bd"/><path d="M205 48V16l35 12-35 12" fill="#f17c7d"/><path d="M127 144h8v16h-8m159-16h8v16h-8M180 119h12v17h-12m36-17h12v17h-12" fill="#fff"/><path d="m61 83 5 12 13 1-10 9 3 13-11-7-12 7 3-13-10-9 14-1m276-47 4 10 12 1-9 7 3 12-10-6-9 6 2-12-9-7 12-1" fill="#ffca55"/><path d="M323 157c-31-26-16-52 7-52s33 26-7 52" fill="#fb9998"/><path d="m323 157 2 24" stroke="#6b9eaf" stroke-width="2"/><path d="M44 164c-18-22-8-41 9-39s23 23-9 39" fill="#ffce64"/><path d="m44 164 9 24" stroke="#6b9eaf" stroke-width="2"/><path d="M74 54h39m-26-9h34m216 101h30" stroke="white" stroke-width="9" stroke-linecap="round"/></svg>`;
  function home() {
    return `<section class="hero"><div class="hero-copy"><p class="eyebrow">きょうは、どんな ワクワクに であう？</p><h1>なにを <span>しらべたい？</span></h1><p>きになる ものを タップして<br>ユニバの せかいを のぞいてみよう！</p><span class="hero-label">✦ ぼうけんの はじまり！</span></div>${illustration}</section>
      <div class="explore">${searchForm()}${suggestions()}
      <section aria-labelledby="category-title"><div class="section-heading"><h2 id="category-title">どこから たんけんする？</h2><span>6つの いりぐち</span></div><div class="categories">${categories.map(c => `<a class="category ${c.color}" href="#category/${c.id}"><span class="icon" aria-hidden="true">${c.icon}</span><span class="category-name">${c.name}</span><span class="hint">${c.hint}</span><span class="arrow" aria-hidden="true">↗</span></a>`).join('')}</div></section>
      <a class="preferences-entry" href="#preferences">🧭 じぶんに ぴったりの のりものを さがす <span aria-hidden="true">→</span></a>
      <a class="favorites" href="#favorites"><span class="favorite-icon" aria-hidden="true">☆</span><span><strong>ぼくの おきにいり</strong><small>すきなものを あつめよう！</small></span><span class="badge favorite-count">${favoriteIds.size}こ</span><span aria-hidden="true">→</span></a><p class="sample-note">🌱 ただいま せいさくちゅう。いっしょに そだてていこう！</p></div>`;
  }
  function detailBack() { return detailOrigin ? `<a class="back" href="${escapeHtml(detailOrigin)}">← さっきの いちらんへ</a>` : back(); }
  function back() { return '<a class="back" href="#home">← トップに もどる</a>'; }
  // データ中の文字列をHTMLとして解釈させない。
  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
  }
  function imageLabel(image) {
    return ({ 'facility-photo': 'しゃしん', 'area-photo': 'エリアの しゃしん', placeholder: 'イメージ イラスト' })[image.kind] || 'イメージ イラスト';
  }
  function imageView(item) {
    if (!item.image) return `<div class="ride-image emoji-image" role="img" aria-label="${escapeHtml(item.childName)}の アイコン">${escapeHtml(item.icon || categoryIcon(item.category))}</div>`;
    return `<div class="ride-image${item.image.kind !== 'placeholder' ? ' photo-image' : ''}">
      <span class="image-fallback" aria-hidden="true" role="img" aria-label="がぞうは じゅんびちゅう">✦<small>がぞうは じゅんびちゅう</small></span>
      <img src="${escapeHtml(item.image.path)}" alt="${escapeHtml(item.image.alt)}" width="640" height="360">
      <span class="image-label">${imageLabel(item.image)}</span>
    </div>`;
  }
  // 表示中の画像そのものの出典のみを表示。未取得の候補は含めない。
  function imageCredit(item) {
    if (!item.image) return '<p>表示は絵文字アイコンです。写真を転載していません。</p>';
    const image = item.image;
    const photo = image.kind !== 'placeholder';
    return `<section class="image-credit" aria-label="がぞうの クレジット">
      <h2>がぞうの クレジット</h2><p>${imageLabel(image)}</p>
      <dl><dt>${photo ? '撮影者' : '制作者'}</dt><dd>${escapeHtml(photo ? image.photographer : image.creator)}</dd>
      ${image.photographedAt ? `<dt>撮影日</dt><dd>${escapeHtml(image.photographedAt)}</dd>` : ''}
      <dt>出典</dt><dd>${image.sourcePageUrl ? `<a href="${escapeHtml(image.sourcePageUrl)}" target="_blank" rel="noopener noreferrer">出典ページ ↗</a>` : escapeHtml(image.source)}</dd>
      <dt>利用条件</dt><dd>${image.licenseUrl ? `<a href="${escapeHtml(image.licenseUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(image.licenseName)} ↗</a>` : escapeHtml(image.usageTerms)}</dd>
      <dt>加工</dt><dd>${image.modifications.modified ? 'あり：' : 'なし：'}${escapeHtml(image.modifications.description)}</dd></dl>
      ${photo ? '<p>撮影時点の写真です。現在の施設の状態とは異なる場合があります。</p>' : '<p>実際の施設の外観を示す写真ではありません。</p>'}
    </section>`;
  }
  function creditsPage() {
    const shown = assessments().filter(row => row.item.category==='rides' && row.result.visible);
    return `<div class="inner credits-page">${back()}<h1>がぞうの クレジット</h1><p>いま ひょうじしている がぞうの じょうほうだよ。</p>
      <p class="notice">がぞうは イメージ イラストです。ほんとうの しせつの しゃしんでは ありません。</p>
      ${shown.length ? shown.map(({item}) => `<article class="credit-entry"><h2><span class="category-mark">${categoryIcon(item.category)}</span> ${childTitle(item.childName)}</h2>${imageView(item)}${imageCredit(item)}</article>`).join('') : '<p class="empty-state">いまの せっていでは ひょうじする がぞうは ないよ。</p>'}
    </div>`;
  }
  function childTitle(name) {
    return name.split(' ').map(part => `<span class="name-part">${escapeHtml(part)}</span>`).join(' ');
  }
  function ridesList() {
    const shown = assessments().filter(row => row.item.category==='rides' && row.result.visible);

    return `<div class="inner">${back()}
      <section class="list-header blue"><span class="icon" aria-hidden="true">🎢</span><p class="eyebrow">たんけんして みよう</p><h1>のりもの</h1><p>きになる ものを もっと みよう！</p></section>
      ${filterNote()}
      ${shown.length === 0 ? '<section class="empty-state"><h2>いまの せっていでは みつからなかったよ</h2><p>おうちの ひとと せっていを かくにんしてね。</p><a class="back" href="#parents">おうちの ひとへ →</a></section>' : ''}
      ${cards(shown.map(row => row.item))}</div>`;
  }
  function star(item) {
    const selected = favoriteIds.has(item.id);
    return `<button type="button" class="favorite-star" data-favorite="${escapeHtml(item.id)}" aria-pressed="${selected}" aria-label="${escapeHtml(item.childName)}を おきにいり${selected ? 'から はずす' : 'に いれる'}">${selected ? '★' : '☆'}</button>`;
  }
  function timeLabel(item) {
    return window.UNIVA_PORTAL.formatTime(item.durationSeconds);
  }
  function heightLabel(item) {
    return item.minimumHeightStatus === 'none' ? '📏 しんちょうの せいげんなし' : item.minimumHeightStatus === 'restricted' ? `📏 ${item.minimumHeightCm}cm〜` : '📏 ？';
  }
  function companionLabel(item) {
    if (settings.height!==null && (item.minimumHeightStatus==='restricted'&&settings.height<item.minimumHeightCm || item.maximumHeightCm!=null&&settings.height>item.maximumHeightCm)) return '📏 しんちょうを かくにん';
    if (settings.height!==null && item.unaccompaniedHeightCm!=null) return settings.height < item.unaccompaniedHeightCm ? '👫 おとなと いっしょ' : '📏 しんちょうの きまりは OK';
    if (item.unaccompaniedHeightCm == null) return '👥 つきそいを かくにん';
    if (item.minimumHeightStatus==='restricted' && item.minimumHeightCm>=item.unaccompaniedHeightCm) return `👤 ${item.unaccompaniedHeightCm}cm〜`;
    return `👥 ${item.unaccompaniedHeightCm}cmみまんは つきそい`;
  }
  function chips(ids, className='feature-chips') {
    if (!ids.length) return '';
    return `<ul class="${className}">${ids.map(id=>`<li>${escapeHtml(featureApi.labels[id])}</li>`).join('')}</ul>`;
  }
  function cards(items) {
    items = catalog.rank(items, preferenceApi, preferences);
    return `<div class="ride-grid">${items.map(item => `<article class="ride-card" data-id="${item.id}" data-kind="${item.kind || 'ride'}" data-category="${item.category}">
      <a class="card-link" href="#attraction/${encodeURIComponent(item.id)}"><div class="card-heading">${imageView(item)}<h2><span class="category-mark">${categoryIcon(item.category)}</span> ${childTitle(item.childName)}</h2></div>
      <div class="ride-card-body"><div class="card-numbers">${numberLabels(item).map(text=>`<span>${escapeHtml(text)}</span>`).join('')}</div>${item.category==='rides' ? `<p class="companion-brief">${companionLabel(item)}</p>` : ''}${chips(window.UNIVA_PORTAL.compactFeatures(featureApi.present(item)).slice(0,3),'card-features')}${item.kind==='menu'?`<p class="store-brief">${escapeHtml(catalog.byId.get(item.restaurantId)?.childName || '')}</p>`:''}${item.category==='events'&&item.paidTicket===true?'<p class="ticket-alert">🎟️ べつの チケット</p>':''}${item.guardianCondition?'<p class="condition-brief">👫 おとなと いっしょ（じょうけんは かくにん）</p>':''}${item.audienceConditionsStatus==='unverified'?'<p class="condition-brief">👪 だれが さんかできるか かくにん</p>':''}${preferenceInfo(item)}<span class="more-button">もっと みる <span aria-hidden="true">→</span></span></div></a>${star(item)}</article>`).join('')}</div>`;
  }
  function searchForm() {
    return `<form id="search-form" class="search"><label class="sr-only" for="query">しらべたい ことば</label><span aria-hidden="true">⌕</span><input id="query" type="search" value="${escapeHtml(searchQuery)}" placeholder="しらべたい ことばを いれてね" autocomplete="off"><button type="submit">さがす <span aria-hidden="true">→</span></button></form>`;
  }
  function suggestions() {
    return `<div class="suggestions" aria-label="おすすめの ことば">${window.UNIVA_DATA.searchSuggestions.map(word => `<button type="button" data-keyword="${escapeHtml(word)}">${escapeHtml(word)}</button>`).join('')}</div>`;
  }
  function filterNote(categoryId) {
    return `<p class="filter-note">${settings.height===null&&(!categoryId||categoryId==='rides')?'📏 しんちょうは みせってい。 ':''}👪 とくちょう・きまりは おうちの ひとと かくにん</p>`;
  }
  function searchPage() {
    const found = catalog.search(discovery, searchQuery, settings).filter(item => eligible(item));
    return `<div class="inner search-page">${back()}<h1>ことばで さがす</h1>${searchForm()}${suggestions()}
      ${!discovery.normalize(searchQuery) ? '<p class="empty-state">しらべたい ことばを いれてね！</p>' : `<p class="result-count">「${escapeHtml(searchQuery)}」で ${found.length}けん みつかったよ</p>${filterNote()}${found.length ? cards(found) : '<p class="empty-state">みつからなかったよ。べつの ことばで さがしてね！</p>'}`}</div>`;
  }
  function favoritesPage() {
    const shown = attractions.filter(item => favoriteIds.has(item.id) && eligible(item));
    return `<div class="inner favorites-page">${back()}<h1>ぼくの おきにいり</h1><p>あつめた ほし：${favoriteIds.size}こ ／ いま みられるもの：${shown.length}こ</p>
      <p class="favorite-warning">${escapeHtml(favoriteWarning)}</p>${filterNote()}
      ${shown.length ? cards(shown) : `<p class="empty-state">${favoriteIds.size ? 'いま みられるものは ないよ。おうちの ひとと せっていを かくにんしてね。ほしは のこしてあるよ。' : 'すきなものを みつけて、ほしを おしてね！'}</p>`}</div>`;
  }
  function hiddenFavorites() {
    const hidden = assessments().filter(({ item, result }) => favoriteIds.has(item.id) && !result.visible);
    return `<h2>非表示のお気に入り（${hidden.length}件）</h2><p>設定によって非表示でも登録は保持します。表示条件を満たすと戻ります。</p>${hidden.length ? '<ul>' + hidden.map(({ item, result }) => `<li>${escapeHtml(item.officialName)}：${result.reasons.map(escapeHtml).join(' ')}</li>`).join('') + '</ul>' : '<p>非表示のお気に入りはありません。</p>'}<p>${escapeHtml(favoriteWarning)}</p>`;
  }
  function notify(message) {
    const toast = document.getElementById('toast');
    clearTimeout(toastTimer);
    toast.textContent = message;
    toastTimer = setTimeout(() => { toast.textContent = ''; }, 4000);
  }
  function refreshFavorites() {
    if (location.hash === '#favorites') {
      main.innerHTML = favoritesPage();
    } else {
      main.querySelectorAll('[data-favorite]').forEach(button => {
        const item = attractions.find(item => item.id === button.dataset.favorite);
        const selected = favoriteIds.has(item.id);
        button.textContent = selected ? '★' : '☆';
        button.setAttribute('aria-pressed', String(selected));
        button.setAttribute('aria-label', `${item.childName}を おきにいり${selected ? 'から はずす' : 'に いれる'}`);
      });
      main.querySelectorAll('.favorite-count').forEach(node => { node.textContent = `${favoriteIds.size}こ`; });
      const review = document.getElementById('hidden-favorites');
      if (review) review.innerHTML = hiddenFavorites();
    }
  }
  function featureInfo(item) {
    const known = window.UNIVA_PORTAL.compactFeatures(featureApi.present(item));
    if (!known.length) return '';
    return `<section class="feature-section"><h2>とくちょう</h2>${chips(known.slice(0,6))}${known.length>6?`<details class="more-features"><summary>ほかの とくちょう（${known.length-6}）</summary>${chips(known.slice(6))}</details>`:''}</section>`;
  }
  function sourceInfo(item) {
    return `<section class="facility-sources"><h2>出典・確認日</h2><ul>${item.sources.map(source=>`<li><a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.title)}</a>（${escapeHtml(source.checkedAt)}）</li>`).join('')}</ul><p>ユーザー提供の確認情報です。身長条件だけで利用可能とは断定できず、来園日の営業も保証しません。</p></section>`;
  }
  function heightText(item) {
    if (item.minimumHeightStatus === 'none') return 'しんちょうの いちばん ちいさい きまりは ないよ';
    if (item.minimumHeightStatus === 'restricted' && item.minimumHeightCm !== null) {
      return `${item.minimumHeightCm}cm いじょう`;
    }
    return 'まだ かくにんできていないよ';
  }
  function detail(item) {
    if (!eligible(item)) return hiddenDetail();
    if (item.category!=='rides') return portalDetail(item);
    const intro = item.officialLinks.introduction;
    const requirements = item.officialLinks.requirements;
    const unknown = Object.keys(featureApi.labels).filter(id=>featureApi.get(item,id).state==='unknown');
    return `<div class="inner">${detailBack()}<article class="ride-detail">
      <div class="detail-star">${star(item)}</div><div class="detail-heading">${imageView(item)}<div><p class="ride-area">${escapeHtml(item.area)}</p><h1>${childTitle(item.childName)}</h1></div></div>
      <div class="ride-card-body"><p class="short-intro">${escapeHtml(item.shortDescription)}</p>
        <div class="number-cards">${numberLabels(item).map(text=>`<span>${escapeHtml(text)}</span>`).join('')}${item.maximumHeightCm!=null?`<span>📏 〜${item.maximumHeightCm}cm</span>`:''}</div>${item.category==='rides' ? `<p class="companion-brief">${companionLabel(item)}</p>` : ''}
        <p class="condition-brief">👪 ほかの きまりも かくにん</p>${preferenceInfo(item)}${featureInfo(item)}
        <a class="official-link" href="${escapeHtml(intro?.url || 'https://www.usj.co.jp/web/ja/jp/')}" target="_blank" rel="noopener noreferrer">📷 ${intro?'しゃしんを みる':'こうしきサイトで さがす'}<small>こうしきサイト・あたらしい タブ ↗</small></a>
        <details class="parent-details"><summary>おうちの ひとへ</summary><div class="parent-detail-content">
          <p class="official-name">正式名称：${escapeHtml(item.officialName)}</p>
          <dl class="ride-facts"><div><dt>身長条件</dt><dd>${heightText(item)}${item.maximumHeightCm!==null?` ／ ${item.maximumHeightCm}cm以下`:''}</dd></div>
          <div><dt>付き添い条件</dt><dd>${item.unaccompaniedHeightCm}cm未満は付き添いが必要です。${item.unaccompaniedHeightCm}cmちょうどから身長条件上は単独利用の基準です。最低身長未満では付き添いがいても利用できません。</dd></div>
          <div><dt>付き添い者の定義</dt><dd>精神的・身体的に健康な中学生以上で、施設の利用基準を満たす方。</dd></div>
          <div><dt>その他の条件</dt><dd>${escapeHtml(item.otherConditions || '個別の健康・身体条件は公式利用基準で確認してください。')}</dd></div>
          <div><dt>所要時間</dt><dd>${item.durationSeconds==null?'未確認（今回提供のマリオカート約5分は既存候補値として保留）':`約${item.durationSeconds}秒。公式のアトラクション所要時間で、待ち時間ではありません。`}</dd></div></dl>
          <p>身長だけで利用可能とは断定できません。営業状態・来園日の営業は未確認です。</p>
          <p>好きタグは独自の参考分類で、公式な刺激評価ではありません。刺激の強さは未確認です。</p>
          <p>未確認の特徴：${unknown.map(id=>escapeHtml(featureApi.labels[id])).join('、')}。記載がないことを「存在しない」とは扱いません。</p>
          ${featureApi.get(item,'waterEffect').state==='present'?'<p>水の特殊効果だけで水濡れが確定とは判定しません。</p>':''}
          <a class="requirements-link" href="${escapeHtml(requirements?.url || 'https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction')}" target="_blank" rel="noopener noreferrer">りようじょうけんを かくにんする<small>おうちの ひとと いっしょに・${requirements?'個別利用基準':'身長制限一覧'} ↗</small></a>
          ${sourceInfo(item)}${imageCredit(item)}<a class="back" href="#credits">がぞうの クレジットいちらん →</a>
        </div></details>
        <a class="back" href="#category/rides">← のりものの いちらんへ</a>
      </div></article></div>`;
  }
  function preferenceInfo(item) {
    const result = preferenceApi.evaluate(catalog.preferenceRecord(item), preferences);
    const matched = result.matched.map(tag => preferenceApi.likes.find(([id]) => id === tag.id)?.[1]).filter(Boolean);
    return `<div class="preference-info">${matched.length?`<p class="match-reason">${matched.map(escapeHtml).join('・')}（さんこう）</p>`:''}${result.warnings.map(text=>`<p class="preference-warning">⚠️ ${escapeHtml(text)}</p>`).join('')}</div>`;
  }
  function preferencesPage() {
    const choices = (name, options, selected) => options.map(([id,label]) => `<label class="preference-choice"><input type="checkbox" name="${name}" value="${id}"${selected.includes(id) ? ' checked' : ''}>${label}</label>`).join('');
    return `<div class="inner">${back()}<section class="preferences-panel"><h1>じぶんに ぴったりの のりものを さがす</h1>
      <p>すきなことを えらんでね。いくつでも いいよ！</p><p id="preference-message" role="status">${escapeHtml(preferenceMessage)}</p>
      <form id="preferences-form"><fieldset><legend>🌟 すきなこと</legend><div class="preference-choices">${choices('likes',preferenceApi.likes,preferences.likes)}</div></fieldset>
      <fieldset><legend>💭 にがてなこと</legend><div class="preference-choices">${choices('dislikes',preferenceApi.dislikes,preferences.dislikes)}</div></fieldset>
      <fieldset><legend>にがてな とくちょうが わかっている とき</legend>${[['warn','ちゅういを つけて みる'],['hide','ひょうじしない']].map(([id,label])=>`<label class="preference-choice"><input type="radio" name="dislikeAction" value="${id}"${preferences.dislikeAction===id?' checked':''}>${label}</label>`).join('')}</fieldset>
      <fieldset><legend>💛 どのくらい ドキドキしたい？</legend>${preferenceApi.levels.map(([id,label])=>`<label class="preference-choice"><input type="radio" name="intensity" value="${id}"${preferences.intensity===id?' checked':''}>${label}</label>`).join('')}</fieldset>
      <p class="notice">すきなことは さんこうだよ。わからない とくちょうは、おうちの ひとと かくにんしてね。</p>
      <div class="settings-actions"><button class="more-button" type="submit">このみを ほぞんする</button><button id="reset-preferences" type="button">このみだけ リセットする</button></div></form>
      <a class="back" href="#category/rides">のりものを みる →</a><p>このみは この ブラウザだけに ほぞんするよ。</p></section></div>`;
  }
  function hiddenDetail() {
    return `<div class="inner">${back()}<section class="empty-state"><h1>この ページは いま ひょうじしていないよ</h1><p>おうちの ひとと せっていを かくにんしてね。</p><a class="back" href="#category/rides">← のりものの いちらんへ</a></section></div>`;
  }
  function parentsPage() {
    const rows = assessments();
    const hidden = rows.filter(row => !row.result.visible);
    const checked = key => settings[key] ? ' checked' : '';
    return `<div class="inner">${back()}<section class="settings-panel"><h1>おうちの ひとへ</h1>
      <p>設定はこのブラウザ内にだけ保存します。外部へ送信せず、URLにも含めません。</p>
      <p>付き添い者は、精神的・身体的に健康な中学生以上で、対象施設の利用基準を満たす方です。</p><p class="notice">身長条件だけで利用できるとは限りません。訪問日の営業は保証しません。年齢・来園予定日は保存できますが、公式データが未登録のため自動判定には使いません。</p>
      <p id="settings-message" role="status">${escapeHtml(settingMessage)}</p>
      <form id="settings-form" novalidate>
        <fieldset><legend>基本情報</legend>
          <label>年齢（整数・任意）<input id="age" type="number" min="0" max="120" step="1" inputmode="numeric" value="${settings.age ?? ''}"></label>
          <label>身長（cm・小数第1位まで・任意）<input id="height" type="number" min="0.1" max="300" step="0.1" inputmode="decimal" value="${settings.height ?? ''}"></label>
          <label>来園予定日（任意）<input id="visitDate" type="date" value="${escapeHtml(settings.visitDate)}"></label>
          <label class="check-label"><input id="accompanied" type="checkbox"${checked('accompanied')}>付き添い条件を満たす人と一緒に利用する</label>
        </fieldset>
        <fieldset><legend>表示設定</legend>
          <label class="check-label"><input id="hideHeightMismatch" type="checkbox"${checked('hideHeightMismatch')}>身長・付き添い条件を満たさない施設を非表示にする（判定に必要な身長条件が未確認の施設も除外）</label>
          <label class="check-label"><input id="includeUnknownOperations" type="checkbox"${checked('includeUnknownOperations')}>営業状況が未確認の施設も候補に含める</label>
        </fieldset>
        <fieldset><legend>追加の表示設定（任意）</legend><label>小学生以下の保護者同伴（ライドの付き添いとは別）<select id="guardianStatus"><option value="">未確認</option>${[['primary-with','小学生以下・保護者同伴あり'],['primary-without','小学生以下・保護者同伴なし'],['secondary','中学生以上']].map(([v,label])=>`<option value="${v}"${settings.guardianStatus===v?' selected':''}>${label}</option>`).join('')}</select></label><label>メニューの価格上限（円）<input id="maxPrice" type="number" min="0" step="1" value="${settings.maxPrice ?? ''}"></label><label class="check-label"><input id="includePaidEvents" type="checkbox"${checked('includePaidEvents')}>別料金イベントを含める</label><label class="check-label"><input id="includeUndatedEvents" type="checkbox"${checked('includeUndatedEvents')}>開催日未確定イベントを含める</label></fieldset><div class="settings-actions"><button type="submit" class="more-button">設定を保存・変更する</button><button type="button" id="reset-settings">設定をリセットする</button></div>
      </form>
      <section class="settings-review"><h2>保存済み設定での表示対象</h2><p>登録施設数：${rows.length} ／ 表示対象施設数：${rows.length - hidden.length} ／ 非表示施設数：${hidden.length}</p>
      <p>${settings.height === null ? '身長は未設定です。身長による絞り込みは行わず、利用可能とは判定しません。' : '登録済みの身長・付き添い条件で候補を選びます。条件を満たしても利用を保証しません。'}</p>
      ${hidden.length ? '<ul>' + hidden.map(({item, result}) => `<li><strong>${escapeHtml(item.officialName)}</strong><ul>${result.reasons.map(reason => `<li>${escapeHtml(reason)}</li>`).join('')}</ul></li>`).join('') + '</ul>' : '<p>非表示の施設はありません。</p>'}
      <div id="hidden-favorites">${hiddenFavorites()}</div><h2>利用条件・営業状況が未確認の施設</h2>
      <ul>${rows.map(({item, result}) => `<li><strong>${escapeHtml(item.officialName)}</strong><p>${result.unknown.map(escapeHtml).join(' ')}</p></li>`).join('')}</ul>
      <p>ユーザー提供の調査日：2026-12-13。提供された公式確認情報を使用しています。年齢条件・刺激の強さ・営業状況は未確認です。個別の確認済み特徴・未確認特徴は各詳細に記載しています。最新の利用条件は各詳細の公式リンクで確認してください。</p>
      </section><a class="back" href="#category/rides">のりものの いちらんへ →</a></section></div>`;
  }
  function missingDetail() {
    return `<div class="inner">${back()}<section class="pending"><h1>ページが みつからないよ</h1><p>いちらんから えらんでね。</p><a class="back" href="#category/rides">← のりものの いちらんへ</a></section></div>`;
  }
  function dateLabel(item) {
    const p=item.operatingPeriod;
    return p?.start&&p?.end ? '📅 '+p.start.slice(5).replace('-','/')+'〜'+p.end.slice(5).replace('-','/') : '📅 ひにちは まだ きまっていないよ';
  }
  function numberLabels(item) {
    if(item.category==='rides')return [timeLabel(item),heightLabel(item)];
    if(item.category==='shows')return item.subtype==='greeting'?['👋 キャラクター']: [timeLabel(item)];
    if(item.category==='events')return [dateLabel(item),...(item.durationSeconds?[timeLabel(item)]:[]),...(item.baseRideId?[heightLabel(catalog.byId.get(item.baseRideId))]:[])];
    if(item.kind==='menu')return [...(item.priceYen==null?[]:['💴 '+item.priceYen.toLocaleString('ja-JP')+'えん']),...(item.ageGuidanceMax!=null?['🧒 '+item.ageGuidanceMax+'さいまで むけ']:[])];
    if(item.kind==='restaurant')return ['🍽️ おみせの あんない'];
    if(item.category==='areas')return ['📚 '+catalog.children(item).filter(eligible).length+'こ（とうろく）'];
    return [];
  }
  function filterControls(c, items) {
    if(c.id==='areas')return '';
    const f=categoryFilters[c.id]||{};
    const characterTags=[...new Set(items.flatMap(item=>catalog.characters(item,settings)))];
    const tags=[...new Set(items.flatMap(item=>catalog.tags(item,settings)))].filter(tag=>!characterTags.includes(tag));
    const areaIds=[...new Set(items.map(catalog.areaId).filter(Boolean))];
    const checks=(group,values,label)=>{const selected=f[group]||[];const main=values.filter((value,index)=>index<6||selected.includes(value));const extra=values.filter(value=>!main.includes(value));const render=values=>values.map(value=>`<label class="filter-choice"><input type="checkbox" data-filter="${group}" value="${escapeHtml(value)}"${selected.includes(value)?' checked':''}>${escapeHtml(label(value))}</label>`).join('');return render(main)+(extra.length?`<details class="more-filter"><summary>もっと えらぶ（${extra.length}）</summary>${render(extra)}</details>`:'');};
    return `<p class="selected-tags">${[...(f.tags||[]),...(f.characters||[]),...(f.areas||[])].map(value=>escapeHtml(catalog.byId.get(value)?.childName||catalog.label(value))).join('・')}</p><details class="category-filter"><summary>🔎 しぼって さがす</summary><form id="category-filter" data-category="${c.id}">
      ${characterTags.length?`<fieldset><legend>キャラクター（どれか）</legend>${checks('characters',characterTags,catalog.label)}</fieldset>`:''}
      ${tags.length?`<fieldset><legend>すきな こと・しゅるい（どれか）</legend>${checks('tags',tags,catalog.label)}</fieldset>`:''}
      ${areaIds.length?`<fieldset><legend>エリア（どれか）</legend>${checks('areas',areaIds,id=>catalog.byId.get(id).childName)}</fieldset>`:''}
      ${c.id==='shows'?`<label>⏱️ じかん<select id="filter-duration"><option value="">すべて</option>${[1200,1800].map(n=>`<option value="${n}"${String(f.maxDuration)===String(n)?' selected':''}>${n/60}ふん まで</option>`).join('')}</select></label>`:''}
      ${c.id==='events'?`<fieldset><legend>🎟️ チケット（どれか）</legend>${checks('ticket',['paid','unknown'],v=>v==='paid'?'べつの チケット':'まだ わからない')}</fieldset>`:''}
      <button class="more-button" type="submit">えらんで さがす</button><button type="button" data-clear-filter="${c.id}">しぼりこみを けす</button></form></details>`;
  }
  function category(c) {
    if(c.id==='rides')return ridesList();
    const items=catalog.categoryItems(c.id);
    const shown=items.filter(item=>eligible(item)&&catalog.matches(item,categoryFilters[c.id],settings));
    const restaurantsShown=catalog.restaurants.filter(item=>eligible(item)&&catalog.matches(item,categoryFilters[c.id],settings));
    const note=c.id==='shows'?'👋 あえる なかま・とうじつの かいさいは かくにんしてね。':c.id==='events'?'📅 きかんの なかでも、とうじつの かいさいは かくにんしてね。':c.id==='food'?'💴 ねだんは しらべた ときの ものだよ。':c.id==='shops'?'🛍️ グッズが あるかは こうしきサイトで かくにんしてね。':c.id==='areas'?'📚 かずは ユニバきっずの とうろくぶんだよ。':'⏱️ じかんは ながさだよ。はじまる じこくは こうしきサイトで みてね。';
    return `<div class="inner category-page" data-category="${c.id}">${back()}<h1>${c.icon} ${c.name}</h1><p class="category-note">${note}</p>${filterControls(c,items)}${filterNote(c.id)}${shown.length?cards(shown):'<p class="empty-state">いまは みつからなかったよ。べつの えらびかたを ためしてね！</p>'}
      ${c.id==='food'&&restaurantsShown.length?`<h2 class="subheading">🍽️ おみせの あんない</h2>${cards(restaurantsShown)}`:''}</div>`;
  }
  function portalDetail(item) {
    const area=catalog.areaLabel(item);
    const store=item.restaurantId?catalog.byId.get(item.restaurantId):null;
    const intro=item.officialLinks.introduction;
    const officialUrl=intro?.url || store?.officialLinks.introduction?.url || item.fallbackUrl;
    const verbs={shows:'ショーを みる',events:'くわしく みる',food:'メニューを みる',shops:'グッズを みる',areas:'エリアを みる'};
    const related=item.kind==='area'?catalog.children(item):item.kind==='restaurant'?attractions.filter(i=>i.restaurantId===item.id):item.relatedIds.map(id=>catalog.byId.get(id)).filter(Boolean);
    const visible=related.filter(eligible);
    return `<div class="inner">${detailBack()}<article class="ride-detail portal-detail"><div class="detail-star">${star(item)}</div><div class="detail-heading">${imageView(item)}<div>${area?`<p class="ride-area">${escapeHtml(area)}</p>`:''}<h1>${childTitle(item.childName)}</h1></div></div>
      <div class="ride-card-body"><p class="short-intro">${escapeHtml(item.shortDescription)}</p><div class="number-cards">${numberLabels(item).map(text=>`<span>${escapeHtml(text)}</span>`).join('')}</div>
      ${item.category==='events'?`<p class="condition-brief">📅 とうじつの かいさいは かくにん</p>${item.paidTicket===true?'<p class="ticket-alert">🎟️ べつの チケット</p>':''}${item.baseRideId?'<p class="condition-brief">📏 のりものの きまりと、イベントの きまりを かくにん</p>':''}`:''}
      ${item.seasonal?'<p class="condition-brief">📅 きせつの メニュー・はんばいは かくにん</p>':''}${item.kind==='menu'?`<p>${escapeHtml(store.childName)}</p><p class="condition-brief">👪 アレルギー・はんばいは かくにん</p>`:''}
      ${item.guardianCondition?'<p class="condition-brief">👫 おとなと いっしょ（じょうけんは かくにん）</p>':''}${item.audienceConditionsStatus==='unverified'?'<p class="condition-brief">👪 だれが さんかできるか かくにん</p>':''}${preferenceInfo(item)}${featureInfo(item)}
      <a class="official-link" href="${escapeHtml(officialUrl)}" target="_blank" rel="noopener noreferrer">${intro?verbs[item.category]:'こうしきサイトで さがす'}<small>${intro?'こうしき しょうかい':store?.officialLinks.introduction?'おみせの しょうかい（こべつメニューは みかくにん）':'こうしき いちらん・まとめページ'} ↗</small></a>
      ${visible.length?`<h2 class="subheading">${item.category==='areas'?'ユニバきっずの とうろくデータ':'かんれんする もの'}</h2>${item.category==='areas'?categories.filter(c=>c.id!=='areas').map(c=>{const group=visible.filter(i=>i.category===c.id);return group.length?`<h3>${c.icon} ${c.name}（${group.length}）</h3>${cards(group)}`:'';}).join(''):cards(visible)}`:item.kind==='area'?'<p>いま みられる とうろくデータは ないよ。</p>':item.kind==='restaurant'?'<p>こべつの メニューは まだ とうろくしていないよ。</p>':''}
      <details class="parent-details"><summary>おうちの ひとへ</summary><div class="parent-detail-content"><p>正式名称：${escapeHtml(item.officialName)}</p>
      <p>提供調査日：${item.informationCheckedAt}。当日の営業・開催・空席・在庫・販売を保証しません。</p>
      ${item.category==='events'?`<p>${item.operatingPeriod.start&&item.operatingPeriod.end?'開催期間：'+item.operatingPeriod.start+'〜'+item.operatingPeriod.end+'。':''}期間は日本時間の暦日で両端を含めて判定します。期間内でも開催・空席・購入を保証しません。${item.nonPerformanceDays?'非上演日があります。':''} ${item.venue?'開催場所：'+escapeHtml(item.venue):''} 年齢・追加条件は未確認です。${item.plannedSeason?escapeHtml(item.plannedSeason)+'予定。具体的な日付は未確定。':''}</p>${item.priceBands?`<p>発表時税込価格：${item.priceBands.map(b=>`${b.minAge}${b.maxAge?'〜'+b.maxAge:'歳以上'}：${b.minYen}〜${b.maxYen}円`).join(' ／ ')}。4歳未満の条件は未確認。</p>`:''}${item.id==='event-unispring'?'<p>対象条件は未確認で、6歳児が利用できるとは判定しません。</p>':''}`:''}
      ${item.kind==='restaurant'&&item.menuCategories?`<p>確認済み提供分類：${item.menuCategories.map(escapeHtml).join('、')}</p>`:''}${item.category==='food'?`<p>価格は調査時点の税込情報です。価格提供日：${item.priceProvidedAt||'未確認'}。独立した価格確認日は未確認です。年齢向け表記は参考で、厳密な販売制限として除外しません。${item.seasonalPossibility?'季節メニューの可能性があり、来園日の販売は未確認です。':''} ${item.nonAlcoholic?'ノンアルコールです。':''}</p><p>アレルギー情報は未確認。店舗の対応と個別メニューの対応を同一視せず、安全を自動判定しません。</p><a class="requirements-link" href="https://www.usj.co.jp/web/ja/jp/restaurants/" target="_blank" rel="noopener noreferrer">公式の食事情報で確認する ↗</a>`:''}
      ${item.category==='shows'?`<p>${item.minimumHeightStatus==='none'?'身長制限なしとの提供情報。':'身長・年齢条件は未確認。'}他の健康・身体条件や当日の開始/登場時刻は公式サイトで確認してください。</p>`:''}
      ${item.category==='shops'?'<p>商品種類・在庫・エリアは未確認。参考タグは商品取扱いを保証しません。</p>':''}
      ${item.category==='areas'?'<p>件数はユニバきっずの登録データで、USJの全施設数ではありません。整理券・入場確約券の条件は未確認で、入場可能とは断定しません。</p>':''}
      ${item.subtype==='greeting'?`<p>グリーティングは提供情報。撮影可否・料金・登場時刻は未確認です。${item.characterMembers?catalog.activeMembers(item,settings).map(m=>escapeHtml(m.name)).join('、'):''}</p>`:''}
      ${item.guardianCondition?`<p>提供情報：対象は中学生以上。小学生以下は保護者同伴で体験可能。体験105分、公式所要時間約120分を別管理。完全予約制・専用チケット。受付は開始45分前〜15分前。ライドの付き添い条件を保護者同伴の確認へ流用しません。</p>`:''}
      ${item.seasonal?'<p>季節商品との提供情報。終了日未確認のため来園日の販売を保証しません。</p>':''}
      ${item.variants?`<p>味のバリエーション：${item.variants.map(v=>escapeHtml(v.name)+' '+v.priceYen+'円').join('、')}。内容量・付属品は未確認。</p>`:''}
      ${item.priceVariants?`<p>容器などの価格違い：${item.priceVariants.map(v=>escapeHtml(v.name)+' '+v.priceYen+'円（provided）').join('、')}</p>`:''}
      ${item.salesNotices?`<p>過去の公式販売告知の提供情報：${item.salesNotices.map(n=>escapeHtml(n.topic)).join('、')}。販売終了日・在庫・来園日の入店制限は未確認。${item.id==='shop-cinema'?'2026-12-02の入店制限、12-03以降の整理券の可能性を、別の日へ自動適用しません。':''}</p>`:''}
      <p>確認状態：${escapeHtml(catalog.information(item).verificationStatus)}（提供情報）。独立した再取得確認ではありません。価格状態：${escapeHtml(catalog.information(item).fieldStatus?.price||'unknown')}。好きタグはreference、未記載の条件はunknownです。</p>
      <p>好きタグは独自の参考分類。未記載の特殊効果・刺激は未知であり、安全とは判定しません。</p>
      ${item.officialLinks.requirements?`<a class="requirements-link" href="${escapeHtml(item.officialLinks.requirements.url)}" target="_blank" rel="noopener noreferrer">りようじょうけんを かくにんする ↗</a>`:`<a class="requirements-link" href="${escapeHtml(item.fallbackUrl)}" target="_blank" rel="noopener noreferrer">公式情報で条件を確認（個別基準は未確認） ↗</a>`}${sourceInfo(item)}</div></details>
      <a class="back" href="#category/${item.category}">← ${categories.find(c=>c.id===item.category).name}の いちらんへ</a></div></article></div>`;
  }
  function pending(title, icon) {
    return `<div class="inner">${back()}<section class="pending"><span class="pending-icon" aria-hidden="true">${icon}</span><h1>${title}</h1><span class="badge">じゅんびちゅう</span><p>もうすこし まっていてね。</p></section></div>`;
  }
  function render(focus = true) {
    const route = location.hash.slice(1) || 'home';
    const c = categories.find(c => route === `category/${c.id}`);
    const item = attractions.find(item => route === `attraction/${encodeURIComponent(item.id)}`);
    if (item && /^#(?:category\/|search$|favorites$)/.test(renderedRoute)) detailOrigin = renderedRoute;
    let title = 'ユニバきっず';
    if (c) { main.innerHTML = category(c); title = c.name; }
    else if (item) { main.innerHTML = detail(item); title = item.childName; }
    else if (route.startsWith('attraction/')) { main.innerHTML = missingDetail(); title = 'ページが みつからないよ'; }
    else if (route === 'preferences') { main.innerHTML = preferencesPage(); title = 'じぶんに ぴったり'; }
    else if (route === 'credits') { main.innerHTML = creditsPage(); title = 'がぞうの クレジット'; }
    else if (route === 'favorites') { main.innerHTML = favoritesPage(); title = 'ぼくの おきにいり'; }
    else if (route === 'parents') { main.innerHTML = parentsPage(); title = 'おうちの ひとへ'; }
    else if (route === 'search') { main.innerHTML = searchPage(); title = 'ことばで さがす'; }
    else { main.innerHTML = home(); }
    document.title = title === 'ユニバきっず' ? title : `${title} | ユニバきっず`;
    const previousRoute = renderedRoute;
    renderedRoute = location.hash || '#home';
    if (focus) {
      main.focus({preventScroll:true});
      const saved = previousRoute.startsWith('#attraction/') && scrollPositions.has(renderedRoute) ? scrollPositions.get(renderedRoute) : 0;
      window.scrollTo(0, saved);
    }
  }
  // errorはバブルしないためキャプチャする。再読込せずCSSの代替表示を使う。
  main.addEventListener('error', event => {
    if (event.target instanceof HTMLImageElement) {
      event.target.hidden = true;
      event.target.parentElement.querySelector('.image-fallback').removeAttribute('aria-hidden');
      event.target.parentElement.classList.add('image-failed');
    }
  }, true);
  main.addEventListener('submit', event => {
    if(event.target.id==='category-filter'){
      event.preventDefault();const form=event.target;const state={};
      for(const group of ['tags','characters','areas','ticket'])state[group]=[...form.querySelectorAll(`[data-filter="${group}"]:checked`)].map(input=>input.value);
      state.maxDuration=form.querySelector('#filter-duration')?.value||'';
      categoryFilters[form.dataset.category]=state;render(false);main.focus();return;
    }
    if (event.target.id === 'preferences-form') {
      event.preventDefault();
      const form = event.target;
      const selected = name => [...form.querySelectorAll(`input[name="${name}"]:checked`)].map(input => input.value);
      const next = preferenceApi.validate({ likes: selected('likes'), dislikes: selected('dislikes'), intensity: selected('intensity')[0], dislikeAction: selected('dislikeAction')[0] });
      if (!next) { notify('このみを もういちど えらんでね。'); return; }
      preferences = next;
      preferenceMessage = preferenceApi.save(storage, preferences) ? 'このみを ほぞんしたよ！' : 'このみを ほぞんできないよ。この ページを ひらいている あいだだけ おぼえるよ。';
      main.innerHTML = preferencesPage();
      notify(preferenceMessage);
      return;
    }
    if (event.target.id === 'settings-form') {
      event.preventDefault();
      const form = event.target;
      const raw = {};
      for (const key of ['age', 'height', 'visitDate', 'maxPrice']) raw[key] = form.querySelector('#' + key).value;
      for (const key of ['accompanied', 'hideHeightMismatch', 'includeUnknownOperations','includePaidEvents','includeUndatedEvents']) raw[key] = form.querySelector('#' + key).checked;
      raw.guardianStatus=form.querySelector('#guardianStatus').value||null;
      const result = settingsApi.validate(raw);
      // number入力の不完全な文字列は空文字になることがあるためbadInputも検査する。
      if (result.errors.length || !form.checkValidity()) {
        const message = document.getElementById('settings-message');
        message.textContent = result.errors.join(' ') || '入力値が正しくありません。年齢・身長・日付を確認してください。';
        form.reportValidity();
        return;
      }
      settings = result.value;
      settingMessage = settingsApi.save(storage, settings) ? '設定を保存しました。下の確認欄も更新しました。' : 'このブラウザに保存できません。このページを開いている間だけ設定を使います。';
      main.innerHTML = parentsPage();
      document.getElementById('settings-message').scrollIntoView({ block: 'center' });
      return;
    }
    if (event.target.id !== 'search-form') return;
    event.preventDefault();
    searchQuery = document.getElementById('query').value;
    if (location.hash === '#search') render();
    else location.hash = 'search';
  });
  main.addEventListener('click', event => {
    const clear=event.target.closest('[data-clear-filter]');if(clear){delete categoryFilters[clear.dataset.clearFilter];render(false);main.focus();return;}
    if (event.target.id === 'reset-preferences') {
      preferences = preferenceApi.defaults();
      preferenceMessage = preferenceApi.reset(storage) ? 'このみを リセットしたよ！' : 'この ページでは リセットしたよ。ほぞんした このみは けせなかったよ。';
      main.innerHTML = preferencesPage();
      return;
    }
    const keyword = event.target.closest('[data-keyword]');
    if (keyword) {
      searchQuery = keyword.dataset.keyword;
      if (location.hash === '#search') render(); else location.hash = 'search';
      return;
    }
    const button = event.target.closest('[data-favorite]');
    if (button) {
      const id = button.dataset.favorite;
      const item = attractions.find(item => item.id === id);
      if (!item || !eligible(item)) return;
      const removing = favoriteIds.has(id);
      if (removing) favoriteIds.delete(id); else favoriteIds.add(id);
      const saved = discovery.save(storage, [...favoriteIds]);
      favoriteWarning = saved ? '' : 'ほしを ほぞんできないよ。この ページを ひらいている あいだだけ おぼえているよ。';
      const wasFavorites = location.hash === '#favorites';
      const savedY = window.scrollY;
      const oldButtons = [...main.querySelectorAll('[data-favorite]')];
      const buttonIndex = oldButtons.indexOf(button);
      refreshFavorites();
      if (wasFavorites) {
        const remaining = [...main.querySelectorAll('[data-favorite]')];
        (remaining[Math.min(buttonIndex, remaining.length-1)] || main).focus({preventScroll:true});
        window.scrollTo(0,savedY);
      }
      notify((removing ? 'おきにいりから はずしたよ！' : 'おきにいりに いれたよ！') + (saved ? '' : ' ' + favoriteWarning));
      return;
    }
    if (event.target.id !== 'reset-settings') return;
    settings = settingsApi.defaults();
    settingMessage = settingsApi.reset(storage) ? '設定をリセットしました。' : 'この画面の設定はリセットしましたが、保存データを削除できません。再読み込みすると以前の設定に戻る場合があります。';
    main.innerHTML = parentsPage();
  });
  window.addEventListener('storage', event => {
    if (event.key === preferenceApi.KEY || event.key === null) {
      const latest = preferenceApi.load(storage);
      preferences = latest.value;
      preferenceMessage = latest.warning;
      render(false);
    }
    if (event.key === discovery.KEY || event.key === null) {
      const latest = discovery.load(storage, validIds);
      favoriteIds = new Set(latest.ids);
      favoriteWarning = latest.warning;
      refreshFavorites();
    }
    if (event.key === settingsApi.KEY || event.key === null) {
      const latest = settingsApi.load(storage);
      settings = latest.value;
      settingMessage = latest.warning;
      render(false);
    }
  });
  window.addEventListener('hashchange' , () => render());
  render(false);
})();
