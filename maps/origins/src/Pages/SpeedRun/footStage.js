import { buildFoot, buildGround, FLOATS, LAMPS, SOLE, SOLE_LAMPS } from './footModel';

/*
 * The Speed Run battlefield, drawn with WebGL2 and no library: a storm sky, the robot's other leg standing far off
 * in the fog, the big words, the wire, and the giant foot (footModel.js). Scrolling lowers the foot, then it drops
 * and lands.
 * The camera stands at ground level, so the ground is exactly one straight line on screen: the top edge of the
 * panel. Whatever way the foot is turned, its sole lands flat on that edge.
 * The clouds drift slowly, at a low frame rate, and only while the page is awake (SpeedRunScene.jsx decides).
 * Asleep, it draws nothing at all, so it costs nothing mid-game.
 */

const HIGH = 3.5; // how far up the foot waits at the top of the page
const LOW = 2.3; // how far down scrolling brings it before it drops
const GRAVITY = 135;
// The stomp has three beats, like the real one in Bryen's footage (video-ref/INDEX.md): it rears up and over,
// hangs for a breath, then slams. Much shorter than the real thing, because it must never keep a reader waiting.
const RISE = 0.24; // seconds rearing up
const HANG = 0.14; // seconds held at the top
const REAR = 0.6; // how far up it rears
const MUD = [0.105, 0.078, 0.056];
const TURN = -0.82; // the toes point toward you
const STRIDE = 0.075; // how far the toes tip up for each unit off the ground
const DISTANCE = 15;
const TILT = 0.1; // looking up a little, so the leg leans away
const SHADOW = 1024;
const CLOUD_GAP = 1 / 24; // seconds between cloud frames
// The robot's other leg: where it stands, which way it points, how much fog hides it.
const FAR_LEG = { at: [13.5, 0, -19], turn: -0.95, haze: 0.66 };
const BEAM = 0.415; // the blue beam, across from the middle
const WORD_DEPTH = -5.5;

const NOISE = `
float hash(vec3 p){ p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x){
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }`;

const MESH_VERTEX = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 look;
uniform mat4 model, camera, light;
out vec3 vLocal, vWorld, vNormal, vLook, vShadow;
void main(){
  vec4 world = model * vec4(position, 1.0);
  vLocal = position; vWorld = world.xyz; vLook = look;
  vNormal = mat3(model) * normal;
  vShadow = (light * world).xyz;
  gl_Position = camera * world;
}`;

const MESH_FRAGMENT = `#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 vLocal, vWorld, vNormal, vLook, vShadow;
uniform sampler2DShadow shadow;
uniform sampler2D skyImage;
uniform vec2 screen;
uniform vec3 eye;
uniform vec3 lamps[3];
uniform float heat, haze, shaded;
out vec4 colour;
${NOISE}

vec3 sky(vec3 d){
  vec3 c = mix(vec3(0.035, 0.035, 0.04), vec3(0.30, 0.38, 0.46), smoothstep(0.35, 0.75, d.y * 0.5 + 0.5));
  return c + vec3(0.55, 0.68, 0.80) * pow(max(dot(d, normalize(vec3(0.55, 0.6, -0.55))), 0.0), 10.0);
}

void main(){
  // Nothing shows below the ground line: the panel starts there.
  if (vWorld.y < 0.0) discard;
  int kind = int(vLook.x + 0.5);
  vec3 view = normalize(eye - vWorld);
  vec3 behind = texture(skyImage, gl_FragCoord.xy / screen).rgb;
  if (kind == 2) {
    float face = pow(abs(dot(normalize(vNormal), view)), 0.4);
    vec3 glow = mix(vec3(1.0, 0.62, 0.22), vec3(1.0, 0.95, 0.78), face);
    colour = vec4(mix(glow, behind, haze * 0.35), 1.0);
    return;
  }

  // Weather: rust runs down, paint wears off the bevels, mud climbs from the sole, snow sits on top.
  float broad = fbm(vLocal * 0.9 + vLook.z * 9.0);
  float fine = fbm(vLocal * 5.5);
  float runs = fbm(vec3(vLocal.x * 3.2, vLocal.y * 0.35, vLocal.z * 3.2));
  vec3 base = vec3(0.084, 0.092, 0.070) * (0.75 + 0.5 * vLook.z) * (0.6 + 0.85 * broad);
  float rough = 0.52, metal = 0.35;
  if (kind == 1) { base = vec3(0.50, 0.53, 0.56); rough = 0.24; metal = 0.95; }
  if (kind == 3) { base = vec3(0.060, 0.064, 0.070) * (0.7 + 0.7 * broad); rough = 0.5; metal = 0.5; }
  if (kind == 4) { base = vec3(0.045, 0.040, 0.036); rough = 0.95; metal = 0.0; }
  if (kind == 5) { base = vec3(0.58, 0.36, 0.11) * (0.55 + 0.7 * fine); rough = 0.4; metal = 0.6; }
  if (kind == 0 || kind == 3) {
    float rust = smoothstep(0.50, 0.72, runs * 0.65 + fine * 0.45);
    base = mix(base, vec3(0.105, 0.052, 0.029) * (0.6 + fine), rust * (kind == 0 ? 0.72 : 0.4));
    rough = mix(rough, 0.9, rust);
    float worn = vLook.y * smoothstep(0.30, 0.62, fine * 0.75 + broad * 0.45);
    base = mix(base, vec3(0.33, 0.33, 0.28), worn * 0.8);
    metal = mix(metal, 0.9, worn);
    rough = mix(rough, 0.35, worn);
    float mud = smoothstep(1.9, 0.35, vLocal.y + (fine - 0.5) * 1.6 + (broad - 0.5) * 1.5);
    base = mix(base, vec3(0.098, 0.072, 0.052) * (0.5 + fine), mud * 0.9);
    // Wet mud: it catches the cold light a little.
    rough = mix(rough, 0.62, mud);
    metal *= 1.0 - mud;
  }

  // Dents and grain.
  vec3 n = normalize(vNormal);
  float bump = fine * 0.030 + broad * 0.05;
  vec3 px = dFdx(vWorld), py = dFdy(vWorld);
  vec3 r1 = cross(py, n), r2 = cross(n, px);
  float det = dot(px, r1);
  vec3 grad = sign(det) * (dFdx(bump) * r1 + dFdy(bump) * r2);
  n = normalize(abs(det) * n - grad * (kind == 1 || kind == 4 ? 0.1 : 0.9) + n * 1e-9);

  float snow = kind == 4 ? 0.0 : smoothstep(0.55, 0.85, n.y + (fine - 0.5) * 0.9);
  base = mix(base, vec3(0.50, 0.58, 0.66), snow * 0.62);
  rough = mix(rough, 0.85, snow);
  metal *= 1.0 - snow;

  // One cold key light with a shadow, the pale fog behind the foot as a strong rim, the sky all round.
  vec3 key = normalize(vec3(-0.42, 0.78, 0.62));
  float lit = 0.0;
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++)
    lit += texture(shadow, vec3(vShadow.xy + vec2(x, y) * 1.3 / ${SHADOW}.0, vShadow.z - 0.0022));
  lit = mix(1.0, lit / 9.0, shaded);

  vec3 f0 = mix(vec3(0.04), base, metal);
  vec3 diffuse = base * (1.0 - metal);
  float facing = max(dot(n, view), 0.0);
  float shine = pow(max(dot(n, normalize(key + view)), 0.0), mix(180.0, 6.0, rough)) * mix(3.0, 0.12, rough);
  vec3 light = (diffuse + f0 * shine) * vec3(0.80, 0.92, 1.05) * 1.75 * max(dot(n, key), 0.0) * lit;

  // Under the foot and low in the gaps, the sky is blocked.
  float open = mix(0.35, 1.0, smoothstep(-0.9, 0.5, n.y)) * mix(0.65, 1.0, lit);
  light += diffuse * mix(vec3(0.10, 0.09, 0.085), vec3(0.50, 0.62, 0.74), n.y * 0.5 + 0.5) * open;
  vec3 fresnel = f0 + (max(vec3(1.0 - rough), f0) - f0) * pow(1.0 - facing, 5.0);
  light += sky(reflect(-view, n)) * fresnel * open * 1.15;
  float rim = pow(1.0 - facing, 2.6) * smoothstep(-0.15, 0.8, dot(n, normalize(vec3(0.75, 0.35, -0.6))));
  light += vec3(0.62, 0.78, 0.92) * rim * (kind == 4 ? 0.1 : 1.15);

  // Warm light from the two big lamps and from the sole (the last one).
  for (int i = 0; i < 3; i++) {
    vec3 to = lamps[i] - vWorld;
    float power = i == 2 ? 1.7 + heat * 2.0 : 1.0;
    light += (base * 0.8 + f0) * vec3(1.0, 0.60, 0.24) * power * max(dot(n, normalize(to)), 0.0) / (0.35 + dot(to, to) * 0.9);
  }

  if (kind == 5) light += base * 0.45;
  vec3 c = light;
  c = c * (2.51 * c + 0.03) / (c * (2.43 * c + 0.59) + 0.14);
  c = pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
  // Fog is the sky behind this very spot: the leg fades up into the storm, and far things fade into it.
  float fog = kind == 4
    ? smoothstep(-1.0, -17.0, vWorld.z) * 0.8
    : max(haze + smoothstep(8.0, 0.0, vWorld.y) * haze * 0.3, smoothstep(5.0, 14.0, vWorld.y) * 0.6);
  colour = vec4(mix(c, behind, clamp(fog, 0.0, 0.93)), 1.0);
}`;

const DEPTH_VERTEX = `#version 300 es
layout(location=0) in vec3 position;
uniform mat4 model, light;
void main(){ gl_Position = light * model * vec4(position, 1.0); }`;
const DEPTH_FRAGMENT = `#version 300 es
precision mediump float;
void main(){}`;

const QUAD_VERTEX = `#version 300 es
out vec2 v;
void main(){ v = vec2(gl_VertexID & 1, gl_VertexID >> 1); gl_Position = vec4(v * 2.0 - 1.0, 0.0, 1.0); }`;

// The storm, drawn small (clouds are soft) and stretched over the scene. line: the ground, from the bottom (0 to 1).
const SKY_FRAGMENT = `#version 300 es
precision highp float;
in vec2 v;
uniform float shape, line, time;
out vec4 colour;
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 x){
  vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= 0.5; } return s; }
void main(){
  float up = (v.y - line) / (1.0 - line);
  vec2 p = vec2((v.x - 0.5) * shape, v.y - line);
  vec2 q = p * vec2(1.25, 2.3) + vec2(time * 0.010, 0.0);
  vec2 warp = vec2(fbm(q * 1.4 + 3.1), fbm(q * 1.4 + vec2(8.3, 2.8) - time * 0.008));
  float cloud = fbm(q * 1.5 + warp * 1.7 + vec2(0.0, time * 0.004));
  // Pale fog low down, dark storm above, and one torn bright gap in the cloud.
  vec3 c = mix(vec3(0.47, 0.56, 0.65), vec3(0.085, 0.135, 0.19), pow(clamp(up, 0.0, 1.0), 0.75));
  c *= 0.62 + 0.80 * smoothstep(0.20, 0.80, cloud);
  vec2 gap = (p - vec2(0.10 * shape, (1.0 - line) * 0.72)) * vec2(0.9, 1.7);
  c += vec3(0.44, 0.55, 0.65) * exp(-dot(gap, gap) * 5.5) * smoothstep(0.38, 0.74, cloud);
  // The beam.
  float wide = p.x - ${BEAM} * shape + 0.03 * up;
  float steady = 0.82 + 0.18 * noise(vec2(p.y * 7.0 - time * 1.6, 3.0));
  c += vec3(0.22, 0.60, 0.72) * (exp(-wide * wide * 5200.0) * 0.95 + exp(-wide * wide * 420.0) * 0.34) * steady * smoothstep(-0.05, 0.35, up);
  // Three snowy ridges, each nearer one darker.
  for (int i = 0; i < 3; i++) {
    float k = float(i);
    float rise = (0.17 - 0.045 * k) * (0.35 + fbm(vec2(p.x * (1.5 + k * 0.9) + k * 7.7, k)));
    float there = smoothstep(0.004, -0.004, p.y - rise);
    vec3 snow = mix(vec3(0.47, 0.55, 0.63), vec3(0.30, 0.37, 0.44), k / 2.0);
    snow *= 0.80 + 0.38 * fbm(vec2(p.x * 9.0 + k, (p.y - rise) * 34.0));
    float cover = 0.45 + 0.22 * k;
    if (i == 2) {
      // The nearest bank is churned mud with snow lying on it in patches (Bryen 2026-11-29: "some mud up top").
      float lying = smoothstep(0.40, 0.58, fbm(vec2(p.x * 4.2 + 3.0, (p.y - rise) * 26.0 + 1.7)));
      vec3 mud = vec3(0.115, 0.105, 0.098) * (0.65 + 0.7 * fbm(vec2(p.x * 23.0, p.y * 70.0)));
      snow = mix(mud, snow * 1.12, lying * smoothstep(-0.085, -0.01, p.y - rise));
      cover = 0.93;
    }
    c = mix(c, snow, there * cover);
  }
  colour = vec4(c, 1.0);
}`;

// The sky stretched over the scene and, below the ground line, snow on dark earth fading into the page.
const BACK_FRAGMENT = `#version 300 es
precision highp float;
in vec2 v;
uniform sampler2D skyImage;
uniform vec2 room;
uniform vec2 span;
uniform float line;
out vec4 colour;
float hash(float n){ return fract(sin(n * 127.1) * 43758.5453); }
float wave(float x){ float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(hash(i), hash(i + 1.0), f); }
void main(){
  vec3 c = texture(skyImage, v).rgb;
  float down = (line - v.y) * room.y;
  float x = v.x * room.x;
  // Snow has drifted onto the top edge of the panel (Bryen 2026-11-29: "the snow onto the top of the card").
  float lip = (2.5 + 7.5 * wave(x * 0.023 + 4.0) + 2.5 * wave(x * 0.14)) * smoothstep(span.x - 4.0, span.x + 26.0, x) * smoothstep(span.y + 4.0, span.y - 26.0, x);
  if (down <= 0.0 && -down < lip) {
    vec3 drift = vec3(0.70, 0.78, 0.86) * (0.84 + 0.16 * (-down / lip)) * (0.93 + 0.07 * wave(x * 0.9));
    c = mix(c, drift, smoothstep(lip, lip - 1.6, -down));
  }
  if (down > 0.0) {
    float cap = 5.0 + 11.0 * wave(x * 0.018) + 3.0 * wave(x * 0.11);
    vec3 earth = mix(vec3(0.085, 0.078, 0.072), vec3(0.031, 0.071, 0.110), smoothstep(0.0, 130.0, down));
    earth *= 0.8 + 0.4 * wave(x * 0.21 + floor(down * 0.16) * 31.0);
    vec3 snow = vec3(0.60, 0.69, 0.77) * (1.0 - 0.45 * down / cap);
    c = mix(snow, earth, smoothstep(cap - 1.0, cap + 1.0, down));
  }
  colour = vec4(c, 1.0);
}`;

const WORD_VERTEX = `#version 300 es
uniform mat4 camera;
uniform vec4 box;
// One letter: where it starts and ends across the words (0 to 1), how far it leans, how far it is pushed.
uniform vec4 letter;
uniform float hop;
out vec2 v;
void main(){
  v = vec2(mix(letter.x, letter.y, float(gl_VertexID & 1)), gl_VertexID >> 1);
  float foot = (letter.x + letter.y) * 0.5 * box.z;
  vec2 p = v * box.zw - vec2(foot, 0.0);
  p = mat2(cos(letter.z), -sin(letter.z), sin(letter.z), cos(letter.z)) * p + vec2(foot + letter.w, hop);
  gl_Position = camera * vec4(box.xy + p, ${WORD_DEPTH.toFixed(1)}, 1.0);
}`;
const WORD_FRAGMENT = `#version 300 es
precision highp float;
in vec2 v;
uniform sampler2D words;
uniform float shade;
out vec4 colour;
void main(){
  // Fog gathers round the feet of the letters. The foot's shadow darkens them as it comes down.
  float a = texture(words, vec2(v.x, 1.0 - v.y)).a * mix(0.42, 0.88, smoothstep(0.0, 0.8, v.y));
  float dark = 1.0 - shade * exp(-pow((v.x - 0.30) * 3.4, 2.0));
  colour = vec4(vec3(0.90, 0.95, 0.99) * dark, 1.0) * a;
}`;

// Soft glows, dust and flying chips. Colours are premultiplied; alpha 0 means "only adds light".
const SPECK_VERTEX = `#version 300 es
layout(location=0) in vec4 position;
layout(location=1) in vec4 tint;
layout(location=2) in vec2 shape;
out vec4 vTint;
out vec2 vShape;
void main(){ gl_Position = position; gl_PointSize = shape.x; vTint = tint; vShape = shape; }`;
const SPECK_FRAGMENT = `#version 300 es
precision mediump float;
in vec4 vTint;
in vec2 vShape;
out vec4 colour;
void main(){
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  if (vShape.y >= 0.0) {
    float c = cos(vShape.y), s = sin(vShape.y);
    p = mat2(c, s, -s, c) * p;
    if (max(abs(p.x) * 1.25 + p.y * 0.35, abs(p.y) * 1.7) > 1.0) discard;
    colour = vec4(vTint.rgb * (p.y < -0.1 ? 1.7 : 1.0), 1.0) * vTint.a;
  } else {
    float soft = max(0.0, 1.0 - dot(p, p));
    colour = vTint * soft * soft;
  }
}`;

const multiply = (a, b) => {
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c += 1) {
    for (let r = 0; r < 4; r += 1) out[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
  }
  return out;
};
const apply = (m, p) => [0, 1, 2, 3].map((r) => m[r] * p[0] + m[4 + r] * p[1] + m[8 + r] * p[2] + m[12 + r]);
const stand = (turn, x, y, z) => new Float32Array([Math.cos(turn), 0, -Math.sin(turn), 0, 0, 1, 0, 0, Math.sin(turn), 0, Math.cos(turn), 0, x, y, z, 1]);
const IDENTITY = stand(0, 0, 0, 0);
const FAR_MODEL = stand(FAR_LEG.turn, ...FAR_LEG.at);

// A flat view along the key light, wide enough for the foot and the bottom of the leg, as 0 to 1.
const LIGHT = (() => {
  const size = Math.hypot(0.42, 0.78, 0.62);
  const z = [-0.42 / size, 0.78 / size, 0.62 / size];
  const l = Math.hypot(z[0], z[2]);
  const x = [z[2] / l, 0, -z[0] / l];
  const y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]];
  const centre = [0, 5, 0];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const across = 0.5 / 11;
  const deep = -0.5 / 18;
  return new Float32Array([
    x[0] * across, y[0] * across, z[0] * deep, 0,
    x[1] * across, y[1] * across, z[1] * deep, 0,
    x[2] * across, y[2] * across, z[2] * deep, 0,
    0.5 - dot(x, centre) * across, 0.5 - dot(y, centre) * across, 0.5 - dot(z, centre) * deep, 1,
  ]);
})();
// The same view as -1 to 1, which drawing the shadow needs.
const LIGHT_CLIP = multiply(new Float32Array([2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, -1, -1, -1, 1]), LIGHT);

const SPECK_FLOATS = 10;
const MAX_SPECKS = 300;

// onLand: it hit the panel. onLight(shade, glow): how much shadow and gold light it throws on the panel, 0 to 1.
export function createFootStage(canvas, { onLand, onLight }) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'low-power' });
  if (!gl) return null;

  // Closing the context frees everything made in it at once. The canvas is never used again after that.
  const close = () => gl.getExtension('WEBGL_lose_context')?.loseContext();
  const build = (vertex, fragment) => {
    const program = gl.createProgram();
    [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]].forEach(([type, source]) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    });
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    const places = {};
    return { program, at: (name) => { places[name] ??= gl.getUniformLocation(program, name); return places[name]; } };
  };
  const mesh = build(MESH_VERTEX, MESH_FRAGMENT);
  const depth = build(DEPTH_VERTEX, DEPTH_FRAGMENT);
  const speck = build(SPECK_VERTEX, SPECK_FRAGMENT);
  const sky = build(QUAD_VERTEX, SKY_FRAGMENT);
  const back = build(QUAD_VERTEX, BACK_FRAGMENT);
  const word = build(WORD_VERTEX, WORD_FRAGMENT);
  if (!mesh || !depth || !speck || !sky || !back || !word) {
    close();
    return null;
  }

  const load = (data, sizes, usage) => {
    const array = gl.createVertexArray();
    const buffer = gl.createBuffer();
    gl.bindVertexArray(array);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, usage);
    const stride = sizes.reduce((sum, size) => sum + size, 0);
    let offset = 0;
    sizes.forEach((size, i) => {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, size, gl.FLOAT, false, stride * 4, offset);
      offset += size * 4;
    });
    return { array, buffer, count: data.length / stride };
  };
  const foot = load(buildFoot(), [3, 3, FLOATS - 6], gl.STATIC_DRAW);
  const ground = load(buildGround(), [3, 3, FLOATS - 6], gl.STATIC_DRAW);
  const speckData = new Float32Array(MAX_SPECKS * SPECK_FLOATS);
  const specks = load(speckData, [4, 4, 2], gl.DYNAMIC_DRAW);
  const empty = gl.createVertexArray();

  // Each picture keeps its own slot: shadow 0, sky 1, words 2.
  const picture = (slot) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + slot);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return texture;
  };
  const shadowMap = picture(0);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SHADOW, SHADOW);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
  const shadowFrame = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, shadowFrame);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shadowMap, 0);
  const skyMap = picture(1);
  const skyFrame = gl.createFramebuffer();
  picture(2);

  // Where things are, in page pixels: the canvas size, the ground line (floor), the foot's middle (x), one unit's
  // size, and the words' place. Set by place().
  let room = null;
  // lift: the foot's height off the ground. speed: of that. want: where scrolling wants it. down: told to drop.
  // lean: the mouse, eased. heat: 1 at the moment it lands, then fades. knock: how crooked the letters are, a
  // spring that wobbles past 1 when the foot lands and back to 0 when it lifts.
  // beat: seconds into the stomp (-1: not stomping). from: its height when the stomp began. landed: it is down.
  // charge: the hatch brightening before the slam. sink: how far the landing presses it into the snow, a spring.
  const state = {
    lift: HIGH, speed: 0, want: HIGH, down: false, lean: 0, leanTo: 0, heat: 0, knock: 0, knockSpeed: 0,
    beat: -1, from: 0, landed: false, charge: 0, sink: 0, sinkSpeed: 0,
  };
  let bits = [];
  let skySize = '';
  let skyTime = 40;
  let skyOld = true;
  let wordShape = 0;
  let letters = [];
  let awake = false;
  let dirty = true;
  let cloudWait = 0;
  let frame = 0;
  let last = 0;
  let gone = false;

  const burst = () => {
    const { unit, x, floor } = room;
    const spread = unit * 4.6;
    bits = [];
    // Snow thrown out low and wide from both ends of the sole.
    for (let i = 0; i < 72; i += 1) {
      const side = Math.random() < 0.5 ? -1 : 1;
      bits.push({
        x: x + side * spread * (0.35 + Math.random() * 0.7), y: floor - Math.random() * unit * 0.25,
        vx: side * unit * (2 + Math.random() * 10), vy: -unit * Math.random() * 4, pull: 0.5, drag: 3.1,
        size: unit * (0.7 + Math.random() * 1.8), grow: unit * 1.9, life: 0.55 + Math.random() * 0.65, age: 0,
        soft: true, spin: 0, turn: 0, tint: [0.74, 0.82, 0.90], alpha: 0.28 + Math.random() * 0.28,
      });
    }
    // The plume: a few big clouds that climb round the foot and take their time thinning out.
    for (let i = 0; i < 12; i += 1) {
      const side = Math.random() < 0.5 ? -1 : 1;
      bits.push({
        x: x + side * spread * (0.5 + Math.random() * 0.55), y: floor - unit * Math.random() * 0.6,
        vx: side * unit * (0.6 + Math.random() * 2.2), vy: -unit * (1.2 + Math.random() * 2.6), pull: -0.05, drag: 1.5,
        size: unit * (2.2 + Math.random() * 2), grow: unit * 1.6, life: 1.2 + Math.random() * 0.8, age: 0,
        soft: true, spin: 0, turn: 0, tint: [0.62, 0.68, 0.74], alpha: 0.12 + Math.random() * 0.1,
      });
    }
    // Heavy dust that rolls out along the ground and is still hanging there after everything else has come down.
    for (let i = 0; i < 22; i += 1) {
      const side = Math.random() < 0.5 ? -1 : 1;
      bits.push({
        x: x + side * spread * (0.2 + Math.random() * 0.9), y: floor - unit * (0.1 + Math.random() * 0.5),
        vx: side * unit * (3 + Math.random() * 6), vy: -unit * Math.random() * 0.7, pull: -0.12, drag: 2.2,
        size: unit * (1.4 + Math.random() * 1.8), grow: unit * 1.1, life: 1.3 + Math.random() * 0.9, age: 0,
        soft: true, spin: 0, turn: 0, tint: [0.42, 0.44, 0.45], alpha: 0.10 + Math.random() * 0.12,
      });
    }
    // Clods of mud flung high from under the edges, as in the footage. Most are small; a few are big.
    for (let i = 0; i < 44; i += 1) {
      const side = Math.random() < 0.5 ? -1 : 1;
      const shade = 0.7 + Math.random() * 0.7;
      bits.push({
        x: x + side * spread * (0.55 + Math.random() * 0.5), y: floor - Math.random() * unit * 0.2,
        vx: side * unit * (1.5 + Math.random() * 8), vy: -unit * (4 + Math.random() * 11), pull: 26, drag: 0.35,
        size: 3.5 + Math.random() * Math.random() * unit * 0.6, grow: 0, life: 0.8 + Math.random() * 0.6, age: 0,
        soft: false, spin: Math.random() * 6, turn: (Math.random() - 0.5) * 14, tint: MUD.map((v) => v * shade), alpha: 1,
      });
    }
    // Chips off the panel's edge, in the panel's own colours.
    for (let i = 0; i < 34; i += 1) {
      const side = Math.random() * 2 - 1;
      bits.push({
        x: x + side * spread, y: floor + Math.random() * 4,
        vx: side * unit * (2 + Math.random() * 5), vy: -unit * (1.5 + Math.random() * 5.5), pull: 24, drag: 0.3,
        size: 4 + Math.random() * unit * 0.22, grow: 0, life: 0.6 + Math.random() * 0.45, age: 0,
        soft: false, spin: Math.random() * 6, turn: (Math.random() - 0.5) * 18,
        tint: Math.random() < 0.6 ? [0.10, 0.165, 0.235] : [0.22, 0.32, 0.42], alpha: 1,
      });
    }
  };

  // The foot lifts off again: the mud packed under it drops away, and a little dust follows it up.
  const shed = () => {
    const { unit, x, floor } = room;
    for (let i = 0; i < 30; i += 1) {
      const side = Math.random() * 2 - 1;
      const shade = 0.7 + Math.random() * 0.6;
      bits.push({
        x: x + side * unit * 4.3, y: floor - Math.random() * unit * 0.35,
        vx: side * unit * Math.random() * 1.4, vy: -unit * (0.6 + Math.random() * 3), pull: 11, drag: 0.4,
        size: 3 + Math.random() * unit * 0.2, grow: 0, life: 0.55 + Math.random() * 0.6, age: 0,
        soft: false, spin: Math.random() * 6, turn: (Math.random() - 0.5) * 9, tint: MUD.map((v) => v * shade), alpha: 1,
      });
    }
    for (let i = 0; i < 10; i += 1) {
      const side = Math.random() * 2 - 1;
      bits.push({
        x: x + side * unit * 4, y: floor - unit * 0.2, vx: side * unit, vy: -unit * (0.5 + Math.random()), pull: -0.1, drag: 1.6,
        size: unit * (1 + Math.random()), grow: unit * 0.9, life: 0.9 + Math.random() * 0.5, age: 0,
        soft: true, spin: 0, turn: 0, tint: [0.46, 0.47, 0.47], alpha: 0.08 + Math.random() * 0.08,
      });
    }
  };

  // Moves everything on by dt seconds. True while anything is still moving.
  const step = (dt) => {
    let moving = false;
    if (!state.down) {
      if (state.landed) { state.landed = false; shed(); }
      state.beat = -1;
      const gap = state.want - state.lift;
      state.speed = 0;
      if (Math.abs(gap) > 0.004) { state.lift += gap * Math.min(1, dt * 11); moving = true; } else state.lift = state.want;
    } else if (!state.landed) {
      moving = true;
      if (state.beat < 0) { state.beat = 0; state.from = state.lift; state.speed = 0; }
      state.beat += dt;
      if (state.beat < RISE) {
        const u = 1 - state.beat / RISE;
        state.lift = state.from + REAR * (1 - u * u);
      } else if (state.beat < RISE + HANG) {
        state.lift = state.from + REAR;
      } else {
        state.speed -= GRAVITY * dt;
        state.lift += state.speed * dt;
        if (state.lift <= 0) {
          state.lift = 0;
          state.speed = 0;
          state.heat = 1;
          state.landed = true;
          state.beat = -1;
          state.sinkSpeed = -1.7;
          burst();
          onLand();
        }
      }
    }
    // The hatch burns brighter while the foot hangs over you.
    const chargeTo = state.down && !state.landed ? 1 : 0;
    if (Math.abs(chargeTo - state.charge) > 0.004) { state.charge += (chargeTo - state.charge) * Math.min(1, dt * 9); moving = true; } else state.charge = chargeTo;
    // Its weight presses it into the snow, then the ground pushes back.
    if (Math.abs(state.sink) > 0.0015 || Math.abs(state.sinkSpeed) > 0.02) {
      state.sinkSpeed += (-state.sink * 300 - state.sinkSpeed * 17) * dt;
      state.sink += state.sinkSpeed * dt;
      moving = true;
    } else { state.sink = 0; state.sinkSpeed = 0; }
    const lean = state.leanTo - state.lean;
    if (Math.abs(lean) > 0.002) { state.lean += lean * Math.min(1, dt * 7); moving = true; } else state.lean = state.leanTo;
    const knockTo = state.down && state.lift === 0 ? 1 : 0;
    if (Math.abs(knockTo - state.knock) > 0.003 || Math.abs(state.knockSpeed) > 0.02) {
      state.knockSpeed += ((knockTo - state.knock) * 240 - state.knockSpeed * 13) * dt;
      state.knock += state.knockSpeed * dt;
      moving = true;
    } else { state.knock = knockTo; state.knockSpeed = 0; }
    if (state.heat > 0) { state.heat = Math.max(0, state.heat - dt * 1.6); moving = true; }
    bits.forEach((bit) => {
      const slow = Math.exp(-bit.drag * dt);
      bit.age += dt;
      bit.vx *= slow;
      bit.vy = (bit.vy + bit.pull * room.unit * dt) * slow;
      bit.x += bit.vx * dt;
      bit.y += bit.vy * dt;
      bit.size += bit.grow * dt;
      bit.spin += bit.turn * dt;
    });
    bits = bits.filter((bit) => bit.age < bit.life);
    return moving || bits.length > 0;
  };

  const drawSky = (shape, line) => {
    const tall = 260;
    const wide = Math.min(1024, Math.round(tall * shape));
    gl.bindFramebuffer(gl.FRAMEBUFFER, skyFrame);
    if (skySize !== `${wide}x${tall}`) {
      skySize = `${wide}x${tall}`;
      gl.activeTexture(gl.TEXTURE1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, wide, tall, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, skyMap, 0);
    }
    gl.viewport(0, 0, wide, tall);
    gl.useProgram(sky.program);
    gl.uniform1f(sky.at('shape'), shape);
    gl.uniform1f(sky.at('line'), line);
    gl.uniform1f(sky.at('time'), skyTime);
    gl.bindVertexArray(empty);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const drawMesh = (what, model) => {
    gl.uniformMatrix4fv(mesh.at('model'), false, model);
    gl.bindVertexArray(what.array);
    gl.drawArrays(gl.TRIANGLES, 0, what.count);
  };

  const draw = () => {
    const { width, height, floor, x, unit, ratio } = room;
    const w = Math.round(width * ratio);
    const h = Math.round(height * ratio);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const line = 1 - floor / height;

    // The foot comes in from the side and levels out as it lands, like a stride.
    const pitch = state.lift * STRIDE;
    const model = multiply(
      stand(TURN, -state.lift * 0.45 - 0.2, state.lift + state.sink, 0),
      new Float32Array([Math.cos(pitch), Math.sin(pitch), 0, 0, -Math.sin(pitch), Math.cos(pitch), 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
    );

    // Camera at ground level, looking up by TILT; the picture is then shifted so the ground line is at floor.
    // The mouse steps the camera sideways while the foot stays put, so near and far things slide apart.
    const scale = unit * DISTANCE;
    const slide = state.lean * 0.9;
    const middle = x + slide * unit;
    const horizon = height - floor + scale * Math.tan(TILT);
    const [near, far] = [2, 70];
    const [ct, st] = [Math.cos(TILT), Math.sin(TILT)];
    const camera = multiply(
      new Float32Array([
        (2 * scale) / width, 0, 0, 0,
        0, (2 * scale) / height, 0, 0,
        1 - (2 * middle) / width, 1 - (2 * horizon) / height, (far + near) / (near - far), -1,
        0, 0, (2 * far * near) / (near - far), 0,
      ]),
      // Move the world so the eye is at (slide, 0, DISTANCE), then look up.
      new Float32Array([1, 0, 0, 0, 0, ct, -st, 0, 0, st, ct, 0, -slide, -st * DISTANCE, -ct * DISTANCE, 1]),
    );

    gl.disable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
    if (skyOld) { drawSky(width / height, line); skyOld = false; }

    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.bindFramebuffer(gl.FRAMEBUFFER, shadowFrame);
    gl.viewport(0, 0, SHADOW, SHADOW);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.useProgram(depth.program);
    gl.uniformMatrix4fv(depth.at('light'), false, LIGHT_CLIP);
    gl.uniformMatrix4fv(depth.at('model'), false, model);
    gl.bindVertexArray(foot.array);
    gl.drawArrays(gl.TRIANGLES, 0, foot.count);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST);
    gl.useProgram(back.program);
    gl.uniform1i(back.at('skyImage'), 1);
    gl.uniform2f(back.at('room'), width, height);
    gl.uniform2f(back.at('span'), room.left ?? 0, room.right ?? 0);
    gl.uniform1f(back.at('line'), line);
    gl.bindVertexArray(empty);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.enable(gl.DEPTH_TEST);

    // The other leg and the small things first, then the foot, then the words (the foot hides them).
    // The sole's light hangs a little below it, so it reaches the hatch and the panel.
    const lights = [LAMPS[0], LAMPS[3], [SOLE[0], SOLE[1] - 1, SOLE[2]]].map((p) => apply(model, p));
    gl.useProgram(mesh.program);
    gl.uniform1i(mesh.at('shadow'), 0);
    gl.uniform1i(mesh.at('skyImage'), 1);
    gl.uniform2f(mesh.at('screen'), w, h);
    gl.uniformMatrix4fv(mesh.at('camera'), false, camera);
    gl.uniformMatrix4fv(mesh.at('light'), false, LIGHT);
    gl.uniform3f(mesh.at('eye'), slide, 0, DISTANCE);
    gl.uniform1f(mesh.at('heat'), state.heat * 1.3 + state.charge * 0.6);
    gl.uniform3fv(mesh.at('lamps'), lights.flatMap((p) => p.slice(0, 3)));
    gl.uniform1f(mesh.at('shaded'), 0);
    gl.uniform1f(mesh.at('haze'), FAR_LEG.haze);
    drawMesh(foot, FAR_MODEL);
    gl.uniform1f(mesh.at('haze'), 0);
    drawMesh(ground, IDENTITY);
    gl.uniform1f(mesh.at('shaded'), 1);
    drawMesh(foot, model);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    if (wordShape && room.wordWidth) {
      // Sized to the scene at their own depth, standing behind the foot. They hop when it lands.
      const size = scale / (DISTANCE - WORD_DEPTH);
      const across = room.wordWidth / size;
      const left = (width / 2 - x) / size - across / 2;
      gl.useProgram(word.program);
      gl.uniform1i(word.at('words'), 2);
      gl.uniformMatrix4fv(word.at('camera'), false, camera);
      gl.uniform4f(word.at('box'), left, room.wordLift / size, across, across / wordShape);
      gl.uniform1f(word.at('shade'), 0.5 * (1 - state.lift / HIGH));
      gl.bindVertexArray(empty);
      letters.forEach(([from, to], i) => {
        // The nearer the foot, the harder the knock. Every other letter takes it a little differently.
        const away = left + ((from + to) / 2) * across;
        const hit = Math.exp(-Math.abs(away) / 9) * state.knock * (i % 2 ? 0.75 : 1.1);
        gl.uniform4f(word.at('letter'), from, to, Math.sign(away) * hit * 0.13, Math.sign(away) * hit * 0.3);
        gl.uniform1f(word.at('hop'), Math.sin(state.heat * Math.PI) * 0.5 * Math.exp(-Math.abs(away) / 9));
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      });
    }

    // Glows sit in the scene, so the foot can hide them. Dust and chips are always in front.
    let count = 0;
    const put = (position, tint, size, spin) => {
      if (count === MAX_SPECKS) return;
      speckData.set([...position, ...tint, size * ratio, spin], count * SPECK_FLOATS);
      count += 1;
    };
    const glow = (where, [x, y, z, r], size, power, under = 0) => {
      const p = apply(where, [x, y, z]);
      put(apply(camera, [p[0], p[1] - under, p[2] + 0.5]), [power, power * 0.64, power * 0.27, 0], unit * r * size, -1);
    };
    LAMPS.forEach((lamp) => { glow(FAR_MODEL, lamp, 1.6, 0.36); glow(model, lamp, 7.5, 0.52); });
    // The sole's lamps face down, so their glow goes out as it meets the ground.
    const under = 0.42 * Math.min(1, state.lift / 1.2);
    if (under > 0.01) SOLE_LAMPS.forEach((lamp) => glow(model, lamp, 6.5, under, 0.12));
    // Gold haze hanging under the hatch, as in the footage. It thickens while the foot hangs, and flares as it lands.
    const hot = state.charge * 0.55 + state.heat * 0.8;
    const haze = Math.min(1, state.lift / 0.8) * (0.5 + hot * 2.2);
    if (haze > 0.01) [[0.8, 5.5, 0.15], [1.9, 8.5, 0.10], [3.2, 12, 0.06]].forEach(([drop, size, power]) => glow(model, [...SOLE, 1], size, power * haze, drop));
    onLight?.(Math.min(1, Math.max(0, 1 - state.lift / HIGH)) ** 1.5, Math.min(1, state.charge * 0.5 + state.heat));
    const glows = count;
    bits.forEach((bit) => {
      const alpha = bit.alpha * Math.min(1, (1 - bit.age / bit.life) * (bit.soft ? 1.4 : 4));
      put(
        [(bit.x / width) * 2 - 1, 1 - (bit.y / height) * 2, -0.99, 1],
        bit.soft ? [...bit.tint.map((v) => v * alpha), alpha] : [...bit.tint, alpha],
        bit.size,
        bit.soft ? -1 : Math.abs(bit.spin),
      );
    });
    gl.useProgram(speck.program);
    gl.bindVertexArray(specks.array);
    gl.bindBuffer(gl.ARRAY_BUFFER, specks.buffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, speckData.subarray(0, count * SPECK_FLOATS));
    gl.drawArrays(gl.POINTS, 0, glows);
    gl.disable(gl.DEPTH_TEST);
    if (count > glows) gl.drawArrays(gl.POINTS, glows, count - glows);
    gl.depthMask(true);
    canvas.dataset.ready = 'true';
  };

  const tick = (time) => {
    frame = 0;
    if (gone || !room || gl.isContextLost()) return;
    const gap = last ? (time - last) / 1000 : 1 / 60;
    const moving = step(Math.min(0.033, gap));
    if (awake) {
      cloudWait += Math.min(0.2, gap);
      if (cloudWait >= CLOUD_GAP) { skyTime += cloudWait; cloudWait = 0; skyOld = true; }
    }
    if (moving || dirty || skyOld) draw();
    dirty = moving;
    last = moving || awake ? time : 0;
    if (last) frame = requestAnimationFrame(tick);
  };
  const ask = () => {
    dirty = true;
    if (!frame && !gone) frame = requestAnimationFrame(tick);
  };

  return {
    // Where to draw. Sizes are in page pixels.
    place(next) { room = next; skyOld = true; ask(); },
    // The big words, drawn white on a clear canvas, and where each letter starts and ends across it (0 to 1).
    setWords(source, places) {
      if (gone) return;
      gl.activeTexture(gl.TEXTURE2);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      wordShape = source.width / source.height;
      letters = places;
      ask();
    },
    // progress: 0 at the top of the page, 1 where the foot drops. now: be there already, with no drop.
    move(progress, down, now) {
      state.want = HIGH + (LOW - HIGH) * progress * progress;
      state.down = down;
      if (now) {
        Object.assign(state, { lift: down ? 0 : state.want, speed: 0, heat: 0, knock: down ? 1 : 0, knockSpeed: 0, beat: -1, landed: down, charge: 0, sink: 0, sinkSpeed: 0 });
        bits = [];
      }
      ask();
    },
    lean(amount) { state.leanTo = amount; ask(); },
    // Awake: the clouds drift. Asleep: nothing is drawn until something moves.
    wake(on) { if (awake !== on) { awake = on; ask(); } },
    dispose() {
      gone = true;
      cancelAnimationFrame(frame);
      close();
    },
  };
}
