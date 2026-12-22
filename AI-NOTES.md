# AI notes

- I asked for a fast Codex hook using Bun and Bash. Codex added the hook,
  a browser build test and an initial render test. It checked the preview
  and tested failures in temporary copies. The example app stayed unchanged.
- I chose a Stanford board, provided visual references, and asked where
  players land most and least. I chose opponent visits as the strategy
  measure and reserved a separate test seed to open myself.
- Codex proposed a 100-roll model with three movement options and a way to
  check the simulation against probabilities calculated from the rules.
  I have not supplied an initial prediction or a final interpretation.
- Codex and its subagents built a Rust/WebAssembly simulator, a TypeScript
  version, the Stanford miniature and the interactive charts. Codex used
  my images as references and initially used placeholder prices and rents.
- I chose four players with 100 rolls each. Codex checked the price and
  rent data against the sources, illustrated all 40 cards and prepared
  the thumbnail and video. ElevenLabs supplied the narration.
- I asked for a faster website and a submission check. Codex compressed
  the WebP artwork, deferred sound downloads and saved the simulated
  opening for seed 1891. It checked both engines, tested the offline site
  and ran Lighthouse. My reserved run is still unopened.
- I submitted the project and asked Codex to publish the full simulator
  on GitHub Pages. Codex configured the site and added a build script.
