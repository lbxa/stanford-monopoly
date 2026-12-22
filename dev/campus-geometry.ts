import * as THREE from 'three';
import {campusWidth, grounds, leafTexture, sandstone, terraCotta, type Shade} from './campus-surfaces';

function spandrel() {
  // The stone above a round opening. The space below is open from both sides.
  const wall = new THREE.Shape();
  wall.moveTo(-.5, 0);
  wall.lineTo(-.5, .55);
  wall.lineTo(.5, .55);
  wall.lineTo(.5, 0);
  wall.absarc(0, 0, .416, 0, Math.PI, false);
  wall.closePath();
  return new THREE.ExtrudeGeometry(wall, {depth: 1, bevelEnabled: false, curveSegments: 6}).translate(0,0,-.5);
}

function gable() {
  const triangle = new THREE.Shape();
  triangle.moveTo(-.5, 0);
  triangle.lineTo(0, 1);
  triangle.lineTo(.5, 0);
  triangle.closePath();
  return new THREE.ExtrudeGeometry(triangle, {depth: 1, bevelEnabled: false}).translate(0,0,-.5);
}

function foliage() {
  const geometry = new THREE.IcosahedronGeometry(1,1);
  const positions = geometry.getAttribute('position');
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), y = positions.getY(i), z = positions.getZ(i);
    const bulge = 1 + .181*Math.sin(19*x + 23*y + 33*z);
    positions.setXYZ(i,x*bulge,y*bulge,z*bulge);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function palmFrond() {
  const vertices: number[] = [], faces: number[] = [];
  for (let i = 0; i <= 9; i++) {
    const t = i/9;
    const width = .14 * Math.sin(t*Math.PI);
    const y = 1.38*t - 1.78*t*t;
    vertices.push(-width,y-width*.43,t, 0,y,t, width,y-width*.43,t);
    const k = 3*i;
    if (i) faces.push(k-3,k,k+1, k+1,k-2,k-3, k-2,k+1,k+2, k+2,k-1,k-2);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices,3));
  geometry.setIndex(faces);
  geometry.computeVertexNormals();
  return geometry;
}

interface Instance {
  matrix: THREE.Matrix4;
  color: number;
}

// Repeated details share geometry. All roofs share one texture and draw call.
export class Campus {
  readonly block = new THREE.BoxGeometry();
  readonly ashlar = new THREE.BoxGeometry();
  readonly drum = new THREE.CylinderGeometry(1,1,1,24);
  readonly trunk = new THREE.CylinderGeometry(.7,1,1,7);
  readonly cone = new THREE.ConeGeometry(1,1,12);
  readonly globe = new THREE.SphereGeometry(1,12,8);
  readonly dome = new THREE.SphereGeometry(1,32,16,0,Math.PI*2,0,Math.PI/2);
  readonly arch = spandrel();
  readonly triangle = gable();
  readonly leaves = foliage();
  readonly frond = palmFrond();
  readonly shade: Shade[] = [];
  private batches = new Map<THREE.BufferGeometry, Instance[]>();
  private coordinates = new THREE.Matrix4();
  private roofPositions: number[] = [];
  private roofUVs: number[] = [];
  private seed = 1891;

  // Keep the same planting layout as the camera moves or the view is reopened.
  random = () => {
    this.seed = (Math.imul(this.seed, 1664525) + 1013904223) >>> 0;
    return this.seed / 4294967296;
  };

  at(x: number, z: number, yaw: number, draw: () => void) {
    const previous = this.coordinates;
    this.coordinates = new THREE.Matrix4().makeRotationY(yaw).setPosition(x,0,z).premultiply(previous);
    draw();
    this.coordinates = previous;
  }

  place(shape: THREE.BufferGeometry, color: number, x: number, y: number, z: number,
        width: number, height: number, depth: number, yaw = 0) {
    const matrix = new THREE.Matrix4().makeRotationY(yaw).scale(new THREE.Vector3(width,height,depth));
    matrix.setPosition(x,y,z).premultiply(this.coordinates);
    if (!this.batches.has(shape)) this.batches.set(shape, []);
    this.batches.get(shape)!.push({matrix, color});
  }

  // For walls and columns y denotes the bottom. For round pieces give the radius.
  box(color: number, x: number, y: number, z: number, width: number, height: number, depth: number) {
    const masonry = height > .32 && Math.max(width,depth) > .22;
    this.place(masonry ? this.ashlar : this.block,color,x,y+height/2,z,width,height,depth);
  }

  column(color: number, x: number, y: number, z: number, radius: number, height: number) {
    this.place(this.drum,color,x,y+height/2,z,radius,height,radius);
  }

  roof(x: number, y: number, z: number, width: number, rise: number, depth: number, hip = true) {
    const ridge = width/2 - (hip ? Math.min(width,depth)*.5 : 0);
    const eave = (dx: number, dz: number) => new THREE.Vector3(x+dx,y,z+dz);
    const a = eave(-width/2,depth/2), b = eave(width/2,depth/2);
    const c = eave(width/2,-depth/2), d = eave(-width/2,-depth/2);
    const left = new THREE.Vector3(x-ridge,y+rise,z);
    const right = new THREE.Vector3(x+ridge,y+rise,z);
    const face = (p: THREE.Vector3,q: THREE.Vector3,r: THREE.Vector3,s?: THREE.Vector3) => {
      const along = q.clone().sub(p).normalize();
      const up = r.clone().sub(p).projectOnPlane(along).normalize();
      for (const point of s ? [p,q,r,r,s,p] : [p,q,r]) {
        const delta = point.clone().sub(p);
        this.roofUVs.push(delta.dot(along)/.48,delta.dot(up)/.46);
        this.roofPositions.push(...point.clone().applyMatrix4(this.coordinates).toArray());
      }
    };
    face(a,b,right,ridge ? left : undefined);
    face(c,d,left,ridge ? right : undefined);
    if (hip) {
      face(b,c,right);
      face(d,a,left);
    }
    this.box(0x743c29,x,y-.029,z,width,.03,depth);
    if (ridge) this.box(0xd66b47,x,y+rise-.01,z,2*ridge+.02,.025,.032);
  }

  finish() {
    const group = new THREE.Group();
    const stone = new THREE.MeshLambertMaterial();
    const wall = new THREE.MeshLambertMaterial({map:sandstone(this.random)});
    const leaves = new THREE.MeshLambertMaterial({map:leafTexture(this.random)});
    const frond = new THREE.MeshLambertMaterial({side: THREE.DoubleSide});
    const domeTiles = terraCotta(this.random);
    domeTiles.repeat.set(5,2);
    const dome = new THREE.MeshLambertMaterial({map:domeTiles});
    for (const [geometry,parts] of this.batches) {
      let material = stone;
      if (geometry === this.frond) material = frond;
      if (geometry === this.leaves) material = leaves;
      if (geometry === this.dome) material = dome;
      if (geometry === this.ashlar || geometry === this.arch || geometry === this.triangle) material = wall;
      const mesh = new THREE.InstancedMesh(geometry, material, parts.length);
      parts.forEach(({matrix,color},i) => {
        mesh.setMatrixAt(i,matrix);
        mesh.setColorAt(i,new THREE.Color(color));
      });
      mesh.castShadow = mesh.receiveShadow = true;
      group.add(mesh);
    }
    const roofs = new THREE.BufferGeometry();
    roofs.setAttribute('position',new THREE.Float32BufferAttribute(this.roofPositions,3));
    roofs.setAttribute('uv',new THREE.Float32BufferAttribute(this.roofUVs,2));
    roofs.computeVertexNormals();
    const tiles = new THREE.Mesh(roofs,new THREE.MeshLambertMaterial({map:terraCotta(this.random)}));
    tiles.castShadow = tiles.receiveShadow = true;
    group.add(tiles);
    const lawn = new THREE.Mesh(
      new THREE.PlaneGeometry(campusWidth,campusWidth).rotateX(-Math.PI/2),
      new THREE.MeshLambertMaterial({map: grounds(this.shade,this.random)})
    );
    lawn.position.y = .008;
    lawn.receiveShadow = true;
    group.add(lawn);
    return group;
  }
}
