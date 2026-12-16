// Fullscreen passes. `uv` is 0..1 from the bottom left.

export const quadVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// zero on the outermost texels, so velocity stops at the walls
const inside = /* glsl */ `
  float inside(vec2 uv, vec2 texel) {
    vec2 a = step(texel, uv) * step(uv, 1.0 - texel);
    return a.x * a.y;
  }
`;

export const advectFragment = /* glsl */ `
  uniform sampler2D velocity;
  uniform vec2 ratio, texel;
  uniform float dt, decay;
  varying vec2 vUv;
  ${inside}
  void main() {
    vec2 from = vUv - texture2D(velocity, vUv).xy * dt * ratio;
    gl_FragColor = vec4(texture2D(velocity, from).xy * decay * inside(vUv, texel), 0.0, 1.0);
  }
`;

export const brushVertex = /* glsl */ `
  uniform vec2 centre, size;
  varying vec2 vLocal;
  void main() {
    vLocal = position.xy;
    gl_Position = vec4(centre + position.xy * size, 0.0, 1.0);
  }
`;

export const brushFragment = /* glsl */ `
  uniform vec2 force;
  varying vec2 vLocal;
  void main() {
    float falloff = max(1.0 - length(vLocal), 0.0);
    gl_FragColor = vec4(force * falloff * falloff, 0.0, 1.0);
  }
`;

export const divergenceFragment = /* glsl */ `
  uniform sampler2D velocity;
  uniform vec2 texel;
  uniform float dt;
  varying vec2 vUv;
  void main() {
    float left = texture2D(velocity, vUv - vec2(texel.x, 0.0)).x;
    float right = texture2D(velocity, vUv + vec2(texel.x, 0.0)).x;
    float down = texture2D(velocity, vUv - vec2(0.0, texel.y)).y;
    float up = texture2D(velocity, vUv + vec2(0.0, texel.y)).y;
    gl_FragColor = vec4((right - left + up - down) / 2.0 / dt, 0.0, 0.0, 1.0);
  }
`;

// a single Jacobi iteration, two texels out, on top of last step's pressure
export const pressureFragment = /* glsl */ `
  uniform sampler2D pressure, divergence;
  uniform vec2 texel;
  uniform float retention;
  varying vec2 vUv;
  void main() {
    float sum = texture2D(pressure, vUv + vec2(texel.x * 2.0, 0.0)).x
      + texture2D(pressure, vUv - vec2(texel.x * 2.0, 0.0)).x
      + texture2D(pressure, vUv + vec2(0.0, texel.y * 2.0)).x
      + texture2D(pressure, vUv - vec2(0.0, texel.y * 2.0)).x;
    gl_FragColor = vec4(sum / 4.0 * retention - texture2D(divergence, vUv).x, 0.0, 0.0, 1.0);
  }
`;

export const gradientFragment = /* glsl */ `
  uniform sampler2D velocity, pressure;
  uniform vec2 texel;
  uniform float dt;
  varying vec2 vUv;
  ${inside}
  void main() {
    vec2 gradient = vec2(
      texture2D(pressure, vUv + vec2(texel.x, 0.0)).x - texture2D(pressure, vUv - vec2(texel.x, 0.0)).x,
      texture2D(pressure, vUv + vec2(0.0, texel.y)).x - texture2D(pressure, vUv - vec2(0.0, texel.y)).x
    );
    // gradient is a central difference (/2), then * 0.5 * dt
    vec2 v = texture2D(velocity, vUv).xy - gradient * 0.25 * dt;
    gl_FragColor = vec4(v * inside(vUv, texel), 0.0, 1.0);
  }
`;

const noise = /* glsl */ `
  float random(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }
`;

export const backgroundFragment = /* glsl */ `
  uniform vec3 colour;
  uniform float grain;
  ${noise}
  void main() {
    gl_FragColor = vec4(colour + (random(gl_FragCoord.xy) - 0.5) * grain, 1.0);
  }
`;

export const outputFragment = /* glsl */ `
  uniform sampler2D scene, velocity;
  uniform vec2 view;
  uniform float distortion, blur, lighten, lightenMix;
  varying vec2 vUv;
  ${noise}
  void main() {
    vec2 v = texture2D(velocity, vUv).xy;
    float speed = length(v);
    vec2 uv = vUv + v * distortion;
    float radius = speed * blur * 1.5;

    vec3 colour;
    if (radius < 0.5) {
      colour = texture2D(scene, uv).rgb;
    } else {
      // random points on a disc: the grain of the blur is what reads as smoke
      vec3 sum = vec3(0.0);
      for (int i = 0; i < 15; i++) {
        float angle = random(vUv + float(i) * 0.137) * 6.2831853;
        float distance = sqrt(random(vUv.yx + float(i) * 0.291)) * radius;
        sum += texture2D(scene, uv + vec2(cos(angle), sin(angle)) * distance / view).rgb;
      }
      colour = sum / 15.0;
    }

    gl_FragColor = vec4(mix(colour, colour * lighten, speed * lightenMix), 1.0);
  }
`;
