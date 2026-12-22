import * as THREE from 'three';
import {impactTide, waterLevel} from './bay-view';

const edge = 6.08;
const surface = waterLevel + .04;
const gravity = 12;
const segments = 36, rows = 6, maxDrops = 26;
const firstWave = 24, interval = .145, lifetime = 1.9;
const history = Math.ceil(lifetime/interval);
const capacity = firstWave + history + 1;
const stride = 11;

const vertexShader = /* glsl */`
  attribute vec4 spray;
  attribute vec4 motion;
  varying vec4 detail;
  void main() {
    detail = spray;
    vec4 p = modelViewMatrix * vec4(position, 1.);
    if (motion.w > 0.) {
      // A short shutter streak follows the projected droplet velocity.
      vec2 speed = (mat3(modelViewMatrix) * motion.xyz).xy;
      vec2 axis = normalize(speed + vec2(.0001));
      p.xy += vec2(axis.y, -axis.x) * spray.x * motion.w
            + axis * spray.y * (motion.w + .005 * length(speed));
    }
    gl_Position = projectionMatrix * p;
  }
`;

const fragmentShader = /* glsl */`
  varying vec4 detail;
  float hash(vec2 p) {
    vec3 v = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973));
    v += dot(v, v.yzx + 33.33);
    return fract((v.x + v.y) * v.z);
  }
  float froth(vec2 p) {
    vec2 cell = floor(p);
    vec2 f = smoothstep(0., 1., fract(p));
    return mix(mix(hash(cell), hash(cell+vec2(1.,0.)),f.x),
               mix(hash(cell+vec2(0.,1.)), hash(cell+1.),f.x), f.y);
  }
  void main() {
    vec2 q = detail.xy;
    float opacity = detail.w;
    vec3 color = vec3(.87,.98,1.);
    if (detail.z < .5) {
      // Translucent blue trough, broken foam, and a fine sunlit lip.
      vec2 uv = q * vec2(24., 6.);
      float n = .65*froth(uv) + .35*froth(uv*3.75);
      float crest = smoothstep(.54,.93,q.y + .4*(n-.5));
      float foam = smoothstep(.37,.79,n + .23*crest);
      color = mix(vec3(.035,.30,.35), color, .77*foam + .23*crest);
      color += .34*smoothstep(.91,.99,q.y);
      color = mix(color,vec3(.022,.15,.22),smoothstep(.95,1.28,q.y));
      opacity *= smoothstep(0.,.3,q.y) * (.18 + .68*foam + .14*crest);
    } else {
      float r = length(q);
      if (detail.z < 1.5) {
        opacity *= 1. - smoothstep(.36,1.,r);
        color += .33*q.y;
      } else if (detail.z < 2.5) {
        // Falling spray sends out short, broken crowns on the surface.
        float ring = abs(r-.76+.043*sin(q.x*8.+q.y*4.));
        opacity *= (1.-smoothstep(.02,.16,ring)) * smoothstep(.1,.79,abs(q.y+.4*q.x));
      } else {
        float glint = 1.-smoothstep(.05,.48,length(q-vec2(-.26,.31)));
        color = mix(vec3(.016,.17,.21),color,glint);
        opacity *= (1.-smoothstep(.62,1.,r))*(.46+.54*glint);
      }
    }
    gl_FragColor = vec4(color,opacity);
    #include <colorspace_fragment>
  }
`;

// Sample each wave from its own clock and seed. A skipped frame never changes
// where a droplet lands, and the visual stream never consumes a game's dice.
export function createSplashes(seed = Math.random() * 0x100000000) {
  const geometry = new THREE.BufferGeometry();
  const points = new Float32Array(capacity*((segments+1)*rows+maxDrops*4)*stride);
  const buffer = new THREE.InterleavedBuffer(points,stride).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('position',new THREE.InterleavedBufferAttribute(buffer,3,0));
  geometry.setAttribute('spray',new THREE.InterleavedBufferAttribute(buffer,4,3));
  geometry.setAttribute('motion',new THREE.InterleavedBufferAttribute(buffer,4,7));
  const indices = new Uint16Array(capacity*(segments*(rows-1)+maxDrops)*6);
  const index = new THREE.BufferAttribute(indices,1).setUsage(THREE.DynamicDrawUsage);
  geometry.setIndex(index);
  const material = new THREE.ShaderMaterial({
    vertexShader,fragmentShader,
    transparent:true, depthWrite:false, side:THREE.DoubleSide, forceSinglePass:true,
  });
  const object = new THREE.Mesh(geometry,material);
  object.frustumCulled = false;
  object.renderOrder = 3;
  object.visible = false;
  geometry.setDrawRange(0,0);

  let contact: number | undefined;
  let state = 0, vertices = 0, count = 0;
  let nx = 0, nz = 0;
  function random() {
    state = (Math.imul(state,1664525) + 1013904223) >>> 0;
    return state / 0x100000000;
  }
  function quad(a:number,b:number,c:number,d:number) {
    indices[count++] = a; indices[count++] = b; indices[count++] = c;
    indices[count++] = c; indices[count++] = b; indices[count++] = d;
  }
  // Along the current side, above the board, outward from its edge.
  function point(s:number,y:number,d:number,u:number,v:number,kind:number,opacity:number,
                 vs=0,vy=0,vd=0,radius=0) {
    let i = vertices++ * stride;
    points[i++] = nz*s + nx*(edge+d);
    points[i++] = y;
    points[i++] = nz*(edge+d) - nx*s;
    points[i++] = u; points[i++] = v;
    points[i++] = kind; points[i++] = opacity;
    points[i++] = nz*vs + nx*vd;
    points[i++] = vy;
    points[i++] = nz*vd - nx*vs;
    points[i] = radius;
  }

  function impact(slot:number,elapsed:number,wet:number) {
    const arrival = slot < 0;
    state = seed ^ Math.imul(slot,0x9e3779b1);
    state = Math.imul(state ^ (state >>> 16),0x85ebca6b);
    const side = arrival ? (-slot-1)%4 : Math.floor(random()*4);
    nx = side === 1 ? 1 : side === 3 ? -1 : 0;
    nz = side === 0 ? 1 : side === 2 ? -1 : 0;
    const center = arrival ? (Math.floor((-slot-1)/4)-2.5)*2 + (random()-.5)*.48 : (random()-.5)*11;
    // One continuous breaker on arrival. Keep the random delays for idle chop.
    const delay = arrival ? 0 : (slot+random())*interval;
    const age = elapsed-delay;
    if (age < 0 || age >= lifetime) return;
    const power = arrival ? .86+.14*random() : .36+.60*random()**1.65;
    const span = arrival ? 1.26+.23*random() : .25 + power*(.44+.53*random());
    const sweep = (random()-.5)*(arrival ? .024 : .16);
    const duration = arrival ? .34 : .32 + .37*power;
    const phase = random()*6.28;
    const drops = Math.floor(maxDrops*power);

    // A travelling crest folds over the rim, with a different run-up along
    // its length. The lip advances only once the crest clears the deck.
    if (age < duration+.16) {
      for (let k = 0; k <= segments; k++) {
        const fraction = k/segments, along = fraction*2-1;
        const t = (age-(arrival ? 0 : .08)-along*sweep)/duration;
        const pulse = t <= 0 || t >= 1 ? 0 : Math.sin(Math.PI*t**.64);
        const ripple = Math.sin(11*along + phase - 5*age);
        const tongues = Math.sin(21*along + 2.1*phase + 6*age) * Math.cos(7*along+phase);
        const shape = pulse*(1-along*along);
        const height = shape*power*((arrival ? .53 : .40)+.115*ripple+.125*tongues);
        const y = surface+height;
        const inrush = Math.max(0,y)*Math.min(.56,1.32*t);
        const s = center + along*span + age*sweep;
        const u = phase+fraction-.15*age;
        const a = wet * Math.min(1,shape*2.8);
        const i = vertices;
        point(s,surface,.18+.37*shape,u,0,0,0);
        point(s,surface+.12*height,.10+.034*ripple,u,.3,0,a*.58);
        point(s,surface+.61*height,.042,u,.58,0,a*.78);
        point(s,y,.023-.55*inrush,u,.88,0,a);
        point(s+.025*ripple,y-.26*inrush,.012-inrush,u,1,0,a);
        point(s+.035*ripple,Math.min(y,.005),.01-1.22*inrush,u,1.3,0,a*.5);
        if (k) for (let j=i; j < i+rows-1; j++) quad(j-rows,j,j-rows+1,j+1);
      }
    }

    for (let i=0; i<drops; i++) {
      const offset = random()+random()-1;
      const t = age - (arrival ? .04*random() : .09 + .17*random()) - sweep*offset;
      const vs = offset*.6 + random()-.5;
      const vy = 1.3 + power*(.68 + 1.72*random());
      const vd = random() < .32 ? -.23-.26*random() : .28+1.04*random();
      const radius = .011+.016*random()**2;
      const tint = random();
      if (t<0) continue;
      // Solve the downward crossing once for the deck, then for open water
      // if the droplet misses. Switch from a streak to a flat impact there.
      const y0 = -.065;
      const deckTime = (vy+Math.sqrt(vy*vy+2*gravity*y0))/gravity;
      const deck = .07+vd*deckTime < 0 && Math.abs(center+offset*span+vs*deckTime) < edge;
      const flight = deck ? deckTime : (vy+Math.sqrt(vy*vy+2*gravity*(y0-surface)))/gravity;
      const air = Math.min(flight,t);
      const s = center+offset*span+vs*air;
      const d = .07+vd*air;
      const start = vertices;
      if (t < flight) {
        const y = y0+vy*t-.5*gravity*t*t;
        const a = wet*(.55+.43*tint)*Math.min(1,25*t);
        for (let j=0; j<4; j++) point(s,y,d,(j&1)*2-1,(j>>1)*2-1,1,a,vs,vy-gravity*t,vd,radius);
      } else {
        const life = (t-flight)/(deck ? .54+.36*tint : .35);
        if (life >= 1 || (!deck && (d<0 || tint<.58))) continue;
        const size = deck ? radius*1.9*(1-.33*life) : .035+.24*life;
        const a = wet*(1-life)**2*(deck ? .88 : .56);
        for (let j=0; j<4; j++) {
          const u = (j&1)*2-1, v = (j>>1)*2-1;
          point(s+u*size,deck ? .006 : surface,d+v*size,u,v,deck ? 3 : 2,a);
        }
      }
      quad(start,start+1,start+2,start+3);
    }
  }

  function update(time: number, tide: number) {
    const wet = THREE.MathUtils.smoothstep(tide,impactTide,impactTide+.05);
    vertices = count = 0;
    if (tide < impactTide) contact = undefined;
    else {
      contact ??= time;
      const elapsed = time-contact;
      if (elapsed < lifetime) {
        for (let i=-firstWave; i<0; i++) impact(i,elapsed,wet);
      }
      const calm = elapsed-.36;
      const slot = Math.floor(calm/interval);
      for (let i=Math.max(0,slot-history); i<=slot; i++) impact(i,calm,wet);
    }
    geometry.setDrawRange(0,count);
    object.visible = count > 0;
    if (!count) return;
    buffer.clearUpdateRanges();
    buffer.addUpdateRange(0,vertices*stride);
    index.clearUpdateRanges();
    index.addUpdateRange(0,count);
    buffer.needsUpdate = index.needsUpdate = true;
  }
  function dispose() {
    geometry.dispose();
    material.dispose();
  }
  return {object,update,dispose};
}
