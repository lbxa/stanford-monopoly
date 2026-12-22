# Stanford Monopoly

[Watch the film](stanford.mp4) or [read the narration](narration.txt).
For playback in an editor, open the [720p WebM](preview.webm) or listen
to the [complete voiceover](voiceover.wav). The WAV starts at frame zero
and includes the pauses between lines. The original MP3 only contains
the first recording. The opening, strategy section and corrected rent comparison
use separate takes. The rent chart uses [classic U.S. base rents](https://www.falstad.com/monopoly.html).
The 3D footage shows the local preview. The 2D shots show the course build.
The property ranking uses the default simulated run, seed 1891.
Run `bun test tests/strategies.test.ts` to check the release odds, visit counts
and expected rent. The housing example illustrates [Hasbro's rules](https://www.hasbro.com/common/instruct/monins.pdf).
The simulation tracks movement and skips building decisions.

## Edit the film

In Remotion Studio, choose **Preview** for the complete film with sound.
Set the `voiceOnly` prop to `true` to hear just the narration. **Opening**
and **Quad** are silent picture tracks used to build the final MP4.

The [Remotion composition](Film.jsx) runs at 24 frames per second.
The cut lasts 1,428 frames (59.5 seconds), including a 60-frame spoken title.
The [capture script](capture.mjs)
runs the app in Chrome and records each control's position and click time.
It checks that Replay advances, Heatmap turns on, Properties changes the
ranking and Main Quad opens the correct visit count. The cursor uses
the measured positions and the same frame numbers as the recording.
The [mixer](mix.mjs) aligns the recorded lines and lowers the music during speech.
The [captions](stanford.srt) are selectable in the MP4.

On this Mac, start the simulator with `bun run dev`. In another terminal,
run `bash video/render.sh http://127.0.0.1:5173/` from the project root,
substituting the preview port. Use `bash video/render.sh --reuse-frames` to
change the composition without recording the simulator again. To reuse the rendered picture and change
only audio or captions, run `bash video/render.sh --mix-only`. To refresh the
title first, run `bash video/render.sh --opening-only` before the mix.

The build uses Chrome, Node, npm, FFmpeg with Rubber Band and the project's Playwright installation.
Each full render gets a new folder of lossless PNGs. The [frame check](check-frames.mjs)
scans for repeated tiles and single-frame flashes before replacing the MP4.
Remotion installs into the ignored scratch directory. The build reuses the
saved ElevenLabs recordings and needs no API key or additional voice credits.

## Credits

Lucas directed the project. OpenAI Codex wrote and edited the demo.
Narration by George from ElevenLabs (Eleven v4, 11.ai).
The closing title pairs the Stanford wordmark with Source Serif 4.
The soundtrack is an excerpt from [“EDM Detection Mode” by Kevin MacLeod](https://www.incompetech.com/music/royalty-free/index.html?Search=Search&isrc=USUAN1500026)
(incompetech.com), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
The music slows from 128 to 96 BPM without changing pitch. The mix softens
the high frequencies, lowers the track under speech and fades the ending.
