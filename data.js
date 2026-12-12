/* 公式情報はユーザー提供の調査情報。参考タグ・未確認情報を分離する。 */
window.UNIVA_DATA = {
  "categories": [
    {
      "id": "rides",
      "name": "のりもの",
      "hint": "ドキドキを みつけよう",
      "icon": "🎢",
      "color": "blue"
    },
    {
      "id": "shows",
      "name": "ショー",
      "hint": "すてきな ステージへ",
      "icon": "🎪",
      "color": "pink"
    },
    {
      "id": "events",
      "name": "イベント",
      "hint": "わくわくが いっぱい",
      "icon": "🎉",
      "color": "orange"
    },
    {
      "id": "food",
      "name": "たべもの",
      "hint": "おいしいもの なあに？",
      "icon": "🍔",
      "color": "green"
    },
    {
      "id": "shops",
      "name": "おみせ",
      "hint": "たからものを さがそう",
      "icon": "🎁",
      "color": "purple"
    },
    {
      "id": "areas",
      "name": "エリア",
      "hint": "どんな せかいが ある？",
      "icon": "🏰",
      "color": "teal"
    }
  ],
  "searchSuggestions": [
    "まりお",
    "みにおん",
    "きょうりゅう",
    "さめ",
    "まほう"
  ],
  "attractions": [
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
            "id": "characters",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          },
          {
            "id": "adventure",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          }
        ],
        "features": {
          "darkness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "sound": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "height": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "speed": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "fear": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "wetness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          }
        },
        "intensity": {
          "value": null,
          "basis": "official",
          "status": "unverified",
          "sources": [],
          "checkedAt": null
        }
      },
      "reading": "まりおかーと くっぱのちょうせんじょう",
      "searchKeywords": [
        "まりお",
        "Mario",
        "レース",
        "クッパ"
      ],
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
        "modifications": {
          "modified": false,
          "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。"
        },
        "verification": {
          "status": "original-illustration",
          "checkedAt": null
        },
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
        "additionalConditions": "精神的・身体的に健康な中学生以上で、対象施設の利用基準を満たす者",
        "definitionSource": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
        "checkedAt": "2026-12-13"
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
        "notes": null,
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      },
      "suspension": {
        "status": "unverified",
        "description": null
      },
      "informationCheckedAt": "2026-12-13",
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
        },
        {
          "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
          "title": "公式身長制限一覧（ユーザー提供調査日）",
          "fields": [
            "minimumHeightCm",
            "minimumHeightStatus",
            "maximumHeightCm",
            "maximumHeightStatus",
            "unaccompaniedHeightCm",
            "area",
            "accompanimentConditions"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        }
      ],
      "verification": {
        "status": "partial",
        "method": "user-provided-official-review",
        "note": "ユーザー提供調査日2026-12-13。環境の日付2026-12-12より後の提供情報であり、本環境での実地確認日ではありません。",
        "fields": {
          "officialName": "verified",
          "area": "verified",
          "minimumHeightCm": "verified",
          "minimumHeightStatus": "verified",
          "unaccompaniedHeightCm": "verified",
          "officialUrl": "verified",
          "maximumHeightCm": "verified",
          "durationMinutes": "unverified",
          "otherConditions": "unverified",
          "motionFeatures": "unverified",
          "ageConditions": "unverified",
          "intensity": "unverified",
          "operatingPeriod": "unverified",
          "suspension": "unverified",
          "detailedDescription": "unverified",
          "maximumHeightStatus": "verified",
          "accompanimentConditions": "verified",
          "operations": "unverified",
          "preferenceProfile": "reference"
        }
      },
      "maximumHeightStatus": "none",
      "characteristics": [],
      "specialEffects": [],
      "operations": {
        "type": "unverified",
        "status": "unverified",
        "checkedAt": null,
        "sources": []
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
            "id": "characters",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          },
          {
            "id": "adventure",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          },
          {
            "id": "speed",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          }
        ],
        "features": {
          "darkness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "sound": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "height": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "speed": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "fear": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "wetness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          }
        },
        "intensity": {
          "value": null,
          "basis": "official",
          "status": "unverified",
          "sources": [],
          "checkedAt": null
        }
      },
      "reading": "どんきーこんぐのくれいじーとろっこ",
      "searchKeywords": [
        "どんきー",
        "Donkey Kong",
        "トロッコ"
      ],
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
        "modifications": {
          "modified": false,
          "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。"
        },
        "verification": {
          "status": "original-illustration",
          "checkedAt": null
        },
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
        "additionalConditions": "精神的・身体的に健康な中学生以上で、対象施設の利用基準を満たす者",
        "definitionSource": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
        "checkedAt": "2026-12-13"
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
        "notes": null,
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      },
      "suspension": {
        "status": "unverified",
        "description": null
      },
      "informationCheckedAt": "2026-12-13",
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
          "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
          "title": "公式身長制限一覧（ユーザー提供調査日）",
          "fields": [
            "minimumHeightCm",
            "minimumHeightStatus",
            "maximumHeightCm",
            "maximumHeightStatus",
            "unaccompaniedHeightCm",
            "area",
            "accompanimentConditions"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        }
      ],
      "verification": {
        "status": "partial",
        "method": "user-provided-official-review",
        "note": "ユーザー提供調査日2026-12-13。環境の日付2026-12-12より後の提供情報であり、本環境での実地確認日ではありません。",
        "fields": {
          "officialName": "verified",
          "area": "verified",
          "minimumHeightCm": "verified",
          "minimumHeightStatus": "verified",
          "unaccompaniedHeightCm": "verified",
          "officialUrl": "verified",
          "maximumHeightCm": "verified",
          "durationMinutes": "unverified",
          "otherConditions": "unverified",
          "motionFeatures": "unverified",
          "ageConditions": "unverified",
          "intensity": "unverified",
          "operatingPeriod": "unverified",
          "suspension": "unverified",
          "detailedDescription": "unverified",
          "maximumHeightStatus": "verified",
          "accompanimentConditions": "verified",
          "operations": "unverified",
          "preferenceProfile": "reference"
        }
      },
      "maximumHeightStatus": "none",
      "characteristics": [],
      "specialEffects": [],
      "operations": {
        "type": "unverified",
        "status": "unverified",
        "checkedAt": null,
        "sources": []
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
            "id": "characters",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          },
          {
            "id": "relaxed",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          }
        ],
        "features": {
          "darkness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "sound": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "height": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "speed": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "fear": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "wetness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          }
        },
        "intensity": {
          "value": null,
          "basis": "official",
          "status": "unverified",
          "sources": [],
          "checkedAt": null
        }
      },
      "reading": "よっしーあどべんちゃー",
      "searchKeywords": [
        "よっしー",
        "Yoshi",
        "まりお"
      ],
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
        "modifications": {
          "modified": false,
          "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。"
        },
        "verification": {
          "status": "original-illustration",
          "checkedAt": null
        },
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
        "additionalConditions": "精神的・身体的に健康な中学生以上で、対象施設の利用基準を満たす者",
        "definitionSource": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
        "checkedAt": "2026-12-13"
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
        "notes": null,
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      },
      "suspension": {
        "status": "unverified",
        "description": null
      },
      "informationCheckedAt": "2026-12-13",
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
        },
        {
          "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
          "title": "公式身長制限一覧（ユーザー提供調査日）",
          "fields": [
            "minimumHeightCm",
            "minimumHeightStatus",
            "maximumHeightCm",
            "maximumHeightStatus",
            "unaccompaniedHeightCm",
            "area",
            "accompanimentConditions"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        },
        {
          "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/yoshis-adventure",
          "title": "公式 利用基準・紹介（ユーザー提供調査情報）",
          "fields": [
            "durationMinutes",
            "characteristics",
            "specialEffects"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        }
      ],
      "verification": {
        "status": "partial",
        "method": "user-provided-official-review",
        "note": "ユーザー提供調査日2026-12-13。環境の日付2026-12-12より後の提供情報であり、本環境での実地確認日ではありません。",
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
          "motionFeatures": "unverified",
          "ageConditions": "unverified",
          "intensity": "unverified",
          "operatingPeriod": "unverified",
          "suspension": "unverified",
          "detailedDescription": "unverified",
          "maximumHeightStatus": "verified",
          "accompanimentConditions": "verified",
          "operations": "unverified",
          "preferenceProfile": "reference"
        }
      },
      "maximumHeightStatus": "none",
      "characteristics": [
        {
          "id": "slow",
          "value": true,
          "status": "verified",
          "basis": "official",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/yoshis-adventure",
              "title": "公式 利用基準・紹介（ユーザー提供調査情報）",
              "fields": [
                "durationMinutes",
                "characteristics",
                "specialEffects"
              ],
              "checkedAt": "2026-12-13",
              "method": "user-provided-official-review"
            }
          ],
          "checkedAt": "2026-12-13"
        },
        {
          "id": "gentle-slopes",
          "value": true,
          "status": "verified",
          "basis": "official",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/yoshis-adventure",
              "title": "公式 利用基準・紹介（ユーザー提供調査情報）",
              "fields": [
                "durationMinutes",
                "characteristics",
                "specialEffects"
              ],
              "checkedAt": "2026-12-13",
              "method": "user-provided-official-review"
            }
          ],
          "checkedAt": "2026-12-13"
        },
        {
          "id": "curves",
          "value": true,
          "status": "verified",
          "basis": "official",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/yoshis-adventure",
              "title": "公式 利用基準・紹介（ユーザー提供調査情報）",
              "fields": [
                "durationMinutes",
                "characteristics",
                "specialEffects"
              ],
              "checkedAt": "2026-12-13",
              "method": "user-provided-official-review"
            }
          ],
          "checkedAt": "2026-12-13"
        }
      ],
      "specialEffects": [],
      "operations": {
        "type": "unverified",
        "status": "unverified",
        "checkedAt": null,
        "sources": []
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
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          },
          {
            "id": "funny",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          }
        ],
        "features": {
          "darkness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "sound": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "height": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "speed": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "fear": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "wetness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          }
        },
        "intensity": {
          "value": null,
          "basis": "official",
          "status": "unverified",
          "sources": [],
          "checkedAt": null
        }
      },
      "reading": "みにおんはちゃめちゃらいど",
      "searchKeywords": [
        "みにおん",
        "Minion"
      ],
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
        "modifications": {
          "modified": false,
          "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。"
        },
        "verification": {
          "status": "original-illustration",
          "checkedAt": null
        },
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
        "additionalConditions": "精神的・身体的に健康な中学生以上で、対象施設の利用基準を満たす者",
        "definitionSource": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
        "checkedAt": "2026-12-13"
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
        "notes": null,
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      },
      "suspension": {
        "status": "unverified",
        "description": null
      },
      "informationCheckedAt": "2026-12-13",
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
        },
        {
          "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
          "title": "公式身長制限一覧（ユーザー提供調査日）",
          "fields": [
            "minimumHeightCm",
            "minimumHeightStatus",
            "maximumHeightCm",
            "maximumHeightStatus",
            "unaccompaniedHeightCm",
            "area",
            "accompanimentConditions"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        }
      ],
      "verification": {
        "status": "partial",
        "method": "user-provided-official-review",
        "note": "ユーザー提供調査日2026-12-13。環境の日付2026-12-12より後の提供情報であり、本環境での実地確認日ではありません。",
        "fields": {
          "officialName": "verified",
          "area": "verified",
          "minimumHeightCm": "verified",
          "minimumHeightStatus": "verified",
          "unaccompaniedHeightCm": "verified",
          "officialUrl": "verified",
          "maximumHeightCm": "verified",
          "durationMinutes": "unverified",
          "otherConditions": "unverified",
          "motionFeatures": "unverified",
          "ageConditions": "unverified",
          "intensity": "unverified",
          "operatingPeriod": "unverified",
          "suspension": "unverified",
          "detailedDescription": "unverified",
          "maximumHeightStatus": "verified",
          "accompanimentConditions": "verified",
          "operations": "unverified",
          "preferenceProfile": "reference"
        }
      },
      "maximumHeightStatus": "none",
      "characteristics": [],
      "specialEffects": [],
      "operations": {
        "type": "unverified",
        "status": "unverified",
        "checkedAt": null,
        "sources": []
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
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          },
          {
            "id": "funny",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          }
        ],
        "features": {
          "darkness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "sound": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "height": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "speed": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "fear": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "wetness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          }
        },
        "intensity": {
          "value": null,
          "basis": "official",
          "status": "unverified",
          "sources": [],
          "checkedAt": null
        }
      },
      "reading": "みにおんはちゃめちゃあいす",
      "searchKeywords": [
        "みにおん",
        "Minion",
        "アイス"
      ],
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
        "modifications": {
          "modified": false,
          "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。"
        },
        "verification": {
          "status": "original-illustration",
          "checkedAt": null
        },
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
        "additionalConditions": "精神的・身体的に健康な中学生以上で、対象施設の利用基準を満たす者",
        "definitionSource": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
        "checkedAt": "2026-12-13"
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
        "notes": null,
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      },
      "suspension": {
        "status": "unverified",
        "description": null
      },
      "informationCheckedAt": "2026-12-13",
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
          "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
          "title": "公式身長制限一覧（ユーザー提供調査日）",
          "fields": [
            "minimumHeightCm",
            "minimumHeightStatus",
            "maximumHeightCm",
            "maximumHeightStatus",
            "unaccompaniedHeightCm",
            "area",
            "accompanimentConditions"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        }
      ],
      "verification": {
        "status": "partial",
        "method": "user-provided-official-review",
        "note": "ユーザー提供調査日2026-12-13。環境の日付2026-12-12より後の提供情報であり、本環境での実地確認日ではありません。",
        "fields": {
          "officialName": "verified",
          "area": "verified",
          "minimumHeightCm": "verified",
          "minimumHeightStatus": "verified",
          "unaccompaniedHeightCm": "verified",
          "officialUrl": "verified",
          "maximumHeightCm": "verified",
          "durationMinutes": "unverified",
          "otherConditions": "unverified",
          "motionFeatures": "unverified",
          "ageConditions": "unverified",
          "intensity": "unverified",
          "operatingPeriod": "unverified",
          "suspension": "unverified",
          "detailedDescription": "unverified",
          "maximumHeightStatus": "verified",
          "accompanimentConditions": "verified",
          "operations": "unverified",
          "preferenceProfile": "reference"
        }
      },
      "maximumHeightStatus": "none",
      "characteristics": [],
      "specialEffects": [],
      "operations": {
        "type": "unverified",
        "status": "unverified",
        "checkedAt": null,
        "sources": []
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
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          },
          {
            "id": "adventure",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          },
          {
            "id": "speed",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          }
        ],
        "features": {
          "darkness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "sound": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "height": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "speed": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "fear": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "wetness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          }
        },
        "intensity": {
          "value": null,
          "basis": "official",
          "status": "unverified",
          "sources": [],
          "checkedAt": null
        }
      },
      "reading": "ふらいとおぶざひっぽぐりふ",
      "searchKeywords": [
        "まほう",
        "ハリーポッター",
        "コースター"
      ],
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
        "modifications": {
          "modified": false,
          "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。"
        },
        "verification": {
          "status": "original-illustration",
          "checkedAt": null
        },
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
        "additionalConditions": "精神的・身体的に健康な中学生以上で、対象施設の利用基準を満たす者",
        "definitionSource": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
        "checkedAt": "2026-12-13"
      },
      "otherConditions": null,
      "ageConditions": null,
      "durationMinutes": 2,
      "durationIsApproximate": true,
      "motionFeaturesChild": [
        "きゅうに はやくなる",
        "かたむく",
        "のぼる",
        "おちる"
      ],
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
        "notes": null,
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      },
      "suspension": {
        "status": "unverified",
        "description": null
      },
      "informationCheckedAt": "2026-12-13",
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
        },
        {
          "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
          "title": "公式身長制限一覧（ユーザー提供調査日）",
          "fields": [
            "minimumHeightCm",
            "minimumHeightStatus",
            "maximumHeightCm",
            "maximumHeightStatus",
            "unaccompaniedHeightCm",
            "area",
            "accompanimentConditions"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        }
      ],
      "verification": {
        "status": "partial",
        "method": "user-provided-official-review",
        "note": "ユーザー提供調査日2026-12-13。環境の日付2026-12-12より後の提供情報であり、本環境での実地確認日ではありません。",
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
          "detailedDescription": "unverified",
          "maximumHeightStatus": "verified",
          "accompanimentConditions": "verified",
          "operations": "unverified",
          "preferenceProfile": "reference"
        }
      },
      "maximumHeightStatus": "restricted",
      "characteristics": [
        {
          "id": "acceleration",
          "value": true,
          "basis": "official",
          "status": "verified",
          "checkedAt": "2026-12-12",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/attractions/flight-of-the-hippogriff",
              "title": "公式 アトラクション紹介",
              "checkedAt": "2026-12-12",
              "fields": [
                "durationMinutes",
                "motionFeatures"
              ]
            }
          ]
        },
        {
          "id": "tilt",
          "value": true,
          "basis": "official",
          "status": "verified",
          "checkedAt": "2026-12-12",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/attractions/flight-of-the-hippogriff",
              "title": "公式 アトラクション紹介",
              "checkedAt": "2026-12-12",
              "fields": [
                "durationMinutes",
                "motionFeatures"
              ]
            }
          ]
        },
        {
          "id": "ascent",
          "value": true,
          "basis": "official",
          "status": "verified",
          "checkedAt": "2026-12-12",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/attractions/flight-of-the-hippogriff",
              "title": "公式 アトラクション紹介",
              "checkedAt": "2026-12-12",
              "fields": [
                "durationMinutes",
                "motionFeatures"
              ]
            }
          ]
        },
        {
          "id": "drop",
          "value": true,
          "basis": "official",
          "status": "verified",
          "checkedAt": "2026-12-12",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/attractions/flight-of-the-hippogriff",
              "title": "公式 アトラクション紹介",
              "checkedAt": "2026-12-12",
              "fields": [
                "durationMinutes",
                "motionFeatures"
              ]
            }
          ]
        }
      ],
      "specialEffects": [],
      "operations": {
        "type": "unverified",
        "status": "unverified",
        "checkedAt": null,
        "sources": []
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
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jurassic-park-the-ride",
          "kind": "safety",
          "status": "verified",
          "checkedAt": "2026-12-13"
        }
      },
      "preferenceProfile": {
        "tags": [
          {
            "id": "dinosaurs",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          },
          {
            "id": "adventure",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          }
        ],
        "features": {
          "darkness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "sound": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "height": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "speed": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "fear": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "wetness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          }
        },
        "intensity": {
          "value": null,
          "basis": "official",
          "status": "unverified",
          "sources": [],
          "checkedAt": null
        }
      },
      "reading": "じゅらしっくぱーくざらいど",
      "searchKeywords": [
        "きょうりゅう",
        "恐竜",
        "Jurassic"
      ],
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
        "modifications": {
          "modified": false,
          "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。"
        },
        "verification": {
          "status": "original-illustration",
          "checkedAt": null
        },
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
        "additionalConditions": "精神的・身体的に健康な中学生以上で、対象施設の利用基準を満たす者",
        "definitionSource": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
        "checkedAt": "2026-12-13"
      },
      "otherConditions": null,
      "ageConditions": null,
      "durationMinutes": 7,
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
        "notes": null,
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      },
      "suspension": {
        "status": "unverified",
        "description": null
      },
      "informationCheckedAt": "2026-12-13",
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
          "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
          "title": "公式身長制限一覧（ユーザー提供調査日）",
          "fields": [
            "minimumHeightCm",
            "minimumHeightStatus",
            "maximumHeightCm",
            "maximumHeightStatus",
            "unaccompaniedHeightCm",
            "area",
            "accompanimentConditions"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        },
        {
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jurassic-park-the-ride",
          "title": "公式 利用基準・紹介（ユーザー提供調査情報）",
          "fields": [
            "durationMinutes",
            "characteristics",
            "specialEffects"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        }
      ],
      "verification": {
        "status": "partial",
        "method": "user-provided-official-review",
        "note": "ユーザー提供調査日2026-12-13。環境の日付2026-12-12より後の提供情報であり、本環境での実地確認日ではありません。",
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
          "motionFeatures": "unverified",
          "ageConditions": "unverified",
          "intensity": "unverified",
          "operatingPeriod": "unverified",
          "suspension": "unverified",
          "detailedDescription": "unverified",
          "maximumHeightStatus": "verified",
          "accompanimentConditions": "verified",
          "operations": "unverified",
          "preferenceProfile": "reference"
        }
      },
      "maximumHeightStatus": "none",
      "characteristics": [
        {
          "id": "drop",
          "value": true,
          "status": "verified",
          "basis": "official",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jurassic-park-the-ride",
              "title": "公式 利用基準・紹介（ユーザー提供調査情報）",
              "fields": [
                "durationMinutes",
                "characteristics",
                "specialEffects"
              ],
              "checkedAt": "2026-12-13",
              "method": "user-provided-official-review"
            }
          ],
          "checkedAt": "2026-12-13"
        },
        {
          "id": "sudden-stop",
          "value": true,
          "status": "verified",
          "basis": "official",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jurassic-park-the-ride",
              "title": "公式 利用基準・紹介（ユーザー提供調査情報）",
              "fields": [
                "durationMinutes",
                "characteristics",
                "specialEffects"
              ],
              "checkedAt": "2026-12-13",
              "method": "user-provided-official-review"
            }
          ],
          "checkedAt": "2026-12-13"
        }
      ],
      "specialEffects": [
        {
          "id": "fog",
          "value": true,
          "status": "verified",
          "basis": "official",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jurassic-park-the-ride",
              "title": "公式 利用基準・紹介（ユーザー提供調査情報）",
              "fields": [
                "durationMinutes",
                "characteristics",
                "specialEffects"
              ],
              "checkedAt": "2026-12-13",
              "method": "user-provided-official-review"
            }
          ],
          "checkedAt": "2026-12-13"
        },
        {
          "id": "strobe",
          "value": true,
          "status": "verified",
          "basis": "official",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jurassic-park-the-ride",
              "title": "公式 利用基準・紹介（ユーザー提供調査情報）",
              "fields": [
                "durationMinutes",
                "characteristics",
                "specialEffects"
              ],
              "checkedAt": "2026-12-13",
              "method": "user-provided-official-review"
            }
          ],
          "checkedAt": "2026-12-13"
        },
        {
          "id": "water",
          "value": true,
          "status": "verified",
          "basis": "official",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jurassic-park-the-ride",
              "title": "公式 利用基準・紹介（ユーザー提供調査情報）",
              "fields": [
                "durationMinutes",
                "characteristics",
                "specialEffects"
              ],
              "checkedAt": "2026-12-13",
              "method": "user-provided-official-review"
            }
          ],
          "checkedAt": "2026-12-13"
        }
      ],
      "operations": {
        "type": "unverified",
        "status": "unverified",
        "checkedAt": null,
        "sources": []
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
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          }
        ],
        "features": {
          "darkness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "sound": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "height": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "speed": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "fear": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "wetness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          }
        },
        "intensity": {
          "value": null,
          "basis": "official",
          "status": "unverified",
          "sources": [],
          "checkedAt": null
        }
      },
      "reading": "じょーず",
      "searchKeywords": [
        "さめ",
        "サメ",
        "JAWS",
        "ふね"
      ],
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
        "modifications": {
          "modified": false,
          "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。"
        },
        "verification": {
          "status": "original-illustration",
          "checkedAt": null
        },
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
        "additionalConditions": "精神的・身体的に健康な中学生以上で、対象施設の利用基準を満たす者",
        "definitionSource": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
        "checkedAt": "2026-12-13"
      },
      "otherConditions": "自力で座り、安定した姿勢を保てることなどの条件があります。",
      "otherConditionsChild": "ひとりで すわって、からだを しっかり ささえられること。ほかの きまりも かくにんしてね。",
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
        "notes": null,
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      },
      "suspension": {
        "status": "unverified",
        "description": null
      },
      "informationCheckedAt": "2026-12-13",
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
        },
        {
          "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
          "title": "公式身長制限一覧（ユーザー提供調査日）",
          "fields": [
            "minimumHeightCm",
            "minimumHeightStatus",
            "maximumHeightCm",
            "maximumHeightStatus",
            "unaccompaniedHeightCm",
            "area",
            "accompanimentConditions"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        }
      ],
      "verification": {
        "status": "partial",
        "method": "user-provided-official-review",
        "note": "ユーザー提供調査日2026-12-13。環境の日付2026-12-12より後の提供情報であり、本環境での実地確認日ではありません。",
        "fields": {
          "officialName": "verified",
          "area": "verified",
          "minimumHeightCm": "verified",
          "minimumHeightStatus": "verified",
          "unaccompaniedHeightCm": "verified",
          "officialUrl": "verified",
          "maximumHeightCm": "verified",
          "durationMinutes": "unverified",
          "otherConditions": "verified",
          "motionFeatures": "unverified",
          "ageConditions": "unverified",
          "intensity": "unverified",
          "operatingPeriod": "unverified",
          "suspension": "unverified",
          "detailedDescription": "unverified",
          "maximumHeightStatus": "verified",
          "accompanimentConditions": "verified",
          "operations": "unverified",
          "preferenceProfile": "reference"
        }
      },
      "maximumHeightStatus": "none",
      "characteristics": [],
      "specialEffects": [],
      "operations": {
        "type": "unverified",
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      }
    },
    {
      "id": "minion-mission",
      "officialLinks": {
        "introduction": null,
        "requirements": null
      },
      "preferenceProfile": {
        "tags": [
          {
            "id": "characters",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          },
          {
            "id": "adventure",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          }
        ],
        "features": {
          "darkness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "sound": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "height": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "speed": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "fear": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "wetness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          }
        },
        "intensity": {
          "value": null,
          "basis": "official",
          "status": "unverified",
          "sources": [],
          "checkedAt": null
        }
      },
      "reading": "みにおん はちゃめちゃ みっしょん だいあくとうへのみち",
      "searchKeywords": [],
      "isSample": false,
      "officialName": "ミニオン・ハチャメチャ・ミッション ～大悪党への道～",
      "childName": "ミニオンの ミッション",
      "searchAliases": [
        "ミニオン・ハチャメチャ・ミッション ～大悪党への道～",
        "ミニオンの ミッション",
        "みにおん はちゃめちゃ みっしょん だいあくとうへのみち"
      ],
      "category": "rides",
      "area": "ミニオン・パーク",
      "shortDescription": "ミニオンの ミッションを しらべてみよう！",
      "detailedDescription": null,
      "image": {
        "path": "./assets/ride-generic.svg",
        "alt": "のりものを イメージした じさくイラスト。じっさいの しせつの しゃしんでは ありません。",
        "isPlaceholder": true,
        "kind": "placeholder",
        "photographer": null,
        "creator": "ユニバきっず 開発プロジェクト",
        "photographedAt": null,
        "sourcePageUrl": null,
        "licenseName": null,
        "licenseUrl": null,
        "modifications": {
          "modified": false,
          "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。"
        },
        "verification": {
          "status": "original-illustration",
          "checkedAt": null
        },
        "source": "本プロジェクトで制作したオリジナルSVG",
        "usageTerms": "本サイトの仮画像として制作・使用。公式ロゴ・キャラクター・転載写真は使用していません。"
      },
      "officialUrl": null,
      "officialLinkType": null,
      "minimumHeightCm": null,
      "minimumHeightStatus": "none",
      "maximumHeightCm": null,
      "unaccompaniedHeightCm": 122,
      "accompanimentConditions": {
        "requiredBelowHeightCm": 122,
        "additionalConditions": "精神的・身体的に健康な中学生以上で、対象施設の利用基準を満たす者",
        "definitionSource": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
        "checkedAt": "2026-12-13"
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
        "notes": null,
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      },
      "suspension": {
        "status": "unverified",
        "description": null
      },
      "informationCheckedAt": "2026-12-13",
      "sources": [
        {
          "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
          "title": "公式身長制限一覧（ユーザー提供調査日）",
          "fields": [
            "minimumHeightCm",
            "minimumHeightStatus",
            "maximumHeightCm",
            "maximumHeightStatus",
            "unaccompaniedHeightCm",
            "area",
            "accompanimentConditions"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        }
      ],
      "verification": {
        "status": "partial",
        "method": "user-provided-official-review",
        "note": "ユーザー提供調査日2026-12-13。環境の日付2026-12-12より後の提供情報であり、本環境での実地確認日ではありません。",
        "fields": {
          "officialName": "verified",
          "area": "verified",
          "minimumHeightCm": "verified",
          "minimumHeightStatus": "verified",
          "unaccompaniedHeightCm": "verified",
          "officialUrl": "unverified",
          "maximumHeightCm": "verified",
          "durationMinutes": "unverified",
          "otherConditions": "unverified",
          "motionFeatures": "unverified",
          "ageConditions": "unverified",
          "intensity": "unverified",
          "operatingPeriod": "unverified",
          "suspension": "unverified",
          "detailedDescription": "unverified",
          "maximumHeightStatus": "verified",
          "accompanimentConditions": "verified",
          "operations": "unverified",
          "preferenceProfile": "reference"
        }
      },
      "otherConditionsChild": null,
      "motionFeaturesChild": null,
      "maximumHeightStatus": "none",
      "characteristics": [],
      "specialEffects": [],
      "operations": {
        "type": "unverified",
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      }
    },
    {
      "id": "forbidden-journey",
      "officialLinks": {
        "introduction": {
          "url": "https://www.usj.co.jp/web/en/us/attractions/harry-potter-and-the-forbidden-journey",
          "status": "verified",
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
        },
        "requirements": null
      },
      "preferenceProfile": {
        "tags": [
          {
            "id": "magic",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          },
          {
            "id": "adventure",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          }
        ],
        "features": {
          "darkness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "sound": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "height": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "speed": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "fear": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "wetness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          }
        },
        "intensity": {
          "value": null,
          "basis": "official",
          "status": "unverified",
          "sources": [],
          "checkedAt": null
        }
      },
      "reading": "はりーぽったー あんどざ ふぉーびどぅんじゃーにー",
      "searchKeywords": [],
      "isSample": false,
      "officialName": "ハリー・ポッター・アンド・ザ・フォービドゥン・ジャーニー",
      "childName": "ハリー・ポッターの フォービドゥン・ジャーニー",
      "searchAliases": [
        "ハリー・ポッター・アンド・ザ・フォービドゥン・ジャーニー",
        "ハリー・ポッターの フォービドゥン・ジャーニー",
        "はりーぽったー あんどざ ふぉーびどぅんじゃーにー"
      ],
      "category": "rides",
      "area": "ウィザーディング・ワールド・オブ・ハリー・ポッター",
      "shortDescription": "まほうの せかいの のりものを しらべよう！",
      "detailedDescription": null,
      "image": {
        "path": "./assets/ride-generic.svg",
        "alt": "のりものを イメージした じさくイラスト。じっさいの しせつの しゃしんでは ありません。",
        "isPlaceholder": true,
        "kind": "placeholder",
        "photographer": null,
        "creator": "ユニバきっず 開発プロジェクト",
        "photographedAt": null,
        "sourcePageUrl": null,
        "licenseName": null,
        "licenseUrl": null,
        "modifications": {
          "modified": false,
          "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。"
        },
        "verification": {
          "status": "original-illustration",
          "checkedAt": null
        },
        "source": "本プロジェクトで制作したオリジナルSVG",
        "usageTerms": "本サイトの仮画像として制作・使用。公式ロゴ・キャラクター・転載写真は使用していません。"
      },
      "officialUrl": null,
      "officialLinkType": null,
      "minimumHeightCm": 122,
      "minimumHeightStatus": "restricted",
      "maximumHeightCm": null,
      "unaccompaniedHeightCm": 122,
      "accompanimentConditions": {
        "requiredBelowHeightCm": 122,
        "additionalConditions": "精神的・身体的に健康な中学生以上で、対象施設の利用基準を満たす者",
        "definitionSource": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
        "checkedAt": "2026-12-13"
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
        "notes": null,
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      },
      "suspension": {
        "status": "unverified",
        "description": null
      },
      "informationCheckedAt": "2026-12-13",
      "sources": [
        {
          "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
          "title": "公式身長制限一覧（ユーザー提供調査日）",
          "fields": [
            "minimumHeightCm",
            "minimumHeightStatus",
            "maximumHeightCm",
            "maximumHeightStatus",
            "unaccompaniedHeightCm",
            "area",
            "accompanimentConditions"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        },
        {
          "url": "https://www.usj.co.jp/web/en/us/attractions/harry-potter-and-the-forbidden-journey",
          "title": "公式 利用基準・紹介（ユーザー提供調査情報）",
          "fields": [
            "durationMinutes",
            "characteristics",
            "specialEffects"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        }
      ],
      "verification": {
        "status": "partial",
        "method": "user-provided-official-review",
        "note": "ユーザー提供調査日2026-12-13。環境の日付2026-12-12より後の提供情報であり、本環境での実地確認日ではありません。",
        "fields": {
          "officialName": "verified",
          "area": "verified",
          "minimumHeightCm": "verified",
          "minimumHeightStatus": "verified",
          "unaccompaniedHeightCm": "verified",
          "officialUrl": "unverified",
          "maximumHeightCm": "verified",
          "durationMinutes": "verified",
          "otherConditions": "unverified",
          "motionFeatures": "unverified",
          "ageConditions": "unverified",
          "intensity": "unverified",
          "operatingPeriod": "unverified",
          "suspension": "unverified",
          "detailedDescription": "unverified",
          "maximumHeightStatus": "verified",
          "accompanimentConditions": "verified",
          "operations": "unverified",
          "preferenceProfile": "reference"
        }
      },
      "otherConditionsChild": null,
      "motionFeaturesChild": null,
      "maximumHeightStatus": "none",
      "characteristics": [
        {
          "id": "screen-motion",
          "value": true,
          "status": "verified",
          "basis": "official",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/en/us/attractions/harry-potter-and-the-forbidden-journey",
              "title": "公式 利用基準・紹介（ユーザー提供調査情報）",
              "fields": [
                "durationMinutes",
                "characteristics",
                "specialEffects"
              ],
              "checkedAt": "2026-12-13",
              "method": "user-provided-official-review"
            }
          ],
          "checkedAt": "2026-12-13"
        }
      ],
      "specialEffects": [
        {
          "id": "heat",
          "value": true,
          "status": "verified",
          "basis": "official",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/en/us/attractions/harry-potter-and-the-forbidden-journey",
              "title": "公式 利用基準・紹介（ユーザー提供調査情報）",
              "fields": [
                "durationMinutes",
                "characteristics",
                "specialEffects"
              ],
              "checkedAt": "2026-12-13",
              "method": "user-provided-official-review"
            }
          ],
          "checkedAt": "2026-12-13"
        },
        {
          "id": "cold",
          "value": true,
          "status": "verified",
          "basis": "official",
          "sources": [
            {
              "url": "https://www.usj.co.jp/web/en/us/attractions/harry-potter-and-the-forbidden-journey",
              "title": "公式 利用基準・紹介（ユーザー提供調査情報）",
              "fields": [
                "durationMinutes",
                "characteristics",
                "specialEffects"
              ],
              "checkedAt": "2026-12-13",
              "method": "user-provided-official-review"
            }
          ],
          "checkedAt": "2026-12-13"
        }
      ],
      "operations": {
        "type": "unverified",
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      }
    },
    {
      "id": "flying-dinosaur",
      "officialLinks": {
        "introduction": null,
        "requirements": null
      },
      "preferenceProfile": {
        "tags": [
          {
            "id": "dinosaurs",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          },
          {
            "id": "speed",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          }
        ],
        "features": {
          "darkness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "sound": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "height": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "speed": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "fear": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "wetness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          }
        },
        "intensity": {
          "value": null,
          "basis": "official",
          "status": "unverified",
          "sources": [],
          "checkedAt": null
        }
      },
      "reading": "ざ ふらいんぐだいなそー",
      "searchKeywords": [],
      "isSample": false,
      "officialName": "ザ・フライング・ダイナソー",
      "childName": "フライング・ダイナソー",
      "searchAliases": [
        "ザ・フライング・ダイナソー",
        "フライング・ダイナソー",
        "ざ ふらいんぐだいなそー"
      ],
      "category": "rides",
      "area": "ジュラシック・パーク",
      "shortDescription": "きょうりゅうが すきな きみ、どんな のりものかな？",
      "detailedDescription": null,
      "image": {
        "path": "./assets/ride-generic.svg",
        "alt": "のりものを イメージした じさくイラスト。じっさいの しせつの しゃしんでは ありません。",
        "isPlaceholder": true,
        "kind": "placeholder",
        "photographer": null,
        "creator": "ユニバきっず 開発プロジェクト",
        "photographedAt": null,
        "sourcePageUrl": null,
        "licenseName": null,
        "licenseUrl": null,
        "modifications": {
          "modified": false,
          "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。"
        },
        "verification": {
          "status": "original-illustration",
          "checkedAt": null
        },
        "source": "本プロジェクトで制作したオリジナルSVG",
        "usageTerms": "本サイトの仮画像として制作・使用。公式ロゴ・キャラクター・転載写真は使用していません。"
      },
      "officialUrl": null,
      "officialLinkType": null,
      "minimumHeightCm": 132,
      "minimumHeightStatus": "restricted",
      "maximumHeightCm": 198,
      "unaccompaniedHeightCm": 132,
      "accompanimentConditions": {
        "requiredBelowHeightCm": 132,
        "additionalConditions": "精神的・身体的に健康な中学生以上で、対象施設の利用基準を満たす者",
        "definitionSource": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
        "checkedAt": "2026-12-13"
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
        "notes": null,
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      },
      "suspension": {
        "status": "unverified",
        "description": null
      },
      "informationCheckedAt": "2026-12-13",
      "sources": [
        {
          "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
          "title": "公式身長制限一覧（ユーザー提供調査日）",
          "fields": [
            "minimumHeightCm",
            "minimumHeightStatus",
            "maximumHeightCm",
            "maximumHeightStatus",
            "unaccompaniedHeightCm",
            "area",
            "accompanimentConditions"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        }
      ],
      "verification": {
        "status": "partial",
        "method": "user-provided-official-review",
        "note": "ユーザー提供調査日2026-12-13。環境の日付2026-12-12より後の提供情報であり、本環境での実地確認日ではありません。",
        "fields": {
          "officialName": "verified",
          "area": "verified",
          "minimumHeightCm": "verified",
          "minimumHeightStatus": "verified",
          "unaccompaniedHeightCm": "verified",
          "officialUrl": "unverified",
          "maximumHeightCm": "verified",
          "durationMinutes": "unverified",
          "otherConditions": "unverified",
          "motionFeatures": "unverified",
          "ageConditions": "unverified",
          "intensity": "unverified",
          "operatingPeriod": "unverified",
          "suspension": "unverified",
          "detailedDescription": "unverified",
          "maximumHeightStatus": "verified",
          "accompanimentConditions": "verified",
          "operations": "unverified",
          "preferenceProfile": "reference"
        }
      },
      "otherConditionsChild": null,
      "motionFeaturesChild": null,
      "maximumHeightStatus": "restricted",
      "characteristics": [],
      "specialEffects": [],
      "operations": {
        "type": "unverified",
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      }
    },
    {
      "id": "snoopy-ace",
      "officialLinks": {
        "introduction": null,
        "requirements": null
      },
      "preferenceProfile": {
        "tags": [
          {
            "id": "characters",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          },
          {
            "id": "adventure",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          }
        ],
        "features": {
          "darkness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "sound": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "height": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "speed": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "fear": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "wetness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          }
        },
        "intensity": {
          "value": null,
          "basis": "official",
          "status": "unverified",
          "sources": [],
          "checkedAt": null
        }
      },
      "reading": "すぬーぴーの ふらいんぐえーす あどべんちゃー",
      "searchKeywords": [],
      "isSample": false,
      "officialName": "スヌーピーのフライング・エース・アドベンチャー",
      "childName": "スヌーピーの フライング・エース",
      "searchAliases": [
        "スヌーピーのフライング・エース・アドベンチャー",
        "スヌーピーの フライング・エース",
        "すぬーぴーの ふらいんぐえーす あどべんちゃー"
      ],
      "category": "rides",
      "area": "ユニバーサル・ワンダーランド",
      "shortDescription": "スヌーピーの のりものを しらべよう！",
      "detailedDescription": null,
      "image": {
        "path": "./assets/ride-generic.svg",
        "alt": "のりものを イメージした じさくイラスト。じっさいの しせつの しゃしんでは ありません。",
        "isPlaceholder": true,
        "kind": "placeholder",
        "photographer": null,
        "creator": "ユニバきっず 開発プロジェクト",
        "photographedAt": null,
        "sourcePageUrl": null,
        "licenseName": null,
        "licenseUrl": null,
        "modifications": {
          "modified": false,
          "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。"
        },
        "verification": {
          "status": "original-illustration",
          "checkedAt": null
        },
        "source": "本プロジェクトで制作したオリジナルSVG",
        "usageTerms": "本サイトの仮画像として制作・使用。公式ロゴ・キャラクター・転載写真は使用していません。"
      },
      "officialUrl": null,
      "officialLinkType": null,
      "minimumHeightCm": 92,
      "minimumHeightStatus": "restricted",
      "maximumHeightCm": null,
      "unaccompaniedHeightCm": 122,
      "accompanimentConditions": {
        "requiredBelowHeightCm": 122,
        "additionalConditions": "精神的・身体的に健康な中学生以上で、対象施設の利用基準を満たす者",
        "definitionSource": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
        "checkedAt": "2026-12-13"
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
        "notes": null,
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      },
      "suspension": {
        "status": "unverified",
        "description": null
      },
      "informationCheckedAt": "2026-12-13",
      "sources": [
        {
          "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
          "title": "公式身長制限一覧（ユーザー提供調査日）",
          "fields": [
            "minimumHeightCm",
            "minimumHeightStatus",
            "maximumHeightCm",
            "maximumHeightStatus",
            "unaccompaniedHeightCm",
            "area",
            "accompanimentConditions"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        }
      ],
      "verification": {
        "status": "partial",
        "method": "user-provided-official-review",
        "note": "ユーザー提供調査日2026-12-13。環境の日付2026-12-12より後の提供情報であり、本環境での実地確認日ではありません。",
        "fields": {
          "officialName": "verified",
          "area": "verified",
          "minimumHeightCm": "verified",
          "minimumHeightStatus": "verified",
          "unaccompaniedHeightCm": "verified",
          "officialUrl": "unverified",
          "maximumHeightCm": "verified",
          "durationMinutes": "unverified",
          "otherConditions": "unverified",
          "motionFeatures": "unverified",
          "ageConditions": "unverified",
          "intensity": "unverified",
          "operatingPeriod": "unverified",
          "suspension": "unverified",
          "detailedDescription": "unverified",
          "maximumHeightStatus": "verified",
          "accompanimentConditions": "verified",
          "operations": "unverified",
          "preferenceProfile": "reference"
        }
      },
      "otherConditionsChild": null,
      "motionFeaturesChild": null,
      "maximumHeightStatus": "none",
      "characteristics": [],
      "specialEffects": [],
      "operations": {
        "type": "unverified",
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      }
    },
    {
      "id": "flying-snoopy",
      "officialLinks": {
        "introduction": null,
        "requirements": null
      },
      "preferenceProfile": {
        "tags": [
          {
            "id": "characters",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          }
        ],
        "features": {
          "darkness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "sound": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "height": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "speed": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "fear": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "wetness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          }
        },
        "intensity": {
          "value": null,
          "basis": "official",
          "status": "unverified",
          "sources": [],
          "checkedAt": null
        }
      },
      "reading": "ふらいんぐすぬーぴー",
      "searchKeywords": [],
      "isSample": false,
      "officialName": "フライング・スヌーピー",
      "childName": "フライング・スヌーピー",
      "searchAliases": [
        "フライング・スヌーピー",
        "フライング・スヌーピー",
        "ふらいんぐすぬーぴー"
      ],
      "category": "rides",
      "area": "ユニバーサル・ワンダーランド",
      "shortDescription": "スヌーピーの せかいが きになる？",
      "detailedDescription": null,
      "image": {
        "path": "./assets/ride-generic.svg",
        "alt": "のりものを イメージした じさくイラスト。じっさいの しせつの しゃしんでは ありません。",
        "isPlaceholder": true,
        "kind": "placeholder",
        "photographer": null,
        "creator": "ユニバきっず 開発プロジェクト",
        "photographedAt": null,
        "sourcePageUrl": null,
        "licenseName": null,
        "licenseUrl": null,
        "modifications": {
          "modified": false,
          "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。"
        },
        "verification": {
          "status": "original-illustration",
          "checkedAt": null
        },
        "source": "本プロジェクトで制作したオリジナルSVG",
        "usageTerms": "本サイトの仮画像として制作・使用。公式ロゴ・キャラクター・転載写真は使用していません。"
      },
      "officialUrl": null,
      "officialLinkType": null,
      "minimumHeightCm": 92,
      "minimumHeightStatus": "restricted",
      "maximumHeightCm": null,
      "unaccompaniedHeightCm": 122,
      "accompanimentConditions": {
        "requiredBelowHeightCm": 122,
        "additionalConditions": "精神的・身体的に健康な中学生以上で、対象施設の利用基準を満たす者",
        "definitionSource": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
        "checkedAt": "2026-12-13"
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
        "notes": null,
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      },
      "suspension": {
        "status": "unverified",
        "description": null
      },
      "informationCheckedAt": "2026-12-13",
      "sources": [
        {
          "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
          "title": "公式身長制限一覧（ユーザー提供調査日）",
          "fields": [
            "minimumHeightCm",
            "minimumHeightStatus",
            "maximumHeightCm",
            "maximumHeightStatus",
            "unaccompaniedHeightCm",
            "area",
            "accompanimentConditions"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        }
      ],
      "verification": {
        "status": "partial",
        "method": "user-provided-official-review",
        "note": "ユーザー提供調査日2026-12-13。環境の日付2026-12-12より後の提供情報であり、本環境での実地確認日ではありません。",
        "fields": {
          "officialName": "verified",
          "area": "verified",
          "minimumHeightCm": "verified",
          "minimumHeightStatus": "verified",
          "unaccompaniedHeightCm": "verified",
          "officialUrl": "unverified",
          "maximumHeightCm": "verified",
          "durationMinutes": "unverified",
          "otherConditions": "unverified",
          "motionFeatures": "unverified",
          "ageConditions": "unverified",
          "intensity": "unverified",
          "operatingPeriod": "unverified",
          "suspension": "unverified",
          "detailedDescription": "unverified",
          "maximumHeightStatus": "verified",
          "accompanimentConditions": "verified",
          "operations": "unverified",
          "preferenceProfile": "reference"
        }
      },
      "otherConditionsChild": null,
      "motionFeaturesChild": null,
      "maximumHeightStatus": "none",
      "characteristics": [],
      "specialEffects": [],
      "operations": {
        "type": "unverified",
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      }
    },
    {
      "id": "cupcake-dream",
      "officialLinks": {
        "introduction": null,
        "requirements": null
      },
      "preferenceProfile": {
        "tags": [
          {
            "id": "characters",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          },
          {
            "id": "funny",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          }
        ],
        "features": {
          "darkness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "sound": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "height": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "speed": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "fear": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "wetness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          }
        },
        "intensity": {
          "value": null,
          "basis": "official",
          "status": "unverified",
          "sources": [],
          "checkedAt": null
        }
      },
      "reading": "はろーきてぃの かっぷけーきどりーむ",
      "searchKeywords": [],
      "isSample": false,
      "officialName": "ハローキティのカップケーキ・ドリーム",
      "childName": "ハローキティの カップケーキ・ドリーム",
      "searchAliases": [
        "ハローキティのカップケーキ・ドリーム",
        "ハローキティの カップケーキ・ドリーム",
        "はろーきてぃの かっぷけーきどりーむ"
      ],
      "category": "rides",
      "area": "ユニバーサル・ワンダーランド",
      "shortDescription": "カップケーキの なまえの のりもの。どんな ようすかな？",
      "detailedDescription": null,
      "image": {
        "path": "./assets/ride-generic.svg",
        "alt": "のりものを イメージした じさくイラスト。じっさいの しせつの しゃしんでは ありません。",
        "isPlaceholder": true,
        "kind": "placeholder",
        "photographer": null,
        "creator": "ユニバきっず 開発プロジェクト",
        "photographedAt": null,
        "sourcePageUrl": null,
        "licenseName": null,
        "licenseUrl": null,
        "modifications": {
          "modified": false,
          "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。"
        },
        "verification": {
          "status": "original-illustration",
          "checkedAt": null
        },
        "source": "本プロジェクトで制作したオリジナルSVG",
        "usageTerms": "本サイトの仮画像として制作・使用。公式ロゴ・キャラクター・転載写真は使用していません。"
      },
      "officialUrl": null,
      "officialLinkType": null,
      "minimumHeightCm": null,
      "minimumHeightStatus": "none",
      "maximumHeightCm": null,
      "unaccompaniedHeightCm": 122,
      "accompanimentConditions": {
        "requiredBelowHeightCm": 122,
        "additionalConditions": "精神的・身体的に健康な中学生以上で、対象施設の利用基準を満たす者",
        "definitionSource": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
        "checkedAt": "2026-12-13"
      },
      "otherConditions": "自力で座り、安定した姿勢を保てることなどの条件があります。",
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
        "notes": null,
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      },
      "suspension": {
        "status": "unverified",
        "description": null
      },
      "informationCheckedAt": "2026-12-13",
      "sources": [
        {
          "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
          "title": "公式身長制限一覧（ユーザー提供調査日）",
          "fields": [
            "minimumHeightCm",
            "minimumHeightStatus",
            "maximumHeightCm",
            "maximumHeightStatus",
            "unaccompaniedHeightCm",
            "area",
            "accompanimentConditions"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        }
      ],
      "verification": {
        "status": "partial",
        "method": "user-provided-official-review",
        "note": "ユーザー提供調査日2026-12-13。環境の日付2026-12-12より後の提供情報であり、本環境での実地確認日ではありません。",
        "fields": {
          "officialName": "verified",
          "area": "verified",
          "minimumHeightCm": "verified",
          "minimumHeightStatus": "verified",
          "unaccompaniedHeightCm": "verified",
          "officialUrl": "unverified",
          "maximumHeightCm": "verified",
          "durationMinutes": "unverified",
          "otherConditions": "verified",
          "motionFeatures": "unverified",
          "ageConditions": "unverified",
          "intensity": "unverified",
          "operatingPeriod": "unverified",
          "suspension": "unverified",
          "detailedDescription": "unverified",
          "maximumHeightStatus": "verified",
          "accompanimentConditions": "verified",
          "operations": "unverified",
          "preferenceProfile": "reference"
        }
      },
      "otherConditionsChild": "ひとりで すわって、からだを しっかり ささえられること。ほかの きまりも かくにんしてね。",
      "motionFeaturesChild": null,
      "maximumHeightStatus": "none",
      "characteristics": [],
      "specialEffects": [],
      "operations": {
        "type": "unverified",
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      }
    },
    {
      "id": "space-fantasy",
      "officialLinks": {
        "introduction": null,
        "requirements": null
      },
      "preferenceProfile": {
        "tags": [
          {
            "id": "adventure",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          },
          {
            "id": "speed",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          }
        ],
        "features": {
          "darkness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "sound": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "height": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "speed": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "fear": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "wetness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          }
        },
        "intensity": {
          "value": null,
          "basis": "official",
          "status": "unverified",
          "sources": [],
          "checkedAt": null
        }
      },
      "reading": "すぺーすふぁんたじーざらいど",
      "searchKeywords": [],
      "isSample": false,
      "officialName": "スペース・ファンタジー・ザ・ライド",
      "childName": "スペース・ファンタジー",
      "searchAliases": [
        "スペース・ファンタジー・ザ・ライド",
        "スペース・ファンタジー",
        "すぺーすふぁんたじーざらいど"
      ],
      "category": "rides",
      "area": "ハリウッド・エリア",
      "shortDescription": "スペース・ファンタジーを しらべよう！",
      "detailedDescription": null,
      "image": {
        "path": "./assets/ride-generic.svg",
        "alt": "のりものを イメージした じさくイラスト。じっさいの しせつの しゃしんでは ありません。",
        "isPlaceholder": true,
        "kind": "placeholder",
        "photographer": null,
        "creator": "ユニバきっず 開発プロジェクト",
        "photographedAt": null,
        "sourcePageUrl": null,
        "licenseName": null,
        "licenseUrl": null,
        "modifications": {
          "modified": false,
          "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。"
        },
        "verification": {
          "status": "original-illustration",
          "checkedAt": null
        },
        "source": "本プロジェクトで制作したオリジナルSVG",
        "usageTerms": "本サイトの仮画像として制作・使用。公式ロゴ・キャラクター・転載写真は使用していません。"
      },
      "officialUrl": null,
      "officialLinkType": null,
      "minimumHeightCm": 102,
      "minimumHeightStatus": "restricted",
      "maximumHeightCm": null,
      "unaccompaniedHeightCm": 122,
      "accompanimentConditions": {
        "requiredBelowHeightCm": 122,
        "additionalConditions": "精神的・身体的に健康な中学生以上で、対象施設の利用基準を満たす者",
        "definitionSource": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
        "checkedAt": "2026-12-13"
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
        "notes": null,
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      },
      "suspension": {
        "status": "unverified",
        "description": null
      },
      "informationCheckedAt": "2026-12-13",
      "sources": [
        {
          "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
          "title": "公式身長制限一覧（ユーザー提供調査日）",
          "fields": [
            "minimumHeightCm",
            "minimumHeightStatus",
            "maximumHeightCm",
            "maximumHeightStatus",
            "unaccompaniedHeightCm",
            "area",
            "accompanimentConditions"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        }
      ],
      "verification": {
        "status": "partial",
        "method": "user-provided-official-review",
        "note": "ユーザー提供調査日2026-12-13。環境の日付2026-12-12より後の提供情報であり、本環境での実地確認日ではありません。",
        "fields": {
          "officialName": "verified",
          "area": "verified",
          "minimumHeightCm": "verified",
          "minimumHeightStatus": "verified",
          "unaccompaniedHeightCm": "verified",
          "officialUrl": "unverified",
          "maximumHeightCm": "verified",
          "durationMinutes": "unverified",
          "otherConditions": "unverified",
          "motionFeatures": "unverified",
          "ageConditions": "unverified",
          "intensity": "unverified",
          "operatingPeriod": "unverified",
          "suspension": "unverified",
          "detailedDescription": "unverified",
          "maximumHeightStatus": "verified",
          "accompanimentConditions": "verified",
          "operations": "unverified",
          "preferenceProfile": "reference"
        }
      },
      "otherConditionsChild": null,
      "motionFeaturesChild": null,
      "maximumHeightStatus": "none",
      "characteristics": [],
      "specialEffects": [],
      "operations": {
        "type": "unverified",
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      }
    },
    {
      "id": "hollywood-dream",
      "officialLinks": {
        "introduction": null,
        "requirements": null
      },
      "preferenceProfile": {
        "tags": [
          {
            "id": "speed",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          },
          {
            "id": "music",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          }
        ],
        "features": {
          "darkness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "sound": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "height": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "speed": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "fear": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "wetness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          }
        },
        "intensity": {
          "value": null,
          "basis": "official",
          "status": "unverified",
          "sources": [],
          "checkedAt": null
        }
      },
      "reading": "はりうっどどりーむざらいど",
      "searchKeywords": [],
      "isSample": false,
      "officialName": "ハリウッド・ドリーム・ザ・ライド",
      "childName": "ハリウッド・ドリーム",
      "searchAliases": [
        "ハリウッド・ドリーム・ザ・ライド",
        "ハリウッド・ドリーム",
        "はりうっどどりーむざらいど"
      ],
      "category": "rides",
      "area": "ハリウッド・エリア",
      "shortDescription": "ハリウッド・ドリームって、どんな のりものかな？",
      "detailedDescription": null,
      "image": {
        "path": "./assets/ride-generic.svg",
        "alt": "のりものを イメージした じさくイラスト。じっさいの しせつの しゃしんでは ありません。",
        "isPlaceholder": true,
        "kind": "placeholder",
        "photographer": null,
        "creator": "ユニバきっず 開発プロジェクト",
        "photographedAt": null,
        "sourcePageUrl": null,
        "licenseName": null,
        "licenseUrl": null,
        "modifications": {
          "modified": false,
          "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。"
        },
        "verification": {
          "status": "original-illustration",
          "checkedAt": null
        },
        "source": "本プロジェクトで制作したオリジナルSVG",
        "usageTerms": "本サイトの仮画像として制作・使用。公式ロゴ・キャラクター・転載写真は使用していません。"
      },
      "officialUrl": null,
      "officialLinkType": null,
      "minimumHeightCm": 132,
      "minimumHeightStatus": "restricted",
      "maximumHeightCm": null,
      "unaccompaniedHeightCm": 132,
      "accompanimentConditions": {
        "requiredBelowHeightCm": 132,
        "additionalConditions": "精神的・身体的に健康な中学生以上で、対象施設の利用基準を満たす者",
        "definitionSource": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
        "checkedAt": "2026-12-13"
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
        "notes": null,
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      },
      "suspension": {
        "status": "unverified",
        "description": null
      },
      "informationCheckedAt": "2026-12-13",
      "sources": [
        {
          "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
          "title": "公式身長制限一覧（ユーザー提供調査日）",
          "fields": [
            "minimumHeightCm",
            "minimumHeightStatus",
            "maximumHeightCm",
            "maximumHeightStatus",
            "unaccompaniedHeightCm",
            "area",
            "accompanimentConditions"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        }
      ],
      "verification": {
        "status": "partial",
        "method": "user-provided-official-review",
        "note": "ユーザー提供調査日2026-12-13。環境の日付2026-12-12より後の提供情報であり、本環境での実地確認日ではありません。",
        "fields": {
          "officialName": "verified",
          "area": "verified",
          "minimumHeightCm": "verified",
          "minimumHeightStatus": "verified",
          "unaccompaniedHeightCm": "verified",
          "officialUrl": "unverified",
          "maximumHeightCm": "verified",
          "durationMinutes": "unverified",
          "otherConditions": "unverified",
          "motionFeatures": "unverified",
          "ageConditions": "unverified",
          "intensity": "unverified",
          "operatingPeriod": "unverified",
          "suspension": "unverified",
          "detailedDescription": "unverified",
          "maximumHeightStatus": "verified",
          "accompanimentConditions": "verified",
          "operations": "unverified",
          "preferenceProfile": "reference"
        }
      },
      "otherConditionsChild": null,
      "motionFeaturesChild": null,
      "maximumHeightStatus": "none",
      "characteristics": [],
      "specialEffects": [],
      "operations": {
        "type": "unverified",
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      }
    },
    {
      "id": "backdrop",
      "officialLinks": {
        "introduction": null,
        "requirements": null
      },
      "preferenceProfile": {
        "tags": [
          {
            "id": "speed",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          },
          {
            "id": "music",
            "basis": "editorial",
            "status": "reference",
            "sources": [],
            "checkedAt": "2026-12-13",
            "note": "ユーザー指定の独自参考分類。公式の刺激評価・安全性の判定ではありません。"
          }
        ],
        "features": {
          "darkness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "sound": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "height": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "speed": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "fear": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          },
          "wetness": {
            "value": null,
            "basis": "official",
            "status": "unverified",
            "sources": [],
            "checkedAt": null
          }
        },
        "intensity": {
          "value": null,
          "basis": "official",
          "status": "unverified",
          "sources": [],
          "checkedAt": null
        }
      },
      "reading": "はりうっどどりーむざらいど ばっくどろっぷ",
      "searchKeywords": [],
      "isSample": false,
      "officialName": "ハリウッド・ドリーム・ザ・ライド ～バックドロップ～",
      "childName": "ハリウッド・ドリーム バックドロップ",
      "searchAliases": [
        "ハリウッド・ドリーム・ザ・ライド ～バックドロップ～",
        "ハリウッド・ドリーム バックドロップ",
        "はりうっどどりーむざらいど ばっくどろっぷ"
      ],
      "category": "rides",
      "area": "ハリウッド・エリア",
      "shortDescription": "バックドロップの ようすを こうしきサイトで さがそう！",
      "detailedDescription": null,
      "image": {
        "path": "./assets/ride-generic.svg",
        "alt": "のりものを イメージした じさくイラスト。じっさいの しせつの しゃしんでは ありません。",
        "isPlaceholder": true,
        "kind": "placeholder",
        "photographer": null,
        "creator": "ユニバきっず 開発プロジェクト",
        "photographedAt": null,
        "sourcePageUrl": null,
        "licenseName": null,
        "licenseUrl": null,
        "modifications": {
          "modified": false,
          "description": "このプロジェクトで制作したオリジナルSVG。外部写真の加工ではありません。"
        },
        "verification": {
          "status": "original-illustration",
          "checkedAt": null
        },
        "source": "本プロジェクトで制作したオリジナルSVG",
        "usageTerms": "本サイトの仮画像として制作・使用。公式ロゴ・キャラクター・転載写真は使用していません。"
      },
      "officialUrl": null,
      "officialLinkType": null,
      "minimumHeightCm": 132,
      "minimumHeightStatus": "restricted",
      "maximumHeightCm": null,
      "unaccompaniedHeightCm": 132,
      "accompanimentConditions": {
        "requiredBelowHeightCm": 132,
        "additionalConditions": "精神的・身体的に健康な中学生以上で、対象施設の利用基準を満たす者",
        "definitionSource": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
        "checkedAt": "2026-12-13"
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
        "notes": null,
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      },
      "suspension": {
        "status": "unverified",
        "description": null
      },
      "informationCheckedAt": "2026-12-13",
      "sources": [
        {
          "url": "https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction",
          "title": "公式身長制限一覧（ユーザー提供調査日）",
          "fields": [
            "minimumHeightCm",
            "minimumHeightStatus",
            "maximumHeightCm",
            "maximumHeightStatus",
            "unaccompaniedHeightCm",
            "area",
            "accompanimentConditions"
          ],
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review"
        }
      ],
      "verification": {
        "status": "partial",
        "method": "user-provided-official-review",
        "note": "ユーザー提供調査日2026-12-13。環境の日付2026-12-12より後の提供情報であり、本環境での実地確認日ではありません。",
        "fields": {
          "officialName": "verified",
          "area": "verified",
          "minimumHeightCm": "verified",
          "minimumHeightStatus": "verified",
          "unaccompaniedHeightCm": "verified",
          "officialUrl": "unverified",
          "maximumHeightCm": "verified",
          "durationMinutes": "unverified",
          "otherConditions": "unverified",
          "motionFeatures": "unverified",
          "ageConditions": "unverified",
          "intensity": "unverified",
          "operatingPeriod": "unverified",
          "suspension": "unverified",
          "detailedDescription": "unverified",
          "maximumHeightStatus": "verified",
          "accompanimentConditions": "verified",
          "operations": "unverified",
          "preferenceProfile": "reference"
        }
      },
      "otherConditionsChild": null,
      "motionFeaturesChild": null,
      "maximumHeightStatus": "none",
      "characteristics": [],
      "specialEffects": [],
      "operations": {
        "type": "unverified",
        "status": "unverified",
        "checkedAt": null,
        "sources": []
      }
    }
  ],
  "samples": [
    {
      "category": "shows",
      "name": "ほしぞら ステージ",
      "description": "ほしたちが おどる、ふしぎな ステージ。"
    },
    {
      "category": "events",
      "name": "にじいろ まつり",
      "description": "いろんな いろを みつけて みよう。"
    },
    {
      "category": "food",
      "name": "わくわく バーガー",
      "description": "どんな あじか、そうぞうして みよう。"
    },
    {
      "category": "shops",
      "name": "たからものの おみせ",
      "description": "きみなら なにを えらぶ？"
    },
    {
      "category": "areas",
      "name": "ゆめの ひろば",
      "description": "ぼうけんの はじまりを そうぞうしよう。"
    }
  ]
};
