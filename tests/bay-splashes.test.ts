import {expect, test} from 'bun:test';
import {createSplashes} from '../dev/bay-splashes';

test('the incoming wave breaks all the way around the board in one beat', () => {
  for (const seed of [23,137,835]) {
    const spray = createSplashes(seed);
    const geometry = spray.object.geometry;
    const pos = geometry.getAttribute('position');
    const detail = geometry.getAttribute('spray');
    function crests(time:number) {
      spray.update(time,Math.min(1,.55 + time/.95));
      const sections = new Set<number>();
      for (let j=0; j<geometry.drawRange.count; j++) {
        const i = geometry.index!.getX(j);
        if (detail.getZ(i) !== 0 || pos.getY(i) < .18 || detail.getW(i) < .25) continue;
        const x = pos.getX(i), z = pos.getZ(i);
        const vertical = Math.abs(x)>Math.abs(z);
        const side = vertical ? (x>0 ? 0 : 1) : (z>0 ? 2 : 3);
        const along = vertical ? z : x;
        if (Math.abs(along)<6) sections.add(6*side + Math.floor((along+6)/2));
      }
      return sections.size;
    }
    expect(crests(0)).toBe(0);
    expect(crests(.11)).toBe(24);
    expect(crests(.45)).toBeLessThan(6);
    spray.dispose();
  }
});

test('spray starts with water contact, varies along all four edges and disappears on drain', () => {
  const spray = createSplashes(137);
  spray.update(0,.2);
  spray.update(.45,.5);
  expect(spray.object.visible).toBe(false);
  spray.update(.5,0);
  expect(spray.object.visible).toBe(false);
  const sides = new Set<string>();
  let highest = -1, inland = 10;
  for (let i = 0; i < 36; i++) {
    spray.update(1 + i/30,Math.min(1,(i+1)/20));
    if (!spray.object.visible) continue;
    const mesh = spray.object.geometry;
    const pos = mesh.getAttribute('position');
    for (let j = 0; j < mesh.drawRange.count; j++) {
      const k = mesh.index!.getX(j);
      const x = pos.getX(k), y = pos.getY(k), z = pos.getZ(k);
      const rim = Math.max(Math.abs(x),Math.abs(z));
      if (y > .08) sides.add(rim === Math.abs(x) ? 'x'+Math.sign(x) : 'z'+Math.sign(z));
      highest = Math.max(highest,y);
      inland = Math.min(inland,rim);
    }
  }
  expect(sides.size).toBe(4);
  expect(highest).toBeGreaterThan(.22);
  expect(highest).toBeLessThan(.65);
  expect(inland).toBeLessThan(6);
  expect(inland).toBeGreaterThan(5.65);
  spray.update(2.5,0);
  expect(spray.object.visible).toBe(false);
  expect(spray.object.geometry.drawRange.count).toBe(0);
  spray.dispose();
});

test('the same simulated surf survives frame skips, with a stronger burst on arrival', () => {
  const spray = createSplashes(47);
  const geometry = spray.object.geometry;
  function sample(time: number) {
    spray.update(time,1);
    return geometry.drawRange.count;
  }
  sample(0);
  const arrival = sample(.11);
  expect(arrival).toBeGreaterThan(0);
  const steady = sample(6);
  expect(steady).toBeGreaterThan(0);
  expect(steady).toBeLessThan(arrival);
  const pos = geometry.getAttribute('position');
  const heights = () => Array.from({length:Math.ceil(steady/9)},(_,i) => pos.getY(geometry.index!.getX(i*9)));
  const first = heights();
  sample(7.3);
  expect(sample(6)).toBe(steady);
  expect(heights()).toEqual(first);
  expect(geometry.getAttribute('position')).toBe(pos);
  spray.dispose();
});
