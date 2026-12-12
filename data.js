/* ChatGPT側の取得情報をユーザー提供として登録。未記載特徴はunknown。 */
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
      "shortDescription": "マリオたちと レースに ちょうせん！",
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
      },
      "officialFeatures": {
        "loudSound": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "darkness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flashingLights": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "possibleWetness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "waterEffect": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fire": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fog": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAcceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "acceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidDrop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "descent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "ascent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleDescent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidStop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "stop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidRotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "turning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidTurning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "shaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "sidewaysShaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "tilting": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highSpeed": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "slowMovement": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "backwardMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "movingWalkway": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "userControlledMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "music": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "bubbles": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "largeHeightDifference": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flyingPosture": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "simulatedFlight": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "screenMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "heat": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "cold": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scaryCharacters": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highPlace": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        }
      },
      "durationSeconds": null,
      "durationLegacyCandidateSeconds": 300,
      "durationEvidence": {
        "state": "unknown",
        "sourceUrls": [],
        "checkedAt": null,
        "provenance": "provided-existing-estimate-not-reconfirmed"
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
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/donkey-kong-country-ride",
          "kind": "safety",
          "status": "verified",
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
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
      "shortDescription": "トロッコに のって ぼうけん！",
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
      "durationMinutes": 2,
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
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/donkey-kong-country-ride",
          "title": "公式利用基準（ChatGPT側取得・ユーザー提供情報）",
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review",
          "fields": [
            "officialFeatures",
            "durationSeconds"
          ]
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
          "preferenceProfile": "reference",
          "durationSeconds": "verified"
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
      },
      "officialFeatures": {
        "loudSound": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "darkness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flashingLights": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "possibleWetness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "waterEffect": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fire": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fog": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/donkey-kong-country-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidAcceleration": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/donkey-kong-country-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "acceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidDrop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "descent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/donkey-kong-country-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "ascent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/donkey-kong-country-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleDescent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidStop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "stop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidRotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "turning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidTurning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "shaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "sidewaysShaking": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/donkey-kong-country-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "tilting": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highSpeed": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "slowMovement": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "backwardMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "movingWalkway": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "userControlledMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "music": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "bubbles": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "largeHeightDifference": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flyingPosture": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "simulatedFlight": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "screenMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "heat": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "cold": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scaryCharacters": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highPlace": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        }
      },
      "durationSeconds": 120,
      "durationEvidence": {
        "state": "present",
        "sourceUrls": [
          "https://www.usj.co.jp/web/ja/jp/service-guide/safe/donkey-kong-country-ride"
        ],
        "checkedAt": "2026-12-13",
        "provenance": "user-provided-official-review"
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
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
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
      "shortDescription": "ヨッシーと タマゴを さがそう！",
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
        },
        {
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/yoshis-adventure",
          "title": "公式利用基準（ChatGPT側取得・ユーザー提供情報）",
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review",
          "fields": [
            "officialFeatures",
            "durationSeconds"
          ]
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
          "preferenceProfile": "reference",
          "durationSeconds": "verified"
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
      },
      "officialFeatures": {
        "loudSound": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "darkness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flashingLights": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "possibleWetness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "waterEffect": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fire": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fog": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAcceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "acceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidDrop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "descent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "ascent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleAscent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/yoshis-adventure"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "gentleDescent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/yoshis-adventure"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidStop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "stop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidRotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "turning": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/yoshis-adventure"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidTurning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "shaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "sidewaysShaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "tilting": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highSpeed": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "slowMovement": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/yoshis-adventure"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "backwardMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "movingWalkway": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "userControlledMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "music": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "bubbles": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "largeHeightDifference": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flyingPosture": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "simulatedFlight": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "screenMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "heat": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "cold": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scaryCharacters": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highPlace": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        }
      },
      "durationSeconds": 300,
      "durationEvidence": {
        "state": "present",
        "sourceUrls": [
          "https://www.usj.co.jp/web/ja/jp/service-guide/safe/yoshis-adventure"
        ],
        "checkedAt": "2026-12-13",
        "provenance": "user-provided-official-review"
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
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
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
      "shortDescription": "ミニオンたちと おおさわぎ！",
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
      "durationMinutes": 25,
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
        },
        {
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/despicable-me-minion-mayhem",
          "title": "公式利用基準（ChatGPT側取得・ユーザー提供情報）",
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review",
          "fields": [
            "officialFeatures",
            "durationSeconds"
          ]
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
          "preferenceProfile": "reference",
          "durationSeconds": "verified"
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
      },
      "officialFeatures": {
        "loudSound": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/despicable-me-minion-mayhem"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "darkness": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/despicable-me-minion-mayhem"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "flashingLights": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/despicable-me-minion-mayhem"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "possibleWetness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "waterEffect": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fire": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fog": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/despicable-me-minion-mayhem"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidAcceleration": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/despicable-me-minion-mayhem"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "acceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidDrop": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/despicable-me-minion-mayhem"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "descent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "ascent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAscent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/despicable-me-minion-mayhem"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "gentleAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleDescent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidStop": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/despicable-me-minion-mayhem"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "stop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidRotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "turning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidTurning": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/despicable-me-minion-mayhem"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "shaking": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/despicable-me-minion-mayhem"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "sidewaysShaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "tilting": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highSpeed": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "slowMovement": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "backwardMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "movingWalkway": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "userControlledMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "music": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/despicable-me-minion-mayhem"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "bubbles": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "largeHeightDifference": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flyingPosture": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "simulatedFlight": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "screenMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "heat": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "cold": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scaryCharacters": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highPlace": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        }
      },
      "durationSeconds": 1500,
      "durationEvidence": {
        "state": "present",
        "sourceUrls": [
          "https://www.usj.co.jp/web/ja/jp/service-guide/safe/despicable-me-minion-mayhem"
        ],
        "checkedAt": "2026-12-13",
        "provenance": "user-provided-official-review"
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
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/freeze-ray-sliders",
          "kind": "safety",
          "status": "verified",
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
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
      "shortDescription": "こおりの うえを スイスイ！",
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
      "durationMinutes": 1.5,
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
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/freeze-ray-sliders",
          "title": "公式利用基準（ChatGPT側取得・ユーザー提供情報）",
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review",
          "fields": [
            "officialFeatures",
            "durationSeconds"
          ]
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
          "preferenceProfile": "reference",
          "durationSeconds": "verified"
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
      },
      "officialFeatures": {
        "loudSound": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "darkness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flashingLights": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "possibleWetness": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/freeze-ray-sliders"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "waterEffect": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/freeze-ray-sliders"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "fire": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fog": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/freeze-ray-sliders"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidAcceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "acceleration": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/freeze-ray-sliders"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidDrop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "descent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "ascent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleDescent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidStop": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/freeze-ray-sliders"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "stop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rotation": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/freeze-ray-sliders"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidRotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "turning": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/freeze-ray-sliders"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidTurning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "shaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "sidewaysShaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "tilting": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highSpeed": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "slowMovement": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "backwardMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "movingWalkway": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "userControlledMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "music": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "bubbles": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "largeHeightDifference": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flyingPosture": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "simulatedFlight": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "screenMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "heat": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "cold": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scaryCharacters": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highPlace": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        }
      },
      "durationSeconds": 90,
      "durationEvidence": {
        "state": "present",
        "sourceUrls": [
          "https://www.usj.co.jp/web/ja/jp/service-guide/safe/freeze-ray-sliders"
        ],
        "checkedAt": "2026-12-13",
        "provenance": "user-provided-official-review"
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
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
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
      "shortDescription": "まほうの いきものと そらへ！",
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
        },
        {
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/flight-of-the-hippogriff",
          "title": "公式利用基準（ChatGPT側取得・ユーザー提供情報）",
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review",
          "fields": [
            "officialFeatures",
            "durationSeconds"
          ]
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
          "preferenceProfile": "reference",
          "durationSeconds": "verified"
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
      },
      "officialFeatures": {
        "loudSound": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "darkness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flashingLights": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "possibleWetness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "waterEffect": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fire": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fog": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAcceleration": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/flight-of-the-hippogriff"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "acceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidDrop": {"state":"unknown","sourceUrls":[],"checkedAt":null,"provenance":"unverified"},
        "descent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/flight-of-the-hippogriff"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "ascent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/flight-of-the-hippogriff"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleDescent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidStop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "stop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidRotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "turning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidTurning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "shaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "sidewaysShaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "tilting": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/flight-of-the-hippogriff"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "highSpeed": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/flight-of-the-hippogriff"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "slowMovement": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "backwardMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "movingWalkway": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "userControlledMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "music": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "bubbles": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "largeHeightDifference": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flyingPosture": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "simulatedFlight": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "screenMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "heat": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "cold": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scaryCharacters": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highPlace": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        }
      },
      "durationSeconds": 120,
      "durationEvidence": {
        "state": "present",
        "sourceUrls": [
          "https://www.usj.co.jp/web/ja/jp/service-guide/safe/flight-of-the-hippogriff"
        ],
        "checkedAt": "2026-12-13",
        "provenance": "user-provided-official-review"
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
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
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
      "shortDescription": "ふねに のって きょうりゅうの せかいへ！",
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
        },
        {
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jurassic-park-the-ride",
          "title": "公式利用基準（ChatGPT側取得・ユーザー提供情報）",
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review",
          "fields": [
            "officialFeatures",
            "durationSeconds"
          ]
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
          "preferenceProfile": "reference",
          "durationSeconds": "verified"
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
      },
      "officialFeatures": {
        "loudSound": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "darkness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flashingLights": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jurassic-park-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "possibleWetness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "waterEffect": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jurassic-park-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "fire": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fog": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jurassic-park-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidAcceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "acceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidDrop": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jurassic-park-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "descent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "ascent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleDescent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidStop": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jurassic-park-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "stop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidRotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "turning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidTurning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "shaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "sidewaysShaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "tilting": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highSpeed": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "slowMovement": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "backwardMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "movingWalkway": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "userControlledMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "music": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "bubbles": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "largeHeightDifference": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flyingPosture": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "simulatedFlight": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "screenMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "heat": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "cold": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scaryCharacters": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highPlace": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        }
      },
      "durationSeconds": 420,
      "durationEvidence": {
        "state": "present",
        "sourceUrls": [
          "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jurassic-park-the-ride"
        ],
        "checkedAt": "2026-12-13",
        "provenance": "user-provided-official-review"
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
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jaws",
          "kind": "safety",
          "status": "verified",
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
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
      "shortDescription": "ふねに のって サメから にげよう！",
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
        },
        {
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jaws",
          "title": "公式利用基準（ChatGPT側取得・ユーザー提供情報）",
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review",
          "fields": [
            "officialFeatures",
            "durationSeconds"
          ]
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
          "preferenceProfile": "reference",
          "durationSeconds": "verified"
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
      },
      "officialFeatures": {
        "loudSound": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jaws"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "darkness": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jaws"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "flashingLights": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jaws"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "possibleWetness": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jaws"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "waterEffect": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jaws"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "fire": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jaws"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "fog": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jaws"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidAcceleration": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jaws"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "acceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidDrop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "descent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "ascent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleDescent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidStop": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jaws"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "stop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidRotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "turning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidTurning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "shaking": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jaws"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "sidewaysShaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "tilting": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highSpeed": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "slowMovement": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "backwardMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "movingWalkway": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "userControlledMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "music": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "bubbles": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "largeHeightDifference": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flyingPosture": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "simulatedFlight": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "screenMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "heat": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "cold": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scaryCharacters": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highPlace": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        }
      },
      "durationSeconds": 420,
      "durationEvidence": {
        "state": "present",
        "sourceUrls": [
          "https://www.usj.co.jp/web/ja/jp/service-guide/safe/jaws"
        ],
        "checkedAt": "2026-12-13",
        "provenance": "user-provided-official-review"
      }
    },
    {
      "id": "minion-mission",
      "officialLinks": {
        "introduction": null,
        "requirements": {
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/illuminations-villain-con-minion-blast",
          "kind": "safety",
          "status": "verified",
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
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
      "shortDescription": "ミニオンたちと ゲームに ちょうせん！",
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
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/illuminations-villain-con-minion-blast",
          "title": "公式利用基準（ChatGPT側取得・ユーザー提供情報）",
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review",
          "fields": [
            "officialFeatures",
            "durationSeconds"
          ]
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
          "preferenceProfile": "reference",
          "durationSeconds": "verified"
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
      },
      "officialFeatures": {
        "loudSound": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/illuminations-villain-con-minion-blast"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "darkness": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/illuminations-villain-con-minion-blast"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "flashingLights": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/illuminations-villain-con-minion-blast"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "possibleWetness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "waterEffect": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fire": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fog": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAcceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "acceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidDrop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "descent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "ascent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleDescent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidStop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "stop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidRotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "turning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidTurning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "shaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "sidewaysShaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "tilting": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highSpeed": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "slowMovement": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "backwardMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "movingWalkway": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/illuminations-villain-con-minion-blast"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "userControlledMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "music": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "bubbles": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "largeHeightDifference": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flyingPosture": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "simulatedFlight": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "screenMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "heat": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "cold": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scaryCharacters": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highPlace": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        }
      },
      "durationSeconds": 420,
      "durationEvidence": {
        "state": "present",
        "sourceUrls": [
          "https://www.usj.co.jp/web/ja/jp/service-guide/safe/illuminations-villain-con-minion-blast"
        ],
        "checkedAt": "2026-12-13",
        "provenance": "user-provided-official-review"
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
        "requirements": {
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/harry-potter-and-the-forbidden-journey",
          "kind": "safety",
          "status": "verified",
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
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
      "shortDescription": "ハリー・ポッターと そらを とぼう！",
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
        },
        {
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/harry-potter-and-the-forbidden-journey",
          "title": "公式利用基準（ChatGPT側取得・ユーザー提供情報）",
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review",
          "fields": [
            "officialFeatures",
            "durationSeconds"
          ]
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
          "preferenceProfile": "reference",
          "durationSeconds": "verified"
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
      },
      "officialFeatures": {
        "loudSound": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/harry-potter-and-the-forbidden-journey"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "darkness": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/harry-potter-and-the-forbidden-journey"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "flashingLights": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/harry-potter-and-the-forbidden-journey"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "possibleWetness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "waterEffect": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/harry-potter-and-the-forbidden-journey"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "fire": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fog": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/harry-potter-and-the-forbidden-journey"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidAcceleration": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/harry-potter-and-the-forbidden-journey"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "acceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidDrop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "descent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/harry-potter-and-the-forbidden-journey"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "ascent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/harry-potter-and-the-forbidden-journey"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleDescent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidStop": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/harry-potter-and-the-forbidden-journey"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "stop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rotation": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/harry-potter-and-the-forbidden-journey"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidRotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "turning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidTurning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "shaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "sidewaysShaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "tilting": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highSpeed": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "slowMovement": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "backwardMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "movingWalkway": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "userControlledMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "music": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/harry-potter-and-the-forbidden-journey"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "bubbles": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/harry-potter-and-the-forbidden-journey"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "largeHeightDifference": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flyingPosture": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "simulatedFlight": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/harry-potter-and-the-forbidden-journey"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "screenMotion": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/en/us/attractions/harry-potter-and-the-forbidden-journey"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "retained-prior-evidence"
        },
        "heat": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/en/us/attractions/harry-potter-and-the-forbidden-journey"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "retained-prior-evidence"
        },
        "cold": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/en/us/attractions/harry-potter-and-the-forbidden-journey"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "retained-prior-evidence"
        },
        "scaryCharacters": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highPlace": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        }
      },
      "durationSeconds": 300,
      "durationEvidence": {
        "state": "present",
        "sourceUrls": [
          "https://www.usj.co.jp/web/ja/jp/service-guide/safe/harry-potter-and-the-forbidden-journey"
        ],
        "checkedAt": "2026-12-13",
        "provenance": "user-provided-official-review"
      }
    },
    {
      "id": "flying-dinosaur",
      "officialLinks": {
        "introduction": {
          "url": "https://www.usj.co.jp/web/ja/jp/attractions/the-flying-dinosaur",
          "status": "verified",
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
        },
        "requirements": {
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-dinosaur/",
          "kind": "safety",
          "status": "verified",
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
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
      "shortDescription": "きょうりゅうと そらを かけぬけよう！",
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
      "durationMinutes": 3,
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
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-dinosaur/",
          "title": "公式利用基準（ChatGPT側取得・ユーザー提供情報）",
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review",
          "fields": [
            "officialFeatures",
            "durationSeconds"
          ]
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
          "preferenceProfile": "reference",
          "durationSeconds": "verified"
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
      },
      "officialFeatures": {
        "loudSound": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "darkness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flashingLights": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "possibleWetness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "waterEffect": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fire": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fog": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAcceleration": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-dinosaur/"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "acceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidDrop": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-dinosaur/"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "descent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "ascent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAscent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-dinosaur/"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "gentleAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleDescent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidStop": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-dinosaur/"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "stop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidRotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "turning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidTurning": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-dinosaur/"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "shaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "sidewaysShaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "tilting": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highSpeed": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-dinosaur/"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "slowMovement": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "backwardMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "movingWalkway": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "userControlledMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "music": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "bubbles": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "largeHeightDifference": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-dinosaur/"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "flyingPosture": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-dinosaur/"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "simulatedFlight": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "screenMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "heat": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "cold": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scaryCharacters": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highPlace": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        }
      },
      "durationSeconds": 180,
      "durationEvidence": {
        "state": "present",
        "sourceUrls": [
          "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-dinosaur/"
        ],
        "checkedAt": "2026-12-13",
        "provenance": "user-provided-official-review"
      }
    },
    {
      "id": "snoopy-ace",
      "officialLinks": {
        "introduction": {
          "url": "https://www.usj.co.jp/web/ja/jp/attractions/snoopys-flying-ace-adventure",
          "status": "verified",
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
        },
        "requirements": {
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/snoopys-flying-ace-adventure",
          "kind": "safety",
          "status": "verified",
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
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
      "shortDescription": "スヌーピーと そらの ぼうけん！",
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
      "durationMinutes": 1,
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
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/snoopys-flying-ace-adventure",
          "title": "公式利用基準（ChatGPT側取得・ユーザー提供情報）",
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review",
          "fields": [
            "officialFeatures",
            "durationSeconds"
          ]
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
          "preferenceProfile": "reference",
          "durationSeconds": "verified"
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
      },
      "officialFeatures": {
        "loudSound": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "darkness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flashingLights": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/snoopys-flying-ace-adventure"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "possibleWetness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "waterEffect": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fire": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fog": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/snoopys-flying-ace-adventure"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidAcceleration": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/snoopys-flying-ace-adventure"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "acceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidDrop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "descent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/snoopys-flying-ace-adventure"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "ascent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/snoopys-flying-ace-adventure"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleDescent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidStop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "stop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidRotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "turning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidTurning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "shaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "sidewaysShaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "tilting": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/snoopys-flying-ace-adventure"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "highSpeed": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "slowMovement": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "backwardMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "movingWalkway": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "userControlledMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "music": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "bubbles": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "largeHeightDifference": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flyingPosture": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "simulatedFlight": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "screenMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "heat": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "cold": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scaryCharacters": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highPlace": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        }
      },
      "durationSeconds": 60,
      "durationEvidence": {
        "state": "present",
        "sourceUrls": [
          "https://www.usj.co.jp/web/ja/jp/service-guide/safe/snoopys-flying-ace-adventure"
        ],
        "checkedAt": "2026-12-13",
        "provenance": "user-provided-official-review"
      }
    },
    {
      "id": "flying-snoopy",
      "officialLinks": {
        "introduction": {
          "url": "https://www.usj.co.jp/web/ja/jp/attractions/the-flying-snoopy",
          "status": "verified",
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
        },
        "requirements": {
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-snoopy",
          "kind": "safety",
          "status": "verified",
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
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
      "shortDescription": "じぶんで そうじゅうして そらを とぼう！",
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
      "durationMinutes": 2,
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
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-snoopy",
          "title": "公式利用基準（ChatGPT側取得・ユーザー提供情報）",
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review",
          "fields": [
            "officialFeatures",
            "durationSeconds"
          ]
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
          "preferenceProfile": "reference",
          "durationSeconds": "verified"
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
      },
      "officialFeatures": {
        "loudSound": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "darkness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flashingLights": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "possibleWetness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "waterEffect": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fire": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fog": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAcceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "acceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidDrop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "descent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-snoopy"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "ascent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAscent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-snoopy"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "gentleAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleDescent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidStop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "stop": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-snoopy"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rotation": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-snoopy"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidRotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "turning": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-snoopy"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidTurning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "shaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "sidewaysShaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "tilting": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highSpeed": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "slowMovement": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "backwardMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "movingWalkway": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "userControlledMotion": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-snoopy"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "music": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "bubbles": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "largeHeightDifference": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flyingPosture": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "simulatedFlight": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "screenMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "heat": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "cold": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scaryCharacters": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highPlace": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        }
      },
      "durationSeconds": 120,
      "durationEvidence": {
        "state": "present",
        "sourceUrls": [
          "https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-snoopy"
        ],
        "checkedAt": "2026-12-13",
        "provenance": "user-provided-official-review"
      }
    },
    {
      "id": "cupcake-dream",
      "officialLinks": {
        "introduction": {
          "url": "https://www.usj.co.jp/web/ja/jp/attractions/hello-kittys-cupcake-dream",
          "status": "verified",
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
        },
        "requirements": {
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hello-kittys-cupcake-dream",
          "kind": "safety",
          "status": "verified",
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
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
      "shortDescription": "カップケーキに のって くるくる！",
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
      "durationMinutes": 2,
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
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hello-kittys-cupcake-dream",
          "title": "公式利用基準（ChatGPT側取得・ユーザー提供情報）",
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review",
          "fields": [
            "officialFeatures",
            "durationSeconds"
          ]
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
          "preferenceProfile": "reference",
          "durationSeconds": "verified"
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
      },
      "officialFeatures": {
        "loudSound": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "darkness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flashingLights": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "possibleWetness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "waterEffect": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fire": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fog": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAcceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "acceleration": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hello-kittys-cupcake-dream"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidDrop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "descent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "ascent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleDescent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidStop": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hello-kittys-cupcake-dream"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "stop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rotation": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hello-kittys-cupcake-dream"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidRotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "turning": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hello-kittys-cupcake-dream"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidTurning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "shaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "sidewaysShaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "tilting": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highSpeed": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "slowMovement": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "backwardMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "movingWalkway": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "userControlledMotion": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hello-kittys-cupcake-dream"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "music": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hello-kittys-cupcake-dream"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "scent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "bubbles": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "largeHeightDifference": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flyingPosture": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "simulatedFlight": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "screenMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "heat": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "cold": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scaryCharacters": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highPlace": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        }
      },
      "durationSeconds": 120,
      "durationEvidence": {
        "state": "present",
        "sourceUrls": [
          "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hello-kittys-cupcake-dream"
        ],
        "checkedAt": "2026-12-13",
        "provenance": "user-provided-official-review"
      }
    },
    {
      "id": "space-fantasy",
      "officialLinks": {
        "introduction": null,
        "requirements": {
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/space-fantasy-the-ride",
          "kind": "safety",
          "status": "verified",
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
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
      "shortDescription": "うちゅうへ ぼうけんに でかけよう！",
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
      "durationMinutes": 10,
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
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/space-fantasy-the-ride",
          "title": "公式利用基準（ChatGPT側取得・ユーザー提供情報）",
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review",
          "fields": [
            "officialFeatures",
            "durationSeconds"
          ]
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
          "preferenceProfile": "reference",
          "durationSeconds": "verified"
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
      },
      "officialFeatures": {
        "loudSound": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/space-fantasy-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "darkness": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/space-fantasy-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "flashingLights": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/space-fantasy-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "possibleWetness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "waterEffect": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fire": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fog": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/space-fantasy-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidAcceleration": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/space-fantasy-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "acceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidDrop": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/space-fantasy-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "descent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "ascent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAscent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/space-fantasy-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "gentleAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleDescent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidStop": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/space-fantasy-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "stop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidRotation": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/space-fantasy-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "turning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidTurning": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/space-fantasy-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "shaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "sidewaysShaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "tilting": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highSpeed": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "slowMovement": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "backwardMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "movingWalkway": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "userControlledMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "music": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "bubbles": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "largeHeightDifference": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flyingPosture": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "simulatedFlight": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "screenMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "heat": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "cold": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scaryCharacters": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highPlace": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        }
      },
      "durationSeconds": 600,
      "durationEvidence": {
        "state": "present",
        "sourceUrls": [
          "https://www.usj.co.jp/web/ja/jp/service-guide/safe/space-fantasy-the-ride"
        ],
        "checkedAt": "2026-12-13",
        "provenance": "user-provided-official-review"
      }
    },
    {
      "id": "hollywood-dream",
      "officialLinks": {
        "introduction": null,
        "requirements": {
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride",
          "kind": "safety",
          "status": "verified",
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
        }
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
      "shortDescription": "ジェットコースターで かけぬけよう！",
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
      "durationMinutes": 3,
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
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride",
          "title": "公式利用基準（ChatGPT側取得・ユーザー提供情報）",
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review",
          "fields": [
            "officialFeatures",
            "durationSeconds"
          ]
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
          "preferenceProfile": "reference",
          "durationSeconds": "verified"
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
      },
      "officialFeatures": {
        "loudSound": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "darkness": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "flashingLights": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "possibleWetness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "waterEffect": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fire": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fog": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAcceleration": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "acceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidDrop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "descent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "ascent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleDescent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidStop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "stop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidRotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "turning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidTurning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "shaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "sidewaysShaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "tilting": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "highSpeed": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "slowMovement": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "backwardMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "movingWalkway": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "userControlledMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "music": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "bubbles": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "largeHeightDifference": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flyingPosture": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "simulatedFlight": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "screenMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "heat": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "cold": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scaryCharacters": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highPlace": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        }
      },
      "durationSeconds": 180,
      "durationEvidence": {
        "state": "present",
        "sourceUrls": [
          "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride"
        ],
        "checkedAt": "2026-12-13",
        "provenance": "user-provided-official-review"
      }
    },
    {
      "id": "backdrop",
      "officialLinks": {
        "introduction": {
          "url": "https://www.usj.co.jp/web/ja/jp/attractions/hollywood-dream-the-ride-backdrop/",
          "status": "verified",
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
        },
        "requirements": {
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride-backdrop/",
          "kind": "safety",
          "status": "verified",
          "checkedAt": "2026-12-13",
          "verificationMethod": "user-provided-official-review"
        }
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
      "shortDescription": "うしろむきに かけぬけよう！",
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
      "durationMinutes": 3,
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
          "url": "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride-backdrop/",
          "title": "公式利用基準（ChatGPT側取得・ユーザー提供情報）",
          "checkedAt": "2026-12-13",
          "method": "user-provided-official-review",
          "fields": [
            "officialFeatures",
            "durationSeconds"
          ]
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
          "preferenceProfile": "reference",
          "durationSeconds": "verified"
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
      },
      "officialFeatures": {
        "loudSound": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride-backdrop/"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "darkness": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride-backdrop/"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "flashingLights": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride-backdrop/"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "possibleWetness": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "waterEffect": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fire": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "fog": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidAcceleration": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride-backdrop/"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "acceleration": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidDrop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "descent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride-backdrop/"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "ascent": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride-backdrop/"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "rapidAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleAscent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "gentleDescent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidStop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "stop": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidRotation": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "turning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "rapidTurning": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "shaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "sidewaysShaking": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "tilting": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride-backdrop/"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "highSpeed": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride-backdrop/"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "slowMovement": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "backwardMotion": {
          "state": "present",
          "sourceUrls": [
            "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride-backdrop/"
          ],
          "checkedAt": "2026-12-13",
          "provenance": "user-provided-official-review"
        },
        "movingWalkway": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "userControlledMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "music": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scent": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "bubbles": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "largeHeightDifference": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "flyingPosture": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "simulatedFlight": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "screenMotion": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "heat": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "cold": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "scaryCharacters": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        },
        "highPlace": {
          "state": "unknown",
          "sourceUrls": [],
          "checkedAt": null,
          "provenance": "unverified"
        }
      },
      "durationSeconds": 180,
      "durationEvidence": {
        "state": "present",
        "sourceUrls": [
          "https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride-backdrop/"
        ],
        "checkedAt": "2026-12-13",
        "provenance": "user-provided-official-review"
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
