import {MathUtils, type OrthographicCamera} from 'three';

export const waterLevel = -.17;

// The wave hits the entire rim at the same point in the camera move.
export const impactTide = .55;

// Use the current fill as the starting point even if the user changes direction.
export function advanceTide(amount: number, entering: boolean, seconds: number) {
  return entering ? Math.min(1,amount + seconds/.95) : Math.max(0,amount - seconds/.85);
}

type FlatView = {size:number; centerY:number};
type Orbit = {yaw:number; elevation:number; scale:number; centerY:number};

// Share one reversible clock with the tide. Give the two sets of labels a
// moment to blend while the printed board still lines up with the flat grid.
export function frameBoard(camera: OrthographicCamera, width: number, height: number,
                           flat: FlatView, orbit: Orbit, tide: number, boardWidth = width) {
  const t = MathUtils.smoothstep(tide,.13,.96);
  const yaw = Math.atan2(Math.sin(orbit.yaw),Math.cos(orbit.yaw)) * t;
  // quad.webp shows the buildings from 65° with the ground projected square.
  // Match both before allowing the board to foreshorten as the camera tilts.
  const elevation = MathUtils.lerp(65*Math.PI/180,orbit.elevation,t);
  const rise = Math.sin(elevation), distance = Math.cos(elevation);
  const heightRatio = MathUtils.lerp(1,Math.sin(orbit.elevation),t);
  // Interpolate the visible footprint. On a phone fit the width, on a wide
  // screen fit the height, so corners don't swing out of frame as we turn.
  const wide = MathUtils.smoothstep(boardWidth/height,.88,1.22);
  const span = (angle:number, up:number) =>
    (Math.abs(Math.sin(angle))+Math.abs(Math.cos(angle))) * MathUtils.lerp(1,up,wide);
  const end = orbit.scale * span(orbit.yaw,Math.sin(orbit.elevation));
  const scale = MathUtils.lerp(flat.size/12.17,end,t) / span(yaw,heightRatio);
  const verticalScale = scale * heightRatio/rise;
  const center = (MathUtils.lerp(flat.centerY,orbit.centerY,t) - height/2) / verticalScale;
  // Center the board in the playable area. Only the water extends under the sidebar.
  camera.left = -boardWidth/(2*scale);
  camera.right = camera.left + width/scale;
  camera.top = center + height/(2*verticalScale);
  camera.bottom = center - height/(2*verticalScale);
  camera.position.set(45*distance*Math.sin(yaw),45*rise,45*distance*Math.cos(yaw));
  camera.lookAt(0,0,0);
  camera.updateProjectionMatrix();
}

// Mirror the orbit about the waterline. A right-handed camera looking up from
// below the board sees the vertical screen axis reversed, including its offset.
export function mirrorView(eye: OrthographicCamera, mirror: OrthographicCamera) {
  mirror.copy(eye);
  mirror.position.y = 2*waterLevel - eye.position.y;
  mirror.lookAt(0,2*waterLevel,0);
  mirror.top = -eye.bottom;
  mirror.bottom = -eye.top;
  mirror.updateProjectionMatrix();
  mirror.updateMatrixWorld();
}
