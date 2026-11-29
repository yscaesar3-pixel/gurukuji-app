ぐるくじ 第20弾 実機フィードバック対応パッチ
2026-11-29

基準：第19弾の www/index.html / iOSビルド1.8

1) GitHub Desktopで管理している C:\dev\gurukuji-github をバックアップ
2) ZIP内の www/index.html → C:\dev\gurukuji-github\www\index.html へ上書き
3) ZIP内の codemagic.yaml → C:\dev\gurukuji-github\codemagic.yaml へ上書き
4) GitHub Desktopで差分を確認後、masterへコミット・プッシュ
   ※master pushでCodemagicの自動ビルドが始まる設定です。
5) TestFlightで新しいビルドを取得し、下記項目を再確認

変更概要
・セット回転：ルーレットと操作ボタンを画面高に合わせて縮小
・個別回転：リング別ボタンが見えるようにルーレットをさらに縮小
・結果：常設欄をやめ、抽選後に重ね表示するパネルへ変更
   「閉じる」で戻り、後から「結果を見る」で再表示可能
・スタイリッシュ：青緑の光る細線を使ったクールなデザイン
・ダーク：低輝度グラファイト/抑えた緑系。強いネオン光を避ける
・広告：セット回転12回 または 個別回転20回の完成が目安。
   さらに前回表示から10分以上の間隔。バナーはそのまま。
・キラキラ：結果ダイアログに22個の色違い星を表示。設定OFFは非表示
・振動：Capacitor Haptics（iOSネイティブ）利用へ変更。
   本ZIPではCodemagicビルド中に @capacitor/haptics@8.0.2 を導入して
   npx cap sync ios でiOS側に反映する構成です。 
   npm lockfile自体は編集していません。将来の保守時はWindows環境で
   npm install @capacitor/haptics@8.0.2 --save-exact を実行して
   package.json/package-lock.jsonにも正式に記録することを推奨します。

実機で再確認
[ ] 初期画面で縦スクロールなし、バナー広告と重なりなし
[ ] 6リングの文字・回転・停止が正常
[ ] 個別回転で各リングの操作ボタンが見える
[ ] 停止後に結果の重ね表示、閉じる・再表示が正常
[ ] 振動ON：回転開始・停止で反応、OFF：反応なし
[ ] キラキラON/OFFが明瞭に切り替わる
[ ] スタイリッシュ/ダークで文字が読みやすい
[ ] 広告が多すぎず、連続して表示されない
[ ] 保存・履歴・共有・テーマ復元が従来どおり

検証状況
・JavaScript構文：通過
・Codemagic YAML構文：通過
・Chromiumで画像を埋め込んだ375x667/375x812/390x844画面のセット回転、結果パネル開閉：通過
・バナー領域を模擬した375x667/375x812での個別回転レイアウト：通過
・iOSネイティブ振動・実広告の間隔・App Store Connectの署名：未検証
・npmパッケージダウンロードはこの環境ではネットワーク制限で確認不可。
