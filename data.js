/* null=未確認。最低身長の制限なしは minimumHeightStatus:"none" で区別する。
 * 数値はcm・分。IDは今後も固定。出典と確認範囲は各施設のsources/verificationに保持。 */
window.UNIVA_DATA = {
  categories: [
    { id: 'rides', name: 'のりもの', hint: 'ドキドキを みつけよう', icon: '🎢', color: 'blue' },
    { id: 'shows', name: 'ショー', hint: 'すてきな ステージへ', icon: '🎪', color: 'pink' },
    { id: 'events', name: 'イベント', hint: 'わくわくが いっぱい', icon: '🎉', color: 'orange' },
    { id: 'food', name: 'たべもの', hint: 'おいしいもの なあに？', icon: '🍔', color: 'green' },
    { id: 'shops', name: 'おみせ', hint: 'たからものを さがそう', icon: '🎁', color: 'purple' },
    { id: 'areas', name: 'エリア', hint: 'どんな せかいが ある？', icon: '🏰', color: 'teal' }
  ],
  searchSuggestions: ["まりお", "みにおん", "きょうりゅう", "さめ", "まほう"],
  attractions: [
  {
    "id": "mario-kart",
    "officialLinks": {
      "introduction": {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/mario-kart-koopas-challenge",
        "status": "verified",
        "checkedAt": "2026-12-12",
        "verificationMethod": "user-provided-official-review",
        "sourceNote": "2026-12-12にChatGPT側で確認した公式紹介URLとしてユーザーから提供。本開発環境での接続確認とは区別。"
      },
      "requirements": {
        "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/mario-kart-koopa-challenge",
        "kind": "safety",
        "status": "verified",
        "checkedAt": "2026-12-12"
      }
    },
    "preferenceProfile": {
      "tags": [
        {
          "id": "speed",
          "basis": "editorial",
          "status": "reference",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
              "title": "公式 身長制限一覧"
            }
          ],
          "checkedAt": "2026-12-12",
          "note": "既存の施設名・提供紹介文を基にした編集上の参考分類。体感や安全性の評価ではありません。"
        },
        {
          "id": "characters",
          "basis": "editorial",
          "status": "reference",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
              "title": "公式 身長制限一覧"
            }
          ],
          "checkedAt": "2026-12-12",
          "note": "既存の施設名・提供紹介文を基にした編集上の参考分類。体感や安全性の評価ではありません。"
        }
      ],
      "features": {
        "darkness": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "sound": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "height": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "speed": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "fear": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "wetness": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        }
      },
      "intensity": {
        "value": null,
        "status": "unverified",
        "basis": "official",
        "sources": [],
        "checkedAt": null
      }
    },
    "reading": "まりおかーと くっぱのちょうせんじょう",
    "searchKeywords": ["まりお", "Mario", "レース", "クッパ"],
    "isSample": false,
    "officialName": "マリオカート ～クッパの挑戦状～",
    "childName": "マリオカート ～クッパの ちょうせんじょう～",
    "searchAliases": [
      "マリオカート ～クッパの挑戦状～"
    ],
    "category": "rides",
    "area": "スーパー・ニンテンドー・ワールド",
    "shortDescription": "マリオたちと いっしょに レースに ちょうせん！",
    "detailedDescription": null,
    "image": {
      "path": "./assets/mario-kart.svg",
      "alt": "施設の特徴をイメージしたオリジナル仮イラスト（実際の外観ではありません）",
      "isPlaceholder": true,
      "kind": "placeholder",
      "photographer": null,
      "creator": "ユニバきっず 開発プロジェクト",
      "photographedAt": null,
      "sourcePageUrl": null,
      "licenseName": null,
      "licenseUrl": null,
      "modifications": { "modified": false, "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。" },
      "verification": { "status": "original-illustration", "checkedAt": null },
      "source": "本プロジェクトで制作したオリジナルSVG",
      "usageTerms": "本サイトの仮画像として制作・使用。公式ロゴ・キャラクター・転載写真は使用していません。"
    },
    "officialUrl": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/mario-kart-koopa-challenge",
    "officialLinkType": "safety",
    "minimumHeightCm": 107,
    "minimumHeightStatus": "restricted",
    "maximumHeightCm": null,
    "unaccompaniedHeightCm": 122,
    "accompanimentConditions": {
      "requiredBelowHeightCm": 122,
      "additionalConditions": null
    },
    "otherConditions": null,
    "ageConditions": null,
    "durationMinutes": null,
    "durationIsApproximate": null,
    "motionFeatures": null,
    "intensity": {
      "darkness": null,
      "sound": null,
      "stimulation": null
    },
    "operatingPeriod": {
      "start": null,
      "end": null,
      "notes": null
    },
    "suspension": {
      "status": "unverified",
      "description": null
    },
    "informationCheckedAt": "2026-12-12",
    "sources": [
      {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
        "title": "公式 身長制限一覧",
        "checkedAt": "2026-12-12",
        "fields": [
          "officialName",
          "area",
          "minimumHeightCm",
          "minimumHeightStatus",
          "unaccompaniedHeightCm"
        ]
      },
      {
        "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/mario-kart-koopa-challenge",
        "title": "公式 利用基準",
        "checkedAt": "2026-12-12",
        "fields": [
          "heightConditions"
        ]
      }
    ],
    "verification": {
      "status": "partial",
      "fields": {
        "officialName": "verified",
        "area": "verified",
        "minimumHeightCm": "verified",
        "minimumHeightStatus": "verified",
        "unaccompaniedHeightCm": "verified",
        "officialUrl": "verified",
        "maximumHeightCm": "unverified",
        "durationMinutes": "unverified",
        "otherConditions": "unverified",
        "motionFeatures": "unverified",
        "ageConditions": "unverified",
        "intensity": "unverified",
        "operatingPeriod": "unverified",
        "suspension": "unverified",
        "detailedDescription": "unverified"
      },
      "method": "user-provided-official-review",
      "note": "ユーザー提供：2026-12-12にChatGPTで公式サイトを確認した情報。本開発環境では再確認していない。紹介文はユーザー提供の編集文。"
    }
  },
  {
    "id": "donkey-kong",
    "officialLinks": {
      "introduction": {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/donkey-kong-country-ride",
        "status": "verified",
        "checkedAt": "2026-12-12",
        "verificationMethod": "user-provided-official-review",
        "sourceNote": "2026-12-12にChatGPT側で確認した公式紹介URLとしてユーザーから提供。本開発環境での接続確認とは区別。"
      },
      "requirements": {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
        "kind": "height",
        "status": "verified",
        "checkedAt": "2026-12-12"
      }
    },
    "preferenceProfile": {
      "tags": [
        {
          "id": "adventure",
          "basis": "editorial",
          "status": "reference",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
              "title": "公式 身長制限一覧"
            }
          ],
          "checkedAt": "2026-12-12",
          "note": "既存の施設名・提供紹介文を基にした編集上の参考分類。体感や安全性の評価ではありません。"
        },
        {
          "id": "characters",
          "basis": "editorial",
          "status": "reference",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
              "title": "公式 身長制限一覧"
            }
          ],
          "checkedAt": "2026-12-12",
          "note": "既存の施設名・提供紹介文を基にした編集上の参考分類。体感や安全性の評価ではありません。"
        }
      ],
      "features": {
        "darkness": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "sound": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "height": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "speed": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "fear": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "wetness": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        }
      },
      "intensity": {
        "value": null,
        "status": "unverified",
        "basis": "official",
        "sources": [],
        "checkedAt": null
      }
    },
    "reading": "どんきーこんぐのくれいじーとろっこ",
    "searchKeywords": ["どんきー", "Donkey Kong", "トロッコ"],
    "isSample": false,
    "officialName": "ドンキーコングのクレイジー・トロッコ",
    "childName": "ドンキーコングの トロッコ",
    "searchAliases": [
      "ドンキーコングのクレイジー・トロッコ"
    ],
    "category": "rides",
    "area": "スーパー・ニンテンドー・ワールド",
    "shortDescription": "トロッコに のって、ドンキーコングの せかいを ぼうけん！",
    "detailedDescription": null,
    "image": {
      "path": "./assets/donkey-kong.svg",
      "alt": "施設の特徴をイメージしたオリジナル仮イラスト（実際の外観ではありません）",
      "isPlaceholder": true,
      "kind": "placeholder",
      "photographer": null,
      "creator": "ユニバきっず 開発プロジェクト",
      "photographedAt": null,
      "sourcePageUrl": null,
      "licenseName": null,
      "licenseUrl": null,
      "modifications": { "modified": false, "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。" },
      "verification": { "status": "original-illustration", "checkedAt": null },
      "source": "本プロジェクトで制作したオリジナルSVG",
      "usageTerms": "本サイトの仮画像として制作・使用。公式ロゴ・キャラクター・転載写真は使用していません。"
    },
    "officialUrl": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
    "officialLinkType": "height",
    "minimumHeightCm": 107,
    "minimumHeightStatus": "restricted",
    "maximumHeightCm": null,
    "unaccompaniedHeightCm": 122,
    "accompanimentConditions": {
      "requiredBelowHeightCm": 122,
      "additionalConditions": null
    },
    "otherConditions": null,
    "ageConditions": null,
    "durationMinutes": null,
    "durationIsApproximate": null,
    "motionFeatures": null,
    "intensity": {
      "darkness": null,
      "sound": null,
      "stimulation": null
    },
    "operatingPeriod": {
      "start": null,
      "end": null,
      "notes": null
    },
    "suspension": {
      "status": "unverified",
      "description": null
    },
    "informationCheckedAt": "2026-12-12",
    "sources": [
      {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
        "title": "公式 身長制限一覧",
        "checkedAt": "2026-12-12",
        "fields": [
          "officialName",
          "area",
          "minimumHeightCm",
          "minimumHeightStatus",
          "unaccompaniedHeightCm"
        ]
      }
    ],
    "verification": {
      "status": "partial",
      "fields": {
        "officialName": "verified",
        "area": "verified",
        "minimumHeightCm": "verified",
        "minimumHeightStatus": "verified",
        "unaccompaniedHeightCm": "verified",
        "officialUrl": "verified",
        "maximumHeightCm": "unverified",
        "durationMinutes": "unverified",
        "otherConditions": "unverified",
        "motionFeatures": "unverified",
        "ageConditions": "unverified",
        "intensity": "unverified",
        "operatingPeriod": "unverified",
        "suspension": "unverified",
        "detailedDescription": "unverified"
      },
      "method": "user-provided-official-review",
      "note": "ユーザー提供：2026-12-12にChatGPTで公式サイトを確認した情報。本開発環境では再確認していない。紹介文はユーザー提供の編集文。"
    }
  },
  {
    "id": "yoshi",
    "officialLinks": {
      "introduction": {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/yoshis-adventure",
        "status": "verified",
        "checkedAt": "2026-12-12",
        "verificationMethod": "user-provided-official-review",
        "sourceNote": "2026-12-12にChatGPT側で確認した公式紹介URLとしてユーザーから提供。本開発環境での接続確認とは区別。"
      },
      "requirements": {
        "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/yoshis-adventure",
        "kind": "safety",
        "status": "verified",
        "checkedAt": "2026-12-12"
      }
    },
    "preferenceProfile": {
      "tags": [
        {
          "id": "adventure",
          "basis": "editorial",
          "status": "reference",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
              "title": "公式 身長制限一覧"
            }
          ],
          "checkedAt": "2026-12-12",
          "note": "既存の施設名・提供紹介文を基にした編集上の参考分類。体感や安全性の評価ではありません。"
        },
        {
          "id": "characters",
          "basis": "editorial",
          "status": "reference",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
              "title": "公式 身長制限一覧"
            }
          ],
          "checkedAt": "2026-12-12",
          "note": "既存の施設名・提供紹介文を基にした編集上の参考分類。体感や安全性の評価ではありません。"
        },
        {
          "id": "relaxed",
          "basis": "editorial",
          "status": "reference",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
              "title": "公式 身長制限一覧"
            }
          ],
          "checkedAt": "2026-12-12",
          "note": "既存の施設名・提供紹介文を基にした編集上の参考分類。体感や安全性の評価ではありません。"
        }
      ],
      "features": {
        "darkness": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "sound": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "height": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "speed": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "fear": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "wetness": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        }
      },
      "intensity": {
        "value": null,
        "status": "unverified",
        "basis": "official",
        "sources": [],
        "checkedAt": null
      }
    },
    "reading": "よっしーあどべんちゃー",
    "searchKeywords": ["よっしー", "Yoshi", "まりお"],
    "isSample": false,
    "officialName": "ヨッシー・アドベンチャー",
    "childName": "ヨッシー・アドベンチャー",
    "searchAliases": [
      "ヨッシー・アドベンチャー"
    ],
    "category": "rides",
    "area": "スーパー・ニンテンドー・ワールド",
    "shortDescription": "ヨッシーに のって、マリオの せかいを たんけんしよう！ ゆっくり すすむ のりものだよ。",
    "detailedDescription": null,
    "image": {
      "path": "./assets/yoshi.svg",
      "alt": "施設の特徴をイメージしたオリジナル仮イラスト（実際の外観ではありません）",
      "isPlaceholder": true,
      "kind": "placeholder",
      "photographer": null,
      "creator": "ユニバきっず 開発プロジェクト",
      "photographedAt": null,
      "sourcePageUrl": null,
      "licenseName": null,
      "licenseUrl": null,
      "modifications": { "modified": false, "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。" },
      "verification": { "status": "original-illustration", "checkedAt": null },
      "source": "本プロジェクトで制作したオリジナルSVG",
      "usageTerms": "本サイトの仮画像として制作・使用。公式ロゴ・キャラクター・転載写真は使用していません。"
    },
    "officialUrl": "https://www.usj.co.jp/web/ja/jp/attractions/yoshis-adventure",
    "officialLinkType": "introduction",
    "minimumHeightCm": 92,
    "minimumHeightStatus": "restricted",
    "maximumHeightCm": null,
    "unaccompaniedHeightCm": 122,
    "accompanimentConditions": {
      "requiredBelowHeightCm": 122,
      "additionalConditions": null
    },
    "otherConditions": null,
    "ageConditions": null,
    "durationMinutes": 5,
    "durationIsApproximate": true,
    "motionFeatures": null,
    "intensity": {
      "darkness": null,
      "sound": null,
      "stimulation": null
    },
    "operatingPeriod": {
      "start": null,
      "end": null,
      "notes": null
    },
    "suspension": {
      "status": "unverified",
      "description": null
    },
    "informationCheckedAt": "2026-12-12",
    "sources": [
      {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
        "title": "公式 身長制限一覧",
        "checkedAt": "2026-12-12",
        "fields": [
          "officialName",
          "area",
          "minimumHeightCm",
          "minimumHeightStatus",
          "unaccompaniedHeightCm"
        ]
      },
      {
        "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/yoshis-adventure",
        "title": "公式 利用基準",
        "checkedAt": "2026-12-12",
        "fields": [
          "heightConditions"
        ]
      },
      {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/yoshis-adventure",
        "title": "公式 アトラクション紹介",
        "checkedAt": "2026-12-12",
        "fields": [
          "durationMinutes"
        ]
      }
    ],
    "verification": {
      "status": "partial",
      "fields": {
        "officialName": "verified",
        "area": "verified",
        "minimumHeightCm": "verified",
        "minimumHeightStatus": "verified",
        "unaccompaniedHeightCm": "verified",
        "officialUrl": "verified",
        "maximumHeightCm": "unverified",
        "durationMinutes": "verified",
        "otherConditions": "unverified",
        "motionFeatures": "unverified",
        "ageConditions": "unverified",
        "intensity": "unverified",
        "operatingPeriod": "unverified",
        "suspension": "unverified",
        "detailedDescription": "unverified"
      },
      "method": "user-provided-official-review",
      "note": "ユーザー提供：2026-12-12にChatGPTで公式サイトを確認した情報。本開発環境では再確認していない。紹介文はユーザー提供の編集文。"
    }
  },
  {
    "id": "minion-ride",
    "officialLinks": {
      "introduction": {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/despicable-me-minion-mayhem/index.html",
        "status": "verified",
        "checkedAt": "2026-12-12",
        "verificationMethod": "user-provided-official-review",
        "sourceNote": "2026-12-12にChatGPT側で確認した公式紹介URLとしてユーザーから提供。本開発環境での接続確認とは区別。"
      },
      "requirements": {
        "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/despicable-me-minion-mayhem",
        "kind": "safety",
        "status": "verified",
        "checkedAt": "2026-12-12"
      }
    },
    "preferenceProfile": {
      "tags": [
        {
          "id": "characters",
          "basis": "editorial",
          "status": "reference",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
              "title": "公式 身長制限一覧"
            }
          ],
          "checkedAt": "2026-12-12",
          "note": "既存の施設名・提供紹介文を基にした編集上の参考分類。体感や安全性の評価ではありません。"
        },
        {
          "id": "funny",
          "basis": "editorial",
          "status": "reference",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
              "title": "公式 身長制限一覧"
            }
          ],
          "checkedAt": "2026-12-12",
          "note": "既存の施設名・提供紹介文を基にした編集上の参考分類。体感や安全性の評価ではありません。"
        }
      ],
      "features": {
        "darkness": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "sound": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "height": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "speed": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "fear": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "wetness": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        }
      },
      "intensity": {
        "value": null,
        "status": "unverified",
        "basis": "official",
        "sources": [],
        "checkedAt": null
      }
    },
    "reading": "みにおんはちゃめちゃらいど",
    "searchKeywords": ["みにおん", "Minion"],
    "isSample": false,
    "officialName": "ミニオン・ハチャメチャ・ライド",
    "childName": "ミニオンの ハチャメチャ・ライド",
    "searchAliases": [
      "ミニオン・ハチャメチャ・ライド"
    ],
    "category": "rides",
    "area": "ミニオン・パーク",
    "shortDescription": "ミニオンたちの ハチャメチャな せかいへ！",
    "detailedDescription": null,
    "image": {
      "path": "./assets/minion-ride.svg",
      "alt": "施設の特徴をイメージしたオリジナル仮イラスト（実際の外観ではありません）",
      "isPlaceholder": true,
      "kind": "placeholder",
      "photographer": null,
      "creator": "ユニバきっず 開発プロジェクト",
      "photographedAt": null,
      "sourcePageUrl": null,
      "licenseName": null,
      "licenseUrl": null,
      "modifications": { "modified": false, "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。" },
      "verification": { "status": "original-illustration", "checkedAt": null },
      "source": "本プロジェクトで制作したオリジナルSVG",
      "usageTerms": "本サイトの仮画像として制作・使用。公式ロゴ・キャラクター・転載写真は使用していません。"
    },
    "officialUrl": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/despicable-me-minion-mayhem",
    "officialLinkType": "safety",
    "minimumHeightCm": 102,
    "minimumHeightStatus": "restricted",
    "maximumHeightCm": null,
    "unaccompaniedHeightCm": 122,
    "accompanimentConditions": {
      "requiredBelowHeightCm": 122,
      "additionalConditions": null
    },
    "otherConditions": null,
    "ageConditions": null,
    "durationMinutes": null,
    "durationIsApproximate": null,
    "motionFeatures": null,
    "intensity": {
      "darkness": null,
      "sound": null,
      "stimulation": null
    },
    "operatingPeriod": {
      "start": null,
      "end": null,
      "notes": null
    },
    "suspension": {
      "status": "unverified",
      "description": null
    },
    "informationCheckedAt": "2026-12-12",
    "sources": [
      {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
        "title": "公式 身長制限一覧",
        "checkedAt": "2026-12-12",
        "fields": [
          "officialName",
          "area",
          "minimumHeightCm",
          "minimumHeightStatus",
          "unaccompaniedHeightCm"
        ]
      },
      {
        "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/despicable-me-minion-mayhem",
        "title": "公式 利用基準",
        "checkedAt": "2026-12-12",
        "fields": [
          "heightConditions"
        ]
      }
    ],
    "verification": {
      "status": "partial",
      "fields": {
        "officialName": "verified",
        "area": "verified",
        "minimumHeightCm": "verified",
        "minimumHeightStatus": "verified",
        "unaccompaniedHeightCm": "verified",
        "officialUrl": "verified",
        "maximumHeightCm": "unverified",
        "durationMinutes": "unverified",
        "otherConditions": "unverified",
        "motionFeatures": "unverified",
        "ageConditions": "unverified",
        "intensity": "unverified",
        "operatingPeriod": "unverified",
        "suspension": "unverified",
        "detailedDescription": "unverified"
      },
      "method": "user-provided-official-review",
      "note": "ユーザー提供：2026-12-12にChatGPTで公式サイトを確認した情報。本開発環境では再確認していない。紹介文はユーザー提供の編集文。"
    }
  },
  {
    "id": "minion-ice",
    "officialLinks": {
      "introduction": {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/freeze-ray-sliders/",
        "status": "verified",
        "checkedAt": "2026-12-12",
        "verificationMethod": "user-provided-official-review",
        "sourceNote": "2026-12-12にChatGPT側で確認した公式紹介URLとしてユーザーから提供。本開発環境での接続確認とは区別。"
      },
      "requirements": {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
        "kind": "height",
        "status": "verified",
        "checkedAt": "2026-12-12"
      }
    },
    "preferenceProfile": {
      "tags": [
        {
          "id": "characters",
          "basis": "editorial",
          "status": "reference",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
              "title": "公式 身長制限一覧"
            }
          ],
          "checkedAt": "2026-12-12",
          "note": "既存の施設名・提供紹介文を基にした編集上の参考分類。体感や安全性の評価ではありません。"
        },
        {
          "id": "funny",
          "basis": "editorial",
          "status": "reference",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
              "title": "公式 身長制限一覧"
            }
          ],
          "checkedAt": "2026-12-12",
          "note": "既存の施設名・提供紹介文を基にした編集上の参考分類。体感や安全性の評価ではありません。"
        }
      ],
      "features": {
        "darkness": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "sound": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "height": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "speed": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "fear": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "wetness": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        }
      },
      "intensity": {
        "value": null,
        "status": "unverified",
        "basis": "official",
        "sources": [],
        "checkedAt": null
      }
    },
    "reading": "みにおんはちゃめちゃあいす",
    "searchKeywords": ["みにおん", "Minion", "アイス"],
    "isSample": false,
    "officialName": "ミニオン・ハチャメチャ・アイス",
    "childName": "ミニオンの ハチャメチャ・アイス",
    "searchAliases": [
      "ミニオン・ハチャメチャ・アイス"
    ],
    "category": "rides",
    "area": "ミニオン・パーク",
    "shortDescription": "ミニオンたちと たのしい のりものに のろう！",
    "detailedDescription": null,
    "image": {
      "path": "./assets/minion-ice.svg",
      "alt": "施設の特徴をイメージしたオリジナル仮イラスト（実際の外観ではありません）",
      "isPlaceholder": true,
      "kind": "placeholder",
      "photographer": null,
      "creator": "ユニバきっず 開発プロジェクト",
      "photographedAt": null,
      "sourcePageUrl": null,
      "licenseName": null,
      "licenseUrl": null,
      "modifications": { "modified": false, "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。" },
      "verification": { "status": "original-illustration", "checkedAt": null },
      "source": "本プロジェクトで制作したオリジナルSVG",
      "usageTerms": "本サイトの仮画像として制作・使用。公式ロゴ・キャラクター・転載写真は使用していません。"
    },
    "officialUrl": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
    "officialLinkType": "height",
    "minimumHeightCm": 92,
    "minimumHeightStatus": "restricted",
    "maximumHeightCm": null,
    "unaccompaniedHeightCm": 122,
    "accompanimentConditions": {
      "requiredBelowHeightCm": 122,
      "additionalConditions": null
    },
    "otherConditions": null,
    "ageConditions": null,
    "durationMinutes": null,
    "durationIsApproximate": null,
    "motionFeatures": null,
    "intensity": {
      "darkness": null,
      "sound": null,
      "stimulation": null
    },
    "operatingPeriod": {
      "start": null,
      "end": null,
      "notes": null
    },
    "suspension": {
      "status": "unverified",
      "description": null
    },
    "informationCheckedAt": "2026-12-12",
    "sources": [
      {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
        "title": "公式 身長制限一覧",
        "checkedAt": "2026-12-12",
        "fields": [
          "officialName",
          "area",
          "minimumHeightCm",
          "minimumHeightStatus",
          "unaccompaniedHeightCm"
        ]
      }
    ],
    "verification": {
      "status": "partial",
      "fields": {
        "officialName": "verified",
        "area": "verified",
        "minimumHeightCm": "verified",
        "minimumHeightStatus": "verified",
        "unaccompaniedHeightCm": "verified",
        "officialUrl": "verified",
        "maximumHeightCm": "unverified",
        "durationMinutes": "unverified",
        "otherConditions": "unverified",
        "motionFeatures": "unverified",
        "ageConditions": "unverified",
        "intensity": "unverified",
        "operatingPeriod": "unverified",
        "suspension": "unverified",
        "detailedDescription": "unverified"
      },
      "method": "user-provided-official-review",
      "note": "ユーザー提供：2026-12-12にChatGPTで公式サイトを確認した情報。本開発環境では再確認していない。紹介文はユーザー提供の編集文。"
    }
  },
  {
    "id": "hippogriff",
    "officialLinks": {
      "introduction": {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/flight-of-the-hippogriff",
        "status": "verified",
        "checkedAt": "2026-12-12",
        "verificationMethod": "user-provided-official-review",
        "sourceNote": "2026-12-12にChatGPT側で確認した公式紹介URLとしてユーザーから提供。本開発環境での接続確認とは区別。"
      },
      "requirements": {
        "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/flight-of-the-hippogriff",
        "kind": "safety",
        "status": "verified",
        "checkedAt": "2026-12-12"
      }
    },
    "preferenceProfile": {
      "tags": [
        {
          "id": "magic",
          "basis": "editorial",
          "status": "reference",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
              "title": "公式 身長制限一覧"
            }
          ],
          "checkedAt": "2026-12-12",
          "note": "既存の施設名・提供紹介文を基にした編集上の参考分類。体感や安全性の評価ではありません。"
        }
      ],
      "features": {
        "darkness": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "sound": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "height": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "speed": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "fear": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "wetness": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        }
      },
      "intensity": {
        "value": null,
        "status": "unverified",
        "basis": "official",
        "sources": [],
        "checkedAt": null
      }
    },
    "reading": "ふらいとおぶざひっぽぐりふ",
    "searchKeywords": ["まほう", "ハリーポッター", "コースター"],
    "isSample": false,
    "officialName": "フライト・オブ・ザ・ヒッポグリフ",
    "childName": "ヒッポグリフの コースター",
    "searchAliases": [
      "フライト・オブ・ザ・ヒッポグリフ"
    ],
    "category": "rides",
    "area": "ウィザーディング・ワールド・オブ・ハリー・ポッター",
    "shortDescription": "まほうの せかいで ジェットコースターに のろう！",
    "detailedDescription": null,
    "image": {
      "path": "./assets/hippogriff.svg",
      "alt": "施設の特徴をイメージしたオリジナル仮イラスト（実際の外観ではありません）",
      "isPlaceholder": true,
      "kind": "placeholder",
      "photographer": null,
      "creator": "ユニバきっず 開発プロジェクト",
      "photographedAt": null,
      "sourcePageUrl": null,
      "licenseName": null,
      "licenseUrl": null,
      "modifications": { "modified": false, "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。" },
      "verification": { "status": "original-illustration", "checkedAt": null },
      "source": "本プロジェクトで制作したオリジナルSVG",
      "usageTerms": "本サイトの仮画像として制作・使用。公式ロゴ・キャラクター・転載写真は使用していません。"
    },
    "officialUrl": "https://www.usj.co.jp/web/ja/jp/attractions/flight-of-the-hippogriff",
    "officialLinkType": "introduction",
    "minimumHeightCm": 92,
    "minimumHeightStatus": "restricted",
    "maximumHeightCm": 195,
    "unaccompaniedHeightCm": 122,
    "accompanimentConditions": {
      "requiredBelowHeightCm": 122,
      "additionalConditions": null
    },
    "otherConditions": null,
    "ageConditions": null,
    "durationMinutes": 2,
    "durationIsApproximate": true,
    "motionFeaturesChild": ["きゅうに はやくなる", "かたむく", "のぼる", "おちる"],
    "motionFeatures": [
      "急な加速",
      "傾き",
      "上昇",
      "落下"
    ],
    "intensity": {
      "darkness": null,
      "sound": null,
      "stimulation": null
    },
    "operatingPeriod": {
      "start": null,
      "end": null,
      "notes": null
    },
    "suspension": {
      "status": "unverified",
      "description": null
    },
    "informationCheckedAt": "2026-12-12",
    "sources": [
      {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
        "title": "公式 身長制限一覧",
        "checkedAt": "2026-12-12",
        "fields": [
          "officialName",
          "area",
          "minimumHeightCm",
          "minimumHeightStatus",
          "unaccompaniedHeightCm",
          "maximumHeightCm"
        ]
      },
      {
        "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/flight-of-the-hippogriff",
        "title": "公式 利用基準",
        "checkedAt": "2026-12-12",
        "fields": [
          "heightConditions"
        ]
      },
      {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/flight-of-the-hippogriff",
        "title": "公式 アトラクション紹介",
        "checkedAt": "2026-12-12",
        "fields": [
          "durationMinutes",
          "motionFeatures"
        ]
      }
    ],
    "verification": {
      "status": "partial",
      "fields": {
        "officialName": "verified",
        "area": "verified",
        "minimumHeightCm": "verified",
        "minimumHeightStatus": "verified",
        "unaccompaniedHeightCm": "verified",
        "officialUrl": "verified",
        "maximumHeightCm": "verified",
        "durationMinutes": "verified",
        "otherConditions": "unverified",
        "motionFeatures": "verified",
        "ageConditions": "unverified",
        "intensity": "unverified",
        "operatingPeriod": "unverified",
        "suspension": "unverified",
        "detailedDescription": "unverified"
      },
      "method": "user-provided-official-review",
      "note": "ユーザー提供：2026-12-12にChatGPTで公式サイトを確認した情報。本開発環境では再確認していない。紹介文はユーザー提供の編集文。"
    }
  },
  {
    "id": "jurassic-park",
    "officialLinks": {
      "introduction": {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/jurassic-park-the-ride",
        "status": "verified",
        "checkedAt": "2026-12-12",
        "verificationMethod": "user-provided-official-review",
        "sourceNote": "2026-12-12にChatGPT側で確認した公式紹介URLとしてユーザーから提供。本開発環境での接続確認とは区別。"
      },
      "requirements": {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
        "kind": "height",
        "status": "verified",
        "checkedAt": "2026-12-12"
      }
    },
    "preferenceProfile": {
      "tags": [
        {
          "id": "adventure",
          "basis": "editorial",
          "status": "reference",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
              "title": "公式 身長制限一覧"
            }
          ],
          "checkedAt": "2026-12-12",
          "note": "既存の施設名・提供紹介文を基にした編集上の参考分類。体感や安全性の評価ではありません。"
        },
        {
          "id": "dinosaurs",
          "basis": "editorial",
          "status": "reference",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
              "title": "公式 身長制限一覧"
            }
          ],
          "checkedAt": "2026-12-12",
          "note": "既存の施設名・提供紹介文を基にした編集上の参考分類。体感や安全性の評価ではありません。"
        }
      ],
      "features": {
        "darkness": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "sound": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "height": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "speed": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "fear": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "wetness": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        }
      },
      "intensity": {
        "value": null,
        "status": "unverified",
        "basis": "official",
        "sources": [],
        "checkedAt": null
      }
    },
    "reading": "じゅらしっくぱーくざらいど",
    "searchKeywords": ["きょうりゅう", "恐竜", "Jurassic"],
    "isSample": false,
    "officialName": "ジュラシック・パーク・ザ・ライド",
    "childName": "ジュラシック・パークの ライド",
    "searchAliases": [
      "ジュラシック・パーク・ザ・ライド"
    ],
    "category": "rides",
    "area": "ジュラシック・パーク",
    "shortDescription": "きょうりゅうたちの せかいを ぼうけんしよう！",
    "detailedDescription": null,
    "image": {
      "path": "./assets/jurassic-park.svg",
      "alt": "施設の特徴をイメージしたオリジナル仮イラスト（実際の外観ではありません）",
      "isPlaceholder": true,
      "kind": "placeholder",
      "photographer": null,
      "creator": "ユニバきっず 開発プロジェクト",
      "photographedAt": null,
      "sourcePageUrl": null,
      "licenseName": null,
      "licenseUrl": null,
      "modifications": { "modified": false, "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。" },
      "verification": { "status": "original-illustration", "checkedAt": null },
      "source": "本プロジェクトで制作したオリジナルSVG",
      "usageTerms": "本サイトの仮画像として制作・使用。公式ロゴ・キャラクター・転載写真は使用していません。"
    },
    "officialUrl": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
    "officialLinkType": "height",
    "minimumHeightCm": 107,
    "minimumHeightStatus": "restricted",
    "maximumHeightCm": null,
    "unaccompaniedHeightCm": 122,
    "accompanimentConditions": {
      "requiredBelowHeightCm": 122,
      "additionalConditions": null
    },
    "otherConditions": null,
    "ageConditions": null,
    "durationMinutes": null,
    "durationIsApproximate": null,
    "motionFeatures": null,
    "intensity": {
      "darkness": null,
      "sound": null,
      "stimulation": null
    },
    "operatingPeriod": {
      "start": null,
      "end": null,
      "notes": null
    },
    "suspension": {
      "status": "unverified",
      "description": null
    },
    "informationCheckedAt": "2026-12-12",
    "sources": [
      {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
        "title": "公式 身長制限一覧",
        "checkedAt": "2026-12-12",
        "fields": [
          "officialName",
          "area",
          "minimumHeightCm",
          "minimumHeightStatus",
          "unaccompaniedHeightCm"
        ]
      }
    ],
    "verification": {
      "status": "partial",
      "fields": {
        "officialName": "verified",
        "area": "verified",
        "minimumHeightCm": "verified",
        "minimumHeightStatus": "verified",
        "unaccompaniedHeightCm": "verified",
        "officialUrl": "verified",
        "maximumHeightCm": "unverified",
        "durationMinutes": "unverified",
        "otherConditions": "unverified",
        "motionFeatures": "unverified",
        "ageConditions": "unverified",
        "intensity": "unverified",
        "operatingPeriod": "unverified",
        "suspension": "unverified",
        "detailedDescription": "unverified"
      },
      "method": "user-provided-official-review",
      "note": "ユーザー提供：2026-12-12にChatGPTで公式サイトを確認した情報。本開発環境では再確認していない。紹介文はユーザー提供の編集文。"
    }
  },
  {
    "id": "jaws",
    "officialLinks": {
      "introduction": {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/jaws/",
        "status": "verified",
        "checkedAt": "2026-12-12",
        "verificationMethod": "user-provided-official-review",
        "sourceNote": "2026-12-12にChatGPT側で確認した公式紹介URLとしてユーザーから提供。本開発環境での接続確認とは区別。"
      },
      "requirements": {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
        "kind": "height",
        "status": "verified",
        "checkedAt": "2026-12-12"
      }
    },
    "preferenceProfile": {
      "tags": [
        {
          "id": "adventure",
          "basis": "editorial",
          "status": "reference",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
              "title": "公式 身長制限一覧"
            }
          ],
          "checkedAt": "2026-12-12",
          "note": "既存の施設名・提供紹介文を基にした編集上の参考分類。体感や安全性の評価ではありません。"
        }
      ],
      "features": {
        "darkness": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "sound": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "height": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "speed": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "fear": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        },
        "wetness": {
          "value": null,
          "status": "unverified",
          "basis": "official",
          "sources": [],
          "checkedAt": null
        }
      },
      "intensity": {
        "value": null,
        "status": "unverified",
        "basis": "official",
        "sources": [],
        "checkedAt": null
      }
    },
    "reading": "じょーず",
    "searchKeywords": ["さめ", "サメ", "JAWS", "ふね"],
    "isSample": false,
    "officialName": "ジョーズ",
    "childName": "ジョーズ",
    "searchAliases": [
      "ジョーズ"
    ],
    "category": "rides",
    "area": "アミティ・ビレッジ",
    "shortDescription": "ふねに のって、おおきな サメの いる うみへ！",
    "detailedDescription": null,
    "image": {
      "path": "./assets/jaws.svg",
      "alt": "施設の特徴をイメージしたオリジナル仮イラスト（実際の外観ではありません）",
      "isPlaceholder": true,
      "kind": "placeholder",
      "photographer": null,
      "creator": "ユニバきっず 開発プロジェクト",
      "photographedAt": null,
      "sourcePageUrl": null,
      "licenseName": null,
      "licenseUrl": null,
      "modifications": { "modified": false, "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。" },
      "verification": { "status": "original-illustration", "checkedAt": null },
      "source": "本プロジェクトで制作したオリジナルSVG",
      "usageTerms": "本サイトの仮画像として制作・使用。公式ロゴ・キャラクター・転載写真は使用していません。"
    },
    "officialUrl": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
    "officialLinkType": "height",
    "minimumHeightCm": null,
    "minimumHeightStatus": "none",
    "maximumHeightCm": null,
    "unaccompaniedHeightCm": 122,
    "accompanimentConditions": {
      "requiredBelowHeightCm": 122,
      "additionalConditions": null
    },
    "otherConditions": "一人で座り、安定した姿勢を保てること",
    "otherConditionsChild": "ひとりで すわって、からだを しっかり ささえられること",
    "ageConditions": null,
    "durationMinutes": null,
    "durationIsApproximate": null,
    "motionFeatures": null,
    "intensity": {
      "darkness": null,
      "sound": null,
      "stimulation": null
    },
    "operatingPeriod": {
      "start": null,
      "end": null,
      "notes": null
    },
    "suspension": {
      "status": "unverified",
      "description": null
    },
    "informationCheckedAt": "2026-12-12",
    "sources": [
      {
        "url": "https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction",
        "title": "公式 身長制限一覧",
        "checkedAt": "2026-12-12",
        "fields": [
          "officialName",
          "area",
          "minimumHeightCm",
          "minimumHeightStatus",
          "unaccompaniedHeightCm",
          "otherConditions"
        ]
      }
    ],
    "verification": {
      "status": "partial",
      "fields": {
        "officialName": "verified",
        "area": "verified",
        "minimumHeightCm": "verified",
        "minimumHeightStatus": "verified",
        "unaccompaniedHeightCm": "verified",
        "officialUrl": "verified",
        "maximumHeightCm": "unverified",
        "durationMinutes": "unverified",
        "otherConditions": "verified",
        "motionFeatures": "unverified",
        "ageConditions": "unverified",
        "intensity": "unverified",
        "operatingPeriod": "unverified",
        "suspension": "unverified",
        "detailedDescription": "unverified"
      },
      "method": "user-provided-official-review",
      "note": "ユーザー提供：2026-12-12にChatGPTで公式サイトを確認した情報。本開発環境では再確認していない。紹介文はユーザー提供の編集文。"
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
