import * as THREE from 'three';
import {impactTide,waterLevel} from './bay-view';
import vertexShader from './bay-water.vert.glsl' with {type:'text'};
import fragmentShader from './bay-water.frag.glsl' with {type:'text'};

// A band of wind-driven waves. Integer frequencies make the field periodic.
// Store both analytic derivatives, height and foam grain in one texture. A
// separate deterministic stream keeps the sea independent of the game dice.
const size = 256;
let wavePixels: ReturnType<typeof waveField> | undefined;
function waveField() {
  const mask = size - 1;
  const values = new Float32Array(size * size * 4);
  const sine = Float32Array.from({length:size}, (_,i) => Math.sin(i * 2 * Math.PI / size));
  let state = 94732;
  function random() {
    state = (Math.imul(state,1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  }
  for (let index = 0; index < 52; index++) {
    const angle = (random() - .5) * 1.94;
    const frequency = 6 + 20 * random();
    const kx = Math.round(frequency * Math.sin(angle));
    const kz = Math.round(frequency * Math.cos(angle));
    const phase = Math.floor(random() * size);
    const dx = kx / frequency, dz = kz / frequency, amplitude = 12 / frequency;
    for (let z = 0; z < size; z++) {
      let p = phase + kz*z;
      for (let x = 0; x < size; x++, p += kx) {
        const offset = 4 * (z * size + x);
        const slope = sine[(p + size/4) & mask];
        values[offset] += dx * slope;
        values[offset+1] += dz * slope;
        values[offset+2] += amplitude * sine[p & mask];
      }
    }
  }
  const pixels = new Uint8Array(values.length);
  for (let i = 0; i < pixels.length; i++) {
    pixels[i] = i%4 === 3 ? random()*256 : THREE.MathUtils.clamp(128 + 8*values[i],0,255);
  }
  return pixels;
}

export function createBayWater(reflection: THREE.Texture, reflectionDepth: THREE.DepthTexture,
                               dice: [THREE.Group,THREE.Group], boats: readonly [THREE.Mesh,THREE.Mesh]) {
  // Reuse the pixels when returning to 3D, but release the GPU texture on exit.
  wavePixels ??= waveField();
  const waves = new THREE.DataTexture(wavePixels,size,size);
  waves.wrapS = waves.wrapT = THREE.RepeatWrapping;
  waves.magFilter = THREE.LinearFilter;
  waves.minFilter = THREE.LinearMipmapLinearFilter;
  waves.generateMipmaps = true;
  waves.needsUpdate = true;
  const contacts = [...dice,...boats];
  const uniforms = {
    contacts:{value:contacts.map(() => new THREE.Vector4())},
    waves:{value:waves}, reflection:{value:reflection}, reflectionDepth:{value:reflectionDepth},
    time:{value:0}, progress:{value:0}, surge:{value:0}, momentum:{value:0}, mirror:{value:new THREE.Matrix4()},
    resolution:{value:new THREE.Vector2()},
  };
  const geometry = new THREE.PlaneGeometry(24,24,128,128).rotateX(-Math.PI/2);
  const material = new THREE.ShaderMaterial({uniforms, vertexShader, fragmentShader});
  const mesh = new THREE.Mesh(geometry,material);
  mesh.position.y = waterLevel;
  mesh.frustumCulled = false;
  mesh.name = 'San Francisco Bay';
  function update(time: number, progress: number, projection: THREE.Matrix4, resolution: THREE.Vector2) {
    mesh.visible = progress > 0;
    uniforms.time.value = time;
    // Let the breaker fall away on reversal instead of playing the crash backwards.
    const delta = progress-uniforms.progress.value;
    uniforms.momentum.value = THREE.MathUtils.clamp(uniforms.momentum.value + 10*delta,0,1);
    uniforms.surge.value = (progress-.12)/(impactTide-.12);
    uniforms.progress.value = progress;
    uniforms.mirror.value.copy(projection);
    uniforms.resolution.value.copy(resolution);
    contacts.forEach((object,i) => {
      const {x,z} = object.position, yaw = object.rotation.y;
      // Pack the inverse scale in the heading to evaluate the contact in local space.
      const scale = Math.max(.001,object.scale.x);
      uniforms.contacts.value[i].set(object.visible ? x : 1e3,z,Math.cos(yaw)/scale,Math.sin(yaw)/scale);
    });
  }
  function dispose() {
    geometry.dispose();
    material.dispose();
    waves.dispose();
  }
  return {mesh,update,dispose};
}
