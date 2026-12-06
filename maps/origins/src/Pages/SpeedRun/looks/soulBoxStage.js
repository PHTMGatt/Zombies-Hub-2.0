import { FLOATS, workshop } from '../footModel';
import { program } from './mudPrint';

/*
 * The soul box for the Interactive 3D look, modelled here from Bryen's pictures (shapes only, our own ring layout).
 * Eight ring marks sit around it, one per checkpoint. The camera walks around to the current one, and only that
 * mark is lit, so it never reads as a soul count. The lid opens at the last checkpoint.
 * It draws only while the camera or lid moves, while you drag, or when its size changes.
 */
const LAMP = 2;
const DARK = 3;
const WOOD = 4;
const MUD = 6;
const SEAM = 1.62;
const BACK = -1.28; // the lid's hinge, along the back

// Where each mark sits: x, y, z and how far its widest ring reaches. One per raised panel, and one on each end,
// between the ribs. The first is under the latch; the last is on the front, where the open lid looks best.
const MARKS = [
  [0, 0.68, 1.16, 0.5], [1.26, 1.06, 1.16, 0.72], [1.94, 0.74, 0, 0.5], [1.26, 0.98, -1.16, 0.68],
  [0, 0.72, -1.16, 0.54], [-1.26, 1.08, -1.16, 0.72], [-1.94, 0.76, 0, 0.5], [-1.26, 0.98, 1.16, 0.7],
];
// Where you stand to see each one, in degrees round from the front. A little off square, so two sides show.
const VIEW = [12, 42, 78, 138, 190, 222, 258, 318].map((degrees) => (degrees * Math.PI) / 180);

function build() {
  const shop = workshop();
  const { prism, box, drum, rivets, random, quad } = shop;
  // The box is narrower at its foot.
  const taper = (x = 0, y = 0, z = 0) => (p) => {
    const at = [p[0] + x, p[1] + y, p[2] + z];
    const k = 0.83 + (0.17 * Math.min(at[1], SEAM)) / SEAM;
    return [at[0] * k, at[1], at[2] * k];
  };

  quad([-12, 0, 12], [12, 0, 12], [12, 0, -12], [-12, 0, -12], MUD, 0, 0.5);
  // Broken planks. They only stand where they can't come between you and a lit mark; the rest lie in the mud.
  for (let i = 0; i < 26; i += 1) {
    const around = (i / 26) * Math.PI * 2 + random() * 0.3;
    const far = 3.5 + random() * 1.6;
    const up = VIEW.every((angle) => Math.abs(shortest(angle - around)) > 0.26);
    const lean = (random() - 0.5) * 0.5;
    const turn = around + (random() - 0.5) * 0.9;
    const tall = 1 + random() * 1.5;
    const place = (p) => {
      const [x, y, z] = up ? [p[0] + p[1] * lean, p[1] + tall / 2 - 0.1, p[2]] : [p[1], 0.07 + p[0] * 0.06, p[2] * 2 + p[0]];
      return [x * Math.cos(turn) + z * Math.sin(turn) + Math.sin(around) * far, y, z * Math.cos(turn) - x * Math.sin(turn) + Math.cos(around) * far];
    };
    box(0.26 + random() * 0.14, tall, 0.09, { mat: WOOD, bevel: 0.02, place });
  }

  box(4.1, SEAM - 0.12, 2.3, { bevel: 0.07, place: taper(0, (SEAM - 0.12) / 2) });
  box(3.5, 0.06, 1.75, { mat: LAMP, bevel: 0.01, place: taper(0, SEAM - 0.1) });
  // The rim around the fire.
  [-1, 1].forEach((side) => {
    box(4.1, 0.2, 0.24, { bevel: 0.03, place: taper(0, SEAM - 0.1, side * 1.03) });
    box(0.26, 0.2, 2.3, { bevel: 0.03, place: taper(side * 1.92, SEAM - 0.1, 0) });
    // Raised panels, with dark slots between them.
    [-1.36, 0, 1.36].forEach((x) => box(1.14, 1.18, 0.14, { bevel: 0.05, place: taper(x, 0.76, side * 1.17) }));
    [-0.68, 0.68].forEach((x) => box(0.13, 1.3, 0.05, { mat: DARK, bevel: 0.01, place: taper(x, 0.76, side * 1.155) }));
    // Flanged ribs on the ends.
    [-0.82, 0.82].forEach((z) => {
      box(0.34, 1.34, 0.2, { bevel: 0.04, place: taper(side * 2.14, 0.82, z) });
      box(0.12, 1.34, 0.46, { bevel: 0.03, place: taper(side * 2.06, 0.82, z) });
    });
    box(0.12, 0.9, 0.9, { bevel: 0.04, place: taper(side * 2.06, 0.78, 0) });
    rivets([side * 1.83, 0.24, -0.4], [side * 1.83, 0.24, 0.4], [side, 0, 0], 0.4, 0.05);
  });
  box(0.62, 0.34, 0.1, { mat: DARK, bevel: 0.02, place: taper(0, SEAM - 0.24, 1.22) });
  const fixed = shop.data.length / FLOATS;

  // The lid: chamfered shoulders and a raised middle. It's built closed, so the rings run across the seam.
  const lift = (z = 0, y = 0) => (p) => [p[0], p[1] + SEAM + y, p[2] + z];
  prism([[-2.16, 0.02], [2.16, 0.02], [2.16, 0.34], [1.72, 0.58], [1.3, 0.6], [1.06, 0.82], [-1.06, 0.82], [-1.3, 0.6], [-1.72, 0.58], [-2.16, 0.34]], 2.5, { bevel: 0.08, place: lift() });
  prism([[-0.95, 0.8], [0.95, 0.8], [0.82, 0.92], [-0.82, 0.92]], 1.5, { bevel: 0.04, place: lift() });
  box(3.5, 0.04, 1.8, { mat: DARK, bevel: 0.01, place: lift(0, 0.015) });
  [-1.15, 0, 1.15].forEach((x) => box(0.2, 0.07, 1.8, { bevel: 0.02, place: (p) => lift(0, -0.01)([p[0] + x, p[1], p[2]]) }));
  drum(0.27, 0.26, { sides: 8, bevel: 0.05, place: lift(1.3, 0.16) });
  drum(0.14, 0.2, { sides: 8, bevel: 0.03, mat: DARK, place: lift(1.38, 0.16) });
  return { data: new Float32Array(shop.data), fixed, total: shop.data.length / FLOATS };
}

const NOISE = `
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= .5; } return s; }
// The picture fades into the page on all four sides, so it has no frame.
uniform vec2 size;
float rim() {
  vec2 s = gl_FragCoord.xy / size;
  return smoothstep(0., .2, s.x) * smoothstep(1., .8, s.x) * smoothstep(0., .22, s.y) * smoothstep(1., .86, s.y);
}`;

const VERTEX = `#version 300 es
layout(location = 0) in vec3 p; layout(location = 1) in vec3 normal; layout(location = 2) in vec3 kind;
uniform mat4 view; uniform vec2 hinge; uniform float swing;
out vec3 world, local, n, k;
void main() {
  float c = cos(swing), s = sin(swing);
  vec2 a = p.yz - hinge;
  world = vec3(p.x, hinge.x + a.x * c + a.y * s, hinge.y - a.x * s + a.y * c);
  n = vec3(normal.x, normal.y * c + normal.z * s, normal.z * c - normal.y * s);
  local = p; k = kind;
  gl_Position = view * vec4(world, 1);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec3 world, local, n, k;
uniform vec3 eye, lantern, back; uniform vec4 marks[8]; uniform float lit[8], fire;
out vec4 color;
${NOISE}
const vec3 SOUL = vec3(.4, .68, 1.);
// How much lantern light gets past the box, from six points on the lantern so the edge is soft.
float clear(vec3 from) {
  float open = 0.;
  for (int i = 0; i < 6; i++) {
    float a = float(i) * 1.047;
    vec3 way = lantern + vec3(cos(a), sin(a * 2.) * .5, sin(a)) * .5 - from;
    vec3 near = (vec3(-1.9, 0, -1.1) - from) / way, far = (vec3(1.9, 2.3, 1.1) - from) / way;
    vec3 lo = min(near, far), hi = max(near, far);
    float enter = max(max(lo.x, lo.y), lo.z), leave = min(min(hi.x, hi.y), hi.z);
    open += (enter < leave && leave > 0. && enter < 1.) ? 0. : 1.;
  }
  return open / 6.;
}
void main() {
  float mat = floor(k.x + .5);
  bool mud = mat > 5.5, wood = mat == 4., part = !mud && !wood;
  vec3 look = normalize(eye - world), up = normalize(n), base;
  float shine = .15, rough = 22.;
  if (mud) {
    vec2 at = world.xz * .9;
    float h = fbm(at * 1.6), e = .03;
    up = normalize(vec3(h - fbm((at + vec2(e, 0)) * 1.6), .075, h - fbm((at + vec2(0, e)) * 1.6)));
    float wet = smoothstep(.47, .36, fbm(world.xz * .55 + 3.));
    base = mix(vec3(.105, .07, .045), vec3(.03, .022, .017), wet);
    up = normalize(mix(up, vec3(0, 1, 0), wet * .85));
    shine = mix(.12, .9, wet); rough = mix(14., 90., wet);
  } else if (wood) {
    base = vec3(.13, .085, .055) * (.55 + .7 * k.z) * (.6 + .7 * fbm(vec2(world.y * 1.2, (world.x + world.z) * 9.)));
  } else {
    float grain = fbm(local.xy * 5. + local.z * 4.), pit = noise(local.xy * 34. + local.zx * 29.);
    base = vec3(.088, .086, .085) * (.72 + .3 * k.z) * (.62 + .62 * grain) * (.82 + .24 * pit);
    base = mix(base, vec3(.12, .075, .045), smoothstep(.55, .78, grain) * .5 + smoothstep(.5, .0, world.y) * .55);
    base = mix(base, vec3(.24, .23, .22), k.y * .4);
    shine = .34 + k.y * .4; rough = 30.;
    if (mat == 3.) { base *= .12; shine = .04; }
  }
  vec3 way = lantern - world; float reach = length(way); way /= reach;
  float shadow = part ? 1. : clear(world + up * .02);
  float lamp = 26. / (4. + reach * reach) * shadow;
  float facing = max(dot(up, way), 0.);
  vec3 light = vec3(1., .72, .46) * lamp * facing * 1.75 + vec3(.2, .24, .34) * (.34 + .3 * up.y);
  float spark = pow(max(dot(up, normalize(way + look)), 0.), rough) * shine * lamp * 2.4;
  if (!part) {
    vec2 gap = max(abs(world.xz) - vec2(1.72, .98), 0.);
    light *= mix(1., smoothstep(0., .75, length(gap)), wood ? .2 : .75);
  }
  vec3 glow = vec3(0);
  float line = 0., groove = 0.;
  for (int i = 0; i < 8; i++) {
    vec3 at = marks[i].xyz; float r = marks[i].w;
    vec3 from = at * vec3(1.2, 1., 1.35) - world; float far = dot(from, from);
    glow += SOUL * lit[i] * 1.5 * (.35 + .65 * max(dot(up, from / sqrt(far + .01)), 0.)) / (.5 + far * 1.5);
    if (part && mat < .5) {
      float d = length(local - at);
      float edge = min(min(abs(d - r), abs(d - r * .74)), min(abs(d - r * .34), abs(length(local - at - vec3(0, -.42, 0)) - r * .22)));
      float wide = max(fwidth(d) * .9, .012);
      line += lit[i] * (smoothstep(wide * 1.9, wide * .5, edge) * 2.1 + exp(-edge * 15.) * .28);
      groove = max(groove, smoothstep(wide * 2., wide * .4, edge));
    }
  }
  vec3 above = vec3(0, 2.5, -.2) - world;
  glow += SOUL * fire * 5. * (.3 + .7 * max(dot(up, normalize(above)), 0.)) / (1. + dot(above, above));
  base *= 1. - groove * .45;
  vec3 c = base * (light + glow * 3.) + vec3(1., .78, .55) * spark + vec3(.1, .52, 1.) * line * 1.25 + (mud ? SOUL * glow * .035 * shine : vec3(0));
  if (mat == 2.) { // the fire's bed: brightest in the middle, dark at the walls
    float core = exp(-dot(local.xz * local.xz, vec2(.55, 1.7))) * (.55 + .9 * fbm(local.xz * 3.5));
    c = mix(vec3(.01), SOUL * (.03 + 1.5 * core * core) + core * core * core * .7, fire);
  }
  c = pow(1. - exp(-c * 1.5), vec3(1. / 2.2));
  color = vec4(mix(back, c, rim() * smoothstep(6.6, 3., length(world.xz))), 1);
}`;

const FIRE_VERTEX = `#version 300 es
layout(location = 0) in vec3 p;
uniform mat4 view; uniform vec3 right, base;
out vec2 at;
void main() { at = p.xy; gl_Position = view * vec4(base + right * p.x * 1.6 + vec3(0, p.y * 2.9, 0), 1); }`;

const FIRE_FRAGMENT = `#version 300 es
precision highp float;
in vec2 at; uniform float fire, time; out vec4 color;
${NOISE}
void main() {
  float flow = fbm(vec2(at.x * 2.6, at.y * 2.3 - time * 1.5)), curl = fbm(vec2(at.x * 6. + flow * 2., at.y * 5. - time * 2.6));
  float body = (1. - at.y) * 1.4 - abs(at.x) * (.95 + at.y * 1.2) + (flow - .5) * 1.7 + (curl - .5) * .7;
  float f = smoothstep(.12, 1., body) * smoothstep(0., .07, at.y) * smoothstep(1., .6, at.y) * fire * rim();
  color = vec4(mix(vec3(.2, .4, 1.), vec3(.9, .96, 1.), smoothstep(.2, .9, f)) * f * .8, f * .45);
}`;

const unit = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const clamp = (v) => Math.min(1, Math.max(0, v));
const shortest = (turn) => Math.atan2(Math.sin(turn), Math.cos(turn));

// Returns null when there's no WebGL2, so the page can leave the stage out.
export function createSoulBox(canvas, { index, onPick }) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const scene = program(gl, VERTEX, FRAGMENT);
  const flame = program(gl, FIRE_VERTEX, FIRE_FRAGMENT);
  const uniforms = (made) => {
    const found = {};
    for (let i = 0; i < gl.getProgramParameter(made, gl.ACTIVE_UNIFORMS); i += 1) {
      const { name } = gl.getActiveUniform(made, i);
      found[name.replace('[0]', '')] = gl.getUniformLocation(made, name);
    }
    return found;
  };
  const u = uniforms(scene);
  const f = uniforms(flame);
  const model = build();
  const buffer = (data, sizes) => {
    const array = gl.createVertexArray();
    const store = gl.createBuffer();
    gl.bindVertexArray(array);
    gl.bindBuffer(gl.ARRAY_BUFFER, store);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const stride = sizes.reduce((sum, size) => sum + size, 0) * 4;
    let offset = 0;
    sizes.forEach((size, at) => { gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, size, gl.FLOAT, false, stride, offset); offset += size * 4; });
    return { array, store };
  };
  const mesh = buffer(model.data, [3, 3, 3]);
  const sheet = buffer(new Float32Array([-1, 0, 0, 1, 0, 0, -1, 1, 0, 1, 1, 0]), [3]);
  const last = MARKS.length - 1;
  const back = [29, 22, 18].map((v) => v / 255); // the page's --sb-mud

  const now = { yaw: VIEW[index], open: index === last ? 1 : 0, lit: MARKS.map((_, i) => (i === index ? 1 : 0)) };
  let goal = index;
  let move = null;
  let drag = null;
  let frame = 0;

  const draw = (time) => {
    const { width, height } = canvas;
    if (!width || !height || gl.isContextLost()) return;
    const aspect = width / height;
    const away = Math.max(8.6, 12.2 / aspect);
    const eye = [Math.sin(now.yaw) * away, 2.1 + away * 0.2, Math.cos(now.yaw) * away];
    const z = unit([eye[0], eye[1] - (1.05 + now.open * 0.85), eye[2]]);
    const x = unit(cross([0, 1, 0], z));
    const y = cross(z, x);
    const tall = 1 / Math.tan(0.28 + now.open * 0.085); // step back to fit the open lid
    const [near, far] = [1, 40];
    const [a, b] = [(far + near) / (near - far), (2 * far * near) / (near - far)];
    const row = (v, k) => v.map((n) => n * k);
    const [rx, ry] = [row(x, tall / aspect), row(y, tall)];
    const [tx, ty, tz] = [-dot(rx, eye), -dot(ry, eye), -dot(z, eye)];
    const view = new Float32Array([rx[0], ry[0], z[0] * a, -z[0], rx[1], ry[1], z[1] * a, -z[1], rx[2], ry[2], z[2] * a, -z[2], tx, ty, tz * a + b, -tz]);
    // The lantern is in your hand: up and to the right of wherever you stand.
    const lantern = [0, 1, 2].map((k) => eye[k] * 0.42 + x[k] * 3.1 + (k === 1 ? 2.5 : 0));

    gl.viewport(0, 0, width, height);
    gl.clearColor(...back, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.depthMask(true);
    gl.useProgram(scene);
    gl.uniformMatrix4fv(u.view, false, view);
    gl.uniform3fv(u.eye, eye);
    gl.uniform3fv(u.lantern, lantern);
    gl.uniform3fv(u.back, back);
    gl.uniform4fv(u.marks, MARKS.flat());
    gl.uniform1fv(u.lit, now.lit);
    gl.uniform2f(u.size, width, height);
    gl.uniform1f(u.fire, now.open);
    gl.uniform2f(u.hinge, SEAM, BACK);
    gl.bindVertexArray(mesh.array);
    gl.uniform1f(u.swing, 0);
    gl.drawArrays(gl.TRIANGLES, 0, model.fixed);
    gl.uniform1f(u.swing, now.open * 1.5);
    gl.drawArrays(gl.TRIANGLES, model.fixed, model.total - model.fixed);

    if (now.open > 0.01) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);
      gl.useProgram(flame);
      gl.uniformMatrix4fv(f.view, false, view);
      gl.uniform3fv(f.right, x);
      gl.uniform1f(f.fire, now.open);
      gl.uniform2f(f.size, width, height);
      gl.bindVertexArray(sheet.array);
      // Three sheets of fire, back to front, so it fills the box.
      const toward = unit([eye[0], 0, eye[2]]);
      [-0.5, 0, 0.45].forEach((step, i) => {
        gl.uniform3f(f.base, toward[0] * step, SEAM - 0.1, toward[2] * step);
        gl.uniform1f(f.time, ((time / 1000) % 60) + i * 17);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      });
      gl.depthMask(true);
    }
  };

  const tick = (time) => {
    frame = 0;
    if (move) {
      move.start ??= time;
      const t = clamp((time - move.start) / move.length);
      // Walk first; the lid opens as you arrive, and closes before you leave.
      const opening = move.open > move.from.open;
      now.yaw = move.from.yaw + move.turn * ease(opening ? clamp(t / 0.55) : t);
      const lid = ease(opening ? clamp((t - 0.45) / 0.55) : clamp(t / 0.6));
      now.open = move.from.open + (move.open - move.from.open) * lid;
      const swap = ease(clamp(t / 0.6));
      now.lit = move.from.lit.map((value, i) => value + ((i === goal ? 1 : 0) - value) * swap);
      if (t >= 1) move = null;
    }
    draw(time);
    if (move) frame = requestAnimationFrame(tick);
  };
  const wake = () => { frame ||= requestAnimationFrame(tick); };

  const show = (to) => {
    goal = to;
    const open = to === last ? 1 : 0;
    const turn = shortest(VIEW[to] - now.yaw);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    move = { from: { ...now }, turn, open, start: null, length: calm ? 1 : open > now.open ? 1900 : 900 };
    wake();
  };

  // Drag sideways to walk around. Up and down still scrolls the page (touch-action: pan-y).
  const down = (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { x: event.clientX, yaw: now.yaw };
    move = null;
    canvas.setPointerCapture(event.pointerId);
  };
  const slide = (event) => {
    if (!drag) return;
    now.yaw = drag.yaw - (event.clientX - drag.x) * 0.006;
    wake();
  };
  const drop = (event) => {
    if (!drag) return;
    const turned = event.type === 'pointerup' ? now.yaw - drag.yaw : 0;
    drag = null;
    const distance = VIEW.map((angle) => Math.abs(shortest(angle - now.yaw)));
    const nearest = Math.abs(turned) < 0.2 ? goal : distance.indexOf(Math.min(...distance));
    if (nearest === goal) show(goal);
    else onPick(nearest);
  };
  const listeners = [['pointerdown', down], ['pointermove', slide], ['pointerup', drop], ['pointercancel', drop]];
  listeners.forEach(([type, run]) => canvas.addEventListener(type, run));

  const sizes = new ResizeObserver(() => {
    const scale = Math.min(window.devicePixelRatio || 1, 1.75);
    const [width, height] = [Math.round(canvas.clientWidth * scale), Math.round(canvas.clientHeight * scale)];
    if (canvas.width === width && canvas.height === height) return;
    canvas.width = width;
    canvas.height = height;
    draw(performance.now());
  });
  sizes.observe(canvas);

  return {
    show: (to) => { if (to !== goal) show(to); },
    destroy() {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      listeners.forEach(([type, run]) => canvas.removeEventListener(type, run));
      [mesh, sheet].forEach(({ array, store }) => { gl.deleteVertexArray(array); gl.deleteBuffer(store); });
      gl.deleteProgram(scene);
      gl.deleteProgram(flame);
    },
  };
}
