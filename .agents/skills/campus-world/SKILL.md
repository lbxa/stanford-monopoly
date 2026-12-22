---
name: campus-world
description: Reusable context for reviewing the Stanford campus simulator with eval-engineering.
---

# Campus simulator

Draft for student review. Read the eval-engineering skill first.

Read `MODEL.md` for the movement model and reserved test set. Keep the
student's final seed out of development. Use fresh simulated games and
derive expected behavior from the model independently of either engine.

Only `app/` ships to the course. Test that entry point separately from the
enhanced local preview in `dev/`. Run `node tools/check.mjs` for the upload
rules and `bun run verify` for regression tests. A green upload check
doesn't establish that the displayed probabilities are correct.

With the local server running, `bash scripts/verify.sh --browser` compares
the chart to exported data, exercises a phone viewport and runs the isolated
course bundle offline. Use the exact calculation in `tests/analytic.ts` for
movement checks. Preserve consecutive positions only within each game.
Compare timing separately with `bun engine/benchmark.ts`.
