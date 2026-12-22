#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../engine"
cargo build --release --locked --target wasm32-unknown-unknown --target-dir target
