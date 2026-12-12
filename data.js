/* 掲載データ。現時点は架空の動作確認用サンプルのみ。
 * 実在施設の登録時は isSample:false にし、公式資料で確認した値だけを設定する。
 * null = 未確認。0、条件なし、利用可能という意味ではない。
 * verification.fields に項目ごとの確認状況を記録する。
 */
const unverifiedRideFields = () => ({
  officialName: null,
  area: null,
  detailedDescription: null,
  officialUrl: null,
  minimumHeightCm: null,
  unaccompaniedHeightCm: null,
  accompanimentConditions: null,
  ageConditions: null,
  intensity: { darkness: null, sound: null, stimulation: null },
  operatingPeriod: { start: null, end: null, notes: null },
  suspension: { status: 'unverified', description: null },
  informationCheckedAt: null,
  sources: [],
  verification: {
    status: 'unverified',
    fields: {},
    note: '公式サイトへ接続できないため、実在施設の情報は未確認。'
  }
});
window.UNIVA_DATA = {
  categories: [
    { id: 'rides', name: 'のりもの', hint: 'ドキドキを みつけよう', icon: '🎢', color: 'blue' },
    { id: 'shows', name: 'ショー', hint: 'すてきな ステージへ', icon: '🎪', color: 'pink' },
    { id: 'events', name: 'イベント', hint: 'わくわくが いっぱい', icon: '🎉', color: 'orange' },
    { id: 'food', name: 'たべもの', hint: 'おいしいもの なあに？', icon: '🍔', color: 'green' },
    { id: 'shops', name: 'おみせ', hint: 'たからものを さがそう', icon: '🎁', color: 'purple' },
    { id: 'areas', name: 'エリア', hint: 'どんな せかいが ある？', icon: '🏰', color: 'teal' }
  ],
  // 画像パス・代替文・出典・利用条件は画像と一緒に差し替える。
  attractions: [
    {
      ...unverifiedRideFields(),
      id: 'sample-cloud-coaster',
      isSample: true,
      childName: 'くもの コースター',
      searchAliases: ['くものこーすたー', 'クモノコースター'],
      category: 'rides',
      shortDescription: 'くもの うえを はしったら、どんな きもち？',
      image: {
        path: './assets/cloud-coaster.svg',
        alt: 'くもと レールを えがいた かりの イラスト',
        isPlaceholder: true,
        source: 'このプロジェクトで制作したSVG',
        usageTerms: '本サイトの仮画像として制作・使用。公式画像・転載写真ではありません。'
      }
    },
    {
      ...unverifiedRideFields(),
      id: 'sample-star-boat',
      isSample: true,
      childName: 'ほしの ボート',
      searchAliases: ['ほしのぼーと', 'ホシノボート'],
      category: 'rides',
      shortDescription: 'ほしの うみを すすむなら、なにを みつけたい？',
      image: {
        path: './assets/star-boat.svg',
        alt: 'ほしと なみを えがいた かりの イラスト',
        isPlaceholder: true,
        source: 'このプロジェクトで制作したSVG',
        usageTerms: '本サイトの仮画像として制作・使用。公式画像・転載写真ではありません。'
      }
    }
  ],
  samples: [
    { category: 'shows', name: 'ほしぞら ステージ', description: 'ほしたちが おどる、ふしぎな ステージ。' },
    { category: 'events', name: 'にじいろ まつり', description: 'いろんな いろを みつけて みよう。' },
    { category: 'food', name: 'わくわく バーガー', description: 'どんな あじか、そうぞうして みよう。' },
    { category: 'shops', name: 'たからものの おみせ', description: 'きみなら なにを えらぶ？' },
    { category: 'areas', name: 'ゆめの ひろば', description: 'ぼうけんの はじまりを そうぞうしよう。' }
  ]
};
