ぐるくじ Haptics 診断パッチ（第20弾適用済みの状態が前提）

上書き先：
www/index.html -> C:\dev\gurukuji-github\www\index.html
codemagic.yaml -> C:\dev\gurukuji-github\codemagic.yaml

目的：
・設定→演出設定の「振動テスト」からネイティブHapticsを直接呼ぶ
・プラグイン未登録／呼び出しエラーを画面に表示する
・CodemagicのログにHaptics導入バージョンとcap ls iosの結果を出力する
・振動ON/OFFの通常動作は維持（ただし通常時の強さを少し強めた）

注意：このZIPは振動原因を明確化するための診断パッチです。動作を保証するものではありません。
Codemagicビルドログで「Haptics plugin installed」とcap ls iosの結果を確認してください。
TestFlightでは「設定→演出設定→振動テスト」を押して、表示された文言と触感を報告してください。
アイコンとスプラッシュ、広告、署名設定は変更していません。
