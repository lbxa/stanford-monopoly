# Stanford Monopoly Simulator

[Open the simulator](https://lbxa.github.io/stanford-monopoly/) · [Watch the demo](video/stanford.mp4)

Which squares get the most visits? Choose one to six players beside the game
count and select **Run simulation**. The default is four. Each player gets
100 rolls per game, including rolls spent waiting in Study Hall. That gives
400 rolls per game with four players.

The chart and heatmap count every player's landings. **Properties** ranks
stops by the share of rolls from Player 1's opponents, expected rent
per game (**Rent EV**) or expected rent less price (**Net cash**). In solo mode the single player's path estimates
how an opponent would move.

Select a square to see its share, visits, rank and most likely destinations.
Choose **Next roll** to see where that same player went next.
Purchasable squares also show expected base rent per game, net cash after
the purchase price and estimated payback rolls. The development comparison
uses complete color groups, equal building levels and the classic deed
prices and rents. Each scenario assumes ownership for the entire game.
**Replay last game** shows the last simulated game in turn order. The player
number and color match the moving token. Eligible doubles give the same
player another roll. Players who reach 100 rolls sit out the rest of the game.

Use the **Sound effects** speaker beside the expand button to hear dice,
token taps, cards and a short tune when a run finishes. It works in full view
and on the offline course site. Click again to mute. Each page load starts
silent. Opening Help or Settings pauses replay until you close the dialog.

## Explore the board

Select **3D** to watch San Francisco Bay rush in from the edges. A single
wave breaks against all four sides of the board as the camera tilts into
place. The animation takes 0.95 seconds once the scene loads.
Select **2D** to drain the bay and return overhead
in 0.85 seconds. You can reverse the motion halfway and keep your camera
angle. Drag to orbit, use the arrow keys to rotate or tilt,
and press Home to reset. With reduced motion enabled, the water stays
still and the view changes immediately.

In 3D, toggle **Heatmap** to raise or lower columns on the same board.
The camera stays put and pawns ride their squares. D3 scales each column to
the share of simulated rolls that ended there. Twice the share means twice
the height. Select a column
by its top or side. Use **View from above** or press End on the board to
see squares behind taller neighbors. The 2D heatmap uses the same colors.
The settings button beside the game count lets you repeat a seed or change
movement rules. In the floating header, the book opens **How it works** and
the download arrow exports counts, percentages and parameters as a CSV.
The results scroll beside the board on desktop and appear below it on phones.
Slide across the chart to compare squares or tab to it and use the arrow
keys. Home and End move to the first and last square. Enter opens the card.

Select any square to open its [illustrated campus card](assets/campus-cards.md).
The card shows the square's share of all rolls. The four destinations below
it show where the same player landed on their next roll. Choose **Next roll**
to see every destination observed from that square, sorted by frequency.
Select a destination to open its card. The final roll for each player in
each game has no next roll, so it stays out of these percentages.

Prices, building costs and rents follow classic U.S. Monopoly by square.
Development is an up-front investment scenario over the simulated movement.
See [the probability model](MODEL.md) and
[sources](SOURCES.md). Leave **How it works → Locked test set** closed
until the student's final check.

## Run locally

Use Bun, Node.js and a recent Rust toolchain with rustup. From the project root run

```sh
bash scripts/setup.sh
bun run dev
```

Setup installs the course dependencies, adds local preview and review tools
with Bun's `--no-save` option, and compiles Rust to WebAssembly. It leaves
`package.json` and `bun.lock` unchanged. Rebuild Rust changes with
`bash scripts/build-engine.sh` and reload. Run setup again after a clean install.

The local preview uses WebAssembly for simulation and D3 scales for the
charts. It loads Three.js only when the 3D board is displayed. Phones start
in 2D. The **course submission** is just [app/](app/). It runs offline with
the matching TypeScript simulator, 2D board and charts. To see that version,
open `/dev/course.html` on the local preview server. The course excludes
direct imports of Three.js, D3 and shadcn dependencies as well as WASM files.

### Web build

GitHub Pages serves `docs/` from `main`. After setup, run
`bash scripts/build-pages.sh` and commit the rebuilt `docs/` with your
source changes. The script compiles the simulation, sets the public URL
and builds the full site with 3D support.

Run `bunx vite build` to create the standalone site in `dist/`. Preview it
with `bunx vite preview`. With a confirmed public address, set `SITE_URL`
to the site's full URL ending with a slash when building. This adds the
canonical link and the sharing image. Local builds omit those absolute URLs.
Serve the files as static assets and return 404 for missing paths.
Hosts that support [custom headers](https://developers.cloudflare.com/pages/configuration/headers/)
can use [the included cache rule](public/_headers) for Vite's fingerprinted
assets. Keep the HTML fresh so it can reference updated assets.

The first screen uses [a saved simulation](app/simulated-opening.json) so
phones can show the results without first calculating four million rolls.
Run `bun scripts/pack-opening.ts` after changing the movement model.
The tests reproduce the opening with both engines, down to the dice in
the last game. Every click on **Run simulation** computes a new run locally.

### Lighthouse measurements

Lighthouse 13.5.0 measured the production build on a local Vite preview
in headless Chrome. These figures describe one run per configuration.
Delivery speed on a public host and 3D startup time on other GPUs can vary.

| Profile | Performance | SEO | Initial transfer | Largest contentful paint |
| --- | --- | --- | --- | --- |
| Mobile, before | 71 | 83 | 2,710 KiB | 10.0 s |
| Mobile, optimized | 98 | 100 | 236 KiB | 2.3 s |
| Desktop, before | 52 | 83 | 3,000 KiB | 3.0 s |
| Desktop, optimized | 100 | 100 | 405 KiB | 0.7 s |

The optimized build scored 100 for accessibility and best practices
on both profiles. Run `bunx lighthouse@13.5.0 http://127.0.0.1:4178/ --chrome-flags="--headless --mute-audio"`
with the preview address printed by Vite. Add `--preset=desktop` to test
desktop. The course host supplies its own HTML and metadata.

### How the bay works

The local renderer saves a mirrored view and its depth whenever the board,
pieces or camera move. Each wave reflects a ray into that view. The shader
uses the depth to estimate where the ray hits, then refines the estimate
once. This keeps reflections moving without drawing the entire campus
again for every ripple. It approximates reflections near the edge of the
view and uses sky and water where rays miss.

Waves break at different places along the board. Each burst sends droplets
on curved paths that end in ripples or wet spots. The visual effects have
their own random stream and leave the simulated rolls unchanged.

### Sound effects

The browser starts Web Audio when you turn sound on. Replay alternates
between four recordings of dice, then plays a tap as the token lands.
The heatmap notes rise and fall with the columns. In 3D the splash plays
when the wave hits the rim. Reversing the transition cuts the sound short.

The [selected clips](SOURCES.md#sound-effects) are included in the repo.
To change a cut or fade, edit [the packing script](scripts/pack-sounds.ts)
and run `bun scripts/pack-sounds.ts` with FFmpeg installed. It saves 24 kHz
mono samples as JSON so the course version can play them offline. The
standalone site loads the table and water sounds only when you enable audio.

## UI inventory

The local site uses [shadcn/ui](https://ui.shadcn.com/) with Radix Nova and
[Hugeicons Stroke Rounded](https://hugeicons.com/icons/stroke-rounded).
[PreviewControls](dev/PreviewControls.tsx) supplies the components to
the same screens used by the offline build. The [component sources](dev/components/ui/)
use the site's CSS for compact spacing, Stanford colors and 16 px labels.

| Where | shadcn components |
| --- | --- |
| Player and game counts | Select, SelectTrigger, SelectValue, SelectContent, SelectGroup, SelectItem |
| 3D or 2D view and ranking filters | ToggleGroup and ToggleGroupItem |
| Heatmap | Toggle and Tooltip |
| Sound effects | Button with pressed state and Tooltip |
| Camera, zoom and overhead view | ButtonGroup, ButtonGroupSeparator, Button and Tooltip |
| Help, export, expand, replay, run and cancel | Button, Spinner and Progress |
| Help and simulation settings | Dialog, DialogHeader and DialogTitle |
| Movement rules and random seed | FieldGroup, FieldSet, FieldLegend, Field, FieldLabel, FieldDescription, FieldError, RadioGroup, RadioGroupItem and Input |
| Final run confirmation and result label | AlertDialog with Cancel and Action, Badge |
| Rankings and square details | Collapsible and Button for rows, navigation and next-roll analysis |
| Mobile strategy and square cards | Non-modal Drawer (Base UI), with collapsed, preview and expanded snap points |
| Illustrated squares | [Card, CardHeader, CardTitle, CardAction and CardContent](app/Card.tsx), Badge and Button |
| Board loading and 2D squares | Skeleton and Button |

Three.js draws the campus, dice and raised heatmap. D3 scales the simulated
values. The chart marks, board labels, odds readouts and campus artwork
stay tied to the simulation. [Native controls](app/Controls.tsx) keep the
course upload self-contained.

The registry configuration lives in [components.json](components.json).
Inspect registry updates with `bunx shadcn@latest add select --dry-run`
or `--diff`. The setup script installs preview packages with `--no-save`.

### Icons

Keep the original 24-unit SVGs in [assets/hugeicons](assets/hugeicons/)
and record additions in [SOURCES.md](SOURCES.md#hugeicons). Run
`bun scripts/pack-icons.ts` after changing the assets. It copies path and
circle geometry and stroke widths into [the course data](app/hugeicons.json).
[React](app/icons.tsx) uses the surrounding text color. The [3D board](dev/boardArt.ts)
draws the same shapes in the square's ink color. The favicon uses the
original pine tree SVG. Both builds work without an icon package or CDN.

## Check the results

* `bash scripts/verify.sh` checks the upload, Rust formatting, Clippy, Rust
  and Bun tests, strict TypeScript and the production build.
* With the preview running and Chrome installed, run
  `bash scripts/verify.sh --browser http://127.0.0.1:5173/` using the URL
  Vite printed. It checks the floating panels at eight screen widths, verifies
  chart heights against CSV counts, runs two million games and tests the course
  site offline in an emulated phone browser. It also checks the bay animations, camera, heatmap,
  reduced motion and fallback when WebGL is unavailable. Run just those
  checks with `node scripts/check-bay.mjs http://127.0.0.1:5173/`.
  To check sound alone, run `node scripts/check-sound.mjs http://127.0.0.1:5173/`.
  It measures the audio signal inside a muted Chrome window.
  Screenshots go in `scratch/`.
* `bun engine/benchmark.ts 2000000 4` times two million four-player games
  without the browser. It checks totals for all rolls, opponent rolls and
  consecutive rolls by the same player before printing the time.
* [Independent review](evals/campus/tasks/landing-odds/Task.md) describes
  how to check the simulation against the probability calculation.

## Course submission guide

This folder also contains the course templates. You can use them with any AI tool.

**Is the final project optional?** Yes, it's optional. Finishing it adds a gold star to your certificate that links to your project, and it can also make up one missed section.

## What you submit

1. A thumbnail. This is one 16:9 picture of at least 640 × 360 pixels, like
   the ones on YouTube, and every project needs one. Start from
   `thumbnail/thumbnail-template.png`, or the `.svg` beside it.
2. A 60-second video about your project. Plan it with
   `video/VIDEO-SCRIPT.md`. If you're under 18, don't make a video.
3. A PDF writeup of at most two pages, or a website. Start the writeup from
   `writeup/WRITEUP-TEMPLATE.md`, and build a website in the `app/` folder.

Read `AI-POLICY.md` before you start.

## If you build with a coding agent

Coding agents (Claude Code, Codex, Antigravity, OpenCode, Qwen Code, Cursor
or Copilot) read `AGENTS.md` (or `CLAUDE.md`, `GEMINI.md` or `QWEN.md`, which
point to it) on their own. It tells your agent the rules your website must
follow and how to work with you. Open this folder in your tool and say what
you want to build.

## If you build in a chat app

Chat apps, such as Gemini with Canvas, ChatGPT, Claude, DeepSeek or Kimi,
don't read files from this folder. Paste the box in `PROMPT.md` into your
first message instead.

## Check your website

Your website must pass the course's checks before it can be published (see
`AGENTS.md`, "Rules the website must follow").

- Run the local setup above once, then `bun run dev` to preview the site.
- Run `bun run verify` to check the course rules and run the Bun tests.
  They build the browser bundle in memory and check that the app renders
  initial content. Add tests for new behavior in `tests/`.
- You can also upload `app/` in the website part of the submit form. The form
  checks the rules and shows your site running.

### Codex

Open this folder in Codex and use `/hooks` to review and trust the project
`Stop` hook in `.codex/hooks.json`. It uses Bash, Bun and `jq`. At the end of
each turn it runs `bun run verify`. A failure gives Codex one chance to fix
the problem. If the checks still fail, you get a warning.

## What's in here

| Path | What it is |
| --- | --- |
| `app/` | Self-contained course website and 2D simulator. |
| `engine/` | The Rust engine and Bun benchmark. |
| `tests/` | Engine comparisons, independent probability checks and interface tests. |
| `AGENTS.md` | Instructions for your AI agent. |
| `PROMPT.md` | The same rules, to paste into a chat app. |
| `AI-POLICY.md` | The AI policy for your project. |
| `AI-NOTES.md` | A running list of what your AI did and what you did. |
| `SOURCES.md` | Where every dataset came from, and its license. |
| `tools/check.mjs` | Checks your website against the rules. |
| `writeup/`, `thumbnail/`, `video/` | Templates for the other things you submit. |
| `package.json`, `index.html`, `dev/`, `vite.config.js` | For the local preview only. |
