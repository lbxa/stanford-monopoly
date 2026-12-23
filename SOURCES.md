# Sources

The final narration uses George from [ElevenLabs](https://elevenlabs.io/)
with Eleven v4. The [free plan](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform)
allows noncommercial publication with 11.ai in the title.

The [thumbnail](thumbnail/stanford.png), its [WebP copy](public/stanford.webp)
and the film use captures of this project's simulator. The new
film uses [“EDM Detection Mode” by Kevin MacLeod (incompetech.com)](https://www.incompetech.com/music/royalty-free/index.html?Search=Search&isrc=USUAN1500026)
under [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/).
The demo slows the excerpt to 96 BPM, softens the treble and adjusts the volume under speech.
The closing card uses the Stanford wordmark and [Source Serif 4](https://identity.stanford.edu/design-elements/typography/primary-typefaces/)
from [Fontsource](https://fontsource.org/fonts/source-serif-4), licensed under the
[SIL Open Font License 1.1](https://github.com/adobe-fonts/source-serif/blob/release/LICENSE.md).
An earlier cut used [Piper's LJ Speech
medium model](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/medium/MODEL_CARD)
(repository marked MIT), trained on the [public domain LJ Speech dataset](https://keithito.com/LJ-Speech-Dataset/).

| Source | Use | License or status |
| --- | --- | --- |
| [Simulated positions](app/simulation.ts) and [WASM engine](engine/src/lib.rs) | Each run generates turn order, visits, opponent visits and consecutive stops for each player locally. The [saved opening](app/simulated-opening.json) comes from [running the model](scripts/pack-opening.ts) with seed 1891, four players and 10,000 games. No records of real players were used. | Original project output. No third-party dataset. |
| [Campus board](app/squares.json) | Campus names and events. | Original project data. No external license. |
| Paul Falstad, [Monopoly Rents](https://www.falstad.com/monopoly.html) | Classic U.S. property prices, house prices, rent at each development level, railroad ownership rents and utility dice multipliers by board position. | Numerical facts only. The page credits Wikipedia and lists no separate license. |
| Stanford Visitor Information, [Virtual Tours](https://visit.stanford.edu/tours/virtual) and [Self-Guided Tour Map](https://visit.stanford.edu/sites/g/files/sbiybj35161/files/media/file/general_campus_self-guided_tour_map.pdf) | Campus names and architectural reference. No tour image or map is bundled. | © Stanford University. No open license indicated. |
| [Stanford wordmark (2012)](https://commons.wikimedia.org/wiki/File:Stanford_wordmark_%282012%29.svg), [original SVG](https://upload.wikimedia.org/wikipedia/commons/a/a9/Stanford_wordmark_%282012%29.svg) | The [header logo](app/stanford-wordmark.svg) uses the unmodified Cardinal red wordmark. | Wikimedia Commons lists the lettering as public domain. The logo is a Stanford University trademark. See the [Stanford Identity Guide](https://identity.stanford.edu/visual-identity/stanford-logos/wordmarks/). |
| Hasbro, [Monopoly instructions](https://www.hasbro.com/common/instruct/monins.pdf) | Movement, doubles and waiting up to three attempts. Full color-group ownership, doubled unbuilt rent, even building and the hotel purchase rule for investment comparisons. The film also illustrates the 32-house supply. See [the model](MODEL.md) for simplifications. | © Hasbro. No open license indicated. |
| Four images supplied with the request | Reference for the tabletop composition and buildings. No image files from the request are distributed. | No public URL or license supplied. |
| [Campus geometry](dev/campus.ts) and [2D image](app/quad.webp) | Original procedural miniature and its top-down WebGL render, encoded as WebP at 560, 840 and 1200 pixels. | Original project assets. |
| [Campus card illustrations and prompts](assets/campus-cards.md), generated with [OpenAI image generation](https://openai.com/index/introducing-4o-image-generation/) | The 40 scenes illustrate the fictional board using the project’s square names and Stanford references above. | AI-generated artwork for this project. No third-party photographs or dataset are included in the cards. |
| [San Francisco Bay](dev/bay.ts) and [miniatures](dev/bay-landmarks.ts) | The preview draws the water, bridge and sailboats from code. The waves are simulated. | Original project assets. No external dataset. |
| Golden Gate Bridge, Highway and Transportation District, [Color & Art Deco Styling](https://www.goldengate.org/bridge/history-research/bridge-features/color-art-deco-styling/) | Visual reference for the bridge towers and color. No photos or models are bundled. | © Golden Gate Bridge, Highway and Transportation District. No open license indicated. |
| David Blackman and Sebastiano Vigna, [xoshiro128**](https://prng.di.unimi.it/xoshiro128starstar.c) | Reproducible pseudorandom stream used in both engines. | Public domain dedication and permissive fallback in the reference code. |

The local preview uses [Three.js](https://github.com/mrdoob/three.js/blob/dev/LICENSE)
(MIT), [D3 scales](https://github.com/d3/d3-scale/blob/main/LICENSE) (ISC)
and [D3 easing](https://github.com/d3/d3-ease/blob/main/LICENSE) (BSD-3-Clause).
The interactive controls adapt [shadcn/ui](https://ui.shadcn.com/docs/components)
([MIT](dev/components/ui/LICENSE.md)) with [Radix UI](https://www.radix-ui.com/)
(MIT) and [Base UI](https://base-ui.com/) (MIT).
The course folder uses the supplied React environment and its own styles.

## Sound effects

The simulator uses short excerpts from these recordings. All six sources
use the [CC0 1.0 public domain dedication](https://creativecommons.org/publicdomain/zero/1.0/).
The files in [assets/sounds](assets/sounds/) include the selected Kenney audio
from the [CC0 Sounds mirror](https://github.com/rowink/CC0-Sounds-Web/tree/d1ec58d4340219a8c0f6b1e3b10a6738ff57478f/public/sounds)
and qubodup’s [high-quality MP3](https://cdn.freesound.org/previews/442/442773_71257-hq.mp3).

| Creator and collection | Selected clips | Use |
| --- | --- | --- |
| Kenney, [Casino Audio](https://kenney.nl/assets/casino-audio) | `diceThrow1` through `diceThrow4`, `chipLay1`, `chipLay3`, `cardSlide6` | Dice, tokens, fees, cards and export |
| Kenney, [Impact Sounds](https://kenney.nl/assets/impact-sounds) | `impactWood_light_002` | Wood taps for selection, doubles, pause and cancel |
| Kenney, [Interface Sounds](https://kenney.nl/assets/interface-sounds) | `tick_001`, `switch_002`, `switch_003` | Buttons, camera steps and pitched notes for the heatmap |
| Kenney, [RPG Audio](https://kenney.nl/assets/rpg-audio) | `bookFlip3` | Opening Help and Settings |
| Kenney, [Music Jingles](https://kenney.nl/assets/music-jingles) | `jingles_PIZZI10` | Four plucked notes when a simulation finishes |
| qubodup, [Big Water Splash](https://freesound.org/people/qubodup/sounds/442773/) | `splash.mp3` | A reversed wash as the wave approaches, the impact and the receding water |

## Hugeicons

The controls, board symbols and favicon use the free
[Stroke Rounded gallery](https://hugeicons.com/icons/stroke-rounded).
© 2025 Hugeicons. The [free icon license](https://hugeicons.com/license-agreement)
is [MIT](https://github.com/hugeicons/hugeicons/blob/main/LICENSE.md).
The [original SVGs and license](assets/hugeicons/) come from the
[official static repository](https://github.com/hugeicons/hugeicons-static/tree/f9dbcca8d72cc2777a0ccd873c274d9bf7a153e6/icons).
The [course renderer](app/icons.tsx) includes the copyright and permission notice.
The [asset credits](assets/hugeicons/sources.json) list each SVG’s gallery page,
download URL and Git file identifier.
