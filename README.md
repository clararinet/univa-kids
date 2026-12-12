# ユニバきっず Ver.0.3.1

6歳程度の子どもがUSJについて楽しく調べるための非公式Webポータルです。旅程や巡回順を管理するアプリではありません。

## 今回の実装

- Ver.0.2のトップ、配色、6カテゴリー、画面遷移を維持
- のりものの架空サンプル2件を実在する8施設に置き換え
- カード全体から詳細へ移動。「もっと みる」のボタン風表示を維持
- 詳細に名称・エリア・紹介文・身長条件・付き添い条件を表示
- 確認済みの所要時間、最大身長、その他条件、動きの特徴を表示
- 公式紹介・利用基準・身長制限一覧を区別した公式リンク（別タブ、noopener noreferrer）
- 8施設にオリジナルSVG仮画像を制作。実際の写真・外観ではないことを明示
- 一覧・トップへの復帰、直接URL、画像失敗時の代替表示を維持
- 他5カテゴリーは従来どおり架空サンプル

公式ロゴ・キャラクター画像・転載写真は使用していません。個人の身長、年齢、旅行日は保存していません。身長条件だけで利用可能とは断定しません。訪問日の営業を保証しないことを保護者画面に表示します。

## 掲載情報と出典

**確認日：2026-12-12。ユーザーが「ChatGPTでUSJ公式サイトを確認した情報」として提供した内容を採用しています。本開発環境からの再確認は行っていません。** 紹介文もユーザー提供の編集文です。公式からの引用文であるとは扱いません。

| 固定ID | 名称 | 最低身長 | 付き添い不要の身長基準 |
| --- | --- | --- | --- |
| mario-kart | マリオカート ～クッパの挑戦状～ | 107cm | 122cm |
| donkey-kong | ドンキーコングのクレイジー・トロッコ | 107cm | 122cm |
| yoshi | ヨッシー・アドベンチャー | 92cm | 122cm |
| minion-ride | ミニオン・ハチャメチャ・ライド | 102cm | 122cm |
| minion-ice | ミニオン・ハチャメチャ・アイス | 92cm | 122cm |
| hippogriff | フライト・オブ・ザ・ヒッポグリフ | 92cm（最大195cm） | 122cm |
| jurassic-park | ジュラシック・パーク・ザ・ライド | 107cm | 122cm |
| jaws | ジョーズ | 制限なし | 122cm |

- 全施設の身長条件・エリア：[公式 身長制限一覧](https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction)
- ヨッシー：[公式紹介](https://www.usj.co.jp/web/ja/jp/attractions/yoshis-adventure)、[利用基準](https://www.usj.co.jp/web/ja/jp/service-guide/safe/yoshis-adventure)。所要時間は約5分。
- ヒッポグリフ：[公式紹介](https://www.usj.co.jp/web/ja/jp/attractions/flight-of-the-hippogriff)、[利用基準](https://www.usj.co.jp/web/ja/jp/service-guide/safe/flight-of-the-hippogriff)。所要時間は約2分。急な加速・傾き・上昇・落下。
- マリオカート：[利用基準](https://www.usj.co.jp/web/ja/jp/service-guide/safe/mario-kart-koopa-challenge)
- ミニオン・ハチャメチャ・ライド：[利用基準](https://www.usj.co.jp/web/ja/jp/service-guide/safe/despicable-me-minion-mayhem)
- ジョーズは一人で座り、安定した姿勢を保てることが条件です。

詳細画面のリンクはヨッシー・ヒッポグリフが公式紹介、マリオカート・ミニオンライドが利用基準、それ以外が共通の身長制限一覧です。URLはすべて提供されたものを使用し、推測で追加していません。

## データ構造・未確認事項

`data.js` の `attractions` で管理します。施設IDは今後も維持します。

- `officialName`, `childName`, `searchAliases`, `category`, `area`：名称・検索用別名・分類
- `shortDescription`, `detailedDescription`：紹介文
- `image.path`, `alt`, `source`, `usageTerms`, `isPlaceholder`：差し替え可能な画像と権利情報
- `officialUrl`, `officialLinkType`：公式リンクと種類
- `minimumHeightCm`, `maximumHeightCm`, `unaccompaniedHeightCm`：数値（cm）
- `minimumHeightStatus`：`restricted`=最低身長条件あり、`none`=最低身長制限なし、`unverified`=未確認
- `accompanimentConditions.requiredBelowHeightCm`：付き添いが必要となる境界（未満）
- `otherConditions`, `ageConditions`：姿勢条件など・年齢条件
- `durationMinutes`, `durationIsApproximate`：分数と概数かどうか
- `motionFeatures`：確認済みの動き。刺激の強さの評価とは区別
- `intensity`：暗さ・音・刺激の強さ
- `operatingPeriod`, `suspension`：開催期間・休止状況
- `informationCheckedAt`, `sources`, `verification`：確認日・対象項目別出典・確認状況と提供経緯

`null` は未確認です。ジョーズの最低身長数値も `null` ですが、`minimumHeightStatus: 'none'` により「制限なし」と区別します。数値と表示文章は分離し、表示文は `app.js` で組み立てます。

営業状況、休止期間、開催期間、暗さ、音、刺激の強さ、年齢条件、付き添い者の細かな資格・追加条件は未確認です。最大身長はヒッポグリフ以外、所要時間はヨッシー・ヒッポグリフ以外が未確認です。未確認を「条件なし」「利用可能」とは表示しません。各レコードの確認状況は `partial` とし、項目単位の確認状況を残しています。

## ファイル構成

| ファイル | 役割 |
| --- | --- |
| index.html | 共通構造 |
| style.css | トップ・一覧・詳細のレスポンシブデザイン |
| app.js | 描画と画面遷移、条件表示の文章組み立て |
| data.js | 掲載情報、出典と確認状況 |
| assets/*.svg | 施設別の仮画像8点 |
| tests/data.cjs | データ整合性検査（Node標準機能のみ） |
| tests/browser.cjs | Playwrightブラウザー回帰テスト |

## 起動と検証

外部API・フレームワーク・ビルド処理は不要です。`index.html`を開くか、以下で起動します。相対パスのためGitHub Pagesのリポジトリ配下にも対応します。

```sh
python3 -m http.server 3000
```

`http://localhost:3000/`、`#category/rides`、`#attraction/mario-kart` で確認できます。

```sh
node --check app.js
node --check data.js
node tests/data.cjs
# 開発環境にPlaywrightとChromiumが必要（サイト本体には不要）
CHROMIUM_PATH=/usr/bin/chromium node tests/browser.cjs
```

`TEST_BASE_URL`で接続先を指定できます（末尾 `/` を含む）。スクリーンショットは一時ディレクトリへ保存します。

## 動作確認（2026-12-12）

- JavaScript構文検査・データ整合性検査：成功
- Chromium：768×1024、1024×768、820×1180、1180×820、390×844、320×568で確認
- 各サイズで8施設の一覧・詳細、身長条件・付き添い条件・公式リンクの種類/別タブ属性、一覧/トップへの復帰を確認
- その他カテゴリー、検索・お気に入り・保護者の準備中画面、直接URL・再読込・履歴・不明IDを確認
- 画像正常読込・意図的な読込失敗時の代替表示を確認
- 横スクロールなし、JavaScript例外なし

Safari実機・WebKit検証、公式リンク先の最新内容・外部サイトの応答は未確認です。

## 今後の課題・未実装

公式情報の定期再確認と更新、画像差し替え時の権利確認、Safari実機検証。検索、自動絞り込み、お気に入り登録、保護者設定保存、図鑑印刷は未実装です。将来の個人設定は端末内保存を想定し、個人情報や具体的な旅行情報を公開コードに保存しません。

`feat/univa-kids-v0.2` を起点に `feat/univa-kids-v0.3` で開発しています。既存ブランチ、main、GitHub Pages設定は変更しません。

## Ver.0.3.1：旧JavaScriptのキャッシュ対策（2026-12-12）

### 調査結果

- GitHub Pages APIで公開元が `feat/univa-kids-v0.3` のルートであることを読み取り確認。
- 最新の成功ビルドは `0dcb67b307e8e45b00bf442732af707810353c14`。修正前のリモートブランチ・ローカルHEADと一致。
- 現行 `data.js` は実在8施設のみで、旧2施設や旧画像への参照なし。`app.js` は `window.UNIVA_DATA.attractions` を参照。
- `index.html` は `defer` 付きで `data.js` → `app.js` の順に読み込む。順序の問題やService Workerの使用はなし。
- CSS/JSの参照URLがVer.0.2と同じで、HTMLだけが更新されると旧JavaScriptがキャッシュから使われる余地があった。
- 新HTML＋旧CSS/JSの組み合わせで、「フッターVer.0.3／旧2件・旧画像・旧注意書き」の症状を再現できた。

公開URL `https://clararinet.github.io/univa-kids/` からHTML・app.js・data.jsの直接取得を試みたが、この開発環境の接続制限（CONNECT 403）で取得できなかった。実配信ファイルの内容・HTTPキャッシュヘッダーとiPad内のキャッシュは照合できていないため、現地での原因をSafariキャッシュと断定はしない。公開ビルドの参照コミットは確認済みであり、検証環境では新旧ファイル混在が症状の原因となることを確認した。

### 最小限の修正

`index.html` のCSS・data.js・app.jsのURLに共通の `?v=0.3.1` を付与し、旧URLのキャッシュと分離。フッター表記をVer.0.3.1に更新した。デザイン、データ、操作処理、画像は変更していない。mainとPages設定も変更していない。

今後CSS/JSを更新するときは、HTMLに記載する3つの版番号も同時に更新する。`defer`とスクリプトの順序は維持する。古いHTML自体を開いている場合は再読み込みして最新版HTMLを取得する必要がある。

### 再現・回帰テスト

```sh
CHROMIUM_PATH=/usr/bin/chromium node tests/cache.cjs
```

`tests/cache.cjs` はローカルHTTPサーバーでVer.0.2のCSS/JSを実際のブラウザーHTTPキャッシュに保存し、新HTML＋旧JSの症状を再現する。キャッシュを消さずに修正版HTMLを取得し、版付き3ファイルの読み込み・8施設と画像・詳細の条件と公式リンク・JavaScript例外なしを検証する。旧URLのデータがキャッシュに残っていることも検証する。テストにはVer.0.2ブランチと修正前Ver.0.3コミットを含むGit履歴が必要。

加えて既存の `tests/data.cjs`、`tests/browser.cjs` を再実行。8施設の条件とリンク、6画面サイズでの遷移、正常画像・画像失敗時の代替表示、横スクロールなし、JavaScript例外なしを確認した。Safari実機・修正後の実配信内容の直接照合は未実施。
