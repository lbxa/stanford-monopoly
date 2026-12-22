# Lucas · Probability for AI

## Title

Stanford Monopoly: Where do opponents land most? | 11.ai

## Your project in one sentence

I simulated 4 million rolls on a Stanford Monopoly board to find the property my opponents would land on most often.

## Which course concepts did you use?

I used conditional probability to find where players land when they leave Study Hall. Then I estimated each property's landing chance from simulated opponent rolls and multiplied it by base rent to find the expected rent per roll.

## How you used AI

I chose the Stanford theme, four players and opponent visits as my buying criterion. I supplied visual references and directed the demo. OpenAI Codex and its agents built and tested the simulator, drafted the text and made the thumbnail and Remotion video. ElevenLabs narrated it.

## Files for the form

If you have the submission ZIP, extract it first. Keep 11.ai in the published title for the free voice credit.

| Form field | File to select |
| --- | --- |
| Thumbnail | [Stanford PNG](thumbnail/stanford.png), 1600 × 900 |
| Video | [Stanford MP4](video/stanford.mp4), 59.5 seconds, with captions |
| Website | All 31 files inside [app](app/), including the images, styles and simulated data |

The course app runs offline with the 2D replay and the same property rankings. The 3D footage comes from the standalone site. The [WebP thumbnail](public/stanford.webp) is available for sharing on the web.

## Result behind the demo

**For visits, pick Main Quad.** On the roll that releases a player from Study Hall, Memorial Church and Hoover Tower tie for first at [14.74% each](MODEL.md). Across all three million simulated opponent rolls under Campus rules with seed 1891, Main Quad led the 28 properties with 89,288 visits. It also led in runs 1892 and 1893.

**For expected base rent, pick Stanford Mall.** I matched each campus square to its [classic U.S. Monopoly rent](https://www.falstad.com/monopoly.html). If I own Stanford Mall alone, I collect Boardwalk’s $50 on 73,594 visits, or $1.23 per opponent roll. Main Quad earns Illinois Avenue’s $20 on 89,288 visits, or $0.60 per roll. Neither figure accounts for purchase cost or upgrades.

**When houses run low, consider delaying hotels.** The two release favorites belong to the orange group. Under [classic rules](https://www.hasbro.com/common/instruct/monins.pdf), building evenly to four houses on each of the three oranges ties up 12 of 32 houses. A hotel raises rent but puts four houses back in circulation for rivals. The simulation skips buildings and cannot tell us which strategy wins more games.

The reserved test is still sealed. These results come from development runs. No prediction was recorded before looking at them.
