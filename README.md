# ユニバきっず Ver.0.6.3.1

子どもの身体条件や好みに応じて施設を探せる、非公式の子ども専用ポータルです。公式サイトの再現や旅行日程・巡回順の管理を目的としません。写真を収集・転載せず、公式紹介ページへの直接リンクを使います。

## Ver.0.6.3から維持する基本仕様

- 修正済み `feat/univa-kids-v0.6.3`（`8e069c4`）を起点に `feat/univa-kids-v0.6.3.1` で開発。
- ユーザー提供の公式身長制限一覧の登録範囲を基準に、既存8件＋新規9件の17施設を登録。
- 既存8施設のID・実機確認済み公式紹介URLを維持。検索・お気に入り・好み・保護者設定の保存キーと保存形式も維持。
- 他5カテゴリーのデータと図鑑機能は変更しない。mainとGitHub Pages設定も変更しない。
- 新規9施設は共通の自作SVGを使用。「イメージ イラスト」と表示し、画像失敗時の代替表示とクレジットを維持。

## Ver.0.6.3時点の出典（今回の補完は後述）

今回の根拠はユーザーから提供された公式調査情報です。**提供調査日：2026-12-13**。作業環境の現在日付2026-12-12より後であるため、本環境で実際に確認した日とは扱いません。各レコードにも提供情報であることを記録しています。既存情報の出典と確認日は残しています。

- [公式身長制限一覧](https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction)：17施設の身長条件・付き添い定義。エリアの対応はユーザー提供表に従う。
- [ヨッシー利用基準](https://www.usj.co.jp/web/en/us/service-guide/safe/yoshis-adventure)：約5分、ゆっくり移動、緩やかな上り下り・カーブ。
- [ジュラシック利用基準](https://www.usj.co.jp/web/ja/jp/service-guide/safe/jurassic-park-the-ride)：約7分、急降下・急停止、フォグ/スモーク・ストロボ・水の特殊効果。
- [フォービドゥン公式紹介](https://www.usj.co.jp/web/en/us/attractions/harry-potter-and-the-forbidden-journey)：約5分、映像連動の動き、熱風・冷気。

上記4URLへの接続は、環境のプロキシ制限 `Tunnel connection failed: 403 Forbidden` で取得できませんでした。ページ本体の再確認・現地営業確認は行えていません。写真取得は行っていません。

## 登録施設と身長条件

数値はcm。「なし」は確認済み制限なしを意味し、未確認とは区別します。

| 固定ID | 正式名称 | 最低 | 付き添い不要 | 上限 |
| --- | --- | --- | --- | --- |
| mario-kart | マリオカート ～クッパの挑戦状～ | 107 | 122 | なし |
| donkey-kong | ドンキーコングのクレイジー・トロッコ | 107 | 122 | なし |
| yoshi | ヨッシー・アドベンチャー | 92 | 122 | なし |
| minion-ride | ミニオン・ハチャメチャ・ライド | 102 | 122 | なし |
| minion-ice | ミニオン・ハチャメチャ・アイス | 92 | 122 | なし |
| hippogriff | フライト・オブ・ザ・ヒッポグリフ | 92 | 122 | 195 |
| jurassic-park | ジュラシック・パーク・ザ・ライド | 107 | 122 | なし |
| jaws | ジョーズ | なし | 122 | なし |
| minion-mission | ミニオン・ハチャメチャ・ミッション ～大悪党への道～ | なし | 122 | なし |
| forbidden-journey | ハリー・ポッター・アンド・ザ・フォービドゥン・ジャーニー | 122 | 122 | なし |
| flying-dinosaur | ザ・フライング・ダイナソー | 132 | 132 | 198 |
| snoopy-ace | スヌーピーのフライング・エース・アドベンチャー | 92 | 122 | なし |
| flying-snoopy | フライング・スヌーピー | 92 | 122 | なし |
| cupcake-dream | ハローキティのカップケーキ・ドリーム | なし | 122 | なし |
| space-fantasy | スペース・ファンタジー・ザ・ライド | 102 | 122 | なし |
| hollywood-dream | ハリウッド・ドリーム・ザ・ライド | 132 | 132 | なし |
| backdrop | ハリウッド・ドリーム・ザ・ライド ～バックドロップ～ | 132 | 132 | なし |

付き添い者は「精神的・身体的に健康な中学生以上で、対象施設の利用基準を満たす者」。従来の `accompanied` の保存値を維持し、表示を「条件を満たす人」に改めました。付き添い者を単に成人年齢で判定しません。

ジョーズとカップケーキは、自力で座り安定した姿勢を保つことなどの条件を `otherConditions` と子ども向け文に分けて管理し、詳細に注意を表示します。身長だけで利用可能とは断定しません。

## エリア・参考分類

| エリア | 施設 |
| --- | --- |
| スーパー・ニンテンドー・ワールド | マリオカート ～クッパの ちょうせんじょう～、ドンキーコングの トロッコ、ヨッシー・アドベンチャー |
| ミニオン・パーク | ミニオンの ハチャメチャ・ライド、ミニオンの ハチャメチャ・アイス、ミニオンの ミッション |
| ウィザーディング・ワールド・オブ・ハリー・ポッター | ヒッポグリフの コースター、ハリー・ポッターの フォービドゥン・ジャーニー |
| ジュラシック・パーク | ジュラシック・パークの ライド、フライング・ダイナソー |
| アミティ・ビレッジ | ジョーズ |
| ユニバーサル・ワンダーランド | スヌーピーの フライング・エース、フライング・スヌーピー、ハローキティの カップケーキ・ドリーム |
| ハリウッド・エリア | スペース・ファンタジー、ハリウッド・ドリーム、ハリウッド・ドリーム バックドロップ |

好きなタグはユーザー指定の**独自参考分類**です。公式の刺激評価や安全性の判定ではありません。レコードの `basis: editorial`, `status: reference` とカードの「さんこう」で区別します。

| 施設ID | 参考タグ |
| --- | --- |
| mario-kart | キャラクター、ぼうけん |
| donkey-kong | キャラクター、ぼうけん、スピード |
| yoshi | キャラクター、のんびり |
| minion-ride | キャラクター、おもしろい |
| minion-ice | キャラクター、おもしろい |
| hippogriff | まほう、ぼうけん、スピード |
| jurassic-park | きょうりゅう、ぼうけん |
| jaws | ぼうけん |
| minion-mission | キャラクター、ぼうけん |
| forbidden-journey | まほう、ぼうけん |
| flying-dinosaur | きょうりゅう、スピード |
| snoopy-ace | キャラクター、ぼうけん |
| flying-snoopy | キャラクター |
| cupcake-dream | キャラクター、おもしろい |
| space-fantasy | ぼうけん、スピード |
| hollywood-dream | スピード、おんがく |
| backdrop | スピード、おんがく |

一致タグ1件につき1点で並べ替え、同点は登録順を維持します。身体条件で非表示の施設は、好みに一致しても戻しません。お気に入りは非表示時もIDを保持し、条件が戻れば再表示します。

## Ver.0.6.3時点のスキーマと確認範囲（今回の補完は後述）

既存フィールドを維持し、以下を追加・拡張しました。

- `maximumHeightStatus`: `restricted` / `none` / `unverified`。最低身長の同様の状態と併せ、数値がnullでも制限なしと未確認を区別。
- `characteristics` / `specialEffects`: 特徴ID・値・公式/参考区分・確認状態・出典・確認日を持つ配列。空配列は「特徴なし」ではなく「確認済み情報の登録なし」。
- `operations`: `type` は `permanent` / `seasonal` / `suspended` / `closed` / `unverified`、`status` は確認状態。出典と確認日も管理。
- `operatingPeriod`: 既存の開始日/終了日に確認状態・出典・確認日を追加。
- `ageConditions`: 現在は全件null。将来の確認済みレコードは `minimumAge` / `maximumAge` / `status` / `sources` / `checkedAt` で管理。
- 画像・公式紹介/利用条件リンク・正式/子ども向け名称・読み/検索別名・所要時間・確認情報は既存構造を維持。

### 特徴の表示と好み判定

ヨッシー・ジュラシック・フォービドゥンの上記確認済み情報を、短い文と絵文字で表示。ヒッポグリフの既存の急加速・傾き・上昇・落下と約2分も維持しています。正式名称と出典一覧は詳細の保護者向け欄に表示。

**暗さ・音の大きさ・高さ・全体の速さ・怖さ・実際に濡れるか・刺激の強さは全17件で未確認です。** 急加速の記述を全体の速さの評価へ変換せず、水の特殊効果を「必ず濡れる」と判定しません。数値強度を推測で補完しません。その他の施設の所要時間・未登録の動き/特殊効果も未確認です。

これらは `preferenceProfile.features` と `intensity` にnull/未確認として管理。「まだ わからないよ」と案内し、未確認の特徴を理由に安全と判断・強制除外しません。苦手特徴が根拠付き確認済みになった場合は従来の注意/非表示設定を適用します。参考の好きタグだけで苦手判定や刺激の強制非表示は行いません。

### 施設別の確認済み特徴と未確認事項

下表の記載以外の特徴・効果は、存在しないという意味ではなく未確認です。全17件の暗さ・音・高さ・全体速度・怖さ・水濡れ・刺激評価・年齢条件・営業状態・開催日は未確認です。

| 施設ID | 所要時間 | 確認済みの動き/特殊効果 |
| --- | --- | --- |
| mario-kart | 未確認 | 未確認 |
| donkey-kong | 未確認 | 未確認 |
| yoshi | 約5分 | ゆっくり、緩やかな上り下り、カーブ |
| minion-ride | 未確認 | 未確認 |
| minion-ice | 未確認 | 未確認 |
| hippogriff | 約2分 | 急加速、傾き、上昇、落下（既存情報） |
| jurassic-park | 約7分 | 急降下、急停止、フォグ/スモーク、ストロボ、水の特殊効果 |
| jaws | 未確認 | 未確認 |
| minion-mission | 未確認 | 未確認 |
| forbidden-journey | 約5分 | 映像連動の動き、熱風、冷気 |
| flying-dinosaur | 未確認 | 未確認 |
| snoopy-ace | 未確認 | 未確認 |
| flying-snoopy | 未確認 | 未確認 |
| cupcake-dream | 未確認 | 未確認 |
| space-fantasy | 未確認 | 未確認 |
| hollywood-dream | 未確認 | 未確認 |
| backdrop | 未確認 | 未確認 |

### 身体条件・営業状態

身長値は丸めず比較。最低未満・最大超過・付き添い不成立は既存の非表示設定に従って除外します。身長未設定では判定せず候補として表示。年齢は根拠・出典・確認日がある確認済みレコードだけで判定します。その他の条件は注意として表示し、姿勢などを設定から推測しません。

全17件の営業状態・開催開始/終了日は未確認です。来園日の営業を保証しません。未確認の営業施設を含める/除外する保護者設定を維持。今後の恒常/期間限定/休止/終了は、根拠付き確認済みデータだけを判定に使い、確認済み開催期間がある場合にだけ来園日との範囲比較を行います。未確認を恒常営業と扱いません。

## Ver.0.6.3時点のURL（現在の未確認一覧は後述）

既存8施設の紹介URLは変更していません（Ver.0.6.2.1はユーザーによるSafari実機確認済み）。新規9施設の状態は次のとおりです。

| 新規施設ID | 個別紹介URL | 個別利用基準URL |
| --- | --- | --- |
| minion-mission | 未確認（null） | 未確認（null） |
| forbidden-journey | https://www.usj.co.jp/web/en/us/attractions/harry-potter-and-the-forbidden-journey | 未確認（null） |
| flying-dinosaur | 未確認（null） | 未確認（null） |
| snoopy-ace | 未確認（null） | 未確認（null） |
| flying-snoopy | 未確認（null） | 未確認（null） |
| cupcake-dream | 未確認（null） | 未確認（null） |
| space-fantasy | 未確認（null） | 未確認（null） |
| hollywood-dream | 未確認（null） | 未確認（null） |
| backdrop | 未確認（null） | 未確認（null） |

新規の紹介URL未確認8件、個別利用基準URL未確認9件は推測して登録していません。紹介未確認時は「USJの こうしきサイトで さがす」と明示して `https://www.usj.co.jp/web/ja/jp/` へ、利用基準未確認時は `https://www.usj.co.jp/web/en/us/service-guide/safe/height-restriction` へ案内します。紹介と条件を別管理し、従来の青いカメラボタン/枠線ボタン・別タブ・noopener noreferrerを維持。

ジュラシックの利用基準リンクは、今回提供された個別利用基準ページへ更新。紹介URLは従来どおりです。外部ページの表示確認と、ローカルでのURL完全一致/別タブ動作の検証は区別しています。

## 保存・起動

HTML/CSS/JavaScriptの静的サイトで、実行時の外部API・フレームワーク依存なし。`index.html`を開くか以下を使用します。

```sh
python3 -m http.server 3000
```

`http://localhost:3000/`、`#category/rides`、`#attraction/minion-mission` などで確認できます。

保存キーと形式は変更していません。

- `univa-kids.settings.v1`: 年齢・小数身長・来園予定日・付き添い・表示設定。
- `univa-kids.preferences.v1`: 好き/苦手・刺激希望・注意/非表示設定。
- `univa-kids.favorites.v1`: 重複しない施設ID。旧8施設の登録を保持。

個人設定・検索語をURLや外部サーバーへ送信しません。保存不能でもページ内で継続し通知します。設定別リセットは他の保存キーを削除しません。公開コードの初期値は個人情報未設定です。

## Ver.0.6.3の件数回帰基準

`tests/rides063.cjs` は営業・好み・検索・その他条件を適用しない、身長と付き添いの単独検査です。

| 身長 | 付き添い | 実測件数 |
| --- | --- | --- |
| 111.1cm | あり | 13 |
| 111.1cm | なし | 0 |
| 92cm | あり | **8** |
| 107cm | あり | 13 |
| 122cm | なし | 14 |
| 132cm | なし | 17 |

**指定期待値との差：92cm・付き添いありは7件ではなく8件。** 提供表から、ヨッシー、ミニオン・アイス、ヒッポグリフ、ジョーズ、ミニオン・ミッション、スヌーピー・エース、フライング・スヌーピー、カップケーキが該当します。表の条件を変更せず8件で検証しました。他の指定件数は一致。

195cm/198cmの上限を含め、195.1cmでヒッポグリフ、198.1cmでダイナソーを除外。91.99cmと106.99cmでも丸めず判定します。テスト値は利用者の初期値に使っていません。

```sh
node tests/rides063.cjs
node tests/data.cjs
node tests/settings.cjs
node tests/preferences.cjs
node tests/discovery.cjs
node tests/images.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/official-links-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/preferences-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/discovery-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/settings-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/images-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/cache.cjs
```

開発テストのみPlaywright/Chromiumが必要です。キャッシュテストには旧コミット `4716dda` のGit履歴が必要です。

- 17件・既存8ID/紹介URL・他5カテゴリーデータの維持を確認。
- 件数・小数・最大身長・制限なし/未確認、確認済み年齢/期間の仮データ判定、未確認営業・苦手特徴を検証。
- 検索・好み順位・お気に入り登録/解除/非表示復帰・再読込・破損/保存拒否・設定リセットを回帰検証。
- 紹介/条件URLと代替先の完全一致、別タブ・noopenerを検証。外部応答はモックで、実ページの到達確認ではありません。
- 768×1024、1024×768、820×1180、1180×820、390×844、320×568で17詳細・画像・戻る操作を検証。設定・クレジットはiPad縦横とスマートフォンで検証。
- 旧キャッシュの8施設から新版へ更新し、保存済み122cm/付き添いなしの14候補、好み設定、お気に入りを維持。
- JavaScript構文検査と差分空白検査も成功。全テスト成功、横スクロール・JavaScript例外なし。

本版のSafari実機・公開後の配信確認は未実施です。公式サイトへの接続制限により新規資料の現地再確認も未実施。特徴と個別URLの根拠を増やすこと、営業情報の確認、実機検証が継続課題です。写真取得・転載、他カテゴリーの本格登録、図鑑印刷は今回実装しません。

## Ver.0.6.3.1：データ補完と数字・アイコン中心のUI

### 提供情報とCodexの確認範囲

調査日 **2026-12-13** の、ChatGPT側で取得した公式個別ページを整理した**ユーザー提供情報**を採用した。これは本開発環境で独立取得した情報ではない。環境の日付2026-12-12より後の提供日付であり、Codexが実際に確認した日とは区別する。

[公式身長制限一覧](https://www.usj.co.jp/web/ja/jp/attractions/requirements/height-restriction)、[ライダーズガイドPDF候補](https://www.usj.co.jp/tridiondata/usj/ja/jp/files/documents/usj-pdf-riders-guide.pdf)、[ジョーズ利用基準](https://www.usj.co.jp/web/ja/jp/service-guide/safe/jaws)にHEAD接続を試みたが、すべてプロキシのCONNECT 403で取得できなかった。ライダーズガイドPDFはChatGPT側でも未取得で、本実装の根拠に使用していない。写真・動画の取得や転載も行っていない。

### 公式特徴の3値管理

`features.js` に共通feature IDと表示ラベルを定義。施設ごとの `officialFeatures[id]` は `{state, sourceUrls, checkedAt, provenance}` を持つ。

- `present`: 根拠付きで存在を確認した提供情報。
- `absent`: 明示的な不在の根拠がある場合のみ使用。現在の実データには使用していない。
- `unknown`: 未記載/未確認。falseや「安全」に変換しない。

確認できた16施設に特徴を登録し、マリオカートは新たな特徴を追加していない。既存の根拠付きデータは保持し、旧 `characteristics`/`specialEffects`/`preferenceProfile` も互換用に残す。子ども向け表示と苦手判定の主データは `officialFeatures` に統一した。旧根拠を保持した特徴には `retained-prior-evidence` を記録して今回の再確認と区別する。たとえばフォービドゥンの既存の映像連動・熱風・冷気は保持する。

加速と急加速、通常下降と急降下、通常上昇と急上昇、水の演出と水濡れの可能性を別IDにした。高い場所と上昇は同一視しない。怖さと刺激の強さは、根拠不足のため引き続き未確認。

苦手判定の対応：暗さ→`darkness`、大音量→`loudSound`、速さ→`highSpeed`/`rapidAcceleration`、水濡れ→`possibleWetness`。高い場所は `highPlace`/`largeHeightDifference` を使用し、`ascent` だけでは除外しない。`scaryCharacters` は主観で埋めない。確認済みの苦手特徴は注意または非表示にし、注意はカードの3特徴・詳細の6特徴とは別に常時表示する。

`waterEffect`だけのジュラシック等を水濡れ確定として除外しない。水濡れが苦手な場合は確認を促す注意を出して候補に残す。ジョーズとミニオン・アイスは `possibleWetness` が確認済みのため設定に応じて注意/非表示となる。好きなタグの独自参考分類と、公式特徴・刺激評価は分離したまま。

### 所要時間と今回の個別出典

`durationSeconds` を内部の標準値にし、90秒は「90びょう」、整数分は「7ふん」等と表示。待ち時間ではない。既存 `durationMinutes` は互換用に維持する。

マリオカートの現行データには所要時間が未登録だったため、今回の「約5分・既存値」は `durationLegacyCandidateSeconds:300` として保留し、確認済みに格上げしていない。子ども画面は「⏱️ ？」、保護者欄に既存候補値と未再確認の説明を表示する。最低/単独/上限身長は今回すべて既存の数値を維持し、「既存値維持」を新規確認済みへ格上げしていない。

| ID | 表示時間 | 今回の利用基準出典 |
| --- | --- | --- |
| mario-kart | 未確認（既存候補5分） | 再取得なし・既存URL維持 |
| donkey-kong | 約2分 | https://www.usj.co.jp/web/ja/jp/service-guide/safe/donkey-kong-country-ride |
| yoshi | 約5分 | https://www.usj.co.jp/web/ja/jp/service-guide/safe/yoshis-adventure |
| minion-ride | 約25分 | https://www.usj.co.jp/web/ja/jp/service-guide/safe/despicable-me-minion-mayhem |
| minion-ice | 約90秒 | https://www.usj.co.jp/web/ja/jp/service-guide/safe/freeze-ray-sliders |
| hippogriff | 約2分 | https://www.usj.co.jp/web/ja/jp/service-guide/safe/flight-of-the-hippogriff |
| jurassic-park | 約7分 | https://www.usj.co.jp/web/ja/jp/service-guide/safe/jurassic-park-the-ride |
| jaws | 約7分 | https://www.usj.co.jp/web/ja/jp/service-guide/safe/jaws |
| minion-mission | 約7分 | https://www.usj.co.jp/web/ja/jp/service-guide/safe/illuminations-villain-con-minion-blast |
| forbidden-journey | 約5分 | https://www.usj.co.jp/web/ja/jp/service-guide/safe/harry-potter-and-the-forbidden-journey |
| flying-dinosaur | 約3分 | https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-dinosaur/ |
| snoopy-ace | 約1分 | https://www.usj.co.jp/web/ja/jp/service-guide/safe/snoopys-flying-ace-adventure |
| flying-snoopy | 約2分 | https://www.usj.co.jp/web/ja/jp/service-guide/safe/the-flying-snoopy |
| cupcake-dream | 約2分 | https://www.usj.co.jp/web/ja/jp/service-guide/safe/hello-kittys-cupcake-dream |
| space-fantasy | 約10分 | https://www.usj.co.jp/web/ja/jp/service-guide/safe/space-fantasy-the-ride |
| hollywood-dream | 約3分 | https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride |
| backdrop | 約3分 | https://www.usj.co.jp/web/ja/jp/service-guide/safe/hollywood-dream-the-ride-backdrop/ |


### 未確認の個別紹介URL

| ID | 紹介URL | 動作 |
| --- | --- | --- |
| minion-mission | null・今回未再確認 | 公式トップで探す |
| space-fantasy | null・通常版の紹介/営業は未再確認 | 公式トップで探す |
| hollywood-dream | null・今回未再確認 | 公式トップで探す |

他の14施設は根拠付き紹介URLを登録。既存8施設の実機確認済みURLは末尾スラッシュや`index.html`も含め変更していない。今回提供された新規紹介URLを補完し、個別利用基準は17施設すべてに登録済み。紹介・利用基準は別項目を維持する。

### コンパクトUIとアクセシビリティ

- 一覧は80pxのイメージイラスト、子ども向け名、時間/身長の数字、近くに付き添い条件、最大3特徴、星、詳細リンクのみ。紹介文や未確認の長文を繰り返さない。
- 詳細は88〜104pxのイラストと名称、短い紹介1文、数字カード、付き添い、特徴6個、青い「📷 しゃしんを みる」、保護者欄の順。紹介URL未確認なら「こうしきサイトで さがす」。
- 特徴7個目以降は「ほかの とくちょう」のネイティブ`details/summary`で展開。苦手注意は別領域に出し、閉じた詳細や3/6個の枠内だけに隠さない。
- 確認済み特徴0件のマリオカートは空の特徴欄を出さず、短い共通確認案内を残す。記載なしを安全と判断しない。
- 保護者欄は初期状態で閉じ、正式名称、詳しい身長/付き添い定義、姿勢等の条件、未確認特徴、公式利用基準リンク、出典・日付、参考分類、営業未確認、クレジットを格納。
- 同じ名前を通常画面で重複表示しない。アイコンだけに頼らず短いラベルを併記。本文は16〜18px、数字・タイトルは大きくし、文字を縮めて詰め込まない。
- 星52px、選択/要約/ボタンは44px以上を目安とし、キーボード・フォーカス表示に対応。ネイティブ折りたたみが開閉状態を支援技術に伝える。
- 122cm未満の付き添いと122cmちょうどの単独基準を区別。最低身長と単独身長が同じ施設は、その最低身長からを表示。どの場合も他の利用基準の確認導線を残す。

### 比較スクリーンショット

| 画面 | Ver.0.6.3 | Ver.0.6.3.1 |
| --- | --- | --- |
| iPhone相当390×844・ジョーズ | [変更前](docs/screenshots/before-jaws.png) | [変更後](docs/screenshots/after-jaws.png) |
| iPad横相当1024×768・一覧 | [変更前](docs/screenshots/before-list.png) | [変更後](docs/screenshots/after-list.png) |

スクリーンショットはテスト用の未設定状態で撮影し、実利用者の情報を含まない。実写真は取得・転載していない。

### Ver.0.6.3.1の検証結果

```sh
node tests/compact.cjs
node tests/rides063.cjs
node tests/data.cjs
node tests/settings.cjs
node tests/preferences.cjs
node tests/discovery.cjs
node tests/images.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/compact-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/preferences-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/discovery-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/official-links-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/settings-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/images-browser.cjs
CHROMIUM_PATH=/usr/bin/chromium node tests/cache.cjs
```

すべて成功。17ID、既存8紹介URL、身長数値、他5カテゴリーのデータ不変を照合。16施設の根拠付き特徴、マリオカートの未確認維持、ジョーズ/ミニオンの暗さ・音・水濡れ、演出と濡れの区別、unknownの保持を検査した。

身長単独の件数は92cm+付き添い8件、111.1cm+付き添い13件、111.1cm単独0件、122cm単独14件、132cm単独17件。195/198cmの上限と小数境界も維持。これらは既存表の回帰確認であり、公式条件の独立検証ではない。

確認済み特徴の増加により、暗所・大音量が苦手で「非表示」の場合は未設定身長の17候補から10候補になる。水濡れの非表示はジョーズ/ミニオン・アイスが対象で、水演出だけのジュラシックは注意を付けて残る。好きタグの安定順位、検索・お気に入り・直接詳細にも同じ判定を適用する。

768×1024、1024×768、820×1180、1180×820、390×844、320×568で17詳細を検証。コンパクト画像の寸法、カード3/詳細6特徴、保護者閉状態、キーボード開閉、枠外の苦手注意、画像失敗時代替、横スクロールなし・JavaScript例外なしを確認した。実クリックの別タブ検証は外部応答をモックしており、外部ページの表示確認ではない。

Ver.0.6.3のHTTPキャッシュを残した更新でも、身長設定・好み・お気に入りを維持。保存キーと保存形式は変更していない。フッターと全CSS/JavaScriptのURLはVer.0.6.3.1へ更新。キャッシュ検証には旧コミット`8e069c4`の履歴が必要。

構文/差分空白検査も成功。本版のSafari実機、外部ページ本体の再取得、通常版スペース・ファンタジー等の営業確認は未実施。通常版の特徴を期間限定XRライド等へ自動流用しない。main・既存ブランチ・GitHub Pages設定は変更していない。
