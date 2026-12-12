# ユニバきっず Ver.0.6.2.1

6歳程度の子どもがUSJについて楽しく調べるための非公式Webポータルです。子どもの身体条件や好みに応じて施設を探すためのサイトで、USJ公式サイトを再現するものではありません。写真・動画は公式サイトで閲覧する方針です。写真の収集・転載は開発対象にしません。

## 今回の実装

- Ver.0.3.1のトップ、配色、6カテゴリー、画面遷移を維持
- 検索（表記ゆれ対応・おすすめキーワード）と端末内に保存するお気に入り
- 保護者設定の保存・変更・リセット、身長/付き添い条件と営業未確認情報による候補の表示切り替え
- 子ども向け名称・文章と、カード下端に揃えた「もっと みる」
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
| settings.js | 入力検証、端末内保存、共通の絞り込み判定 |
| discovery.js | 検索の正規化・お気に入りの保存処理 |
| tests/discovery.cjs | 検索表記ゆれ・保存データの検査 |
| tests/discovery-browser.cjs | 検索とお気に入りの連携・操作検証 |
| tests/settings.cjs | 判定境界・入力・保存失敗の単体テスト |
| tests/settings-browser.cjs | 設定画面・保存・非表示詳細などの操作テスト |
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
- その他カテゴリー、検索・お気に入り・保護者画面、直接URL・再読込・履歴・不明IDを確認
- 画像正常読込・意図的な読込失敗時の代替表示を確認
- 横スクロールなし、JavaScript例外なし

Safari実機・WebKit検証、公式リンク先の最新内容・外部サイトの応答は未確認です。

## 今後の課題・未実装

公式情報の定期再確認と更新、画像差し替え時の権利確認、Safari実機検証。図鑑印刷、写真差し替え、他カテゴリーの本格登録、未確認の営業情報や刺激の強さによる判定は未実装です。個人設定は端末内に保存し、個人情報や具体的な旅行情報を公開コードに保存しません。

Ver.0.6.2（`06c6bb4`）を起点に `feat/univa-kids-v0.6.2.1` で開発しています。既存ブランチ、main、GitHub Pages設定は変更しません。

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

### 当時の検証

新HTMLと旧JavaScriptによる症状を再現し、URL版番号による復旧を確認した。現在の `tests/cache.cjs` はVer.0.6.2からVer.0.6.2.1への更新検証に更新している。

## 保護者設定と絞り込み仕様（Ver.0.4から維持）

初期値は年齢・身長・来園予定日が未設定、付き添いなし、条件不一致を非表示、営業未確認も候補に含める。特定の家族の情報は含めない。初期状態では8施設を「未設定の候補」として表示し、利用可能とは判定しない。

- 年齢：0〜120の整数、身長：0.1〜300cmの小数第1位まで、日付：有効な年月日。いずれも空欄にできる。これらの入力範囲はデータ入力上の検証であり、施設の利用条件ではない。
- 空欄は身長0cmに変換しない。不正な入力は保存せず、前回の保存済み設定を維持する。
- `localStorage` の `univa-kids.settings.v1` に版付きJSONを保存する。設定は端末・ブラウザ・サイトのオリジンごとで、URLや外部通信に含めない。
- 読込拒否・破損データでは未設定へ戻して通知。保存できないときも現在のページ内で設定を使える。削除失敗はその旨を通知し、再読込で旧設定が戻る可能性を知らせる。
- 保存・変更後に表示対象数と理由を更新する。未保存の入力は反映しない。リセットはこのサイトの設定キーだけを削除する。
- 身長未設定では身長判定をしない。設定時は既知の最低/最大身長と単独利用可能身長・付き添い境界を比較する。付き添いありは「条件を満たす大人と利用する」という保護者の設定として扱う。
- 最低身長の制限なしと未確認は区別する。判定に必要な最低身長または単独利用可能身長が未確認の場合は利用可能と扱わず、身長設定済み・非表示設定ONなら除外する。
- 最大身長が登録されている施設は上限も判定する。上限未登録などの未確認情報は確認欄に残す。既知の条件に合うことは、すべての条件に合うという意味ではない。
- 「非表示」をOFFにした場合は条件不一致の施設も調べる候補として表示するが、利用できると表示しない。
- 営業確認のための期間データがない、または休止状況が未確認の場合は営業未確認として扱う。「候補に含める」OFFなら除外する。現在は全8施設が営業未確認のため0件になる。
- 年齢・来園予定日は保存のみ。必要な公式データがないため自動判定しない。暗さ・音・刺激も判定に使わない。
- 一覧と詳細への直接アクセスに同じ判定を適用する。非表示の詳細は画像・紹介・利用条件を出さず案内を表示する。0件でも設定への案内を出す。
- 保護者画面は全施設を対象に、登録・表示・非表示件数、非表示施設名と理由、未確認事項を表示する。

### 子ども向け表示・キャッシュ

一覧は子ども向け名称を使い、詳細は正式名称も併記する。紹介・条件文はやさしい表記に変更し、身長以外の条件を確認する注意書きを維持した。施設ID・公式情報・画像は維持している。カード内を縦のFlex配置にし、ボタンを同じ行の下端に揃えた。名称を読みやすい単位に分け、長い単位は画面内で折り返す。

Ver.0.4時点ではHTMLのCSS・data.js・settings.js・app.jsをすべて `?v=0.4` で読み込んでいた。現在の版番号は下記Ver.0.5の節に記載。今後も変更時は全読み込みURLの版番号を同時に更新する。古いHTML自体が残っている場合には再読み込みが必要。

### テスト結果（2026-12-12）

```sh
node tests/data.cjs
node tests/settings.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/settings-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/cache.cjs
```

すべて成功。テストの数値は架空の検証値で、初期設定には使用していない。

- 身長未設定・100/107/111.1/122cm・最大身長超過（196cm）、付き添いあり/なしを確認。
- 付き添いありでは100cmで4件、107/111.1/122cmで8件、196cmで7件。付き添いなしで122cm未満は0件。
- 未確認の最低身長を持つテスト用施設、営業未確認を含める/除外する場合、0件案内を確認。
- 不正値・小数桁数・不正日付、空欄、保存・変更・再読込・リセット、非表示詳細への直接アクセス、非表示理由を確認。
- localStorageの読込・保存・削除拒否、破損JSONでも例外による停止なし。
- 保存操作中の外部リクエスト0件、URLへの個人設定追加なし。
- 768×1024、1024×768、820×1180、1180×820、390×844、320×568で既存操作、8詳細・公式リンク、画像正常/失敗時を確認。保護者画面は768×1024、1024×768、390×844、320×568で確認。
- Ver.0.3.1のCSS/JSを実際のHTTPキャッシュに残し、削除せずVer.0.4の版付きファイル・設定画面・8施設へ更新できることを確認。
- 横スクロール・JavaScript例外なし。構文検査・差分空白検査も成功。

Safari実機・WebKitテストと公開後の実配信確認は未実施。公式情報・営業情報は今回追加確認していない。利用条件の最新確認とSafari実機検証は継続課題。キャッシュテストには旧版コミット `e584481` のGit履歴が必要。

## Ver.0.5：検索・お気に入り

### 検索仕様

トップと検索結果画面から検索できる。実在施設の正式名称・子ども向け名称・`reading`（読み仮名）・`searchAliases`（別名）・エリア・紹介文・`searchKeywords` を対象に部分一致する。NFKCで全半角を揃え、カタカナをひらがなに変換し、英字を小文字化、空白を除去して比較する。空欄は入力案内、0件は別の言葉を試す案内を表示する。

`data.js` の `searchSuggestions` でおすすめボタンを管理する。現在は「まりお・みにおん・きょうりゅう・さめ・まほう」。施設追加時は読み・別名・キーワードも更新する。他カテゴリーの架空サンプルは検索・お気に入りの対象にしない。

検索語はメモリ内だけで保持し、URL・localStorage・外部サーバーに保存しない。検索画面を再読み込みした場合は空欄から始める。検索語はHTMLとして解釈しないようエスケープする。

### お気に入りと保存仕様

- 画像付き一覧・検索結果・詳細の52pxの星ボタンで登録/解除。白抜き☆と塗りつぶし★、`aria-pressed`と操作名で状態を示す。
- カードリンクと星ボタンは別要素。ボタンはリンクの中に入れず、星操作で詳細へ遷移しない。
- 登録/解除の短い通知をライブ領域に表示する。お気に入り画面は登録総数と現在表示できる件数を示し、0件の案内を用意する。
- 施設IDを重複なしで保存し、アプリ上の登録数上限は設けない。ブラウザの保存容量制限を受けた場合は保存失敗として通知する。
- 保存キーは `univa-kids.favorites.v1`。形式は `{ "version": 1, "ids": ["施設ID", ...] }`。保護者設定の `univa-kids.settings.v1` は変更しない。
- 破損JSON・型不正・読込拒否時は空の状態で継続し、警告を表示する。読み込んだIDの重複は除き、登録データに存在しないIDは表示対象にしない。
- 保存できない場合もページ内では星の操作を継続し、再読み込み後には保持されないことを通知する。
- 画面間の状態を共有し、同じオリジンの別タブの変更は `storage` イベントで同期する。同時書き込みの競合解決は行わず、最後の保存を採用する。
- 保護者設定リセットはお気に入りキーを削除しない。お気に入りの内容・検索語を外部へ送信しない。

検索結果・お気に入り・詳細は既存の共通判定を使う。条件変更で非表示となっても星の登録は残し、条件を満たすと復帰する。保護者画面では非表示のお気に入り名と理由を確認できる。子ども向け画面に非表示施設の名称やカードは出さない。

### キャッシュ更新とテスト結果（2026-12-12）

フッターをVer.0.5、CSS・data.js・settings.js・discovery.js・app.jsのURLをすべて `?v=0.5` に更新。

```sh
node tests/discovery.cjs
node tests/settings.cjs
node tests/data.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/discovery-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/settings-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/cache.cjs
```

すべて成功。JavaScript構文検査と `git diff --check` も成功。

- ひらがな/カタカナ/半角カナ、全角英字、英字大小、空白、部分一致、読み・エリア・紹介文・キーワード、空欄・0件・おすすめボタンを検証。
- 星の登録・解除、登録通知、詳細への誤遷移なし、一覧/検索/詳細間と別タブ間の同期、再読み込み後の維持を確認。
- お気に入り登録後に身長100cm+付き添いありへ変更するとマリオカートを非表示、122cmに戻すと復帰。設定リセット後も登録維持。
- 破損JSON・重複ID・不存在ID・localStorage拒否でも停止なし。
- 768×1024、1024×768、390×844、320×568で検索・お気に入りの横スクロールなし。既存機能はさらに820×1180、1180×820でも確認。
- Ver.0.4のCSS/JSを実HTTPキャッシュに残したままVer.0.5を読み込み、新しい星・検索関連スクリプトを取得。旧版で保存した身長設定を維持することを確認。
- 保護者設定・絞り込み・非表示詳細・画像読込失敗の回帰テストも成功。JavaScript例外なし。

Safari実機と公開後の配信確認は未実施。キャッシュテストは旧コミット `02a511e` の履歴を必要とする。図鑑印刷、写真差し替え、他カテゴリーの本格登録、年齢・来園予定日による新しい自動判定は実装していない。

## Ver.0.6.1の記録：画像クレジットと当時の写真導入検討（現在は収集対象外）

**採用写真は0点です。** 指定されたCommons個別ファイルページ8件へのアクセスは、2026-12-12にすべて環境のプロキシで `Tunnel connection failed: 403 Forbidden` となりました。個別ページも写真本体も取得できていません。撮影者・撮影日・ライセンスの再確認、写真内容の目視確認、第三者の権利・追加制限の注意書き確認は未実施です。接続制限を回避したり、別の未確認画像を代用したりしていません。

### 未採用候補と理由

下記の撮影者・日付・ライセンスは**ユーザーが提供した候補情報**であり、本開発で再確認した情報ではありません。全件、上記の403により取得・再確認できなかったため未採用です。

| 対象 | 候補ファイル（出典ページ） | 提供された撮影者 / 撮影日 / ライセンス |
| --- | --- | --- |
| ミニオン・ハチャメチャ・ライド | [Despicable_Me_Minion_Mayhem_(Universal_Studios_Japan).jpg](https://commons.wikimedia.org/wiki/File:Despicable_Me_Minion_Mayhem_(Universal_Studios_Japan).jpg) | Christophe95 / 2018-09-21 / CC BY-SA 4.0 |
| ミニオン・ハチャメチャ・アイス | [Freeze_Ray_Sliders_at_Universal_Studios_Japan.jpg](https://commons.wikimedia.org/wiki/File:Freeze_Ray_Sliders_at_Universal_Studios_Japan.jpg) | Christophe95 / 2018-09-21 / CC BY-SA 4.0 |
| ジュラシック・パーク・ザ・ライド | [Jurassic_Park_The_Ride_(Universal_Studios_Japan).jpg](https://commons.wikimedia.org/wiki/File:Jurassic_Park_The_Ride_(Universal_Studios_Japan).jpg) | Christophe95 / 2018-09-21 / CC BY-SA 4.0 |
| ジョーズ候補09 | [Jaws_at_Universal_Studios_Japan_09.jpg](https://commons.wikimedia.org/wiki/File:Jaws_at_Universal_Studios_Japan_09.jpg) | Jeremy Thompson / 2011-06-16 / CC BY 2.0 |
| ジョーズ候補08 | [Jaws_at_Universal_Studios_Japan_08.jpg](https://commons.wikimedia.org/wiki/File:Jaws_at_Universal_Studios_Japan_08.jpg) | Jeremy Thompson / 2011-06-16 / CC BY 2.0 |
| ジョーズ候補11 | [Jaws_at_Universal_Studios_Japan_11.jpg](https://commons.wikimedia.org/wiki/File:Jaws_at_Universal_Studios_Japan_11.jpg) | Jeremy Thompson / 2011-06-16 / CC BY 2.0 |
| ドンキーコングのエリア入口 | [Entrance_to_Donkey_Kong_Country.jpg](https://commons.wikimedia.org/wiki/File:Entrance_to_Donkey_Kong_Country.jpg) | Avatar5991 / 2025-04-23 / CC BY-SA 4.0 |
| トップページ任意候補 | [USJ_Entrance_2026.jpg](https://commons.wikimedia.org/wiki/File:USJ_Entrance_2026.jpg) | Sakai Yayoi / 2026-10-01 / CC0 1.0 |

ジョーズの3枚は内容を確認できず、選定していません。ドンキーコング候補は提供情報ではエリア入口写真で、将来採用する場合も施設本体の写真として扱いません。トップページも仮イラストのまま維持しています。マリオカート・ヨッシー・ヒッポグリフは指示どおり仮イラストを維持しています。

### 実装内容と画像データ

- 既存SVG8点をそのまま使用。新たな写真ファイルの保存・画像加工・容量最適化は行っていません（取得写真がないため）。
- 画像データに `kind`（`facility-photo` / `area-photo` / `placeholder`）、`photographer`、`creator`、`photographedAt`、`sourcePageUrl`、`licenseName`、`licenseUrl`、`modifications`、`verification` を追加。既存の `path`、`alt`、`source`、`usageTerms` も維持。
- 現在は全件 `placeholder`。撮影者・撮影日・Commons出典・CCライセンスは `null` にし、未採用候補の権利情報を仮イラストへ誤って付けていません。制作者とオリジナルSVGの利用条件を表示します。
- 一覧・検索・お気に入り・詳細が同じ画像データを使用。種別ごとに「しゃしん」「エリアの しゃしん」「かりの がぞう」の表示を用意し、現在は仮画像表示のみです。
- 詳細に画像クレジット、フッターにクレジット一覧 `#credits` へのリンクを追加。保護者設定で非表示の施設はクレジット一覧でも表示しません。
- 将来、写真を採用した際は撮影者・撮影日・個別出典ページ・ライセンス名/URL・加工内容を同じレコードから詳細/一覧クレジットに表示できます。図鑑印刷にもこのデータを再利用する設計です。印刷自体は未実装です。
- 写真表示には `object-fit: contain` を使用し、元の縦横比を維持して表示時の切り抜きを避けます。現時点で実写真による見た目・容量の検証はできていません。
- 外部画像への直接参照なし。画像失敗時の代替表示を維持。写真採用時は実ファイルと権利表示を確認してから `verification.status: 'verified'` に更新します。

写真導入時には個別ページの注意書き・第三者の権利を含めて確認し、画像本体を見て選定したうえでローカル保存・Web用最適化を行ってください。リサイズ・形式変換・トリミングも加工内容に記載し、CC BY-SA画像を改変する場合は同等のライセンスで提供・表示します。既存レコードを埋めるだけでは権利確認完了とはみなしません。

### 検証結果

```sh
node tests/images.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/images-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/discovery-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/cache.cjs
```

すべて成功。既存のデータ・検索・設定の単体テスト、JavaScript構文検査、`git diff --check` も成功。

- クレジット一覧/詳細、種別表示、設定による非表示、画像読込失敗時の代替表示を768×1024、1024×768、390×844、320×568で確認。
- 既存の6サイズ回帰テスト（上記に820×1180、1180×820を追加）で一覧・詳細・検索・お気に入り・設定連携を確認。
- 旧Ver.0.5のCSS/JSをHTTPキャッシュに残したまま、`v=0.6.1` のファイルへ更新。保存済みの身長設定とお気に入りIDが保持されることを確認。
- 横スクロール・JavaScript例外なし。Safari実機と公開後の配信確認は未実施。

フッターと全CSS/JavaScriptのURLをVer.0.6.1に更新しました。保存キーと既存ブランチ・main・Pages設定は変更していません。実写真の採用と、採用後の権利表示・画質・容量・Safari実機確認は、接続可能な環境での継続課題です。キャッシュテストには旧コミット `09eb646` の履歴が必要です。

## Ver.0.6.2：子どもの好みと公式サイトへの導線

### 方針と画面

実写真の収集・転載は行わない。自作SVG8点と画像クレジット構造は維持し、画面のラベルを「イメージ イラスト」に変更。実施設の写真ではないことを明記した。写真・動画を探す際は公式サイトへ案内する。

施設詳細に「こうしきサイトで もっと みる」「おうちの ひとと りようじょうけんを かくにんする」を追加。`officialLinks.introduction` と `officialLinks.requirements` を分離し、出典登録済みのURLだけを使用する。

- 公式紹介ページが確認済みなのはヨッシー・ヒッポグリフ。紹介ボタンは紹介ページ、条件ボタンはそれぞれの利用基準へ進む。
- その他6施設は紹介URLを登録せず、未確認である旨とリンク先の種類を表示して、確認済み利用基準または共通の身長制限一覧へ案内する。
- すべて別タブで開き、`noopener noreferrer` を設定する。URLを推測して作成していない。確認日は既存のユーザー提供情報（2026-12-12）を引き継ぎ、今回の外部サイト再確認は行っていない。

### 好み設定と保存

トップの「じぶんに ぴったりの のりものを さがす」から `#preferences` を開く。好きなこと9種類、苦手なこと6種類を複数選択できる。ドキドキの強さは4段階から1つ、確認済みの苦手特徴は注意表示/非表示のいずれかを選ぶ。

`preferences.js` で判定・保存を描画から分離した。保存キーは `univa-kids.preferences.v1`、内容は `{version:1,value:{likes:[],dislikes:[],intensity:'any',dislikeAction:'warn'}}`。初期値は選択なし・何でも見たい・注意表示。好みだけのリセットはこのキーだけを削除し、身長などの設定やお気に入りを変更しない。保存失敗時はページ内で継続して通知し、破損・不正形式は初期状態に戻す。別タブ変更も同期する。外部送信やURLへの個人設定追加はしない。

### 身体条件と好みを分けた判定

身体条件は既存 `settings.js` のまま先に適用する。年齢・来園日は判定に必要な公式データが未登録のため保存のみで、自動判定には使わない。

好きなタグの一致1件につき1点を加え、合計点が高い順に並べる。同点なら通常の登録順を維持する。好みリセット後は通常順へ戻るが、身体条件による非表示は維持する。順位は一覧・検索結果・お気に入りで共通。詳細への直接アクセスにも身体条件と好みの非表示を適用し、非表示のお気に入り登録は削除しない。保護者画面にも非表示理由を表示する。

特徴・刺激の判定は `status:'verified'`、`basis:'official'`、確認日と出典がある数値データのみ使用する。特徴の値は0〜3（0=その特徴なし、1〜3=存在・程度）を扱い、苦手特徴が1以上の場合に注意または非表示にする。刺激の強さは「のんびり」なら1以下、「少し」なら2以下、「いっぱい」なら3以下、「何でも」は強さで除外しない。これはアプリ上の比較用表現であり、USJの公式評価スケールとは主張しない。今後登録する際も公式の記述で裏付けられる範囲だけを数値化し、単なる体感推測を公式データにしない。

**現在、暗さ・音・高さ・スピード・怖さ・水濡れ・刺激の強さは全8施設で未確認。** 選択に関係なく、未確認の特徴は「ない」「安全」と扱わず、候補に残して未確認と注意文を表示する。そのため現在の実データでは、苦手項目と刺激選択による除外は起こらない。強い/弱いと推測して穴埋めしていない。

### 分類とデータ構造

各施設の `preferenceProfile` に以下を追加した。

- `tags`: `{id,basis,status,sources,checkedAt,note}` の配列。`basis:'editorial'`・`status:'reference'` は主観的な参考分類であり、公式な刺激評価と区別する。
- `features`: `darkness`, `sound`, `height`, `speed`, `fear`, `wetness`。それぞれ `{value,status,basis,sources,checkedAt}` を管理する。
- `intensity`: 同じ構造で刺激の強さを管理する。

参考タグは既存の施設名・ユーザー提供の紹介文から次のように分類した。各レコードに出典と編集日（2026-12-12）、参考分類である旨を保存し、カードの一致理由にも「さんこう」と表示する。

| 施設 | 編集上の参考タグ |
| --- | --- |
| マリオカート | スピード（レースのテーマ）、キャラクター |
| ドンキーコング | ぼうけん、キャラクター |
| ヨッシー | ぼうけん、キャラクター、のんびり（紹介文の「ゆっくり」） |
| ミニオン2施設 | キャラクター、おもしろい |
| ヒッポグリフ | まほう |
| ジュラシック・パーク | ぼうけん、きょうりゅう |
| ジョーズ | ぼうけん |

タグは好みに合わせた探索の補助で、速さ・恐怖感・安全性の保証ではない。「みずあそび」「おんがく」は現時点でタグ登録せず、好みとして選択できても一致数で上位にする施設はない。

### テスト結果（2026-12-12）

```sh
node tests/preferences.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/preferences-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/discovery-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/images-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/cache.cjs
```

すべて成功。既存のデータ・身体条件・検索・画像メタデータの単体検査と構文/差分検査も成功。

- 好みの複数選択、保存/再読込/リセット、参考理由と順位、同点順維持、未確認値を除外理由にしない動作を確認。
- 確認済み特徴の非表示/注意、刺激による除外は隔離した架空のテストデータで検証。本番データの未確認値は変更しない。
- 身長100cm+付き添いありと好みを組み合わせ、検索・お気に入り・詳細の連携を確認。好みリセット後も身体条件とお気に入りを維持。
- 紹介/条件の公式リンク先と別タブ属性、画像クレジット・代替表示を確認。
- 好み画面は768×1024、1024×768、390×844、320×568、既存一覧/詳細はさらに820×1180、1180×820で検証。横スクロール・JavaScript例外なし。
- Ver.0.6.1のHTTPキャッシュを残したまま、新版の全スクリプトとCSSへ更新。保存済み保護者設定・お気に入りを維持。

フッター・全CSS/JavaScriptのURLはVer.0.6.2に更新。Safari実機と公開後の配信確認は未実施。写真の取得・転載は今後の課題からも外し、公式情報の確認・特徴データの充実・Safari実機検証を継続課題とする。キャッシュ検証には旧コミット `e30aaa4` の履歴が必要。

## Ver.0.6.2.1：公式紹介ページへの直接リンク

ユーザー提供の「2026-12-12にChatGPT側で確認した公式紹介ページURL」を登録した。本開発環境で確認したURLとは区別し、各 `officialLinks.introduction` に確認日・確認方法・提供経緯を記録している。

| 施設ID | 公式紹介ページ |
| --- | --- |
| mario-kart | https://www.usj.co.jp/web/ja/jp/attractions/mario-kart-koopas-challenge |
| donkey-kong | https://www.usj.co.jp/web/ja/jp/attractions/donkey-kong-country-ride |
| yoshi | https://www.usj.co.jp/web/ja/jp/attractions/yoshis-adventure |
| minion-ride | https://www.usj.co.jp/web/ja/jp/attractions/despicable-me-minion-mayhem/index.html |
| minion-ice | https://www.usj.co.jp/web/ja/jp/attractions/freeze-ray-sliders/ |
| hippogriff | https://www.usj.co.jp/web/ja/jp/attractions/flight-of-the-hippogriff |
| jurassic-park | https://www.usj.co.jp/web/ja/jp/attractions/jurassic-park-the-ride |
| jaws | https://www.usj.co.jp/web/ja/jp/attractions/jaws/ |

全8施設のメインボタンを「📷 こうしきサイトで もっと みる」に統一し、上記紹介URLへ直接リンクする。補足は「しゃしんや のりものの ようすを みてみよう！」。青色の大きなボタンにした。動画の掲載を保証する表現は使わない。

サブボタンは「りようじょうけんを かくにんする」、補足は「おうちの ひとと いっしょに」。控えめな枠線付きとし、既存の `officialLinks.requirements` をそのまま使用する。利用基準ページ未登録の施設は従来どおり共通の身長制限一覧へ進む。その種類も表示する。

紹介URLと利用条件URLは別々のデータ項目を維持し、両ボタンに `target="_blank"` と `rel="noopener noreferrer"` を設定した。旧 `officialUrl` は互換用の既存データとして残すが、この2ボタンの描画には使わない。Ver.0.6.2の「紹介ページ未確認時の代替リンク」動作は今回廃止した。

### 検証と制限

- 8施設それぞれの紹介URLを、末尾スラッシュ・`index.html`を含め提供値と完全一致で検証。利用条件URLが変更されていないこと、紹介先と混同していないことを確認。
- Chromiumの実クリックで両ボタンが別タブを開くことと、`window.opener`が`null`になることを確認。外部応答はテスト用HTMLに置き換えており、外部ページが表示できたという検証ではない。
- 外部ページへの接続は別途8URLを試行したが、すべて環境の接続制限 `Tunnel connection failed: 403 Forbidden` により未確認。写真・動画の取得は行っていない。
- 768×1024、1024×768、820×1180、1180×820、390×844、320×568で、既存一覧・全8詳細・条件・検索入口・戻る操作・画像代替表示を回帰検証。
- 検索・好み・身長と付き添いの絞り込み・お気に入り・保存の連携テストが成功。JavaScript例外・横スクロールなし。
- 旧Ver.0.6.2のHTTPキャッシュから新版へ更新でき、保存済みの身長設定・お気に入りIDを維持することを確認。設定・お気に入り・好みの保存処理と保存キーは変更していない。
- フッターと全CSS/JavaScriptの読み込みURLをVer.0.6.2.1へ更新。旧キャッシュテストは旧コミット`06c6bb4`の履歴を使用する。

```sh
CHROMIUM_PATH=/usr/bin/chromium node tests/official-links-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/preferences-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/discovery-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/cache.cjs
```

既存のデータ・身体条件・検索・好み・画像の単体テスト、構文検査、差分空白検査も成功。Ver.0.6.2はユーザーによるSafari実機確認済みとの報告あり。本修正Ver.0.6.2.1のSafari実機・外部ページの最終表示確認は未実施。イメージイラスト、施設の利用条件や好み分類、main、既存ブランチ、Pages設定は変更していない。
