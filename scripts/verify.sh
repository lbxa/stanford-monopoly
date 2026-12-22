#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

node tools/check.mjs
cargo fmt --manifest-path engine/Cargo.toml -- --check
cargo clippy --manifest-path engine/Cargo.toml --all-targets --locked -- -D warnings
cargo test --manifest-path engine/Cargo.toml --locked
node_modules/.bin/tsc --project tsconfig.json
bun run verify
node_modules/.bin/vite build
bun build dev/course.html --outdir scratch/course-only --minify
if [[ "${1:-}" == "--browser" ]]; then
  node scripts/check-preview.mjs "${2:-http://127.0.0.1:5173/}"
  node scripts/check-bay.mjs "${2:-http://127.0.0.1:5173/}"
  node scripts/check-sound.mjs "${2:-http://127.0.0.1:5173/}"
  node scripts/check-course.mjs
fi
