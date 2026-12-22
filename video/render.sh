#!/bin/bash
# Run from the repository root. Render dependencies stay outside the course app.
set -euo pipefail
studio=scratch/studio
mkdir -p "$studio/public"
if [[ ! -x "$studio/node_modules/.bin/remotion" ]]; then
  npm install --prefix "$studio" --no-save --no-package-lock --ignore-scripts \
    remotion@4.0.551 @remotion/cli@4.0.551 react@19 react-dom@19
fi
if [[ ! -s scratch/detection.mp3 ]]; then
  curl -fsSL 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/EDM%20Detection%20Mode.mp3' \
    -o "$studio/download.mp3"
  mv "$studio/download.mp3" scratch/detection.mp3
fi
if [[ ${1:-} != --mix-only ]]; then
  if [[ ${1:-} != --reuse-frames && ${1:-} != --opening-only ]]; then
    node video/capture.mjs "${1:-http://127.0.0.1:5173/}"
  fi
  if [[ ! -s "$studio/public/serif.woff2" ]]; then
    curl -fsSL 'https://cdn.jsdelivr.net/npm/@fontsource-variable/source-serif-4@5/files/source-serif-4-latin-wght-normal.woff2' \
      -o "$studio/public/serif.woff2"
  fi
  cp video/Film.jsx "$studio/"
  cp app/stanford-wordmark.svg "$studio/public/"
  browser=$(node -p 'require("playwright").chromium.executablePath()')
  shell="${browser%/chromium-*}/chromium_headless_shell-${browser#*/chromium-}"
  shell="${shell%/chrome-mac-*}/chrome-headless-shell-mac-arm64/chrome-headless-shell"
  if [[ ! -x "$shell" ]]; then shell="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"; fi
  render_scene() (
    frames=$(mktemp -d "$PWD/$studio/frames-XXXXXXXX")
    echo "New render in $frames"
    cd "$studio"
    node_modules/.bin/remotion render Film.jsx "$1" "$frames" --sequence --image-format=png \
      --browser-executable="$shell" --timeout=90000 \
      --public-dir="$PWD/public" --concurrency=2 --gl=swangle
    ffmpeg -v error -y -framerate 24 -pattern_type glob -i "$frames/*.png" \
      -c:v libx264 -pix_fmt yuv420p -crf 16 -preset fast "$2"
  )
  render_scene Opening opening.mp4
  if [[ ${1:-} != --opening-only ]]; then render_scene Quad guided.mp4; fi
fi
if [[ ${1:-} == --opening-only ]]; then exit 0; fi
node video/mix.mjs
ffmpeg -v error -y -f concat -safe 0 -i video/scenes.ffconcat -f f32le -ar 48000 -ac 2 -i "$studio/mix.f32" \
  -i video/stanford.srt -map 0:v -map 1:a -map 2:s -c:v copy -af volume=-1dB -c:a aac \
  -b:a 256k -c:s mov_text -metadata:s:s:0 language=eng -movflags +faststart \
  -metadata title="Stanford Monopoly | 11.ai" -metadata artist="Lucas" \
  -metadata comment="Narration by George from ElevenLabs (Eleven v4). EDM Detection Mode by Kevin MacLeod (incompetech.com), https://creativecommons.org/licenses/by/4.0/ — edited for tempo, EQ and volume." \
  "$studio/final.mp4"
ffmpeg -xerror -v error -i "$studio/final.mp4" -f null -
node video/check-frames.mjs "$studio/final.mp4"
node video/check-opening.mjs "$studio/final.mp4"
mv "$studio/final.mp4" video/stanford.mp4
bash video/preview.sh
