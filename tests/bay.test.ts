import {expect, test} from 'bun:test';
import {Group, OrthographicCamera, Vector3} from 'three';
import {advanceTide, frameBoard, mirrorView, waterLevel} from '../dev/bay-view';
import {createLandmarks} from '../dev/bay-landmarks';

test('the 2D to 3D transition takes under a second and reverses in place', () => {
  let wet = 0;
  for (let frame = 0; frame < 30; frame++) wet = advanceTide(wet,true,1/60);
  expect(wet).toBeGreaterThan(.5);
  expect(wet).toBeLessThan(.65);
  expect(advanceTide(wet,true,.49)).toBe(1);
  expect(advanceTide(wet,false,0)).toBe(wet);
  const draining = advanceTide(wet,false,.25);
  expect(draining).toBeGreaterThan(0);
  expect(draining).toBeLessThan(wet);
  expect(advanceTide(draining,true,.1)).toBeGreaterThan(draining);
  expect(advanceTide(draining,true,5)).toBe(1);
  expect(advanceTide(draining,false,5)).toBe(0);
});

test('the camera matches the flat board, tilts continuously and retraces its path', () => {
  const eye = new OrthographicCamera(-1,1,1,-1,.1,100);
  const flat = {size:578,centerY:371};
  const orbit = {yaw:2*Math.PI + .42,elevation:.8,scale:52,centerY:388};
  function corner(tide:number) {
    frameBoard(eye,994,822,flat,orbit,tide);
    eye.updateMatrixWorld();
    const point = new Vector3(6.085,0,-6.085).project(eye);
    return [(1+point.x)*497,(1-point.y)*411];
  }
  let position = corner(0);
  expect(position[0]).toBeCloseTo(497+289,3);
  expect(position[1]).toBeCloseTo(371-289,3);
  // The cupola in the 1200px square campus artwork sits at (887, 232).
  const tower = new Vector3(2.094,3.588,-1.013).project(eye);
  expect((1+tower.x)*497).toBeCloseTo(497 + (887-600)*416/1200,0);
  expect((1-tower.y)*411).toBeCloseTo(371 + (232-600)*416/1200,0);
  const snapshots = [];
  for (let i=1;i<=60;i++) {
    const next = corner(i/60);
    expect(Math.hypot(next[0]-position[0],next[1]-position[1])).toBeLessThan(12);
    snapshots.push(next);
    position = next;
  }
  expect(position[0]).toBeCloseTo(497+6.085*52*(Math.sin(.42)+Math.cos(.42)));
  expect(position[1]).toBeCloseTo(388+6.085*52*(Math.sin(.42)-Math.cos(.42))*Math.sin(.8));
  expect(corner(.5)).toEqual(snapshots[29]);
});

test('extending the bay behind the results leaves the board in the same screen position', () => {
  const eye = new OrthographicCamera();
  const flat = {size:578,centerY:371};
  const orbit = {yaw:.42,elevation:.8,scale:52,centerY:388};
  for (const tide of [0,.5,1]) {
    function screenX(canvasWidth:number) {
      frameBoard(eye,canvasWidth,900,flat,orbit,tide,920);
      eye.updateMatrixWorld();
      const corner = new Vector3(6,0,-6).project(eye);
      return (1+corner.x)*canvasWidth/2;
    }
    expect(screenX(1350)).toBeCloseTo(screenX(920),5);
  }
});

test('reflections agree with the waterline after orbit, zoom and off-center framing', () => {
  const eye = new OrthographicCamera(-10,18,6,-8,.1,100);
  const reflected = new OrthographicCamera();
  for (const yaw of [0, .42, 2.3, 4.8]) {
    eye.position.set(25*Math.sin(yaw),32,25*Math.cos(yaw));
    eye.zoom = 1.35;
    eye.lookAt(0,0,0);
    eye.updateProjectionMatrix();
    eye.updateMatrixWorld();
    mirrorView(eye,reflected);
    for (const y of [waterLevel,0,1.2,4]) {
      const target = new Vector3(2,y,-3);
      const virtual = target.clone();
      virtual.y = 2*waterLevel - y;
      const projected = virtual.project(eye);
      const sample = target.project(reflected);
      expect(sample.x).toBeCloseTo(projected.x,6);
      expect(sample.y).toBeCloseTo(-projected.y,6);
      expect(sample.z).toBeCloseTo(projected.z,6);
    }
  }
});

test('a sailboat gives way when orbiting puts a loose die in its path', () => {
  const eye = new OrthographicCamera();
  eye.position.set(26,32,-18);
  eye.lookAt(0,0,0);
  eye.updateMatrixWorld();
  const die = new Group();
  const bay = createLandmarks([die]);
  const [west,east] = bay.boats;
  die.position.set(8.96,.035,1.99);
  bay.update(1,1,eye);
  expect(east.visible).toBe(false);
  expect(west.visible).toBe(true);
  die.visible = false;
  bay.update(1,1,eye);
  expect(east.visible).toBe(true);
  bay.update(1,0,eye);
  expect(east.visible).toBe(false);
  expect(west.visible).toBe(false);
  bay.dispose();
});
