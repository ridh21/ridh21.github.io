#!/bin/bash
# Renders a 1200×630 Open Graph image in the site's style.
#   scripts/og/render.sh public/og/home.png "Ridham Patel"
#   scripts/og/render.sh public/og/my-post.png "Post title" "Ridham Patel · Writing"
set -eu
out=$1; title=$2; kicker=${3:-}
dir=$(cd "$(dirname "$0")" && pwd)
case $out in /*) abs=$out ;; *) abs="$(pwd)/$out" ;; esac
enc() { python3 -I -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$1"; }
chrome=${CHROME:-"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"}
"$chrome" --headless=new --hide-scrollbars --force-device-scale-factor=1 --allow-file-access-from-files \
  --virtual-time-budget=3000 --window-size=1200,630 --screenshot="$abs" \
  "file://$dir/template.html?title=$(enc "$title")&kicker=$(enc "$kicker")" >/dev/null 2>&1
echo "wrote $out"
