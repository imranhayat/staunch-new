import { createProgram, getUniformLocations, setFloatUniform } from '@/shared/motion/gl';

import {
  BACKDROP_FRAGMENT_SHADER,
  BACKDROP_VERTEX_SHADER,
  GRAIN_FRAGMENT_SHADER,
  GRAIN_VERTEX_SHADER,
} from './sand-shaders';

export type SandRenderer = {
  draw: (seconds: number) => void;
  dispose: () => void;
};

type SandOptions = {
  /** Height of the canvas in CSS pixels (the hero plus the strip the grains fall into). */
  height: number;
  /** Where the loose grains start dropping away. */
  fall: number;
  maxPixelRatio: number;
};

const RINGS = 200_000;
const FALLING = 4_600;
const GRAINS = RINGS + FALLING;
const GRAIN_FLOATS = 4;

/** Seeded generator so every visit scatters the same sand. */
function createRandom(seed: number) {
  let state = seed;
  const next = () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
  const gauss = () => Math.sqrt(-2 * Math.log(next())) * Math.cos(6.283185 * next());
  return { gauss, next };
}

function createGrainData() {
  const { gauss, next } = createRandom(11);
  const positions = new Float32Array(GRAINS * GRAIN_FLOATS);
  const looks = new Float32Array(GRAINS * GRAIN_FLOATS);

  for (let i = 0; i < GRAINS; i++) {
    const size = next() < 0.965 ? 1.2 + next() * 1.1 : 2.5 + next() * 0.9;

    if (i < RINGS) {
      const dust = next() < 0.08;
      positions.set(
        [
          dust ? next() * 12 : Math.floor(next() * 12) + gauss() * 0.13,
          next() * 6.283185,
          gauss(),
          next(),
        ],
        i * GRAIN_FLOATS,
      );
    } else {
      positions.set([next(), next(), next(), -1], i * GRAIN_FLOATS);
    }
    looks.set([gauss(), next(), size, next()], i * GRAIN_FLOATS);
  }

  return { looks, positions };
}

/** The sky, the planet and its sand as one WebGL canvas. Returns null when WebGL2 is missing. */
export function createSandRenderer(
  canvas: HTMLCanvasElement,
  { fall, height, maxPixelRatio }: SandOptions,
): SandRenderer | null {
  const gl = canvas.getContext('webgl2', { antialias: false, premultipliedAlpha: true });
  if (!gl) return null;

  const grainProgram = createProgram(gl, GRAIN_VERTEX_SHADER, GRAIN_FRAGMENT_SHADER);
  const backdropProgram = createProgram(gl, BACKDROP_VERTEX_SHADER, BACKDROP_FRAGMENT_SHADER);
  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const quadLocation = gl.getAttribLocation(backdropProgram, 'p');
  const backdropUniforms = getUniformLocations(gl, backdropProgram, ['t', 'dpr', 'W', 'H']);
  const grainUniforms = getUniformLocations(gl, grainProgram, ['t', 'dpr', 'W', 'H', 'FALL']);

  const { looks, positions } = createGrainData();
  const grains = (
    [
      ['a', positions],
      ['b', looks],
    ] as const
  ).map(([name, data]) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return { buffer, location: gl.getAttribLocation(grainProgram, name) };
  });

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  return {
    draw(seconds) {
      const width = canvas.clientWidth;
      if (width === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, maxPixelRatio);
      if (canvas.width !== Math.round(width * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < 4; i++) gl.disableVertexAttribArray(i);

      gl.useProgram(backdropProgram);
      gl.disable(gl.BLEND);
      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.enableVertexAttribArray(quadLocation);
      gl.vertexAttribPointer(quadLocation, 2, gl.FLOAT, false, 0, 0);
      setFloatUniform(gl, backdropUniforms.t, seconds);
      setFloatUniform(gl, backdropUniforms.dpr, dpr);
      setFloatUniform(gl, backdropUniforms.W, width);
      setFloatUniform(gl, backdropUniforms.H, height);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.disableVertexAttribArray(quadLocation);
      gl.useProgram(grainProgram);
      gl.enable(gl.BLEND);
      for (const { buffer, location } of grains) {
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, GRAIN_FLOATS, gl.FLOAT, false, 0, 0);
      }
      setFloatUniform(gl, grainUniforms.t, seconds);
      setFloatUniform(gl, grainUniforms.dpr, dpr);
      setFloatUniform(gl, grainUniforms.W, width);
      setFloatUniform(gl, grainUniforms.H, height);
      setFloatUniform(gl, grainUniforms.FALL, fall);
      gl.drawArrays(gl.POINTS, 0, GRAINS);
    },
    dispose() {
      gl.deleteProgram(grainProgram);
      gl.deleteProgram(backdropProgram);
      gl.deleteBuffer(quad);
      for (const { buffer } of grains) gl.deleteBuffer(buffer);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
