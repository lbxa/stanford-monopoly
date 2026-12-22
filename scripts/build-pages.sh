#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

bash scripts/build-engine.sh
export SITE_URL=https://lbxa.github.io/stanford-monopoly/
node_modules/.bin/vite build --outDir docs
touch docs/.nojekyll
