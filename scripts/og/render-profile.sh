#!/bin/bash
# Renders the profile Open Graph images from profile.html.
#   scripts/og/render-profile.sh            → public/og/home.png and public/og/research.png
# The covers in scripts/og/cards are screenshots of the site's project cards; retake them
# when a card's art changes.
set -eu
dir=$(cd "$(dirname "$0")" && pwd)
root=$(cd "$dir/../.." && pwd)
chrome=${CHROME:-"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"}
for pair in engineer:home academia:research; do
  mode=${pair%%:*}; name=${pair##*:}
  "$chrome" --headless=new --hide-scrollbars --force-device-scale-factor=1 --allow-file-access-from-files \
    --virtual-time-budget=3000 --window-size=1200,630 --screenshot="$root/public/og/$name.png" \
    "file://$dir/profile.html?mode=$mode" >/dev/null 2>&1
  echo "wrote public/og/$name.png"
done
