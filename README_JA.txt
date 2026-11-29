ぐるくじ Haptics ネイティブ連携修正 (診断第2弾)

原因候補:
・以前のHTMLは window.Capacitor.Plugins.Haptics にしかアクセスしておらず、
  Capacitor 8 のネイティブブリッジが正常でもプラグイン未登録と誤判定する可能性があります。
・ビルド時に動的追加したプラグインは、iOSへ同期できているか確認が必要です。

適用するファイル（両方とも必要）:
  www/index.html   -> C:\dev\gurukuji-github\www\index.html
  codemagic.yaml   -> C:\dev\gurukuji-github\codemagic.yaml

操作:
1. 上記2ファイルを上書きします。
2. GitHub Desktopで差分を確認してコミット・プッシュします。
3. Codemagicログの Install npm dependencies / Sync Capacitor iOS project を確認します。
   特に Haptics plugin installed: 8.0.2 と Haptics がプラグイン一覧にあることを確認します。
4. TestFlightで新ビルドに更新して「振動テスト」を押します。
5. 失敗する場合、テスト画面のメッセージとCodemagicの該当ログを共有してください。

注意:
・Mac/iOS上での実ビルドはこの環境では検証できません。
・今回はソースの package.json/package-lock.json は変更しません。
  プラグインはCodemagic上で8.0.2を固定してインストールし、CI環境内でlockfileを更新します。
  将来はWindowsで npm install --save-exact @capacitor/haptics@8.0.2 を実行して
  package.json と package-lock.json をGitへコミットし、Codemagicを npm ci 一本に戻すのが望ましいです。
