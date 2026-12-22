import {spawnSync, write} from 'bun';

// Rebuild with `bun scripts/pack-sounds.ts` and FFmpeg. The course accepts JSON
// data, so store the actual mono waveform as signed 16-bit samples at 24 kHz.
// Keep the water recording in the lazy 3D bundle.
const rate = 24000;

function clip(file: string, startMs: number, endMs: number, lowpass: number, fadeMs = 12, attackMs = 2/3) {
  const {stdout, stderr, exitCode} = spawnSync([
    'ffmpeg', '-v', 'error', '-i', 'assets/sounds/' + file, '-af',
    'highpass=f=80,lowpass=f=' + lowpass, '-ar', String(rate), '-ac', '1', '-f', 'f32le', '-',
  ]);
  if (exitCode) throw new Error(stderr.toString());
  const samples = new Float32Array(stdout.buffer, stdout.byteOffset, stdout.byteLength / 4)
    .subarray(startMs * rate / 1000, endMs * rate / 1000);
  if (samples.length !== (endMs - startMs) * rate / 1000) throw new Error('Short recording ' + file);
  const fade = fadeMs * rate / 1000;
  const attack = attackMs * rate / 1000;
  for (let i = 0; i < samples.length; i++) {
    const edge = Math.min(1, i / attack, (samples.length - i - 1) / fade);
    samples[i] *= (1 - Math.cos(Math.PI * edge)) / 2;
  }
  const peak = samples.reduce((max, value) => Math.max(max, Math.abs(value)), 0);
  return Array.from(samples, value => Math.round(value * 29490 / peak));
}

const table = {
  roll1: clip('diceThrow1.ogg', 152, 430, 7200, 42),
  roll2: clip('diceThrow2.ogg', 74, 518, 7200, 44),
  roll3: clip('diceThrow3.ogg', 70, 581, 7200, 85),
  roll4: clip('diceThrow4.ogg', 118, 405, 7200, 48),
  token: clip('chipLay3.ogg', 82, 233, 6700, 24),
  chip: clip('chipLay1.ogg', 44, 130, 8200),
  wood: clip('impactWood_light_002.ogg', 0, 110, 5800),
  card: clip('cardSlide6.ogg', 80, 275, 8100, 24),
  page: clip('bookFlip3.ogg', 24, 225, 7800),
  tick: clip('tick_001.ogg', 0, 34, 5500),
  pop: clip('switch_002.ogg', 0, 85, 5200),
  bell: clip('switch_003.ogg', 0, 98, 7000, 22),
  finish: clip('jingles_PIZZI10.ogg', 10, 790, 6800, 64),
};
const bay = {
  // Reverse a soft part of the trailing wash for the approach to the board.
  swell: clip('splash.mp3', 1100, 1700, 5200, 310, 125).reverse(),
  splash: clip('splash.mp3', 36, 1840, 8400, 340),
};
await write('app/tableSounds.json', JSON.stringify(table) + '\n');
await write('dev/baySounds.json', JSON.stringify(bay) + '\n');
