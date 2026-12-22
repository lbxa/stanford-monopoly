uniform float time;
uniform float progress;
uniform float surge;
uniform vec2 resolution;
uniform vec4 contacts[4];
uniform sampler2D waves;
uniform sampler2D reflection;
uniform sampler2D reflectionDepth;
uniform mat4 mirror;
varying vec3 surface;
varying vec2 slope;
varying float rise;
varying float whitewater;

// Shorter wavelengths travel more slowly. Rotate derivatives back to world space.
vec4 band(vec2 p, vec2 wind, float scale, float speed) {
  mat2 basis = mat2(wind.y,-wind.x,wind.x,wind.y);
  vec2 uv = (p * basis - vec2(0.,time * speed)) * scale;
  vec4 field = texture2D(waves,uv) * 2. - 1.;
  field.xy = basis * field.xy;
  return field;
}

// Follow the reflected ray through the mirrored scene. In orthographic space,
// depth varies linearly along a ray. Predict the hit, then refine once against
// the depth there. Bound misses so disocclusions break up at wave scale.
vec4 reflectedScene(vec3 ray, float scattering) {
  vec3 origin = (mirror * vec4(surface,1.)).xyz;
  vec3 stepUV = (mirror * vec4(ray,0.)).xyz;
  float dt = 1. / max(.002,stepUV.z);
  float distance0 = (texture2D(reflectionDepth,origin.xy).r - origin.z) * dt;
  vec2 first = origin.xy + stepUV.xy * clamp(distance0,0.,1.65);
  float distance1 = (texture2D(reflectionDepth,first).r - origin.z) * dt;
  // A water pixel cannot see a deep surface behind a closer object. When both
  // estimates miss, use a short ray at the surface to avoid isolated fragments.
  float distance = distance1 > 7. ? min(.19,max(distance0,0.)) : distance1;
  vec2 hit = origin.xy + stepUV.xy * clamp(distance,0.,2.5);
  vec2 margin = min(hit,1.-hit);
  float path = distance1 > 7. && distance0 < 7. ? distance0 : distance;
  float visibility = smoothstep(0.,.008,min(margin.x,margin.y));
  // The mirror contains the finished scene, including the distant span and
  // both boats. Match their arrival without fading the board or loose dice.
  if (progress < .87) {
    vec2 source = surface.xz + ray.xz * path;
    if (source.y < -7.25 || (abs(source.x) > 7.6 && abs(source.y) < 3.7))
      visibility *= smoothstep(.66,.87,progress);
  }
  // Close contact stays crisp. Farther away, rippled facets pick up the sky
  // between glimpses of the reflected object.
  visibility *= 1. - smoothstep(.5,1.45,path) * (.1 + .84*scattering);
  return texture2D(reflection,hit) * visibility;
}

vec2 localPoint(vec2 p, vec4 frame) {
  return mat2(frame.z,frame.w,-frame.w,frame.z) * (p-frame.xy);
}

float dieEdge(vec2 p) {
  vec2 q = abs(p) - .295;
  return length(max(q,0.)) - .105;
}

float hullEdge(vec2 p) {
  return length((p - vec2(.04,0.))*vec2(.27,1.)) - .138;
}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution;
  vec2 p = surface.xz;
  vec2 edge = abs(p) - 6.08;
  float shore = length(max(edge,0.));
  float front = 1.;
  if (surge < 2.) {
    // Start at the viewport. Switch to distance from the board as the wave
    // closes in so a nearer corner never takes the hit before the other sides.
    vec2 sides = min(uv,1.-uv);
    float depth = min(sides.x,sides.y);
    float wave = texture2D(waves,p*.026 + time*.013).b - .5;
    wave += .30 * (texture2D(waves,p*.124 - time*.037).r - .5);
    front = min(.85*surge-depth,.06*(shore-3.2*(1.-surge)));
    front += .042*wave*smoothstep(0.,.3,surge)*(1.-smoothstep(.68,1.,surge));
    if (front <= 0.) discard;
    // Advect the small ripples with the local direction of the incoming surge.
    float horizontal = smoothstep(-.04,.04,sides.y-sides.x);
    vec2 inward = sign(.5-uv) * vec2(horizontal,1.-horizontal);
    vec3 flow = vec3(inward,0.) * mat3(viewMatrix);
    p += .33 * flow.xz * exp(-19.*front);
  }

  vec4 swell = band(p,vec2(.60,.80),.062,.89);
  vec2 drift = p + .091*swell.xy;
  vec4 chop = band(drift,vec2(-.28,.96),.138,.65);
  vec4 ripples = band(drift + .035*chop.xy,vec2(.80,.60),.32,.40);
  vec4 flecks = band(p,vec2(.28,.96),.59,.26);
  vec2 gradient = slope + .29*swell.xy + .28*chop.xy + .19*ripples.xy + .09*flecks.xy;
  vec3 normal = normalize(vec3(-gradient.x,1.,-gradient.y));
  vec3 eye = vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z);
  vec3 ray = reflect(-eye,normal);
  float facing = clamp(dot(eye,normal),0.,1.);

  // Sun filtered by marine haze, softer blue sky near the horizon.
  vec3 sun = normalize(vec3(-16.,15.,-17.) - surface);
  float alignment = max(dot(ray,sun),0.);
  float horizon = 1. - max(0.,ray.y);
  vec3 sky = mix(vec3(.12,.34,.65),vec3(1.34,1.49,1.53),horizon*horizon);
  float fresnel = .033 + .68 * pow(1.-facing,2.4);
  float crest = .50*swell.z + .32*chop.z + .18*ripples.z;
  float light = .25 + .58*(1.-uv.y) + .32*crest + .44*gradient.y;
  vec3 water = mix(vec3(.003,.035,.095),vec3(.002,.195,.203),clamp(light,0.,1.));
  water *= 1. - .66*exp(-2.8*shore);
  vec3 color = .89*mix(water,sky,fresnel);
  color += vec3(1.,.92,.73) * (.068*pow(alignment,27.) + .94*pow(alignment,595.));
  // A cool silver lining in the fog catches only the steepest facets.
  vec3 lining = normalize(vec3(5.,10.,-6.) - surface);
  color += vec3(.34,.52,.63) * pow(max(dot(ray,lining),0.),1250.);

  // Broad ripples preserve the reflection's silhouette. Fine ripples scatter
  // the sun into small points rather than tearing distant objects apart.
  float scattering = smoothstep(-.21,.25,.65*chop.z + .60*ripples.z + .16*flecks.z);
  vec4 object = reflectedScene(normalize(mix(reflect(-eye,vec3(0.,1.,0.)),ray,.36)),scattering);
  color = color * (1. - .68*object.a) + object.rgb * (.47 + fresnel*.31);

  float mottling = .34*chop.z + .26*ripples.z + .24*flecks.z + .28*chop.a;
  float lace = 1.-smoothstep(.05,.33,abs(mottling+.22*flecks.z));
  float breaker = smoothstep(-.18,.32,crest+rise*17.);
  float foam = 1. - smoothstep(.01,.06+.24*breaker,shore - mottling*.21);
  foam *= smoothstep(-.23,.26,mottling+.10) * (.41+.59*lace) * (.11+.89*breaker);
  // The chop bunches up against each hull and the rounded faces of the dice.
  float dice = min(dieEdge(localPoint(surface.xz,contacts[0])),dieEdge(localPoint(surface.xz,contacts[1])));
  float hull = min(hullEdge(localPoint(surface.xz,contacts[2])),hullEdge(localPoint(surface.xz,contacts[3])));
  float contact = min(dice,hull);
  float wet = 1.-smoothstep(.0,.17,contact - .14*mottling);
  color *= 1. - .32*wet;
  foam += .68*wet*lace*smoothstep(-.20,.40,crest + mottling);
  float swash = 1. - smoothstep(.002,.035,front + .021*mottling);
  foam += swash * smoothstep(-.26,.20,mottling+.10);
  if (whitewater > 0.) {
    // Broken foam on the falling lip and a ragged, fading return wave.
    float froth = smoothstep(.18,1.,whitewater + .98*mottling + .32*swell.z);
    color = mix(color,vec3(.014,.24,.30),.35*min(1.,whitewater));
    foam += froth*(.48+.50*lace)*smoothstep(0.,.26,whitewater);
  }
  foam += smoothstep(.37,.74,crest) * (.3+.4*lace)*smoothstep(.10,.47,abs(ripples.y));
  if (front < .18) color *= 1. + .3*cos(110.*front)*exp(-30.*front);
  color = mix(color,vec3(.79,.92,.94),clamp(foam,0.,1.));
  gl_FragColor = vec4(color,1.);
  #include <colorspace_fragment>
}
