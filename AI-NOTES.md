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
- I asked for an expandable mobile drawer that keeps the board visible
  while browsing strategies and square cards. Codex added the shadcn
  drawer to the full simulator and a React version for the offline upload.
- I noticed the mobile controls floated above empty space after collapsing
  the drawer. Codex moved them down with it and kept the board in place.
- I asked to highlight the card artwork in the drawer. Codex moved the
  previous, next and back controls into the header, removed duplicate
  titles and resizing arrows, and enlarged the banner.
- I asked to estimate rent EV and compare buying houses. I chose to assume
  ownership from the start of each existing 100-roll game. Codex sourced
  the deed and building values, calculated expected rent and investment
  comparisons from our simulated opponent visits, and added those results
  to the property cards and rankings.
- I asked for relative ranks on every metric, from highest to lowest.
  Codex ranked each value against its comparable squares or investment
  scenarios and handled equal values as ties.
- I asked for a consistent, more rounded drawer. Codex applied the same
  large corner radius to the entire drawer at every height.
- I asked for a simpler card viewer. Codex kept the main property metrics
  in the primary drawer and moved supporting statistics, explanations,
  and investment comparisons into separate detail drawers.
- I asked for a simpler sharing banner. Codex kept the campus board and
  reduced the text to Stanford PAI and Monopoly Simulator.
- I asked for compact ranks that fit alongside each statistic. Codex shortened
  the visible ranks and kept the full comparisons in hover and information labels.
- I asked for clearer hover feedback in the 3D heatmap. Codex outlined the
  active column with a high-contrast border around its top and sides.
- I asked for the shadcn nested drawer experience. Codex made the previous card
  appear as a rounded, inset sheet behind the active drawer and restored its
  original position after closing the child drawer.
- I asked Codex to check mobile modal edge cases. It fixed the sticky investment
  table headers and close controls, smoothed the drawer transitions, and checked
  scrolling, focus, swipes and short phone layouts in both versions of the app.
- I asked to center the bottom controls and keep them clear of the results
  panel. Codex adjusted their layout for both full and regular board views.
- I asked for better alignment of the ranks on destination cards. Codex placed
  each rank next to its probability and kept the navigation arrow at the far edge.
- I asked for proper hover tooltips on ranks. Codex connected the shared rank
  label to the tooltip component and displayed the rank and its total.
- I asked to emphasize the net cash figure in the investment card. Codex enlarged
  the figure, used financial colors for gains and losses, and made investment
  details the subtitle.
- I asked for a stock ticker style. Codex made the signed cash amount the
  headline and displayed it to two decimal places.
- I asked for a taller default mobile drawer. Codex added a responsive minimum
  preview height and reserved room for the card's figures and net cash.
- I asked to publish the updated simulator. Codex verified the production
  and offline builds, including browser, sound and 3D checks, and rebuilt
  the GitHub Pages files.
- I asked Codex to prepare the repository for public sharing. Codex rewrote
  the README around Stanford PAI, the live demo, opening-run findings, local
  setup instructions and project credits.
