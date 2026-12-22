import {expect, test} from 'bun:test';
import table from '../app/tableSounds.json';
import bay from '../dev/baySounds.json';

test('the offline effects have clean cuts, headroom and short tails', () => {
  for (const [name, pcm] of Object.entries({...table,...bay})) {
    const length = pcm.length / 24000;
    expect(length, name).toBeGreaterThan(.015);
    expect(length, name).toBeLessThan(name === 'splash' ? 2 : .8);
    expect(pcm[0], name).toBe(0);
    expect(pcm.at(-1), name).toBe(0);
    const peak = pcm.reduce((max, n) => Math.max(max, Math.abs(n)), 0);
    expect(peak, name).toBeGreaterThan(20000);
    expect(peak, name).toBeLessThan(32000);
  }
});
