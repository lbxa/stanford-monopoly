import * as THREE from 'three';
import {createSplashes} from './bay-splashes';
import {createBayWater} from './bay-water';
import {mirrorView, waterLevel} from './bay-view';
import {createLandmarks} from './bay-landmarks';

// Reuse both views until the camera, board or pieces move. Waves and spray
// still depth-test against the miniature on every frame.
export function createBay(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.OrthographicCamera,
                          dice: [THREE.Group,THREE.Group]) {
  const resolution = new THREE.Vector2();
  const board = new THREE.WebGLRenderTarget(1,1,{
    samples:4, depthTexture:new THREE.DepthTexture(1,1), colorSpace:THREE.SRGBColorSpace,
  });
  const depths = new THREE.DepthTexture(1,1);
  const reflection = new THREE.WebGLRenderTarget(1,1,{depthTexture:depths});
  const mirror = new THREE.OrthographicCamera();
  const clip = [new THREE.Plane(new THREE.Vector3(0,1,0),-waterLevel)];
  const projection = new THREE.Matrix4();
  const bias = new THREE.Matrix4().makeScale(.5,.5,.5).setPosition(.5,.5,.5);
  const spray = createSplashes();
  const landmarks = createLandmarks(dice);
  const water = createBayWater(reflection.texture,depths,dice,landmarks.boats);
  const composite = new THREE.Scene();
  const still = new THREE.Mesh(new THREE.PlaneGeometry(2,2), new THREE.ShaderMaterial({
    uniforms:{image:{value:board.texture}, depths:{value:board.depthTexture}},
    vertexShader:`
      varying vec2 pixel;
      void main() {
        pixel = uv;
        gl_Position = vec4(position.xy, 0., 1.);
      }
    `,
    fragmentShader:`
      varying vec2 pixel;
      uniform sampler2D image;
      uniform sampler2D depths;
      void main() {
        gl_FragDepth = texture2D(depths,pixel).r;
        vec4 color = texture2D(image,pixel);
        gl_FragColor = vec4(color.rgb / max(color.a,.001),color.a);
        #include <colorspace_fragment>
        gl_FragColor.rgb *= color.a;
      }
    `,
  }));
  still.frustumCulled = false;
  still.renderOrder = -10;
  const sun = new THREE.DirectionalLight(0xfff2d2,2.15);
  sun.position.set(-5,10,6);
  composite.add(still,water.mesh,spray.object,sun,new THREE.HemisphereLight(0xfffaff,0x8cb2c8,1.8));
  function resize() {
    renderer.getDrawingBufferSize(resolution);
    board.setSize(resolution.x,resolution.y);
    const scale = Math.min(.65, 850/Math.max(resolution.x,resolution.y));
    reflection.setSize(Math.max(1,Math.round(resolution.x*scale)),Math.max(1,Math.round(resolution.y*scale)));
  }
  function refresh(time: number) {
    renderer.setRenderTarget(board);
    renderer.render(scene,camera);
    mirrorView(camera,mirror);
    projection.copy(bias).multiply(mirror.projectionMatrix).multiply(mirror.matrixWorldInverse);
    // Rays originate below the water. Clip the underside to prevent it from
    // blocking the sides of the board, bridge piers and hulls.
    renderer.clippingPlanes = clip;
    renderer.setRenderTarget(reflection);
    landmarks.update(time,1,camera);
    scene.add(landmarks.group);
    renderer.render(scene,mirror);
    composite.add(landmarks.group);
    renderer.clippingPlanes = [];
    renderer.setRenderTarget(null);
  }
  function draw(time: number, tide: number, dirty: boolean) {
    if (dirty) refresh(time);
    landmarks.update(time,tide,camera);
    water.update(time,tide,projection,resolution);
    spray.update(time,tide);
    renderer.render(composite,camera);
  }
  function dispose() {
    board.dispose();
    reflection.dispose();
    water.dispose();
    spray.dispose();
    landmarks.dispose();
    still.geometry.dispose();
    still.material.dispose();
  }
  return {resize,draw,dispose};
}
