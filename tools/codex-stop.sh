#!/usr/bin/env bash
set -eu

active=$(jq -r '.stop_hook_active // false')

# A block becomes a new prompt. Keep build output out of it and retry only once.
if bun run verify </dev/null >/dev/null 2>&1; then
  echo '{}'
elif [[ "$active" == false ]]; then
  echo '{"decision":"block","reason":"`bun run verify` failed. Rerun it for details, fix regressions from this task, and verify again. Report any remaining failures."}'
else
  echo '{"systemMessage":"Checks still fail. Run `bun run verify` for details."}'
fi
