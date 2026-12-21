#!/usr/bin/env bash
set -eu

active=$(jq -r '.stop_hook_active')

# A block becomes a new prompt. Keep build output out of it and retry only once.
if bun run verify </dev/null >/dev/null 2>&1; then
  echo '{}'
elif [[ "$active" == false ]]; then
  echo '{"decision":"block","reason":"Run bun run verify to see what failed. Fix regressions from this task, rerun the checks, and report any remaining failures."}'
else
  echo '{"systemMessage":"Checks still fail. Run bun run verify for details."}'
fi
