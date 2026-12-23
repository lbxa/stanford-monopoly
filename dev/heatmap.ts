import {easeCubicOut} from 'd3-ease';
import {scaleLinear} from 'd3-scale';
import * as THREE from 'three';
import type {Row} from '../app/analysis';
import {tile, heatColor} from '../app/boardGeometry';
import {STOPS} from '../app/simulation';

// One board unit per 2.5 percentage points, including when the rules change.
const height = scaleLinear([0, .025], [0, 1]);
const corners = [[-1,1],[1,1],[1,-1],[-1,-1]];
// Leave a printed rim without letting crowded pawn bases overhang the top.
export const columnInset = .05;

export function createColumnHighlight() {
  const mesh = new THREE.Group();
  const cap = new THREE.Group(), posts = new THREE.Group();
  const dark = new THREE.MeshBasicMaterial({color:0x282422});
  const light = new THREE.MeshBasicMaterial({color:0xfffdf5});
  // Meshes keep the outline thick enough to read from an angled camera.
  for (const [material,thickness,y] of [[dark,.10,.018],[light,.052,.044]] as const) {
    for (const sign of [-1,1]) {
      const across = new THREE.Mesh(new THREE.BoxGeometry(1.05,.025,thickness),material);
      across.position.set(0,y,sign*.475);
      const along = new THREE.Mesh(new THREE.BoxGeometry(thickness,.025,1.05),material);
      along.position.set(sign*.475,y,0);
      cap.add(across,along);
    }
  }
  // The two-tone corner posts identify the column even when its cap is hidden.
  for (const x of [-1,1]) for (const z of [-1,1]) {
    const edge = new THREE.Mesh(new THREE.BoxGeometry(.075,1,.075),dark);
    edge.position.set(x*.5,0,z*.5);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(.048,1,.048),light);
    stripe.position.set(x*.523,0,z*.523);
    posts.add(edge,stripe);
  }
  mesh.add(cap,posts);

  function fit(width: number, depth: number, height: number) {
    cap.position.y = height;
    cap.scale.set(width,1,depth);
    posts.visible = height > .01;
    posts.position.y = height/2;
    posts.scale.set(width,height,depth);
  }
  return {mesh,fit};
}

export function createHeatmap(print: THREE.Material) {
  // Each column has a bottom ring and a top ring. Group all printed faces
  // together and all shaded walls together, so the whole chart takes two draws.
  const positions = new THREE.BufferAttribute(new Float32Array(STOPS * 8 * 3), 3);
  const normals = new THREE.BufferAttribute(new Float32Array(positions.array.length), 3);
  const colors = new THREE.BufferAttribute(new Float32Array(positions.array.length), 3);
  const uv = new THREE.BufferAttribute(new Float32Array(STOPS * 8 * 2), 2);
  const faces: number[] = [], walls: number[] = [];
  for (let id = 0; id < STOPS; id++) {
    const {x,z,width} = tile(id);
    const horizontal = id % 20 < 10;
    const dx = (horizontal ? width : 1.5) / 2;
    const dz = (horizontal ? 1.5 : width) / 2;
    const base = id * 8, top = base + 4;
    for (const [i,[sx,sz]] of corners.entries()) {
      const px = x + sx * (dx-columnInset), pz = z + sz * (dz-columnInset);
      positions.setXYZ(base+i,px,0,pz);
      positions.setXYZ(top+i,px,0,pz);
      normals.setXYZ(top+i,0,1,0);
      uv.setXY(top+i,(x+sx*(dx-.021)+6)/12,(6-z-sz*(dz-.021))/12);
      const a = base+i, b = base+(i+1)%4;
      walls.push(a,b,b+4, a,b+4,a+4);
    }
    faces.push(top,top+1,top+2, top,top+2,top+3);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',positions.setUsage(THREE.DynamicDrawUsage));
  geometry.setAttribute('normal',normals);
  geometry.setAttribute('color',colors);
  geometry.setAttribute('uv',uv);
  geometry.setIndex([...faces,...walls]);
  geometry.addGroup(0,faces.length,0);
  geometry.addGroup(faces.length,walls.length,1);
  const sides = new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.86});
  const mesh = new THREE.Mesh(geometry,[print,sides]);
  mesh.visible = false;
  mesh.receiveShadow = true;
  const start = new Float32Array(STOPS), target = new Float32Array(STOPS);
  const levels = new Float32Array(STOPS);
  let raised = false;

  function setData(rows: Pick<Row,'id'|'share'>[]) {
    for (const {id,share} of rows) {
      target[id] = height(share);
      const color = new THREE.Color(heatColor(share));
      for (let i = id * 8; i < id * 8 + 4; i++) {
        colors.setXYZ(i, color.r*.32, color.g*.32, color.b*.32);
        colors.setXYZ(i+4, color.r, color.g, color.b);
      }
    }
    colors.needsUpdate = true;
  }

  function beginLift(show: boolean) {
    // A second click can reverse a lift before it reaches its destination.
    start.set(levels);
    raised = show;
    mesh.visible = true;
  }

  function lift(progress: number) {
    const t = easeCubicOut(progress);
    for (let id = 0; id < STOPS; id++) {
      levels[id] = THREE.MathUtils.lerp(start[id],raised ? target[id] : 0,t);
      for (let i = id*8+4; i < id*8+8; i++) positions.setY(i,levels[id]);
    }
    mesh.visible = raised || progress < 1;
    positions.needsUpdate = true;
    geometry.computeBoundingSphere();
  }

  // Fit the highest projected corner even when the tall column is at the back.
  function projectedTop(sin: number, cos: number, rise: number, distance: number) {
    let max = 0;
    for (let i = 0; i < positions.count; i += 8) {
      for (let j = i; j < i+4; j++) {
        const depth = positions.getX(j)*sin + positions.getZ(j)*cos;
        max = Math.max(max, target[i/8]*distance - depth*rise);
      }
    }
    return max;
  }
  return {mesh, levels, setData, beginLift, lift, projectedTop};
}
