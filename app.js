(() => {
  'use strict';
  const { categories, samples, attractions } = window.UNIVA_DATA;
  const main = document.getElementById('main');
  const illustration = `<svg class="adventure" viewBox="0 0 420 240" fill="none" aria-hidden="true"><path d="M30 190C90 135 280 148 396 199" stroke="#97d2df" stroke-width="2" stroke-dasharray="6 8"/><ellipse cx="234" cy="210" rx="155" ry="17" fill="#c4e6f0"/><path d="M112 200V125h38v75m120 0v-75h38v75" fill="#61b2df"/><path d="m105 125 26-42 26 42m106 0 26-42 26 42" fill="#3079c7"/><path d="M155 200v-94h110v94" fill="#fff7df"/><path d="m147 107 63-59 63 59" fill="#ffbf51"/><path d="M195 200v-36a15 15 0 0 1 30 0v36" fill="#3184bd"/><path d="M205 48V16l35 12-35 12" fill="#f17c7d"/><path d="M127 144h8v16h-8m159-16h8v16h-8M180 119h12v17h-12m36-17h12v17h-12" fill="#fff"/><path d="m61 83 5 12 13 1-10 9 3 13-11-7-12 7 3-13-10-9 14-1m276-47 4 10 12 1-9 7 3 12-10-6-9 6 2-12-9-7 12-1" fill="#ffca55"/><path d="M323 157c-31-26-16-52 7-52s33 26-7 52" fill="#fb9998"/><path d="m323 157 2 24" stroke="#6b9eaf" stroke-width="2"/><path d="M44 164c-18-22-8-41 9-39s23 23-9 39" fill="#ffce64"/><path d="m44 164 9 24" stroke="#6b9eaf" stroke-width="2"/><path d="M74 54h39m-26-9h34m216 101h30" stroke="white" stroke-width="9" stroke-linecap="round"/></svg>`;
  function home() {
    return `<section class="hero"><div class="hero-copy"><p class="eyebrow">きょうは、どんな ワクワクに であう？</p><h1>なにを <span>しらべたい？</span></h1><p>きになる ものを タップして<br>ユニバの せかいを のぞいてみよう！</p><span class="hero-label">✦ ぼうけんの はじまり！</span></div>${illustration}</section>
      <div class="explore"><form id="search-form" class="search"><label class="sr-only" for="query">しらべたい ことば</label><span aria-hidden="true">⌕</span><input id="query" type="search" placeholder="しらべたい ことばを いれてね" autocomplete="off"><button type="submit">さがす <span aria-hidden="true">→</span></button></form>
      <section aria-labelledby="category-title"><div class="section-heading"><h2 id="category-title">どこから たんけんする？</h2><span>6つの いりぐち</span></div><div class="categories">${categories.map(c => `<a class="category ${c.color}" href="#category/${c.id}"><span class="icon" aria-hidden="true">${c.icon}</span><span class="category-name">${c.name}</span><span class="hint">${c.hint}</span><span class="arrow" aria-hidden="true">↗</span></a>`).join('')}</div></section>
      <a class="favorites" href="#favorites"><span class="favorite-icon" aria-hidden="true">☆</span><span><strong>ぼくの おきにいり</strong><small>すきなものを あつめよう！</small></span><span class="badge">じゅんびちゅう</span><span aria-hidden="true">→</span></a><p class="sample-note">🌱 ただいま せいさくちゅう。いっしょに そだてていこう！</p></div>`;
  }
  function back() { return '<a class="back" href="#home">← トップに もどる</a>'; }
  // データ中の文字列をHTMLとして解釈させない。
  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
  }
  function imageView(item) {
    return `<div class="ride-image">
      <span class="image-fallback" aria-hidden="true" role="img" aria-label="がぞうは じゅんびちゅう">✦<small>がぞうは じゅんびちゅう</small></span>
      <img src="${escapeHtml(item.image.path)}" alt="${escapeHtml(item.image.alt)}" width="640" height="360">
      ${item.image.isPlaceholder ? '<span class="image-label">かりの がぞう</span>' : ''}
    </div>`;
  }
  function ridesList() {
    return `<div class="inner">${back()}
      <section class="list-header blue"><span class="icon" aria-hidden="true">🎢</span><p class="eyebrow">たんけんして みよう</p><h1>のりもの</h1><p>きになる ものを もっと みよう！</p></section>
      <aside class="notice"><strong>どんな のりものが あるかな？</strong><p>がぞうは イメージです。ほんとうの しゃしんでは ありません。</p></aside>
      <div class="ride-grid">${attractions.filter(item => item.category === 'rides').map(item => `
        <a class="ride-card" href="#attraction/${encodeURIComponent(item.id)}">
          ${imageView(item)}
          <div class="ride-card-body"><span class="sample-tag">${item.isSample ? 'サンプル・つくりばなし' : 'のりもの'}</span>
            <h2>${escapeHtml(item.childName)}</h2><p>${escapeHtml(item.shortDescription)}</p>
            <span class="more-button">もっと みる <span aria-hidden="true">→</span></span>
          </div>
        </a>`).join('')}</div></div>`;
  }
  function heightText(item) {
    if (item.minimumHeightStatus === 'none') return '最低身長の制限なし';
    if (item.minimumHeightStatus === 'restricted' && item.minimumHeightCm !== null) {
      return `${item.minimumHeightCm}cm いじょう`;
    }
    return '未確認';
  }
  function detail(item) {
    const linkLabels = {
      introduction: '公式 アトラクション紹介',
      safety: '公式 利用基準',
      height: '公式 身長制限一覧'
    };
    const accompaniment = item.accompanimentConditions;
    return `<div class="inner">${back()}<article class="ride-detail">
      ${imageView(item)}<div class="ride-card-body">
        <p class="ride-area">${escapeHtml(item.area)}</p>
        <h1>${escapeHtml(item.officialName)}</h1><p>${escapeHtml(item.shortDescription)}</p>
        <dl class="ride-facts">
          <div><dt>しんちょう</dt><dd>${heightText(item)}${item.maximumHeightCm !== null ? `<br>${item.maximumHeightCm}cm いか` : ''}</dd></div>
          <div><dt>つきそい</dt><dd>${accompaniment?.requiredBelowHeightCm != null ? `${accompaniment.requiredBelowHeightCm}cm みまんは つきそいが ひつようです。` : '未確認'}${item.unaccompaniedHeightCm !== null ? `<br>${item.unaccompaniedHeightCm}cm いじょうは つきそい不要の 身長基準です。` : ''}</dd></div>
          ${item.otherConditions ? `<div><dt>そのほかの じょうけん</dt><dd>${escapeHtml(item.otherConditions)}</dd></div>` : ''}
          ${item.durationMinutes !== null ? `<div><dt>かかる じかん</dt><dd>${item.durationIsApproximate ? 'やく ' : ''}${item.durationMinutes}ふん</dd></div>` : ''}
          ${item.motionFeatures ? `<div><dt>うごきの とくちょう</dt><dd>${item.motionFeatures.map(escapeHtml).join('・')}</dd></div>` : ''}
        </dl>
        <aside class="notice"><strong>おうちの ひとと かくにんしてね</strong><p>しんちょうだけで のれるとは かぎりません。<br>ほかの りようじょうけんも こうしきサイトで かくにんしてね。</p></aside>
        <a class="official-link" href="${escapeHtml(item.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(linkLabels[item.officialLinkType])} ↗<small>あたらしい タブで ひらく</small></a>
        <p class="checked-date">情報確認日：${escapeHtml(item.informationCheckedAt)}（提供された公式確認情報）</p>
        <a class="more-button" href="#category/rides">← のりものの いちらんへ</a>
      </div></article></div>`;
  }
  function missingDetail() {
    return `<div class="inner">${back()}<section class="pending"><h1>ページが みつからないよ</h1><p>いちらんから えらんでね。</p><a class="back" href="#category/rides">← のりものの いちらんへ</a></section></div>`;
  }
  function category(c) {
    if (c.id === 'rides') return ridesList();
    return `<div class="inner">${back()}<section class="list-header ${c.color}"><span class="icon" aria-hidden="true">${c.icon}</span><p class="eyebrow">たんけんして みよう</p><h1>${c.name}</h1><p>${c.hint}</p></section><aside class="notice"><strong>おためしの サンプルだよ</strong><p>ここに あるのは、つくりばなしです。<br>ほんとうの USJの しせつでは ありません。</p></aside><div class="sample-grid">${samples.filter(s => s.category === c.id).map(s => `<article class="sample-card"><span class="sample-tag">サンプル・つくりばなし</span><h2>${s.name}</h2><p>${s.description}</p><span class="badge">くわしい ページは じゅんびちゅう</span></article>`).join('')}</div></div>`;
  }
  function pending(title, icon, parents) {
    return `<div class="inner">${back()}<section class="pending"><span class="pending-icon" aria-hidden="true">${icon}</span><h1>${title}</h1><span class="badge">じゅんびちゅう</span><p>もうすこし まっていてね。</p>${parents ? '<div class="parent-info"><h2>保護者の方へ</h2><p>6歳程度のお子さまが楽しく調べるための、非公式ポータルの試作版です。のりもの8施設は、2026年12月12日に公式サイトを確認したものとして提供された情報を掲載しています。他カテゴリーは架空のサンプルです。身長条件だけで利用可能とは断定できません。訪問日の営業を保証するものではありません。最新の営業状況とすべての利用条件を公式サイトで確認してください。</p><p>設定・絞り込み・保存機能は未実装です。今後の個人設定は端末内に保存する設計とし、個人情報や旅行情報を公開リポジトリに保存しません。掲載情報は本開発環境では再確認していません。暗さ・音・刺激の強さ、営業状況・休止期間などは未確認です。</p></div>' : ''}</section></div>`;
  }
  function render(focus = true) {
    const route = location.hash.slice(1) || 'home';
    const c = categories.find(c => route === `category/${c.id}`);
    const item = attractions.find(item => route === `attraction/${encodeURIComponent(item.id)}`);
    let title = 'ユニバきっず';
    if (c) { main.innerHTML = category(c); title = c.name; }
    else if (item) { main.innerHTML = detail(item); title = item.childName; }
    else if (route.startsWith('attraction/')) { main.innerHTML = missingDetail(); title = 'ページが みつからないよ'; }
    else if (route === 'favorites') { main.innerHTML = pending('ぼくの おきにいり', '☆'); title = 'ぼくの おきにいり'; }
    else if (route === 'parents') { main.innerHTML = pending('おうちの ひとへ', '☺', true); title = 'おうちの ひとへ'; }
    else if (route === 'search') { main.innerHTML = pending('ことばで さがす', '⌕'); title = 'ことばで さがす'; }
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
    if (event.target.id !== 'search-form') return;
    event.preventDefault();
    // 検索語はURLやストレージに残さない。検索機能は次期実装。
    location.hash = 'search';
  });
  window.addEventListener('hashchange', () => render());
  render(false);
})();
