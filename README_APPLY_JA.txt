ぐるくじ — 採用済みアイコン＆スプラッシュ差分ZIP

適用先（GitHub Desktopが管理するフォルダ）：
  C:\dev\gurukuji-github

適用手順：
  1. ZIPを解凍。
  2. ZIP内の ios フォルダを C:\dev\gurukuji-github にコピーして上書き。
  3. _source_images_backup は元画像の保存用。アプリにはコピー不要です。
  4. GitHub Desktopの変更一覧を確認した後、コミット・プッシュ。
  5. Codemagicでビルドし、TestFlightでアイコン／スプラッシュを確認。

変更するもの：
  ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png
  ios/App/App/Assets.xcassets/AppIcon.appiconset/Contents.json（内容変更なし）
  ios/App/App/Assets.xcassets/Splash.imageset/splash-2732x2732-2.png（1x）
  ios/App/App/Assets.xcassets/Splash.imageset/splash-2732x2732-1.png（2x）
  ios/App/App/Assets.xcassets/Splash.imageset/splash-2732x2732.png（3x）
  ios/App/App/Assets.xcassets/Splash.imageset/Contents.json（内容変更なし）
  ios/App/App/Base.lproj/LaunchScreen.storyboard（画像サイズ情報の修正）

アイコンの黒い角はiOSで不自然に見えないように補正。
スプラッシュは縦長画像に合わせてアセットを変換。
画面比率によって左右の一部が切れることがあるためTestFlightで要確認。
既存のゲームロジック・アプリID・広告・証明書・codemagic.yamlは変更していません。
