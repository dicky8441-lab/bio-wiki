#!/bin/bash
# Bio-Wiki 一鍵推送：在 Finder 雙擊即可（第一次若被擋，按右鍵 → 打開）。
cd "$(dirname "$0")/.." || exit 1
echo "📚 Bio-Wiki 推送"
echo "────────────────────────"
if [ -n "$(git status --porcelain)" ]; then
  echo "⚠️  有尚未提交的變更（未推送）："
  git status --short
  echo
fi
ahead=$(git rev-list --count @{u}..HEAD 2>/dev/null || echo "?")
echo "待推送 commit：$ahead 個"
git log --oneline @{u}..HEAD 2>/dev/null
echo
if git push origin main; then
  echo
  echo "✅ 推送完成。約 1 分鐘後生效；瀏覽器請按 Cmd+Shift+R。"
  echo "   https://dicky8441-lab.github.io/bio-wiki/"
else
  echo
  echo "❌ 推送失敗，請把上方訊息截圖給 Claude。"
fi
echo
read -n 1 -s -r -p "按任意鍵關閉視窗…"
