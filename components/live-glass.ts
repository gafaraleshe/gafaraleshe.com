/*
 * Deepglass, live: light drifting behind seven panes of ribbed glass. It
 * draws the same glass as the wallpapers, so it can sit on top of their
 * pictures and fade in. GSAP moves the values; this only paints them.
 */

/** Each shade's darkest and brightest colour, as the wallpapers use them. */
const COLOURS: Record<string, [number[], number[]]> = {
  Teal: [
    [0, 4, 6],
    [6, 128, 136],
  ],
  Navy: [
    [1, 7, 32],
    [66, 88, 146],
  ],
  Violet: [
    [6, 2, 16],
    [118, 72, 196],
  ],
  Crimson: [
    [10, 1, 3],
    [196, 30, 48],
  ],
  Amber: [
    [12, 4, 1],
    [222, 132, 30],
  ],
  Emerald: [
    [1, 7, 4],
    [22, 138, 84],
  ],
  Graphite: [
    [4, 5, 7],
    [146, 152, 162],
  ],
};

export type GlassState = {
  /** The right edge of each pane, 0 to 1 across. */
  edges: number[];
  /** Extra light in each pane. */
  lit: number[];
  /** The light that follows the pointer: position (0 to 1) and strength. */
  x: number;
  y: number;
  glow: number;
  /** How far the light spreads down the glass, 0 to 1. */
  spread: number;
};

const VERTEX = `attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }`;

const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float time, glow, spread;
uniform vec2 pointer;
uniform float edges[7], lit[7];
uniform vec3 dark[7], bright[7];

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

// The light behind the glass. y runs down from 0 to 1; x is in the same unit.
float light(vec2 p) {
  float aspect = size.x / size.y;
  float cloud = noise(p * vec2(1.5, 2.1) + vec2(time * .16, -time * .24))
              + .5 * noise(p * vec2(3.1, 3.7) - vec2(time * .22, time * .15));
  float fall = smoothstep(.26, 1.02, p.y + .10 * sin(p.x * 2.3 + time * .35));
  float beam = p.x / aspect * .5 + p.y - .55 - .55 * sin(time * .23);
  float v = .66 - .74 * fall * (1. - .6 * spread) + .95 * (cloud - .75) + .24 * exp(-beam * beam * 16.);
  vec2 d = (p - vec2(pointer.x * aspect, pointer.y)) * vec2(1., .8);
  return v + glow * .70 * exp(-dot(d, d) * 9.);
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  float rib = max(size.x, size.y * 1.547) / 44.;
  float start = (size.x - rib * 44.) * .5;
  float r = (px.x - start) / rib;
  float w = fract(r) * 2. - 1., a = abs(w);

  // Each rib is a lens: its edges look sideways and further down the scene.
  float x = (start + (floor(r) + .5) * rib - w * .5 * rib - w * .03 * size.y) / size.y;
  float y = px.y / size.y + (hash(vec2(floor(r), 7.)) - .5) * .02;
  float reach = .115 * pow(a, 2.2);
  float v = (light(vec2(x, y + reach * .7)) + light(vec2(x, y + reach))
           + light(vec2(x, y + reach * 1.3))) / 3.;

  float across = px.x / size.x;
  int pane = 6;
  for (int i = 6; i >= 0; i--) if (across < edges[i]) pane = i;
  vec3 low, high;
  for (int i = 0; i < 7; i++) if (i == pane) {
    low = dark[i]; high = bright[i]; v += lit[i] * (.25 + .75 * clamp(v, 0., 1.));
  }

  v = clamp(v, 0., 1.15);
  float lift = pow(max(cos(w * 1.5708), 0.), .55);
  v *= 1. - (.30 + .34 * (1. - min(v, 1.))) * (1. - lift);
  v += .05 * v * exp(-pow((w + .35) / .22, 2.));
  vec3 c = mix(low, high, pow(max(v, 0.), .86));
  gl_FragColor = vec4(c + (hash(px + fract(time)) - .5) / 128., 1.);
}`;

/** Returns null where the browser can't draw it; the pictures stay then. */
export function createGlass(canvas: HTMLCanvasElement, shades: string[]) {
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    powerPreference: "low-power",
    // Without a graphics chip it would stutter; the pictures look better.
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return null;

  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // One triangle that covers the canvas.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW
  );
  const corner = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = {
    size: at("size"),
    time: at("time"),
    glow: at("glow"),
    spread: at("spread"),
    pointer: at("pointer"),
    edges: at("edges"),
    lit: at("lit"),
  };
  const colours = (end: 0 | 1) =>
    shades.flatMap(shade => COLOURS[shade][end].map(c => c / 255));
  gl.uniform3fv(at("dark"), colours(0));
  gl.uniform3fv(at("bright"), colours(1));

  return {
    resize() {
      // The glass is soft, so phones needn't draw every pixel.
      const scale = Math.min(window.devicePixelRatio, 1.5);
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    draw(time: number, state: GlassState) {
      gl.uniform2f(uniforms.size, canvas.width, canvas.height);
      gl.uniform1f(uniforms.time, time);
      gl.uniform1f(uniforms.glow, state.glow);
      gl.uniform1f(uniforms.spread, state.spread);
      gl.uniform2f(uniforms.pointer, state.x, state.y);
      gl.uniform1fv(uniforms.edges, state.edges);
      gl.uniform1fv(uniforms.lit, state.lit);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
