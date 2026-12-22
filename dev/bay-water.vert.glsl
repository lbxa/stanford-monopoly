uniform float time;
uniform float surge;
uniform float momentum;
varying vec3 surface;
varying vec2 slope;
varying float rise;
varying float whitewater;

void main() {
  surface = (modelMatrix * vec4(position, 1.)).xyz;
  // Keep the close mesh dense. Stretch the last rings out past the viewport.
  vec2 reach = max(abs(surface.xz) - 9., 0.);
  surface.xz += sign(surface.xz) * reach*reach*reach * 8.;
  vec2 p = surface.xz;
  vec4 phase = vec4(
    dot(p,vec2(1.26,2.75)), dot(p,vec2(-1.68,3.68)),
    dot(p,vec2(3.91,2.22)), dot(p,vec2(1.76,5.47))
  ) - time * vec4(3.24,3.91,4.32,4.67);
  vec4 amplitude = vec4(.016,.011,.009,.006);
  amplitude *= 1. - smoothstep(9.,13.,max(abs(p.x),abs(p.y)));
  vec4 gradient = amplitude * cos(phase);
  slope = vec2(dot(gradient,vec4(1.26,-1.68,3.91,1.76)),
               dot(gradient,vec4(2.75,3.68,2.22,5.47)));
  rise = dot(amplitude,sin(phase));
  surface.y += rise;
  whitewater = 0.;
  if (momentum > 0. && surge > 0. && surge < 2.) {
    // A bank of water rolls inward, drops on the four sides at surge = 1,
    // then sends a much lower ring of broken water back out to the bay.
    vec2 outside = max(abs(p)-6.08,0.);
    float shore = length(outside);
    vec2 outward = sign(p)*outside/max(.001,shore);
    float chop = .60*sin(dot(p,vec2(3.5,2.6))-6.*time)
               + .40*sin(dot(p,vec2(5.1,-6.2))+2.*time);
    float bank = smoothstep(.12,.59,surge)*(1.-smoothstep(.68,1.02,surge));
    float backwash = smoothstep(.94,1.05,surge)*(1.-smoothstep(1.25,1.96,surge));
    // Hold the foam against the rim while spray rises. Local currents
    // break up the return wave as it spreads into deeper water.
    float outwardTravel = max(0.,surge-1.23);
    float center = .48 - .31*smoothstep(.72,1.05,surge)
                 + 3.2*max(0.,1.-surge) + 4.5*outwardTravel;
    float offset = shore - center + (.14+.61*outwardTravel)*chop;
    float ridge = exp(-4.9*offset*offset)*momentum;
    float lift = ridge*(1.35*bank + .17*backwash)*(1.+.22*chop)*smoothstep(0.,.29,shore);
    surface.y += lift;
    slope -= outward*(9.8*offset*lift);
    whitewater = ridge*(bank+.75*backwash)*(1.+.26*chop);
  }
  gl_Position = projectionMatrix * viewMatrix * vec4(surface,1.);
  // A shallow orbit on a tall phone can see the outer sea beyond either
  // clip plane. Keep the skirt in range without moving its screen position.
  gl_Position.z = clamp(gl_Position.z,-.995,.995);
}
