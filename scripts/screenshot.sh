#!/usr/bin/env bash
# 開発サーバーで動いている画面を、PC 幅とスマホ幅で撮って docs/screenshots/ に保存する。
#
# 使い方
#   1. 別のターミナルで pnpm dev を起動しておく
#   2. bash scripts/screenshot.sh step1
#      → docs/screenshots/step1-desktop.png と docs/screenshots/step1-mobile.png ができる
#   開発サーバーのポートが違うときは、2つ目の引数に URL を渡す
#      bash scripts/screenshot.sh step1 http://localhost:5174/
#
# 注意
#   - 毎回まっさらなブラウザで開くので localStorage は空になり、初期データの画面が撮れる
#   - macOS の Google Chrome を使う
set -euo pipefail

name="${1:-}"
url="${2:-http://localhost:5173/}"
chrome="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
repo_root="$(cd "$(dirname "$0")/.." && pwd)"
out_dir="$repo_root/docs/screenshots"

# 名前がないと保存先が決まらないので止める
if [ -z "$name" ]; then
  echo "使い方: bash scripts/screenshot.sh 名前 [URL]"
  exit 1
fi

# Chrome がなければ止める
if [ ! -x "$chrome" ]; then
  echo "Google Chrome が見つかりません: $chrome"
  exit 1
fi

# 開発サーバーが応答しなければ止める（pnpm dev を起動し忘れたとき）
if ! curl -s -o /dev/null "$url"; then
  echo "$url に接続できません。先に pnpm dev を起動してください"
  exit 1
fi

# 同じ名前のファイルがあれば、上書きせずに止める
for size in desktop mobile; do
  if [ -e "$out_dir/$name-$size.png" ]; then
    echo "すでにあります: $out_dir/$name-$size.png（別の名前を指定してください）"
    exit 1
  fi
done

mkdir -p "$out_dir"

# 1枚撮る。1つ目の引数が「幅,高さ」、2つ目が保存先
shoot() {
  "$chrome" --headless=new --disable-gpu --hide-scrollbars \
    --window-size="$1" --virtual-time-budget=3000 \
    --screenshot="$2" "$url" >/dev/null 2>&1
  echo "保存しました: $2"
}

shoot 1400,900 "$out_dir/$name-desktop.png"
shoot 390,800 "$out_dir/$name-mobile.png"
