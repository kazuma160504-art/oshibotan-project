#!/bin/bash
# ============================================
# 押しボタンプロジェクト → GitHub にプッシュ
# ============================================
# Cursorのターミナルで実行してください:
#   cd oshibotan-site
#   bash push-to-github.sh
# ============================================

set -e

echo "🔘 押しボタンプロジェクト → GitHub プッシュ開始..."

# Git初期化
if [ ! -d .git ]; then
  git init
  git branch -M main
fi

# リモート設定
git remote remove origin 2>/dev/null || true
git remote add origin https://github.com/kazuma160504-art/oshibotan-project.git

# 全ファイルをステージ＆コミット
git add index.html about.html team.html activity.html contact.html css/style.css js/main.js
git commit -m "Initial commit: 押しボタンプロジェクト サイト全ファイル" 2>/dev/null || echo "Already committed"

# プッシュ
git push -u origin main --force

echo ""
echo "✅ プッシュ完了！"
echo ""
echo "📌 次のステップ: GitHub Pages を有効化"
echo "   1. https://github.com/kazuma160504-art/oshibotan-project/settings/pages を開く"
echo "   2. Source → 'Deploy from a branch' を選択"
echo "   3. Branch → 'main' / '/ (root)' を選択して Save"
echo "   4. 数分後にサイトが公開されます:"
echo "      https://kazuma160504-art.github.io/oshibotan-project/"
echo ""
