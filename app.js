(() => {
  const I18N = {
    ja: {
      "nav.ai": "AI検証ループ",
      "nav.showcase": "作品例",
      "nav.benchmarks": "ベンチマーク",
      "nav.features": "機能",
      "nav.start": "始め方",
      "hero.badge": "AI-NATIVE 2D & 3D GAME ENGINE",
      "hero.star": "GitHub で Star",
      "hero.title": "AIの速さを、<br />ゲームの完成度へ。",
      "hero.subtitle":
        "Flix_GE は、AI との実装を型・自動リプレイ・画素差・Tape 動画レビューで確かめながら進めるゲームエンジンです。2D・HD-2D・3D を、PC から Web まで高い品質で仕上げます。",
      "hero.ctaLoop": "一文で始める",
      "hero.ctaDemo": "ブラウザで遊ぶ",
      "hero.pill1": "純粋関数 × 不変 World",
      "hero.pill2": "型・リプレイ・画素差ゲート",
      "hero.pill3": "2D / HD-2D / Retro 3D",
      "hero.pill4": "WebGPU + WebAssembly",
      "common.copy": "コピー",
      "common.copied": "コピー済み ✓",
      "prompt.support": "Claude / Codex 対応",
      "prompt.claude": "Claude",
      "prompt.codex": "Codex",
      "prompt.text":
        "Flix Game Engine でゲームを作りたいです。https://flixge.dev/ai-setup/ の手順でセットアップして、作りたいゲームを私に聞いてから 1 本作り、動くところを見せてください。",
      "prompt.copy": "この一文をコピー",
      "prompt.note": "コマンドは不要。AI が必要な物を入れ、作りたいゲームを聞いて、作って見せます。",
      "ogp.title": "Flix_GE OGP",
      "ogp.brand": "Flix_GE",
      "ogp.headline": "AIの速さを、ゲームの完成度へ。",
      "ogp.eyebrow": "PASTE THIS INTO YOUR AI APP",
      "ai.kicker": "MACHINE-VERIFIED AI WORKFLOW",
      "ai.title": "AIに実装を任せても、壊れたら止められる理由",
      "ai.desc": "各ステップをクリックして、AI との協働ループを確認できます。",
      "loop.1.title": "AI に伝える",
      "loop.1.desc": "言葉か画面の囲みでサクッと依頼",
      "loop.2.title": "すぐ変わる",
      "loop.2.desc": "再起動なしで手触りをその場調整",
      "loop.3.title": "自動で安心チェック",
      "loop.3.desc": "崩れやバグを機械が先に見つける",
      "loop.4.title": "どこでも遊べる",
      "loop.4.desc": "1回作れば PC・Web・スマホへ",
      "wf.p1.u1": "「ボスの攻撃をもっと派手にして、ここの当たり判定を少し優しくして！」",
      "wf.p1.chip": "📍 プレイ画面の囲み ＆ 状態を自動添付",
      "wf.p1.a1": "「了解！演出と判定データを更新して、壊れてないか自動チェックまで回しておきます」",
      "wf.p1.chip2": "✓ 難しい専門用語で説明しなくてOK",
      "wf.p2.s1": "ジャンプの気持ちよさ",
      "wf.p2.s2": "エフェクトの派手さ",
      "wf.p2.s3": "夜のランタンの明るさ",
      "wf.p2.badge": "保存した瞬間に即反映",
      "wf.p2.desc": "数値や見た目の設定がコードの外にあるから、ゲームを再起動せずにテンポよく手触りを追い込めます。",
      "wf.p3.c1.t": "エラーなし",
      "wf.p3.c1.d": "動く前にミスを検出",
      "wf.p3.c2.t": "動きが壊れてない",
      "wf.p3.c2.d": "自動プレイで毎回テスト",
      "wf.p3.c3.t": "画面が崩れてない",
      "wf.p3.c3.d": "1ピクセルのズレも検知",
      "wf.p3.c4.t": "重くなってない",
      "wf.p3.c4.d": "描画の重さと起動を確認",
      "wf.d4.src.t": "1 つのプロジェクト",
      "wf.d4.src.d": "作り直しゼロでまとめて書き出し",
      "wf.d4.t1.t": "PC アプリ",
      "wf.d4.t1.d": "Mac / Win / Linux 対応。JRE 同梱なので環境構築いらず",
      "wf.d4.t2.t": "Web ブラウザ",
      "wf.d4.t2.d": "URL を共有するだけで即プレイ",
      "wf.d4.t3.t": "スマホブラウザ",
      "wf.d4.t3.d": "仮想パッド・タッチ操作対応。ホーム画面追加で全画面プレイ",
      "sig.tape.title": "Tape 機能：動画にツッコミを入れて AI へ渡す",
      "sig.tape.pin": "対象を囲んで指摘",
      "sig.tape.desc":
        "自動プレイ動画を生成し、スマホやブラウザで観ながらオブジェクトを囲んで注釈を付けるだけで<strong>AI 向けの修正プロンプトを自動生成</strong>。分岐ルートの比較や「その場で遊ぶ」ボタンも 1 ページにまとまります。",
      "sig.debug.title": "言葉がいらない AI デバッグ機能",
      "sig.debug.desc":
        "プレイ中に F8 で気になる場所を囲むだけで、スクショ・座標・<strong>ゲームの状態を確実に再現できるデータ</strong>をまとめて AI へ渡せるため、AI が即座に原因を特定します。処理落ちも再現手順ごと自動記録します。",
      "whyflix.title": "なぜ Flix 言語なのか？",
      "whyflix.desc":
        "Flix は型と副作用を厳格に検査できる関数型言語です。ゲームロジックに予期せぬ副作用が混ざるのをコンパイラが防ぐため、<strong>AI が書いたコードの安全性を機械で保証</strong>できます。日常の実装は Claude Code などの AI エージェントが担当するため、利用者が最初から Flix を熟知している必要はありません。",
      "compare.title": "他エンジンとの比較",
      "compare.badge": "トレードオフ",
      "compare.col.axis": "観点",
      "compare.col.js": "JS 系",
      "compare.r1.axis": "Tape 動画レビュー → AI プロンプト化",
      "compare.r1.f": "標準内蔵 · 分岐 ＆ Web プレイ付き",
      "compare.r1.u": "なし · 外部ツール組合せ",
      "compare.r1.b": "なし",
      "compare.r1.j": "なし",
      "compare.r2.axis": "画面囲み報告 ＆ AI からの自動操作",
      "compare.r2.f": "標準内蔵 · 再現データ自動添付",
      "compare.r2.u": "プラグイン・自前実装",
      "compare.r2.b": "自前実装",
      "compare.r2.j": "自前実装",
      "compare.r3.axis": "画面崩れの自動チェック",
      "compare.r3.f": "標準内蔵 · 1px 単位で自動検知",
      "compare.r3.u": "外部構築が必要",
      "compare.r3.b": "自前構築が必要",
      "compare.r3.j": "外部テスト構築が必要",
      "compare.r4.axis": "PC / Web 間の 2D 物理の一致",
      "compare.r4.f": "完全一致を検証する仕組みあり",
      "compare.r4.u": "環境差が出やすい",
      "compare.r4.b": "設定次第",
      "compare.r4.j": "ライブラリ次第",
      "compare.r5.axis": "設定データの管理 ＆ 保存即反映",
      "compare.r5.f": "JSON 仕様チェック付きで即反映",
      "compare.r5.u": "エディタ独自形式中心",
      "compare.r5.b": "任意構成",
      "compare.r5.j": "任意構成",
      "compare.r6.axis": "Web 公開前の自動チェック",
      "compare.r6.f": "実ブラウザ起動・容量・文字欠けを確認",
      "compare.r6.u": "手動確認が基本",
      "compare.r6.b": "手動確認が基本",
      "compare.r6.j": "CI 等で自前構築",
      "compare.r7.axis": "Web 版の初回サイズ・起動の軽さ",
      "compare.r7.f": "やや重め · 1.0–1.5MB",
      "compare.r7.u": "かなり重め · 十数MB〜",
      "compare.r7.b": "やや重め〜重め · 数MB〜",
      "compare.r7.j": "最軽量 · 数十〜数百KB",
      "compare.r8.axis": "大規模 3D",
      "compare.r8.f": "未対応 / 不得意 · インディー規模向け",
      "compare.r8.u": "非常に強力",
      "compare.r8.b": "拡張可能",
      "compare.r8.j": "非常に強力",
      "compare.r9.axis": "アセットストア ＆ 外部プラグイン",
      "compare.r9.f": "発展途上 · 公式部品と AI で補完",
      "compare.r9.u": "非常に豊富",
      "compare.r9.b": "活発に成長中",
      "compare.r9.j": "npm 資産が膨大",
      "showcase.kicker": "MADE WITH FLIX_GE",
      "showcase.title": "クリックで遊べる作品ショーケース",
      "showcase.desc": "各作品をクリックして、ブラウザ版プレイ画面または作品ページを開けます。",
      "filter.all": "すべて",
      "filter.playable": "▶ ブラウザで遊べる",
      "filter.3d": "3D / HD-2D",
      "filter.2d": "2D",
      "tag.detail": "詳細 ↗",
      "game.ruralvlog.badge": "FEATURED SAMPLE · 4 GENRES IN 1",
      "game.ruralvlog.title": "のどかな田舎町の日常Vログ",
      "game.ruralvlog.desc":
        "のどかな2D村RPGから始まり、地下3D迷宮・守護ロボット弾幕STG・横スクロールアクション・街中3Dカーレースまで1本に詰まった総合サンプル。PC・スマホ横持ち両対応。",
      "game.flyflyfly.title": "Fly!Fly!Fly!",
      "game.hd2d.title": "HD-2D 港町デモ",
      "game.saihate.title": "インターネット・サイハテ・ダンジョン",
      "game.stepdown.title": "片手間迷宮",
      "game.haioku.title": "廃屋配信",
      "game.hometape.title": "よその子",
      "game.cards.title": "カード / チャット作品",
      "game.conduit.title": "Conduit Hive",
      "game.retro3d.title": "レトロ 3D ホラー",
      "game.rpg.title": "ルーネの泉",
      "game.collision.title": "当たり判定 ＆ JSON Doc インタラクティブ",
      "playable.badge": "PLAYABLE DEMO",
      "playable.desc":
        "<code>fge export-web</code> で書き出した WebAssembly 版サンプルをこの場で起動できます。多角形・円・カプセルのコライダーと JSON Doc の連動をブラウザで体験してみてください。",
      "playable.launch": "この場でデモを起動",
      "playable.newtab": "別タブで開く ↗",
      "playable.clickToPlay": "クリックして WebAssembly を読み込み",
      "bench.kicker": "RELIABILITY & HONEST BENCHMARKS",
      "bench.title": "安定性・同一挙動と、正直な性能データ",
      "bench.desc":
        "絶対的な最高速よりも、<strong>Web でもスマホでも落ちずに動き、デスクトップと同じ挙動を保つこと</strong>を重視しています。得意な数値も不利な数値もそのまま公開します。",
      "rel.1.title": "Web・スマホでしっかり動く自動テスト",
      "rel.1.desc":
        "公開前の自動テストが実際のブラウザで WebGPU / WebGL2 の両方を起動確認。エラー 0 件・容量の肥大化防止・4G 回線での起動時間を自動で守ります。",
      "rel.2.title": "PC と Web で同じ動きを目指す",
      "rel.2.desc":
        "2D 物理は計算のブレを防ぐ設計で PC と Web の動きを完全一致させる仕組みを持ち、描画も実機と自動テストの絵を照合しています。",
      "rel.3.title": "クラッシュさせない安全設計",
      "rel.3.desc":
        "壊れた設定は安全な既定値で継続し、WebGPU 非対応環境は自動で OpenGL / WebGL2 へ切替。書き出し前の文字欠けチェックや危険な書き方の自動ブロックで落ちる事故を防ぎます。",
      "scale.g1.tag": "◎ 素直にサクサク動く",
      "scale.g1.i1": "<strong>2D インディー全般</strong>（RPG・ローグライク・カード・ノベル・弾幕 / ヴァンサバ系：5,000 スプライトや 1,000 体物理も余裕）",
      "scale.g1.i2": "<strong>HD-2D・レトロ 3D・ローポリ探索 / FPS</strong>（港町や校舎、SF 迷路など PC でも Web でも軽快）",
      "scale.g1.i3": "<strong>同じモーションの大量 3D 群衆</strong>（数千体規模の敵の群れも 60fps 維持）",
      "scale.g2.tag": "○ 少し工夫すれば動く",
      "scale.g2.i1": "<strong>Web ブラウザでの初回起動</strong>（エンジン本体が 1.0〜1.5 MB あるため、0.3 秒即起動の超軽量広告ゲームより通常の Web 作品向け）",
      "scale.g2.i2": "<strong>広めの 3D マップ</strong>（区画分けして見えない場所を間引けば 10 万オブジェクト級も軽快）",
      "scale.g3.tag": "△ 今はきつい・向かない",
      "scale.g3.i1": "<strong>フォトリアル AAA 級の 3D オープンワールド</strong>（カスケード影・33 灯以上の動的ライト・毎フレーム大量のモデル生成は未対応／重い）",
      "scale.g3.i2": "<strong>100 万ポリゴン級の精密な 3D クリック判定</strong>（高速化構造 BVH が未実装）",
      "scale.g3.i3": "<strong>アプリストア向けネイティブスマホアプリ</strong>（スマホはブラウザ／PWA 経由のみ対応）",
      "bench.details.summary": "エンジニア向け：M4 Pro / Chrome WebGPU 実測データ（参考値）を開く",
      "bench.col.item": "測定項目",
      "bench.col.ref": "比較 / 基準",
      "bench.col.verdict": "評価",
      "bench.r1.item": "2D 物理 1,000 体（CPU 4倍絞り含む）",
      "bench.r1.ref": "予算 4 ms / 20 ms（ビット一致）",
      "bench.r2.item": "2D スプライト 5,000 体（Native）",
      "bench.r2.ref": "初期実装比 53 倍高速化",
      "bench.r3.item": "3D スキニング群衆 1 clip（最適化）",
      "bench.r3.f": "~4.8k–6.0k 体 @ 60fps",
      "bench.r3.ref": "Three.js ~800 体",
      "bench.r4.item": "3D 静的オブジェクト 10 万体（最適化）",
      "bench.r5.item": "WebAssembly 初回サイズ（brotli）",
      "bench.r5.ref": "JS 系エンジン 44–422 KB",
      "bench.r6.item": "初回表示 TTFF（K1 / Sponza）",
      "bench.r7.item": "3D 動的入れ替え・Pick・大規模光源",
      "bench.r7.f": "K3 55 ms / K8 24.9 ms / 多灯影未対応",
      "bench.r7.ref": "BVH・カスケード影・33灯以上は未実装",
      "v.good": "良好",
      "v.strong": "有利",
      "v.even": "同等",
      "v.weak": "不利（重い）",
      "v.weak2": "不利",
      "v.weak3": "不得意 / 未対応",
      "bench.footnote":
        "※ 数値は Apple M4 Pro / macOS / Chrome WebGPU（1920×1080・MSAA 4x）1台での参考値です。スマホ実機や Safari / Android の描画一致は未測定。",
      "cap.kicker": "BATTERIES INCLUDED",
      "cap.title": "プラグイン不要。最初から全部入り。",
      "cap.1.title": "2D・地形・演出",
      "cap.1.desc":
        "チップ絵不要のデュアルグリッド地形、文字格子スプライト、宣言的シェーダー面、パーティクル、光と影、反射・グロー、トゥイーン、カメラリグ。",
      "cap.2.title": "3D・HD-2D・レトロ3D",
      "cap.2.desc":
        "glTF / glb 読み込み、スキニングアニメーション、PBR、点光源シャドウ、ライトマップ、SSAO、PS1 風ディザ・頂点ジッター、ビルボード。",
      "cap.3.title": "WebGPU & ブラウザ書き出し",
      "cap.3.desc":
        "<code>fge export-web</code> で WebAssembly + WebGPU / WebGL2 の静的サイトを出力。スマホ用仮想パッド、タッチジェスチャー、Web Worker 展開対応。",
      "cap.4.title": "決定論的 2D 物理 ＆ UI",
      "cap.4.desc":
        "PC とブラウザで結果が一致する <code>PhysicsWorld2d</code>。JSON で見た目とクリック判定を一括定義する UI、Yarn 台本対応の会話窓・ルビ・文字送り。",
      "cap.5.title": "効果音シンセ ＆ オーディオ",
      "cap.5.desc":
        "OpenAL / Web Audio 対応。効果音シンセサイザー内蔵で素材ゼロから音作り可能。イントロ付きループ BGM・ミキサー・ダッキング標準装備。",
      "cap.6.title": "AI 開発ツールチェーン",
      "cap.6.desc":
        "常駐型検査 <code>checkd</code>、AST 検索 <code>fge refactor</code>、自動ヒッチ診断 <code>HitchDetector</code>、リプレイ検証 <code>flow</code>、描画予算ゲートを統合。",
      "qs.kicker": "GET STARTED IN ONE SENTENCE",
      "qs.title": "一文で始める",
      "qs.desc":
        "Claude の Code タブ / Claude Code、または Codex アプリ / CLI に、この一文を貼り付けてください。",
      "qs.terminal.kicker": "MANUAL SETUP",
      "qs.terminal.title": "手で入れる場合",
      "qs.terminal.desc": "ターミナル操作に慣れている方向けです。",
      "qs.terminal.bar": "Terminal — manual install",
      "qs.terminal.unixLabel": "# macOS / Linux",
      "qs.terminal.unix": "curl -fsSL https://github.com/ababup1192/flix_game_engine/releases/latest/download/install.sh | sh",
      "qs.terminal.windowsLabel": "# Windows PowerShell",
      "qs.terminal.windows": "irm https://github.com/ababup1192/flix_game_engine/releases/latest/download/install.ps1 | iex",
      "qs.terminal.dashboardLabel": "# ダッシュボードを開く",
      "qs.terminal.dashboard": "fge dashboard",
      "qs.github": "GitHub で詳しく見る",
      "qs.star": "GitHub で Star",
      "nav.star": "Star",
      "qs.templates": "公式テンプレート一覧",
      "qs.discussions": "質問・要望は Discussions へ",
      "footer.discussions": "Discussions",
    },
    en: {
      "nav.ai": "AI Loop",
      "nav.showcase": "Showcase",
      "nav.benchmarks": "Benchmarks",
      "nav.features": "Features",
      "nav.start": "Quick Start",
      "hero.badge": "AI-NATIVE 2D & 3D GAME ENGINE",
      "hero.star": "Star on GitHub",
      "hero.title": "Turn AI speed<br />into game quality.",
      "hero.subtitle":
        "Flix_GE is a game engine that validates AI-assisted development with types, automated replays, pixel diffs, and recorded gameplay review. Build polished 2D, HD-2D, and 3D games—and ship them to the web.",
      "hero.ctaLoop": "Start with One Sentence",
      "hero.ctaDemo": "Play in Browser",
      "hero.pill1": "Pure Functions × Immutable World",
      "hero.pill2": "Type, Replay & Pixel-Diff Gates",
      "hero.pill3": "2D / HD-2D / Retro 3D",
      "hero.pill4": "WebGPU + WebAssembly",
      "common.copy": "Copy",
      "common.copied": "Copied ✓",
      "prompt.support": "Works with Claude & Codex",
      "prompt.claude": "Claude",
      "prompt.codex": "Codex",
      "prompt.text":
        "I want to make a game with Flix Game Engine. Follow https://flixge.dev/ai-setup/ to set it up, ask me what game I want, make it, and show it to me running.",
      "prompt.copy": "Copy this sentence",
      "prompt.note": "No commands. The AI installs what's needed, asks what you want, builds it and shows you.",
      "ogp.title": "Flix_GE OGP",
      "ogp.brand": "Flix_GE",
      "ogp.headline": "Turn AI speed into game quality.",
      "ogp.eyebrow": "PASTE THIS INTO YOUR AI APP",
      "ai.kicker": "MACHINE-VERIFIED AI WORKFLOW",
      "ai.title": "Why You Can Delegate to AI Without Breaking Your Game",
      "ai.desc": "Click any step below to explore how AI and the engine work together.",
      "loop.1.title": "Tell AI",
      "loop.1.desc": "Chat or circle a spot on screen",
      "loop.2.title": "Instant Tweak",
      "loop.2.desc": "Tune feel live without restarting",
      "loop.3.title": "Auto Safety Check",
      "loop.3.desc": "Engine catches bugs & pixel diffs",
      "loop.4.title": "Play Anywhere",
      "loop.4.desc": "Build once for PC, Web & Mobile",
      "wf.p1.u1": '"Make the boss attack flashier and loosen this hitbox slightly!"',
      "wf.p1.chip": "📍 Auto-attaches circled screenshot + World state",
      "wf.p1.a1": '"Got it! Updating effects & hitbox data, then running all auto-checks."',
      "wf.p1.chip2": "✓ No need to describe symptoms in jargon",
      "wf.p2.s1": "Jump Snappiness",
      "wf.p2.s2": "Effect Intensity",
      "wf.p2.s3": "Night Lantern Glow",
      "wf.p2.badge": "Live Applied on Save",
      "wf.p2.desc": "Numbers and visuals live outside code, so you can dial in game feel without restarting.",
      "wf.p3.c1.t": "Zero Errors",
      "wf.p3.c1.d": "Catches mistakes before running",
      "wf.p3.c2.t": "Same Behavior",
      "wf.p3.c2.d": "Auto-replays verify game rules",
      "wf.p3.c3.t": "No Visual Breaks",
      "wf.p3.c3.d": "Detects even 1px regressions",
      "wf.p3.c4.t": "Stays Smooth",
      "wf.p3.c4.d": "Guards frame budget & startup",
      "wf.d4.src.t": "Single Project",
      "wf.d4.src.d": "Export everywhere with zero rewrites",
      "wf.d4.t1.t": "PC App (Mac / Win / Linux)",
      "wf.d4.t1.d": "Bundled JRE package — players need zero setup",
      "wf.d4.t2.t": "Web Browser",
      "wf.d4.t2.d": "Share a URL to play instantly (WebAssembly)",
      "wf.d4.t3.t": "Mobile Browser",
      "wf.d4.t3.d": "Built-in virtual pad & fullscreen PWA support",
      "sig.tape.title": "Tape: Comment on Gameplay Videos → AI Prompts",
      "sig.tape.pin": "Circle & Pin Object",
      "sig.tape.desc":
        "Record automated playthroughs, circle objects and drop notes from your phone, and <strong>auto-generate ready-to-paste AI prompts</strong>. Branch routes and a Play in Browser button ship on one page.",
      "sig.debug.title": "Zero-Jargon AI Debugging",
      "sig.debug.desc":
        "Press F8 in-game to circle any issue — screenshot, coordinates, and <strong>exact reproduction data</strong> bundle automatically so AI can pinpoint the root cause immediately. Frame hitches also record reproducible steps.",
      "whyflix.title": "Why Flix? (Do I need to know Flix upfront?)",
      "whyflix.desc":
        "Flix is a functional language with strict type and effect checking. Because the compiler prevents hidden side effects in game logic, <strong>AI-written changes can be verified deterministically</strong>. Day-to-day coding is handled alongside AI agents like Claude Code, so you don't need Flix mastery to start.",
      "compare.title": "How Flix_GE Compares (Strengths & Weaknesses)",
      "compare.badge": "Tradeoffs",
      "compare.col.axis": "Dimension",
      "compare.col.js": "JS Engines (Three.js, etc.)",
      "compare.r1.axis": "Tape Video Review → AI Prompt",
      "compare.r1.f": "Built-in (branches + Web play)",
      "compare.r1.u": "None (external tools)",
      "compare.r1.b": "None",
      "compare.r1.j": "None",
      "compare.r2.axis": "Screen-Circle Ticket & AI Control",
      "compare.r2.f": "Built-in (auto-attaches repro data)",
      "compare.r2.u": "Plugins / custom code",
      "compare.r2.b": "Custom implementation",
      "compare.r2.j": "Custom implementation",
      "compare.r3.axis": "Automated Pixel-Diff Visual Check",
      "compare.r3.f": "Built-in (1px regression detection)",
      "compare.r3.u": "External setup required",
      "compare.r3.b": "Custom setup required",
      "compare.r3.j": "External test setup",
      "compare.r4.axis": "PC / Web 2D Physics Consistency",
      "compare.r4.f": "Verified exact match",
      "compare.r4.u": "Platform variance common",
      "compare.r4.b": "Depends on config",
      "compare.r4.j": "Depends on library",
      "compare.r5.axis": "Validated Config Data & Live Reload",
      "compare.r5.f": "JSON Schema + instant reload",
      "compare.r5.u": "Editor-centric assets",
      "compare.r5.b": "User-defined",
      "compare.r5.j": "User-defined",
      "compare.r6.axis": "Pre-Ship Web Quality Checks",
      "compare.r6.f": "Real browser boot, size & glyph check",
      "compare.r6.u": "Mostly manual checks",
      "compare.r6.b": "Mostly manual checks",
      "compare.r6.j": "Custom CI setup",
      "compare.r7.axis": "Web Initial Size & Load Speed",
      "compare.r7.f": "Moderate (1.0–1.5 MB WASM)",
      "compare.r7.u": "Heavy (10+ MB)",
      "compare.r7.b": "Moderate–Heavy (several MB+)",
      "compare.r7.j": "Lightest (tens–hundreds of KB)",
      "compare.r8.axis": "Large-Scale 3D (Huge Shadows / Many Lights)",
      "compare.r8.f": "Not suited yet (indie-scale focus)",
      "compare.r8.u": "Very strong",
      "compare.r8.b": "Extensible",
      "compare.r8.j": "Very strong",
      "compare.r9.axis": "Asset Store & Third-Party Plugins",
      "compare.r9.f": "Early (offset by built-ins & AI)",
      "compare.r9.u": "Massive ecosystem",
      "compare.r9.b": "Growing actively",
      "compare.r9.j": "Huge npm ecosystem",
      "showcase.kicker": "MADE WITH FLIX_GE",
      "showcase.title": "Click-to-Play Game Showcase",
      "showcase.desc": "Click any live GIF or 3D title to launch the playable WebAssembly build or open its repository.",
      "filter.all": "All",
      "filter.playable": "▶ Playable in Browser",
      "filter.3d": "3D / HD-2D",
      "filter.2d": "2D / GIF",
      "tag.detail": "Details ↗",
      "game.ruralvlog.badge": "FEATURED SAMPLE · 4 GENRES IN 1",
      "game.ruralvlog.title": "Peaceful Rural Village Vlog",
      "game.ruralvlog.desc":
        "Starts as a cozy 2D village RPG and escalates into a 3D dungeon, robot bullet-hell STG, action platformer, and 3D city racing—all in one WebAssembly build for PC & mobile.",
      "game.flyflyfly.title": "Fly!Fly!Fly!",
      "game.hd2d.title": "HD-2D Harbor Town",
      "game.saihate.title": "Internet Saihate Dungeon",
      "game.stepdown.title": "Stepdown (Mobile Roguelike)",
      "game.haioku.title": "Haioku Live (Horror)",
      "game.hometape.title": "Home Tape (Visual Novel)",
      "game.cards.title": "Cards / Chat Horror",
      "game.conduit.title": "Conduit Hive (3D FPS)",
      "game.retro3d.title": "Retro 3D Horror",
      "game.rpg.title": "Spring of Rune (Classic RPG)",
      "game.collision.title": "Interactive Collision & JSON Doc Demo",
      "playable.badge": "PLAYABLE TOOL DEMO (WebAssembly)",
      "playable.desc":
        "Launch a live WebAssembly sample exported with <code>fge export-web</code> right here. Test polygon, circle, and capsule colliders synchronized with JSON Docs.",
      "playable.launch": "Launch Demo Inline",
      "playable.newtab": "Open in New Tab ↗",
      "playable.clickToPlay": "Click to load WebAssembly demo",
      "bench.kicker": "RELIABILITY & HONEST BENCHMARKS",
      "bench.title": "Reliability, Parity & Honest Benchmarks",
      "bench.desc":
        "Rather than chasing synthetic peak numbers, Flix_GE prioritizes <strong>running reliably on Web & Mobile without crashes and keeping Desktop/Web behavior aligned</strong>. Both strengths and tradeoffs are listed honestly.",
      "rel.1.title": "Automated Web & Mobile Boot Checks",
      "rel.1.desc":
        "Pre-release browser tests launch both WebGPU and WebGL2, guarding against console errors, bundle bloat, and slow 4G startup.",
      "rel.2.title": "Desktop & Web Parity by Design",
      "rel.2.desc":
        "2D physics is built for exact PC/Web consistency, and rendering is cross-checked between live builds and automated snapshots.",
      "rel.3.title": "Crash-Resistant Architecture",
      "rel.3.desc":
        "Safe fallbacks for malformed configs, automatic WebGPU→OpenGL/WebGL2 switching, pre-export missing-glyph checks, and automated safety rules prevent crashes.",
      "scale.g1.tag": "◎ Runs Smoothly Out of the Box",
      "scale.g1.i1": "<strong>All 2D Indie Genres</strong> (RPG, roguelike, card, novel, bullet-hell / horde: 5,000 sprites & 1,000 physics bodies easily)",
      "scale.g1.i2": "<strong>HD-2D, Retro 3D & Low-Poly Exploration / FPS</strong> (towns, corridors, sci-fi mazes on PC and Web)",
      "scale.g1.i3": "<strong>Large 3D Crowds Sharing Animations</strong> (thousands of skinned enemies at 60fps)",
      "scale.g2.tag": "○ Works with a Little Care",
      "scale.g2.i1": "<strong>Web Initial Load</strong> (1.0–1.5 MB WASM engine — great for full web games, heavier than 0.3s playable ads)",
      "scale.g2.i2": "<strong>Large 3D Maps</strong> (handles 100k static objects smoothly when chunked & culled)",
      "scale.g3.tag": "△ Tough / Not Ideal Yet",
      "scale.g3.i1": "<strong>Photorealistic AAA 3D Open Worlds</strong> (no cascaded shadows, 33+ dynamic lights, or heavy per-frame mesh churn)",
      "scale.g3.i2": "<strong>1M-Triangle Precision 3D Ray Picking</strong> (BVH acceleration not implemented yet)",
      "scale.g3.i3": "<strong>App Store Native Mobile Apps</strong> (mobile is browser / PWA only)",
      "bench.details.summary": "For Engineers: Open M4 Pro / Chrome WebGPU Reference Numbers",
      "bench.col.item": "Benchmark",
      "bench.col.ref": "Comparison / Baseline",
      "bench.col.verdict": "Status",
      "bench.r1.item": "2D Physics 1,000 bodies (incl. 4x CPU throttle)",
      "bench.r1.ref": "Budget 4 ms / 20 ms (bit-exact)",
      "bench.r2.item": "2D Sprites 5,000 (Native)",
      "bench.r2.ref": "53x faster than initial baseline",
      "bench.r3.item": "3D Skinned Crowd 1 clip (optimized)",
      "bench.r3.f": "~4.8k–6.0k models @ 60fps",
      "bench.r3.ref": "Three.js ~800 models",
      "bench.r4.item": "3D Static World 100k objects (optimized)",
      "bench.r5.item": "WebAssembly Initial Size (brotli)",
      "bench.r5.ref": "JS engines 44–422 KB",
      "bench.r6.item": "Time to First Frame (K1 / Sponza)",
      "bench.r7.item": "3D Churn / Ray Pick / Many Lights",
      "bench.r7.f": "K3 55 ms / K8 24.9 ms / No 33+ lights",
      "bench.r7.ref": "No BVH, cascaded shadows, or 33+ lights yet",
      "v.good": "Good",
      "v.strong": "Strong",
      "v.even": "On Par",
      "v.weak": "Heavier",
      "v.weak2": "Slower",
      "v.weak3": "Weak / N/A",
      "bench.footnote":
        "* Reference values on a single Apple M4 Pro / macOS / Chrome WebGPU (1920×1080, MSAA 4x). Physical phones and Safari/Android visual parity are not yet measured.",
      "cap.kicker": "BATTERIES INCLUDED",
      "cap.title": "No Plugin Maze. Official Parts Built In.",
      "cap.1.title": "2D, Terrain & VFX",
      "cap.1.desc":
        "Tile-art-free Dual-Grid terrain, character-grid sprites, declarative shader surfaces, particles, lighting, shadows, glow, tweening, and camera rigs.",
      "cap.2.title": "3D, HD-2D & Retro 3D",
      "cap.2.desc":
        "glTF/glb loader, skeletal skinning, PBR, point-light shadows, lightmaps, SSAO, PS1 dithering & vertex jitter, and sprite billboards.",
      "cap.3.title": "WebGPU & WebAssembly Export",
      "cap.3.desc":
        "<code>fge export-web</code> outputs static WebAssembly + WebGPU/WebGL2 sites with mobile virtual pads, touch gestures, and Web Worker glb decoding.",
      "cap.4.title": "Deterministic Physics2D & UI",
      "cap.4.desc":
        "<code>PhysicsWorld2d</code> matches bit-for-bit across PC and browser. JSON-declared UI layouts with matching click targets and Yarn-scripted dialogue.",
      "cap.5.title": "Audio Synth & Mixer",
      "cap.5.desc":
        "OpenAL & Web Audio backends with a built-in SFX synthesizer for asset-free sound design, intro-loop BGM, mixer buses, and ducking.",
      "cap.6.title": "AI Developer Toolchain",
      "cap.6.desc":
        "Resident type-checker <code>checkd</code>, AST-aware <code>fge refactor</code>, <code>HitchDetector</code> frame diagnostics, <code>flow</code> replays, and render budget gates.",
      "qs.kicker": "GET STARTED IN ONE SENTENCE",
      "qs.title": "Start with one sentence",
      "qs.desc":
        "Paste this sentence into Claude's Code tab / Claude Code, or the Codex app / CLI.",
      "qs.terminal.kicker": "MANUAL SETUP",
      "qs.terminal.title": "Prefer the terminal?",
      "qs.terminal.desc": "For people who are comfortable installing from a terminal.",
      "qs.terminal.bar": "Terminal — manual install",
      "qs.terminal.unixLabel": "# macOS / Linux",
      "qs.terminal.unix": "curl -fsSL https://github.com/ababup1192/flix_game_engine/releases/latest/download/install.sh | sh",
      "qs.terminal.windowsLabel": "# Windows PowerShell",
      "qs.terminal.windows": "irm https://github.com/ababup1192/flix_game_engine/releases/latest/download/install.ps1 | iex",
      "qs.terminal.dashboardLabel": "# Open the dashboard",
      "qs.terminal.dashboard": "fge dashboard",
      "qs.github": "View on GitHub",
      "qs.star": "Star on GitHub",
      "nav.star": "Star",
      "qs.templates": "Browse Templates",
      "qs.discussions": "Ask on Discussions",
      "footer.discussions": "Discussions",
    },
  };

  let currentLang = "ja";

  function resolveInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("lang");
    if (q === "ja" || q === "en") return q;
    const saved = window.localStorage.getItem("flix_ge_lang");
    if (saved === "ja" || saved === "en") return saved;
    const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    return String(langs[0]).toLowerCase().startsWith("ja") ? "ja" : "en";
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;

    const dict = I18N[lang] || I18N.ja;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("img[data-src-ja][data-src-en]").forEach((img) => {
      const nextSrc = lang === "ja" ? img.getAttribute("data-src-ja") : img.getAttribute("data-src-en");
      if (nextSrc) img.src = nextSrc;
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  // Hero Showcase Console (mp4 / Animated WebP + auto-advance, pause on hover)
  // video がある場面は mp4 を流す（アニメ webp の 3〜4 割の大きさ）。rpg は差分コマの webp なので img のまま。
  const HERO_SCENES = {
    flyflyfly: {
      img: "assets/gallery/flyflyfly.webp",
      video: "assets/gallery/flyflyfly.mp4",
      poster: "assets/gallery/flyflyfly_thumb.webp",
      pixel: false,
      url: "https://ababup1192.itch.io/flyflyfly",
      captionJa: "Fly!Fly!Fly! · itch.io で遊べる ↗",
      captionEn: "Fly!Fly!Fly! · Play on itch.io ↗",
    },
    hd2d: {
      img: "assets/gallery/hd2d_town.webp",
      video: "assets/gallery/hd2d_town.mp4",
      poster: "assets/gallery/hd2d_town_thumb.webp",
      pixel: false,
      captionJa: "HD-2D 港町デモ",
      captionEn: "HD-2D Harbor Town",
    },
    retro3d: {
      img: "assets/gallery/retro3d_horror.webp",
      video: "assets/gallery/retro3d_horror.mp4",
      poster: "assets/gallery/retro3d_horror_thumb.webp",
      pixel: true,
      captionJa: "レトロ 3D ホラー",
      captionEn: "Retro 3D Horror",
    },
    rpg: {
      img: "assets/gallery/rpg_rune.webp",
      pixel: true,
      captionJa: "ルーネの泉",
      captionEn: "Spring of Rune",
    },
  };

  const heroOrder = ["flyflyfly", "hd2d", "retro3d", "rpg"];
  let currentHeroScene = "flyflyfly";
  let heroPaused = false;
  let heroTimer = null;
  const heroShowcaseEl = document.querySelector(".hero-showcase");
  const heroStageImg = document.getElementById("hero-stage-img");
  const heroStageVideo = document.getElementById("hero-stage-video");
  const heroStageCaption = document.getElementById("hero-stage-caption");
  const heroStageLink = document.getElementById("hero-stage-link");
  const heroTabs = document.querySelectorAll(".showcase-tab");
  const heroThumbs = document.querySelectorAll(".showcase-thumb");

  function selectHeroScene(sceneId) {
    const scene = HERO_SCENES[sceneId];
    if (!scene) return;
    currentHeroScene = sceneId;
    const label = currentLang === "ja" ? scene.captionJa : scene.captionEn;
    if (scene.video && heroStageVideo) {
      if (heroStageVideo.getAttribute("src") !== scene.video) {
        heroStageVideo.poster = scene.poster || "";
        heroStageVideo.src = scene.video;
      }
      heroStageVideo.classList.toggle("is-pixel", Boolean(scene.pixel));
      heroStageVideo.setAttribute("aria-label", label);
      heroStageVideo.hidden = false;
      const playing = heroStageVideo.play();
      if (playing && playing.catch) playing.catch(() => {});
      if (heroStageImg) heroStageImg.hidden = true;
    } else if (heroStageImg) {
      heroStageImg.src = scene.img;
      heroStageImg.alt = label;
      heroStageImg.classList.toggle("is-pixel", Boolean(scene.pixel));
      heroStageImg.hidden = false;
      if (heroStageVideo) {
        heroStageVideo.pause();
        heroStageVideo.hidden = true;
      }
    }
    if (heroStageLink) {
      if (scene.url) heroStageLink.setAttribute("href", scene.url);
      else heroStageLink.removeAttribute("href");
    }
    if (heroStageCaption) {
      heroStageCaption.textContent = currentLang === "ja" ? scene.captionJa : scene.captionEn;
    }
    heroTabs.forEach((tab) => {
      const active = tab.getAttribute("data-hero-scene") === sceneId;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    heroThumbs.forEach((thumb) => {
      thumb.classList.toggle("active", thumb.getAttribute("data-hero-scene") === sceneId);
    });
  }

  function startHeroAutoAdvance() {
    if (heroTimer !== null) {
      window.clearInterval(heroTimer);
      heroTimer = null;
    }
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    heroTimer = window.setInterval(() => {
      if (heroPaused || document.hidden) return;
      // 動画がまだ流せない（遅い回線で読み込み中）間は次へ進まない。src を替えると読みかけが捨てられ、いつまでも映らないため。
      if (HERO_SCENES[currentHeroScene].video && heroStageVideo && !heroStageVideo.hidden && heroStageVideo.readyState < 3) return;
      const idx = heroOrder.indexOf(currentHeroScene);
      const next = heroOrder[(idx + 1) % heroOrder.length];
      selectHeroScene(next);
    }, 5000);
  }

  heroTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      selectHeroScene(tab.getAttribute("data-hero-scene"));
      startHeroAutoAdvance();
    });
  });
  heroThumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      selectHeroScene(thumb.getAttribute("data-hero-scene"));
      startHeroAutoAdvance();
    });
  });

  if (heroShowcaseEl) {
    heroShowcaseEl.addEventListener("mouseenter", () => {
      heroPaused = true;
    });
    heroShowcaseEl.addEventListener("mouseleave", () => {
      heroPaused = false;
    });
    heroShowcaseEl.addEventListener("focusin", () => {
      heroPaused = true;
    });
    heroShowcaseEl.addEventListener("focusout", () => {
      heroPaused = false;
    });
  }

  startHeroAutoAdvance();

  // 4-step AI loop interactive switcher (with auto-advance, pause on hover)
  const loopSteps = document.querySelectorAll(".loop-step[data-loop-step]");
  const loopPanels = document.querySelectorAll(".loop-panel[data-loop-panel]");
  const loopSection = document.getElementById("ai-loop");
  const loopOrder = ["1", "2", "3", "4"];
  let currentLoopStep = "1";
  let loopPaused = false;
  let loopTimer = null;

  function selectLoopStep(stepId) {
    currentLoopStep = stepId;
    loopSteps.forEach((step) => {
      const active = step.getAttribute("data-loop-step") === stepId;
      step.classList.toggle("active", active);
      step.setAttribute("aria-selected", String(active));
    });
    loopPanels.forEach((panel) => {
      panel.hidden = panel.getAttribute("data-loop-panel") !== stepId;
    });
  }

  function startLoopAutoAdvance() {
    if (loopTimer !== null) {
      window.clearInterval(loopTimer);
      loopTimer = null;
    }
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    loopTimer = window.setInterval(() => {
      if (loopPaused || document.hidden) return;
      const idx = loopOrder.indexOf(currentLoopStep);
      const next = loopOrder[(idx + 1) % loopOrder.length];
      selectLoopStep(next);
    }, 4500);
  }

  loopSteps.forEach((step) => {
    step.addEventListener("click", () => {
      selectLoopStep(step.getAttribute("data-loop-step"));
      startLoopAutoAdvance();
    });
  });

  if (loopSection) {
    loopSection.addEventListener("mouseenter", () => {
      loopPaused = true;
    });
    loopSection.addEventListener("mouseleave", () => {
      loopPaused = false;
    });
    loopSection.addEventListener("focusin", () => {
      loopPaused = true;
    });
    loopSection.addEventListener("focusout", () => {
      loopPaused = false;
    });
  }

  startLoopAutoAdvance();

  // Language switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-set-lang");
      if (lang === "ja" || lang === "en") {
        // WhyNot: 自動で決めた言語は控えない — 控えると、後でブラウザの言語を替えても最初の訪問の言語のままになる。
        window.localStorage.setItem("flix_ge_lang", lang);
        applyLanguage(lang);
        selectHeroScene(currentHeroScene);
      }
    });
  });

  // Genre filter with ARIA tab state
  const galleryGrid = document.getElementById("gallery-grid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const gameCards = document.querySelectorAll(".game-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      if (galleryGrid) {
        galleryGrid.classList.toggle("is-filtered", filter !== "all");
      }
      gameCards.forEach((card) => {
        const cats = (card.getAttribute("data-category") || "").split(/\s+/);
        const show = filter === "all" || cats.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Click-to-load Playable WebAssembly Demo iframe
  const playableStage = document.getElementById("playable-stage");
  const launchDemoBtn = document.getElementById("launch-demo-btn");
  const stagePlayBtn = document.getElementById("stage-play-btn");
  let demoLoaded = false;

  function loadInlineDemo() {
    if (demoLoaded || !playableStage) return;
    demoLoaded = true;
    playableStage.innerHTML =
      '<iframe src="https://ababup1192.github.io/fge-collision-sample/" title="FGE Collision Sample WebAssembly Demo" allow="autoplay; fullscreen"></iframe>';
  }

  if (launchDemoBtn) launchDemoBtn.addEventListener("click", loadInlineDemo);
  if (stagePlayBtn) stagePlayBtn.addEventListener("click", loadInlineDemo);

  // Copy buttons
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.getAttribute("data-copy-target");
      const target = targetId ? document.getElementById(targetId) : null;
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent.trim());
        const label = btn.querySelector("span");
        const labelKey = label ? label.getAttribute("data-i18n") : "common.copy";
        btn.classList.add("copied");
        if (label) label.textContent = I18N[currentLang]["common.copied"];
        window.setTimeout(() => {
          btn.classList.remove("copied");
          if (label) label.textContent = I18N[currentLang][labelKey] || I18N[currentLang]["common.copy"];
        }, 1800);
      } catch (_) {
        // Clipboard permission unavailable
      }
    });
  });

  // Scroll reveal + benchmark bar animation
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          entry.target.querySelectorAll(".bar-fill[data-width]").forEach((bar) => {
            const w = bar.getAttribute("data-width");
            if (w) bar.style.width = `${w}%`;
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  applyLanguage(resolveInitialLang());
  selectHeroScene(currentHeroScene);
})();

// バッジの版は最新リリースのタグから取る。
// WhyNot: 頁に版を書き込むだけにしない — リリースのたびに LP を直し忘れて古い版が出たままになる。
(function syncVersionPill() {
  const pill = document.getElementById("version-pill");
  if (!pill) return;
  const show = (tag) => {
    const m = /^v?(\d+)\.(\d+)/.exec(tag || "");
    if (m) pill.textContent = `v${m[1]}.${m[2]}`;
  };
  const key = "flixge.latestTag";
  const cached = sessionStorage.getItem(key);
  if (cached) return show(cached);
  fetch("https://api.github.com/repos/ababup1192/flix_game_engine/releases/latest")
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => {
      if (!j || !j.tag_name) return;
      sessionStorage.setItem(key, j.tag_name);
      show(j.tag_name);
    })
    .catch(() => {});
})();

// スター数は GitHub の API から取り、取れない時はボタンを数なしで出す。
(function syncStarCount() {
  const slots = document.querySelectorAll("[data-star-count]");
  if (!slots.length) return;
  const show = (n) => {
    if (!Number.isFinite(n) || n <= 0) return;
    const text = n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);
    slots.forEach((el) => {
      el.textContent = text;
      el.hidden = false;
    });
  };
  const key = "flixge.stars";
  const cached = sessionStorage.getItem(key);
  if (cached) return show(Number(cached));
  fetch("https://api.github.com/repos/ababup1192/flix_game_engine")
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => {
      if (!j || typeof j.stargazers_count !== "number") return;
      sessionStorage.setItem(key, String(j.stargazers_count));
      show(j.stargazers_count);
    })
    .catch(() => {});
})();
