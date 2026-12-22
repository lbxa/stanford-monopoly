import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {tile, heatColor} from '../app/boardGeometry';
import icons from '../app/hugeicons.json';
import {pct, type Row} from '../app/analysis';
import {STOPS} from '../app/simulation';

type Pen = CanvasRenderingContext2D;

function printIcon(c: Pen, name: keyof typeof icons, top: number, size: number, ink: string) {
  c.save();
  c.translate(-size/2, top);
  c.scale(size/24, size/24);
  c.strokeStyle = ink;
  c.lineCap = c.lineJoin = 'round';
  for (const shape of icons[name]) {
    c.lineWidth = shape.strokeWidth;
    if ('d' in shape) c.stroke(new Path2D(shape.d));
    else {
      c.beginPath();
      c.arc(shape.cx, shape.cy, shape.r, 0, 2 * Math.PI);
      c.stroke();
    }
  }
  c.restore();
}

function lettering(c: Pen, text: string, y: number, size: number, width: number, weight = 700) {
  c.font = weight + ' ' + size + 'px Arial, sans-serif';
  c.fillText(text, 0, y, width);
}

function printTile(c: Pen, s: Row, heat: boolean) {
  const t = tile(s.id);
  const corner = s.id % 10 === 0;
  const stripe = s.kind === 'landmark';
  const w = t.width * 200;
  const ink = heat && s.share >= .026 ? '#ffffff' : '#26251f';
  c.save();
  c.translate(t.x * 200, t.z * 200);
  c.rotate(t.angle);
  c.fillStyle = heat ? heatColor(s.share) : '#fff7e6';
  c.fillRect(-w / 2,-150,w,300);
  if (stripe && !heat) {
    c.fillStyle = s.color;
    c.fillRect(-100,-150,200,58);
    c.fillStyle = '#413530';
    c.fillRect(-100,-94,200,3);
  }
  c.strokeStyle = '#4f4437';
  c.lineWidth = 4;
  c.strokeRect(-w / 2,-150,w,300);
  c.fillStyle = ink;
  const name = s.name.toUpperCase();
  if (s.id === 0 && !heat) {
    c.fillStyle = '#a01824';
    lettering(c, 'START', -14, 72, 242, 900);
    printIcon(c, 'arrow-left-02', -48, 208, '#a01824');
    return c.restore();
  }

  if (corner) {
    c.rotate(-Math.PI / 4);
    if (s.id === 20 || s.id === 30) c.rotate(Math.PI);
  } else if (s.id > 20 && s.id < 30) {
    c.rotate(Math.PI);
    c.translate(0, stripe && !heat ? -55 : 0);
  }
  const glyph = heat ? 60 : corner ? 123 : stripe ? 0 : 95;
  const back = s.id > 20 && s.id < 30;
  if (back && !stripe) c.translate(0,-20);
  if (glyph) printIcon(c, s.icon, heat ? -103 : corner ? -105 : -118, glyph, heat ? ink : s.color);
  if (corner && !heat) {
    lettering(c, name, 72, 38, 216, 800);
  } else {
    const lines = name.split(' ');
    const mid = heat ? 6 : stripe ? -9 : s.price ? 23 : 53;
    lines.forEach((word,i) => lettering(c,word, mid+12+(i-(lines.length-1)/2)*34, 33, w-16));
    if (heat || s.price) lettering(c, heat ? pct(s.share) : '$' + s.price, back ? 87 : 112, heat ? 42 : 33, w-16);
  }
  c.restore();
}

export function boardInk(rows: Row[], heat: boolean) {
  const face = document.createElement('canvas');
  face.width = face.height = heat ? 1536 : 2400;
  const c = face.getContext('2d')!;
  c.scale(face.width/2400,face.height/2400);
  c.translate(1200,1200);
  c.textAlign = 'center';
  c.fillStyle = '#654827';
  c.fillRect(-1200,-1200,2400,2400);
  c.strokeStyle = '#e9bf70';
  c.lineWidth = 5;
  c.strokeRect(-887,-887,1774,1774);
  const texture = new THREE.CanvasTexture(face);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  function paint(data: Row[]) {
    for (const s of data) printTile(c, s, heat);
    texture.needsUpdate = true;
  }
  paint(rows);
  return {texture, paint};
}

export function base() {
  const group = new THREE.Group();
  for (const [size, height, y, color] of [
    [12.16,.32,-.202,0x701721], [12.17,.035,-.145,0xc1975b],
    [12.14,.084,-.045,0x5d2d20],
  ]) {
    const box = new THREE.Mesh(new RoundedBoxGeometry(size, height, size, 3, .065),
      new THREE.MeshStandardMaterial({color, roughness:.52}));
    box.position.y = y;
    group.add(box);
  }
  group.add(groundShadow(12.12, .76, -.38, .32, .29, .45));
  group.add(groundShadow(12.1, .16, -.37, .04, .05, .45));
  return group;
}

function groundShadow(width: number, blur: number, y: number, x: number, z: number, opacity: number) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const c = canvas.getContext('2d')!;
  const extent = width + blur * 5;
  const size = 512 * width / extent;
  c.translate(-256,256);
  c.shadowOffsetX = 512;
  c.shadowBlur = 512 * blur / extent;
  c.shadowColor = c.fillStyle = '#332114';
  c.fillRect(-size/2,-size/2,size,size);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(extent,extent),
    new THREE.MeshBasicMaterial({map,transparent:true,opacity,depthWrite:false}));
  shadow.rotation.x = -Math.PI/2;
  shadow.position.set(x,y,z);
  return shadow;
}

export function pawn(color: string) {
  const points = [[0,0],[.26,0],[.3,.04],[.3,.09],[.25,.14],[.22,.16],[.13,.36],[.12,.46],
    [.16,.48],[.16,.52],[.10,.55],[0,.55]].map(([x,y]) => new THREE.Vector2(x,y));
  const paint = new THREE.MeshStandardMaterial({color,roughness:.2,metalness:.16});
  const token = new THREE.Mesh(new THREE.LatheGeometry(points,32),paint);
  const head = new THREE.Mesh(new THREE.SphereGeometry(.205,24,20),paint);
  head.position.y = .70;
  const trim = new THREE.Mesh(new THREE.TorusGeometry(.275,.021,8,32),
    new THREE.MeshStandardMaterial({color:0xffca64,metalness:.25}));
  trim.rotation.x = Math.PI/2;
  trim.position.y = .119;
  token.castShadow = head.castShadow = true;
  token.add(head,trim);
  return token;
}

export function pawnLayout(tokens: number[]) {
  return tokens.map((id,player) => {
    const {x,z} = tile(id);
    // Keep everyone's original start spot while others take their first turns.
    const count = id === 0 ? tokens.length : tokens.filter(stop => stop === id).length;
    if (count === 1) {
      const offset = id === 0 ? .37 : 0;
      return {id,x:x+offset,z:z+offset,scale:1};
    }
    const slot = id === 0 ? player : tokens.slice(0,player).filter(stop => stop === id).length;
    const corner = id % 10 === 0;
    const columns = corner && (count === 3 || count > 4) ? 3 : 2;
    const rows = Math.ceil(count/columns);
    const row = Math.floor(slot/columns);
    const inRow = Math.min(columns,count-row*columns);
    const wide = corner && columns === 2;
    const across = (slot%columns - (inRow-1)/2) * (wide ? .64 : .48);
    const forward = (row - (rows-1)/2) * (corner ? .58 : .48) + (id === 0 ? (rows === 1 ? .4 : .17) : 0);
    const side = id%20 >= 10;
    return {id,x:x+(side ? forward : across),z:z+(side ? across : forward),scale:wide ? .8 : .66};
  });
}

type Layout = ReturnType<typeof pawnLayout>;

export function placePawns(pieces: ReturnType<typeof pawn>[], before: Layout, after: Layout,
                           player: number, move: number, level: (id: number) => number) {
  const {lerp, smoothstep} = THREE.MathUtils;
  after.forEach((slot,i) => {
    const piece = pieces[i];
    const from = before[i];
    const moving = i === player && from.id !== slot.id && move < 1;
    piece.castShadow = piece.children[0].castShadow = !moving;
    piece.scale.setScalar(lerp(from.scale,slot.scale,move));
    if (!moving) {
      // Neighbors can make room on their own square as a pawn arrives or leaves.
      piece.position.set(lerp(from.x,slot.x,move),level(slot.id)+.028,lerp(from.z,slot.z,move));
      return;
    }
    const distance = (slot.id-from.id+STOPS)%STOPS;
    const step = distance*move;
    const index = Math.floor(step);
    const id = (from.id+index)%STOPS, nextId = (id+1)%STOPS;
    const a = index === 0 ? from : tile(id);
    const b = index === distance-1 ? slot : tile(nextId);
    // Rise before crossing a column edge, then descend after clearing it.
    const f = step-index;
    const slope = level(nextId) > level(id) ? smoothstep(f,0,.32) : smoothstep(f,.68,1);
    const crossesPawn = before.some(other => {
      const steps = (other.id-from.id+STOPS)%STOPS;
      return steps > 0 && steps < distance;
    });
    const lift = crossesPawn ? .96*smoothstep(Math.min(step,distance-step),0,.4) : 0;
    const y = lerp(level(id),level(nextId),slope) + .028 + lift + .32*Math.sin(Math.PI*move);
    piece.position.set(lerp(a.x,b.x,f),y,lerp(a.z,b.z,f));
  });
}

export function showRoll(cube: THREE.Object3D, value: number) {
  const half = Math.PI / 2;
  const x = [0,0,-half,half,0,Math.PI][value-1];
  const z = [0,half,0,0,-half,0][value-1];
  cube.rotation.set(x,0,z);
}

export function die(red: boolean, shadows = true) {
  const size = .8;
  const die = new THREE.Mesh(new RoundedBoxGeometry(size,size,size,4,.105),
    new THREE.MeshStandardMaterial({color:red ? 0xc21225 : 0xfffaf1,roughness:.25}));
  die.castShadow = true;
  const pip = new THREE.CircleGeometry(.063,18);
  const ink = new THREE.MeshStandardMaterial({color:red ? 0xfff9e5 : 0x1d1716});
  const patterns = [[4],[0,8],[2,4,6],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
  const half = Math.PI / 2;
  const faces = [[-half,0],[0,half],[0,0],[0,Math.PI],[0,-half],[half,0]];
  patterns.forEach((places,i) => {
    const face = new THREE.Group();
    face.rotation.set(faces[i][0],faces[i][1],0);
    for (const index of places) {
      const point = new THREE.Mesh(pip,ink);
      point.position.set((index%3-1)*.205,(Math.floor(index/3)-1)*.205,.402);
      face.add(point);
    }
    die.add(face);
  });
  showRoll(die, red ? 4 : 3);
  const holder = new THREE.Group();
  holder.add(die);
  if (shadows) holder.add(groundShadow(.78,.25,-.398,.13,.13,.42),groundShadow(.73,.07,-.39,.025,.02,.6));
  holder.position.y = .035;
  holder.rotation.y = red ? -.46 : .068;
  return holder;
}
