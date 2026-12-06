import { SOLE, SOLE_LAMPS, SOLE_SHAPE } from '../footModel';

/*
 * The robot's footprint as a height map. The underside of the foot in footModel.js is pressed into rough mud:
 * the cleats go deepest, then the hatch, lamps, pistons and frame, and the mud that was pushed out stands
 * round the edge. Baked once into a texture. Lighting it afterwards is cheap.
 */
export const MAP_HALF = [11, 5.5]; // half the ground the map covers, in the foot model's units

const f = (n) => Number(n).toFixed(4);
const { length: CORNERS } = SOLE_SHAPE;

export const QUAD = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

export const MUD_NOISE = `
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p){ vec2 i = floor(p), u = fract(p); u = u * u * (3.0 - 2.0 * u);
  return mix(mix(h21(i), h21(i + vec2(1,0)), u.x), mix(h21(i + vec2(0,1)), h21(i + vec2(1,1)), u.x), u.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vn(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.7; a *= 0.5; } return s; }`;

const BAKE = `#version 300 es
precision highp float;
uniform vec2 uSize;
out vec4 o;
${MUD_NOISE}
const vec2 SOLE[${CORNERS}] = vec2[${CORNERS}](${SOLE_SHAPE.map(([x, z]) => `vec2(${f(x)},${f(z)})`).join(',')});
float outline(vec2 p){
  float d = dot(p - SOLE[0], p - SOLE[0]), s = 1.0;
  for (int i = 0, j = ${CORNERS - 1}; i < ${CORNERS}; j = i, i++) {
    vec2 e = SOLE[j] - SOLE[i], w = p - SOLE[i];
    vec2 b = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    d = min(d, dot(b, b));
    bvec3 c = bvec3(p.y >= SOLE[i].y, p.y < SOLE[j].y, e.x * w.y > e.y * w.x);
    if (all(c) || all(not(c))) s = -s;
  }
  return s * sqrt(d);
}
float rect(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
float on(float d, float soft){ return 1.0 - smoothstep(-soft, soft, d); }
// How far above the lowest cleat the foot's underside is.
float underside(vec2 p){
  float y = 0.44;
  vec2 c = p - vec2(${f(SOLE[0])}, 0.0);
  y = mix(y, 0.31, on(rect(c, vec2(3.05, 1.85), 0.3), 0.05));
  y = mix(y, 0.14, on(abs(rect(c, vec2(2.94, 1.74), 0.22)) - 0.085, 0.04));
  for (int i = 0; i < 4; i++) {
    vec2 k = vec2(i < 2 ? -2.62 : 2.62, (i % 2 == 0) ? -1.42 : 1.42);
    y = mix(y, 0.18, on(length(c - k) - 0.2, 0.04));
  }
  float r = length(c);
  y = mix(y, 0.2, on(r - 1.08, 0.05));
  y = mix(y, 0.05, on(abs(r - 1.2) - 0.11, 0.035));
${SOLE_LAMPS.map(([x, , z, r]) => `  y = mix(y, 0.07, on(length(p - vec2(${f(x)}, ${f(z)})) - ${f(r)}, 0.05));`).join('\n')}
  for (int i = 0; i < 4; i++) {
    vec2 k = vec2(i < 2 ? 4.35 : -3.65, (i % 2 == 0) ? -0.36 : 0.36);
    float a = abs(p.y - k.y) / 0.24;
    y = mix(y, mix(0.1, 0.36, a * a), on(rect(p - k, vec2(0.56, 0.23), 0.05), 0.04));
  }
  vec2 side = vec2(p.x - (clamp(round((p.x + 3.95) / 0.72), 0.0, 12.0) * 0.72 - 3.95), abs(p.y) - 2.34);
  y = mix(y, 0.0, on(rect(side, vec2(0.22, 0.28), 0.06), 0.045));
  float row = p.y - (clamp(round((p.y + 0.96) / 0.64), 0.0, 3.0) * 0.64 - 0.96);
  float end = min(rect(vec2(p.x - 5.62, row), vec2(0.25, 0.19), 0.05), rect(vec2(p.x + 4.98, row), vec2(0.25, 0.19), 0.05));
  return mix(y, 0.0, on(end, 0.045));
}
void main(){
  vec2 p = (gl_FragCoord.xy / uSize * 2.0 - 1.0) * vec2(${f(MAP_HALF[0])}, ${f(MAP_HALF[1])});
  float big = fbm(p * 0.55 + 4.0), mid = fbm(p * 2.1 + 9.0), fine = fbm(p * 9.0);
  float ground = (big - 0.5) * 0.75 + (mid - 0.5) * 0.3 + (fine - 0.5) * 0.085;
  // The edge breaks and slumps a little instead of being cut clean.
  float sd = outline(p + (vec2(fbm(p * 1.3 + 20.0), fbm(p * 1.3 + 40.0)) - 0.5) * 0.2);
  float lumps = fbm(p * 1.7 + 60.0);
  float away = max(sd, 0.0);
  float rim = exp(-pow(max(away - 0.3, 0.0) / 0.55, 1.4)) * smoothstep(0.0, 0.3, away) * (0.16 + 0.62 * lumps);
  float clod = smoothstep(0.64, 0.8, fbm(p * 2.6 + 80.0)) * smoothstep(3.6, 0.7, away) * smoothstep(0.35, 0.8, away) * 0.26;
  // Cracks running out from the edge, where the mud tore.
  float tear = abs(fbm(p * 1.15 + 11.0) - 0.5) * 2.0;
  float crack = (1.0 - smoothstep(0.0, 0.03, tear)) * smoothstep(2.4, 0.2, away) * step(0.02, sd) * 0.1;
  float up = ground * 0.8 + rim + clod - crack;
  float press = underside(p) * 1.35 - 0.96 + (mid - 0.5) * 0.11 + (fine - 0.5) * 0.06;
  float wall = smoothstep(-0.16, 0.1, sd + (fine - 0.5) * 0.12);
  // Height, untouched ground (1) or inside the print (0), thrown-up mud.
  o = vec4(mix(press, up, wall), wall, clamp(rim + clod, 0.0, 1.0), 1.0);
}`;

export function program(gl, vertex, fragment) {
  const made = gl.createProgram();
  [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]].forEach(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(shader));
    gl.attachShader(made, shader);
    gl.deleteShader(shader);
  });
  gl.bindAttribLocation(made, 0, 'p');
  gl.linkProgram(made);
  return made;
}

// Returns the footprint's height texture, or null when this graphics card can't draw into one.
export function bakePrint(gl, width = 2048) {
  if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return null;
  const height = Math.round((width * MAP_HALF[1]) / MAP_HALF[0]);
  const map = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, map);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA16F, width, height);
  [
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
  ].forEach(([key, value]) => gl.texParameteri(gl.TEXTURE_2D, key, value));
  const target = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, target);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, map, 0);
  const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  if (ok) {
    const bake = program(gl, QUAD, BAKE);
    gl.useProgram(bake);
    gl.uniform2f(gl.getUniformLocation(bake, 'uSize'), width, height);
    gl.viewport(0, 0, width, height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.deleteProgram(bake);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.deleteFramebuffer(target);
  return ok ? map : null;
}

// One triangle that covers the screen, in attribute 0.
export function fullScreen(gl) {
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
}
