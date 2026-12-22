import {expect, test} from 'bun:test';
import {tile, locate, playerColors} from '../app/boardGeometry';
import {summarize} from '../app/analysis';
import {createEngine} from '../app/simulation';
import {die, pawn, pawnLayout, placePawns, showRoll} from '../dev/boardArt';
import {createHeatmap} from '../dev/heatmap';
import {MeshStandardMaterial, Raycaster, Vector3} from 'three';

test('all four sides and corners map back to the right stop in either board view', () => {
  for (let id = 0; id < 40; id++) {
    const {x,z} = tile(id);
    expect(locate(x,z)).toBe(id);
    expect(locate(x - 0.4,z + 0.4)).toBe(id);
  }
  expect(locate(0,0)).toBeNull();
  expect(locate(-5,-5)).toBe(20);
  expect(locate(-2,6.01)).toBeNull();
});

test('the upward face of each 3D die shows its recorded value', () => {
  for (const red of [true,false]) {
    const cube = die(red,false).children[0];
    for (let value = 1; value <= 6; value++) {
      showRoll(cube, value);
      cube.updateMatrixWorld();
      const top = cube.children.find(face => face.getWorldDirection(new Vector3()).y > .99);
      expect(top?.children.length).toBe(value);
    }
  }
});

test('each player keeps a distinct pawn color', () => {
  const pieces = playerColors.map(pawn);
  const colors = pieces.map(piece => '#' + piece.material.color.getHexString());
  expect(new Set(colors).size).toBe(6);
  expect(colors).toEqual(playerColors);
});

test('up to six pawns can share any stop without crossing its edges or each other', () => {
  for (const id of [0,1,10,11,20,21,30,31]) {
    for (let count = 1; count <= 6; count++) {
      const positions = pawnLayout(Array(count).fill(id));
      for (const [i, a] of positions.entries()) {
        // The widest part of a pawn is the base, with a radius of .3 units.
        const radius = .3*a.scale;
        for (const sign of [-1,1]) {
          expect(locate(a.x + sign*radius,a.z + sign*radius)).toBe(id);
        }
        for (const b of positions.slice(0,i)) {
          expect(Math.hypot(b.x-a.x,b.z-a.z)).toBeGreaterThan(radius+.3*b.scale);
        }
      }
    }
  }
  expect(pawnLayout([4,0,0,0]).slice(1)).toEqual(pawnLayout([0,0,0,0]).slice(1));
});

test('the rolling pawn moves from its own stop, wrapping around while the others stay put', () => {
  const pieces = playerColors.slice(0,3).map(pawn);
  const start = pawnLayout([10,38,4]);
  const end = pawnLayout([10,4,4]);
  const level = (id: number) => id === 10 ? 4.2 : 1;
  for (const [move,expected] of [[0,38],[.5,1],[1,4]]) {
    placePawns(pieces,start,end,1,move,level);
    expect(pieces.map(piece => locate(piece.position.x,piece.position.z))).toEqual([10,expected,4]);
    expect(pieces[0].position.y).toBeCloseTo(4.228);
    expect(pieces[2].position.y).toBeCloseTo(1.028);
  }
  expect(pieces[1].position.x).toBeCloseTo(end[1].x);
  expect(pieces[1].position.z).toBeCloseTo(end[1].z);
  placePawns(pieces,end,end,0,.5,level);
  expect(pieces[0].position.y).toBeCloseTo(4.228);
});

test('a pawn crossing an occupied stop clears the standing pawn', () => {
  const pieces = playerColors.slice(0,2).map(pawn);
  const before = pawnLayout([5,7]);
  const after = pawnLayout([9,7]);
  placePawns(pieces,before,after,0,.5,() => 0);
  expect(pieces[0].position.y - pieces[1].position.y).toBeGreaterThan(.905);
});

test('every raised square supports all the pawn bases and leaves its printed edges exposed', () => {
  const columns = createHeatmap(new MeshStandardMaterial());
  const ray = new Raycaster();
  columns.setData(Array.from({length:40}, (_,id) => ({id,share:.025})));
  columns.beginLift(true);
  columns.lift(1);
  function onColumn(x: number,z: number) {
    ray.set(new Vector3(x,2,z),new Vector3(0,-1,0));
    return ray.intersectObject(columns.mesh).length > 0;
  }
  for (const id of [0,1,10,11,20,21,30,31]) {
    const center = tile(id);
    expect(onColumn(center.x + (id%20 < 10 ? center.width : 1.5)/2 - .02,center.z)).toBe(false);
    for (let count = 1; count <= 6; count++) {
      for (const {x,z,scale} of pawnLayout(Array(count).fill(id))) {
        for (const edge of [-1,1]) {
          // Stay just inside the rim to avoid rounding at an exact boundary.
          const radius = edge * .299 * scale;
          expect(onColumn(x + radius,z)).toBe(true);
          expect(onColumn(x,z + radius)).toBe(true);
        }
      }
    }
  }
});

test('3D face heights track the simulated share on the same scale across runs', () => {
  const columns = createHeatmap(new MeshStandardMaterial());
  const ray = new Raycaster();
  function faceHeight(id: number) {
    const {x,z} = tile(id);
    ray.set(new Vector3(x,10,z), new Vector3(0,-1,0));
    return ray.intersectObject(columns.mesh)[0].point.y;
  }
  for (const rules of ['campus','dice'] as const) {
    const rows = summarize(createEngine(53,rules).run(1000));
    const previous = faceHeight(10);
    const expected = rows[10].share / .025;
    columns.setData(rows);
    columns.beginLift(true);
    columns.lift(0);
    expect(faceHeight(10)).toBe(previous);
    columns.lift(.5);
    expect(faceHeight(10)).toBeGreaterThan(Math.min(previous,expected));
    expect(faceHeight(10)).toBeLessThan(Math.max(previous,expected));
    columns.lift(1);
    for (const {id,visits} of rows) {
      expect(faceHeight(id)).toBeCloseTo(visits/2500, 5);
    }
    if (rules === 'campus') expect(faceHeight(30)).toBe(0);
  }
});

test('toggling heat midway reverses the same columns without moving the camera bounds', () => {
  const columns = createHeatmap(new MeshStandardMaterial());
  columns.setData([{id:10,share:.1}]);
  const top = () => columns.projectedTop(1,0,.6,.8);
  const clearance = top();
  columns.beginLift(true);
  columns.lift(.4);
  const raised = columns.levels[10];
  expect(raised).toBeGreaterThan(0);
  expect(raised).toBeLessThan(4);
  columns.beginLift(false);
  columns.lift(0);
  expect(columns.levels[10]).toBe(raised);
  columns.lift(.5);
  expect(columns.mesh.visible).toBe(true);
  const lowered = columns.levels[10];
  expect(lowered).toBeLessThan(raised);
  expect(lowered).toBeGreaterThan(0);
  columns.beginLift(true);
  columns.lift(0);
  expect(columns.levels[10]).toBe(lowered);
  columns.lift(1);
  expect(columns.levels[10]).toBe(4);
  columns.beginLift(false);
  columns.lift(1);
  expect(columns.levels[10]).toBe(0);
  expect(columns.mesh.visible).toBe(false);
  expect(top()).toBe(clearance);
});
