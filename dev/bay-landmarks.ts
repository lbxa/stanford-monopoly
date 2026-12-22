import * as THREE from 'three';
import {waterLevel} from './bay-view';

type Point = [number,number,number];

// A single draw call for the deck, trusses, piers, towers and suspension cables.
function goldenGate() {
  const transforms: THREE.Matrix4[] = [];
  const colors: number[] = [];
  const orange = 0xc33c21, lit = 0xe35a32, shade = 0x78261e;
  const span = 12, tower = 2.55, deck = .79, halfWidth = .305;
  const up = new THREE.Vector3(0,1,0);
  function beam(color: number, a: Point, b: Point, width: number, depth = width) {
    const delta = new THREE.Vector3(...b).sub(new THREE.Vector3(...a));
    const center = new THREE.Vector3(...a).addScaledVector(delta,.5);
    const size = new THREE.Vector3(width,delta.length(),depth);
    const rotation = new THREE.Quaternion().setFromUnitVectors(up,delta.normalize());
    transforms.push(new THREE.Matrix4().compose(center,rotation,size));
    colors.push(color);
  }
  function box(color:number, x:number, y:number, z:number, w:number, h:number, d:number) {
    beam(color,[x,y-h/2,z],[x,y+h/2,z],w,d);
  }
  for (const x of [-span,0,span]) {
    box(0x626664,x,-.075,0,.60,.31,1.24);
    box(0xc4b9a3,x,.10,0,.52,.09,1.15);
    box(0x8e7d68,x,.161,0,.37,.044,.99);
    for (const side of [-1,1]) {
      const z = side * halfWidth;
      box(0xdbb691,x,.221,z,.28,.085,.28);
      // The stepped tower ribs narrow toward the saddles.
      box(orange,x,1.38,z,.156,tower-.23,.13);
      box(orange,x,.69,z,.209,.87,.178);
      box(lit,x,1.14,z,.177,1.78,.152);
      for (const face of [-1,1]) {
        for (const edge of [-1,1]) {
          box(orange,x+face*.081,1.37,z+edge*.055,.03,2.26,.025);
        }
      }
      box(shade,x,tower-.015,z,.18,.06,.15);
      box(lit,x,tower+.03,z,.147,.039,.135);
      box(0xffdba0,x,tower+.075,z,.036,.052,.035);
    }
    for (const y of [.42,.69,1.22,1.59,1.915,2.21,2.468]) {
      box(orange,x,y,0,.146,.066,.61);
      box(lit,x,y+.036,0,.157,.015,.59);
      box(shade,x,y-.036,0,.149,.015,.60);
    }
  }
  box(shade,0,deck-.07,0,42,.107,.536);
  box(0x474348,0,deck-.002,0,42,.038,.55);
  box(0xf4d69d,0,deck+.019,0,42,.006,.012);
  for (let i = -90; i <= 90; i++) {
    box(0xe1e0cd,i*.22,deck+.019,i%2 ? .118 : -.118,.094,.007,.009);
    if (i%7 === 0 || i%13 === 0) {
      const lane = i%7 === 0 ? .087 : -.17;
      box(i%3 ? 0xfaf4e6 : 0x8293a1,i*.22,deck+.042,lane,.11,.045,.052);
      box(0x39424b,i*.22,deck+.066,lane,.051,.008,.045);
    }
  }
  for (const side of [-1,1]) {
    const z = side * halfWidth;
    for (const y of [deck-.119,deck,deck+.065]) {
      box(y === deck ? lit : orange,0,y,z,42,.026,.044);
    }
    for (let i=-105; i<105; i++) {
      const x = i*.2;
      beam(lit,[x,deck-.11,z],[x+.1,deck,z],.016);
      beam(orange,[x+.1,deck,z],[x+.2,deck-.11,z],.016);
    }
    const cable = (x:number) => {
      const t = (x/span) - Math.floor(x/span);
      return deck+.17 + (tower-deck-.17) * (2*t-1)**2;
    };
    for (let i=-70; i<70; i++) {
      const x = i*.3;
      beam(orange,[x,cable(x),z],[x+.3,cable(x+.3),z],.041);
      if (i%40) beam(orange,[x,deck,z],[x,cable(x),z],.012);
    }
  }
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(),new THREE.MeshLambertMaterial(),transforms.length);
  transforms.forEach((matrix,i) => {
    mesh.setMatrixAt(i,matrix);
    mesh.setColorAt(i,new THREE.Color(colors[i]));
  });
  mesh.position.set(2.08,waterLevel,-8.93);
  mesh.rotation.y = -.16;
  mesh.name = 'Golden Gate Bridge';
  return mesh;
}

// A curved hull and two wind-filled sails, all in one vertex-coloured mesh.
function sloop(stripe: number) {
  const points: number[] = [], colors: number[] = [];
  function panel(color: number,a: Point,b: Point,c: Point,d: Point) {
    const paint = new THREE.Color(color);
    for (const p of [a,b,d,b,c,d]) {
      points.push(...p);
      colors.push(paint.r,paint.g,paint.b);
    }
  }
  const hull = (x:number) => .14*(1-(x+.11)**2/.54);
  for (let i=0;i<12;i++) {
    const a = i*.09-.47, b = a+.09;
    const za = hull(a), zb = hull(b);
    panel(0xb58956,[a,.117,-za],[a,.117,za],[b,.117,zb],[b,.117,-zb]);
    for (const s of [-1,1]) {
      panel(0xfffff4,[a,.12,s*za],[b,.12,s*zb],[b,-.094,s*zb*.69],[a,-.094,s*za*.69]);
      panel(0x182d4a,[a,.063,s*za*1.02],[b,.063,s*zb*1.02],[b,.021,s*zb],[a,.021,s*za]);
      panel(0xfff7e2,[a,.12,s*za],[a,.122,s*za*.78],[b,.122,s*zb*.78],[b,.12,s*zb]);
    }
  }
  panel(0xeee4ce,[-.47,.12,-.11],[-.47,.12,.11],[-.47,-.07,.075],[-.47,-.07,-.075]);
  panel(0x483b30,[0,.12,-.009],[0,.12,.009],[0,1.22,.009],[0,1.22,-.009]);
  panel(stripe,[0,1.22,0],[-.20,1.157,.04],[-.17,1.15,.04],[0,1.14,0]);
  for (const side of [-1,1]) {
    const peak = side < 0 ? 1.18 : .998;
    const sail = (u:number,v:number): Point => [
      side * (.024 + u*.485*(1-v)), .222+(peak-.222)*v + .045*(1-v)*u,
      (1-v)*(.15*Math.sin(Math.PI*u)+u*.078),
    ];
    for (let i=0;i<12;i++) for (let j=0;j<8;j++) {
      const u = i/12, v = j/8;
      const color = j === 1 && side < 0 ? stripe : side > 0 ? 0xfff8df : 0xffffff;
      panel(color,sail(u,v),sail(u+1/12,v),sail(u+1/12,v+.125),sail(u,v+.125));
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  return new THREE.Mesh(geometry,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));
}

export function createLandmarks(dice: THREE.Group[]) {
  const group = new THREE.Group();
  const gate = goldenGate();
  const boats = [sloop(0xbc301f),sloop(0x2c578b)] as const;
  boats[0].position.set(-8.85,waterLevel,-1.55);
  boats[1].position.set(8.95,waterLevel,2.02);
  boats[1].scale.setScalar(.82);
  const objects = [gate,...boats];
  group.add(...objects);
  const delta = new THREE.Vector3();
  const rotation = new THREE.Matrix3();
  function clearance(boat: THREE.Mesh) {
    // The dice stay in a screen corner as the camera orbits. Keep each
    // sail clear of them in the camera plane, even at a shallow angle.
    let space = 1;
    for (const die of dice) {
      if (!die.visible) continue;
      delta.subVectors(boat.position,die.position);
      delta.y += .45;
      delta.applyMatrix3(rotation);
      space = Math.min(space,THREE.MathUtils.smoothstep(Math.hypot(delta.x,delta.y),1.04,1.75));
    }
    return space;
  }
  function update(time:number,tide:number,camera:THREE.OrthographicCamera) {
    const arrival = THREE.MathUtils.smoothstep(tide,.66,.87);
    // The span is a background landmark. Clear it when looking towards campus
    // from the strait so the road never covers an interactive square.
    const away = THREE.MathUtils.smoothstep(camera.position.z,-14,-1);
    rotation.setFromMatrix4(camera.matrixWorldInverse);
    for (const mesh of objects) {
      const opacity = arrival * (mesh === gate ? away : clearance(mesh));
      mesh.visible = opacity > 0;
      mesh.material.transparent = opacity < 1;
      mesh.material.opacity = opacity;
    }
    boats.forEach((boat,i) => {
      const phase = time*2.35 + i*3.8;
      boat.position.y = waterLevel + .019*Math.sin(phase) + .01*Math.cos(phase*1.51);
      boat.rotation.set(.083*Math.cos(phase),i ? .98 : 3.30,.044*Math.sin(phase*.74),'YXZ');
    });
  }
  function dispose() {
    gate.dispose();
    for (const mesh of objects) {
      mesh.material.dispose();
      mesh.geometry.dispose();
    }
  }
  return {group,boats,update,dispose};
}
