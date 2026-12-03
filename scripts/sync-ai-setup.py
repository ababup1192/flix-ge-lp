#!/usr/bin/env python3
"""engine の docs/ai-setup.md を ai-setup/index.html へ写す。

使い方: python3 scripts/sync-ai-setup.py [engine の ai-setup.md の道]
WhyNot: 転送（meta refresh）にしない — AI の取得ツールは meta refresh を追わず、空の頁を読んで止まる。
"""
import html, pathlib, sys

root = pathlib.Path(__file__).resolve().parent.parent
src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else root.parent / "flix_game_engine" / "docs" / "ai-setup.md")
body = html.escape(src.read_text(encoding="utf-8"))
page = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<script src="../analytics.js?v=4"></script>
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Flix_GE setup — instructions for an AI agent</title>
<link rel="canonical" href="https://flixge.dev/ai-setup/" />
<style>
body {{ margin: 0; background: #121318; color: #e1e9f4; font: 15px/1.65 ui-monospace, SFMono-Regular, Menlo, monospace; }}
main {{ max-width: 860px; margin: 0 auto; padding: 32px 20px 64px; }}
pre {{ white-space: pre-wrap; overflow-wrap: anywhere; margin: 0; font: inherit; }}
a {{ color: #38bdf8; }}
</style>
</head>
<body>
<main>
<pre>{body}</pre>
<p>Source: <a href="https://github.com/ababup1192/flix_game_engine/blob/main/docs/ai-setup.md">docs/ai-setup.md</a> · <a href="../">Flix_GE</a></p>
</main>
</body>
</html>
"""
(root / "ai-setup").mkdir(exist_ok=True)
(root / "ai-setup" / "index.html").write_text(page, encoding="utf-8")
print("wrote ai-setup/index.html from", src)
