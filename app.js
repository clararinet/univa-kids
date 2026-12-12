(() => {
  'use strict';
  const { categories, samples, attractions } = window.UNIVA_DATA;
  const settingsApi = window.UNIVA_SETTINGS;
  const storage = () => window.localStorage;
  const discovery = window.UNIVA_DISCOVERY;
  const validIds = attractions.map(item => item.id);
  const favoriteLoaded = discovery.load(storage, validIds);
  let favoriteIds = new Set(favoriteLoaded.ids);
  let favoriteWarning = favoriteLoaded.warning;
  let searchQuery = '';
  let toastTimer;
  const preferenceApi = window.UNIVA_PREFERENCES;
  const preferenceLoaded = preferenceApi.load(storage);
  let preferences = preferenceLoaded.value;
  let preferenceMessage = preferenceLoaded.warning;
  const eligible = item => settingsApi.evaluate(item, settings).visible && preferenceApi.evaluate(item, preferences).visible;
  const loaded = settingsApi.load(storage);
  let settings = loaded.value;
  let settingMessage = loaded.warning;
  const assessments = () => attractions.map(item => {
    const physical = settingsApi.evaluate(item, settings);
    const taste = preferenceApi.evaluate(item, preferences);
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
    return `<div class="ride-image${item.image.kind !== 'placeholder' ? ' photo-image' : ''}">
      <span class="image-fallback" aria-hidden="true" role="img" aria-label="がぞうは じゅんびちゅう">✦<small>がぞうは じゅんびちゅう</small></span>
      <img src="${escapeHtml(item.image.path)}" alt="${escapeHtml(item.image.alt)}" width="640" height="360">
      <span class="image-label">${imageLabel(item.image)}</span>
    </div>`;
  }
  // 表示中の画像そのものの出典のみを表示。未取得の候補は含めない。
  function imageCredit(item) {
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
    const shown = assessments().filter(row => row.result.visible);
    return `<div class="inner credits-page">${back()}<h1>がぞうの クレジット</h1><p>いま ひょうじしている がぞうの じょうほうだよ。</p>
      <p class="notice">がぞうは イメージ イラストです。ほんとうの しせつの しゃしんでは ありません。</p>
      ${shown.length ? shown.map(({item}) => `<article class="credit-entry"><h2>${childTitle(item.childName)}</h2>${imageView(item)}${imageCredit(item)}</article>`).join('') : '<p class="empty-state">いまの せっていでは ひょうじする がぞうは ないよ。</p>'}
    </div>`;
  }
  function childTitle(name) {
    return name.split(' ').map(part => `<span class="name-part">${escapeHtml(part)}</span>`).join(' ');
  }
  function ridesList() {
    const shown = assessments().filter(row => row.result.visible);

    return `<div class="inner">${back()}
      <section class="list-header blue"><span class="icon" aria-hidden="true">🎢</span><p class="eyebrow">たんけんして みよう</p><h1>のりもの</h1><p>きになる ものを もっと みよう！</p></section>
      <aside class="notice"><strong>どんな のりものが あるかな？</strong><p>がぞうは イメージです。ほんとうの しゃしんでは ありません。</p></aside>
      <p class="filter-note">${settings.height === null ? 'しんちょうの しぼりこみは みせっていです。' : 'おうちの ひとの せっていで ひょうじしています。'} のれるかどうかは おうちの ひとと かくにんしてね。</p>
      ${shown.length === 0 ? '<section class="empty-state"><h2>いまの せっていでは みつからなかったよ</h2><p>おうちの ひとと せっていを かくにんしてね。</p><a class="back" href="#parents">おうちの ひとへ →</a></section>' : ''}
      ${cards(shown.map(row => row.item))}</div>`;
  }
  function star(item) {
    const selected = favoriteIds.has(item.id);
    return `<button type="button" class="favorite-star" data-favorite="${escapeHtml(item.id)}" aria-pressed="${selected}" aria-label="${escapeHtml(item.childName)}を おきにいり${selected ? 'から はずす' : 'に いれる'}">${selected ? '★' : '☆'}</button>`;
  }
  function cards(items) {
    items = preferenceApi.rank(items, preferences);
    return `<div class="ride-grid">${items.map(item => `<article class="ride-card">
      <a class="card-link" href="#attraction/${encodeURIComponent(item.id)}">${imageView(item)}
      <div class="ride-card-body"><span class="sample-tag">のりもの</span><h2>${childTitle(item.childName)}</h2><p>${escapeHtml(item.shortDescription)}</p>${preferenceInfo(item)}<span class="more-button">もっと みる <span aria-hidden="true">→</span></span></div></a>${star(item)}</article>`).join('')}</div>`;
  }
  function searchForm() {
    return `<form id="search-form" class="search"><label class="sr-only" for="query">しらべたい ことば</label><span aria-hidden="true">⌕</span><input id="query" type="search" value="${escapeHtml(searchQuery)}" placeholder="しらべたい ことばを いれてね" autocomplete="off"><button type="submit">さがす <span aria-hidden="true">→</span></button></form>`;
  }
  function suggestions() {
    return `<div class="suggestions" aria-label="おすすめの ことば">${window.UNIVA_DATA.searchSuggestions.map(word => `<button type="button" data-keyword="${escapeHtml(word)}">${escapeHtml(word)}</button>`).join('')}</div>`;
  }
  function filterNote() {
    return `<p class="filter-note">${settings.height === null ? 'しんちょうの しぼりこみは みせっていです。' : 'おうちの ひとの せっていで ひょうじしています。'} のれるかどうかは おうちの ひとと かくにんしてね。</p>`;
  }
  function searchPage() {
    const found = discovery.search(attractions, searchQuery).filter(item => eligible(item));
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
    const labels = {sound:'🔊 おおきな おと',darkness:'🌑 くらい ところ',strobe:'⚡ ピカピカ ひかる',water:'💦 みずの とくしゅこうか',heat:'🔥 あつい かぜ',cold:'❄️ つめたい かぜ',drop:'🎢 きゅうに おちる',acceleration:'💨 きゅうに はやくなる',rotation:'🌀 ぐるぐる まわる','sudden-stop':'✋ きゅうに とまる',fog:'☁️ けむりや きり',slow:'🐢 ゆっくり うごく','gentle-slopes':'🌿 ゆるやかな のぼり おり',curves:'↪️ カーブが ある','screen-motion':'🎞️ えいぞうに あわせて うごく',tilt:'↗️ かたむく',ascent:'⬆️ のぼる'};
    const known = [...(item.characteristics || []), ...(item.specialEffects || [])].filter(f=>f.status==='verified' && f.basis==='official' && f.value===true && f.checkedAt && f.sources?.length);
    return `<section class="feature-section"><h2>のりものの とくちょう</h2>${known.length ? '<ul class="feature-chips">'+known.map(f=>`<li>${escapeHtml(labels[f.id] || f.id)}</li>`).join('')+'</ul>' : '<p>まだ わからないよ。</p>'}${known.some(f=>f.id==='water')?'<p>みずの とくしゅこうかが あるよ。かならず ぬれるとは かぎらないよ。</p>':''}<p>かいていない とくちょうは、まだ わからないよ。</p></section>`;
  }
  function sourceInfo(item) {
    return `<section class="facility-sources"><h2>保護者向け：正式名称と出典</h2><p>${escapeHtml(item.officialName)}</p><ul>${item.sources.map(source=>`<li><a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.title)}</a>（${escapeHtml(source.checkedAt)}）</li>`).join('')}</ul><p>ユーザー提供の確認情報です。身長条件だけで利用可能とは断定できず、来園日の営業も保証しません。</p></section>`;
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
    const linkLabels = {
      introduction: 'こうしき のりものの しょうかい',
      safety: 'こうしき りようの きまり',
      height: 'こうしき しんちょうの きまり'
    };
    const accompaniment = item.accompanimentConditions;
    return `<div class="inner">${back()}<article class="ride-detail">
      ${imageView(item)}<div class="detail-star">${star(item)}</div><div class="ride-card-body">
        <p class="ride-area">${escapeHtml(item.area)}</p>
        <h1>${childTitle(item.childName)}</h1><p class="official-name">せいしきな なまえ：${escapeHtml(item.officialName)}</p><p>${escapeHtml(item.shortDescription)}</p>
        ${preferenceInfo(item)}${featureInfo(item)}<dl class="ride-facts">
          <div><dt>しんちょう</dt><dd>${heightText(item)}${item.maximumHeightCm !== null ? `<br>${item.maximumHeightCm}cm いか` : ''}</dd></div>
          <div><dt>つきそい</dt><dd>${accompaniment?.requiredBelowHeightCm != null ? `${accompaniment.requiredBelowHeightCm}cmより ちいさい ひとは、${item.minimumHeightStatus === 'restricted' && item.minimumHeightCm >= item.unaccompaniedHeightCm ? 'つきそいの ひとが いても のれないよ。' : 'つきそいの ひとと いっしょに のってね。'}` : 'まだ かくにんできていないよ'}${item.unaccompaniedHeightCm !== null ? `<br>${item.unaccompaniedHeightCm}cm いじょうは、しんちょうの きまりでは ひとりで のれるよ。` : ''}</dd></div>
          ${item.otherConditions ? `<div><dt>そのほかの じょうけん</dt><dd>${escapeHtml(item.otherConditionsChild || item.otherConditions)}</dd></div>` : ''}
          ${item.durationMinutes !== null ? `<div><dt>かかる じかん</dt><dd>${item.durationIsApproximate ? 'やく ' : ''}${item.durationMinutes}ふん</dd></div>` : ''}
          ${item.motionFeatures ? `<div><dt>うごきの とくちょう</dt><dd>${(item.motionFeaturesChild || item.motionFeatures).map(escapeHtml).join('・')}</dd></div>` : ''}
        </dl>
        <aside class="notice"><strong>おうちの ひとと かくにんしてね</strong><p>しんちょうだけで のれるとは かぎりません。<br>ほかの りようじょうけんも こうしきサイトで かくにんしてね。</p></aside>
        <div class="official-actions"><a class="official-link" href="${escapeHtml((item.officialLinks.introduction?.url || 'https://www.usj.co.jp/web/ja/jp/'))}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">📷</span> ${item.officialLinks.introduction ? 'こうしきサイトで もっと みる' : 'USJの こうしきサイトで さがす'}<small>しゃしんや のりものの ようすを みてみよう！</small><small>${item.officialLinks.introduction ? linkLabels.introduction : 'こべつの しょうかいページは みかくにんです'}・あたらしい タブで ひらく ↗</small></a>
        <a class="requirements-link" href="${escapeHtml((item.officialLinks.requirements?.url || 'https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction'))}" target="_blank" rel="noopener noreferrer">りようじょうけんを かくにんする<small>おうちの ひとと いっしょに</small><small>${linkLabels[(item.officialLinks.requirements?.kind || 'height')]}・あたらしい タブで ひらく ↗</small></a></div>
        <p class="checked-date">じょうほうを かくにんした ひ：${escapeHtml(item.informationCheckedAt)}（こうしきサイトの かくにんじょうほう）</p>
        ${sourceInfo(item)}${imageCredit(item)}<p><a class="back" href="#credits">がぞうの クレジットいちらん →</a></p>
        <a class="more-button" href="#category/rides">← のりものの いちらんへ</a>
      </div></article></div>`;
  }
  function preferenceInfo(item) {
    const result = preferenceApi.evaluate(item, preferences);
    const matched = result.matched.map(tag => preferenceApi.likes.find(([id]) => id === tag.id)?.[1]).filter(Boolean);
    return `<div class="preference-info">${matched.length ? `<p class="match-reason">${matched.map(escapeHtml).join('・')}が すきな きみに！<small>さんこうの ぶんるいだよ</small></p>` : ''}
      ${result.warnings.map(text => `<p class="preference-warning">${escapeHtml(text)}</p>`).join('')}
      ${result.unknown.length ? '<p class="feature-unknown">くらさ・おと・こわさなどは、まだ わからないよ。にがてなものが ないとは かぎらないよ。</p>' : ''}</div>`;
  }
  function preferencesPage() {
    const choices = (name, options, selected) => options.map(([id,label]) => `<label class="preference-choice"><input type="checkbox" name="${name}" value="${id}"${selected.includes(id) ? ' checked' : ''}>${label}</label>`).join('');
    return `<div class="inner">${back()}<section class="preferences-panel"><h1>じぶんに ぴったりの のりものを さがす</h1>
      <p>すきなことを えらんでね。いくつでも いいよ！</p><p id="preference-message" role="status">${escapeHtml(preferenceMessage)}</p>
      <form id="preferences-form"><fieldset><legend>🌟 すきなこと</legend><div class="preference-choices">${choices('likes',preferenceApi.likes,preferences.likes)}</div></fieldset>
      <fieldset><legend>💭 にがてなこと</legend><div class="preference-choices">${choices('dislikes',preferenceApi.dislikes,preferences.dislikes)}</div></fieldset>
      <fieldset><legend>にがてな とくちょうが わかっている とき</legend>${[['warn','ちゅういを つけて みる'],['hide','ひょうじしない']].map(([id,label])=>`<label class="preference-choice"><input type="radio" name="dislikeAction" value="${id}"${preferences.dislikeAction===id?' checked':''}>${label}</label>`).join('')}</fieldset>
      <fieldset><legend>💛 どのくらい ドキドキしたい？</legend>${preferenceApi.levels.map(([id,label])=>`<label class="preference-choice"><input type="radio" name="intensity" value="${id}"${preferences.intensity===id?' checked':''}>${label}</label>`).join('')}</fieldset>
      <p class="notice">すきなことの ぶんるいは さんこうだよ。くらさ・おと・たかさ・はやさ・こわさ・みずぬれ・ドキドキの つよさは まだ かくにんちゅう。わからないものは のこして、しらせるよ。あんぜんの やくそくでは ないよ。</p>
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
        <div class="settings-actions"><button type="submit" class="more-button">設定を保存・変更する</button><button type="button" id="reset-settings">設定をリセットする</button></div>
      </form>
      <section class="settings-review"><h2>保存済み設定での表示対象</h2><p>登録施設数：${rows.length} ／ 表示対象施設数：${rows.length - hidden.length} ／ 非表示施設数：${hidden.length}</p>
      <p>${settings.height === null ? '身長は未設定です。身長による絞り込みは行わず、利用可能とは判定しません。' : '登録済みの身長・付き添い条件で候補を選びます。条件を満たしても利用を保証しません。'}</p>
      ${hidden.length ? '<ul>' + hidden.map(({item, result}) => `<li><strong>${escapeHtml(item.officialName)}</strong><ul>${result.reasons.map(reason => `<li>${escapeHtml(reason)}</li>`).join('')}</ul></li>`).join('') + '</ul>' : '<p>非表示の施設はありません。</p>'}
      <div id="hidden-favorites">${hiddenFavorites()}</div><h2>利用条件・営業状況が未確認の施設</h2>
      <ul>${rows.map(({item, result}) => `<li><strong>${escapeHtml(item.officialName)}</strong><p>${result.unknown.map(escapeHtml).join(' ')}</p></li>`).join('')}</ul>
      <p>ユーザー提供の調査日：2026-12-13。提供された公式確認情報を使用しています。年齢条件・付き添い者の追加条件・暗さ・音・刺激・営業状況などは未確認です。最新の利用条件は各詳細の公式リンクで確認してください。</p>
      </section><a class="back" href="#category/rides">のりものの いちらんへ →</a></section></div>`;
  }
  function missingDetail() {
    return `<div class="inner">${back()}<section class="pending"><h1>ページが みつからないよ</h1><p>いちらんから えらんでね。</p><a class="back" href="#category/rides">← のりものの いちらんへ</a></section></div>`;
  }
  function category(c) {
    if (c.id === 'rides') return ridesList();
    return `<div class="inner">${back()}<section class="list-header ${c.color}"><span class="icon" aria-hidden="true">${c.icon}</span><p class="eyebrow">たんけんして みよう</p><h1>${c.name}</h1><p>${c.hint}</p></section><aside class="notice"><strong>おためしの サンプルだよ</strong><p>ここに あるのは、つくりばなしです。<br>ほんとうの USJの しせつでは ありません。</p></aside><div class="sample-grid">${samples.filter(s => s.category === c.id).map(s => `<article class="sample-card"><span class="sample-tag">サンプル・つくりばなし</span><h2>${s.name}</h2><p>${s.description}</p><span class="badge">くわしい ページは じゅんびちゅう</span></article>`).join('')}</div></div>`;
  }
  function pending(title, icon) {
    return `<div class="inner">${back()}<section class="pending"><span class="pending-icon" aria-hidden="true">${icon}</span><h1>${title}</h1><span class="badge">じゅんびちゅう</span><p>もうすこし まっていてね。</p></section></div>`;
  }
  function render(focus = true) {
    const route = location.hash.slice(1) || 'home';
    const c = categories.find(c => route === `category/${c.id}`);
    const item = attractions.find(item => route === `attraction/${encodeURIComponent(item.id)}`);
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
    if (focus) { main.focus(); window.scrollTo(0, 0); }
  }
  // errorはバブルしないためキャプチャする。再読込せずCSSの代替表示を使う。
  main.addEventListener('error', event => {
    if (event.target instanceof HTMLImageElement) {
      event.target.hidden = true;
      event.target.parentElement.querySelector('.image-fallback').removeAttribute('aria-hidden');
    }
  }, true);
  main.addEventListener('submit', event => {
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
      for (const key of ['age', 'height', 'visitDate']) raw[key] = form.querySelector('#' + key).value;
      for (const key of ['accompanied', 'hideHeightMismatch', 'includeUnknownOperations']) raw[key] = form.querySelector('#' + key).checked;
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
      refreshFavorites();
      if (wasFavorites) (main.querySelector('[data-favorite]') || main).focus();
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
