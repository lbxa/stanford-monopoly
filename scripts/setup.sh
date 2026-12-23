#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

# The course manifest must stay unchanged. Install preview and review tools locally.
bun install --frozen-lockfile
bun add --no-save three@0.187.0 typescript@5.9.3 @types/react@18.3.31 \
  radix-ui@1.8.1 @base-ui/react@1.10.0 class-variance-authority@0.7.1 clsx@2.1.1 \
  @types/react-dom@18.3.7 @types/three@0.187.0 @types/bun@1.3.14 playwright@1.64.1
if ! rustup target list --installed | grep -qx wasm32-unknown-unknown; then
  rustup target add wasm32-unknown-unknown
fi
bash scripts/build-engine.sh
