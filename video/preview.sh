#!/bin/bash
set -euo pipefail
ffmpeg -v error -y -i video/stanford.mp4 -map 0:v:0 -map 0:a:0 \
  -vf scale=1280:720 -c:v libvpx-vp9 -row-mt 1 -threads 6 -speed 5 -crf 32 -b:v 1400k \
  -c:a libvorbis -q:a 5 -metadata title="Stanford Monopoly | 11.ai" scratch/studio/preview.webm
ffmpeg -v error -xerror -i scratch/studio/preview.webm -f null -
node video/check-opening.mjs scratch/studio/preview.webm
mv scratch/studio/preview.webm video/preview.webm
