import { createFrameLoop, type FrameLoop } from './gl-frame-loop';
import {
  createProgram,
  getUniformLocations,
  setFloatUniform,
  type UniformLocations,
} from './gl-program';
import {
  GRADIENT_LAVA_FRAGMENT_SHADER,
  GRADIENT_LAVA_VERTEX_SHADER,
} from './gradient-lava-shaders';

export type GradientLavaUniforms = Record<string, number | number[]>;

export type GradientLavaRendererOptions = {
  uniforms: GradientLavaUniforms;
  /** Time multiplier. 0 renders a single static frame. */
  speed: number;
  /** Starting offset on the animation clock. */
  seed: number;
  /** Upper bound for devicePixelRatio. */
  maxPixelRatio: number;
};

const FIXED_UNIFORMS = ['u_time', 'u_pixelRatio', 'u_resolution'] as const;
/** One seed step equals one frame at 120 fps. */
const SEED_STEP_MS = 1000 / 120;
const QUAD = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);

/** WebGL2 renderer for the animated gradient. Owns every GL object it creates. */
export class GradientLavaRenderer {
  private readonly canvas: HTMLCanvasElement;
  private readonly gl: WebGL2RenderingContext;
  private readonly loop: FrameLoop;
  private readonly resizeObserver: ResizeObserver;
  private readonly maxPixelRatio: number;
  private program: WebGLProgram | null = null;
  private vao: WebGLVertexArrayObject | null = null;
  private buffer: WebGLBuffer | null = null;
  private locations: UniformLocations = {};
  private uniforms: GradientLavaUniforms;
  private speed: number;
  private elapsedMs: number;
  private pixelRatio = 1;
  private disposed = false;

  constructor(canvas: HTMLCanvasElement, options: GradientLavaRendererOptions) {
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false });
    if (!gl) throw new Error('WebGL2 is not supported');

    this.canvas = canvas;
    this.gl = gl;
    this.uniforms = options.uniforms;
    this.speed = options.speed;
    this.elapsedMs = options.seed * SEED_STEP_MS;
    this.maxPixelRatio = options.maxPixelRatio;
    this.loop = createFrameLoop(this.onFrame);
    this.resizeObserver = new ResizeObserver(() => this.resize());

    try {
      this.program = createProgram(gl, GRADIENT_LAVA_VERTEX_SHADER, GRADIENT_LAVA_FRAGMENT_SHADER);
      this.createGeometry(this.program);
      this.locations = getUniformLocations(gl, this.program, [
        ...FIXED_UNIFORMS,
        ...Object.keys(this.uniforms),
      ]);
      this.uploadUniforms();
    } catch (error) {
      this.dispose();
      throw error;
    }

    this.resizeObserver.observe(canvas);
    this.resize();
    this.loop.setRunning(this.speed !== 0);
  }

  private createGeometry(program: WebGLProgram): void {
    const gl = this.gl;
    this.vao = gl.createVertexArray();
    this.buffer = gl.createBuffer();
    gl.bindVertexArray(this.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, QUAD, gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
  }

  private uploadUniforms(): void {
    if (!this.program) return;
    this.gl.useProgram(this.program);
    for (const [key, value] of Object.entries(this.uniforms)) {
      setFloatUniform(this.gl, this.locations[key], value);
    }
  }

  private resize(): void {
    if (this.disposed) return;
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, this.maxPixelRatio);
    const width = Math.max(1, Math.round(this.canvas.clientWidth * this.pixelRatio));
    const height = Math.max(1, Math.round(this.canvas.clientHeight * this.pixelRatio));
    if (this.canvas.width === width && this.canvas.height === height) return;
    this.canvas.width = width;
    this.canvas.height = height;
    this.draw();
  }

  private onFrame = (_now: number, deltaMs: number): void => {
    this.elapsedMs += deltaMs * this.speed;
    this.draw();
  };

  private draw(): void {
    const { gl, program } = this;
    if (this.disposed || !program || gl.isContextLost()) return;

    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);
    gl.uniform1f(this.locations.u_time ?? null, this.elapsedMs * 0.001);
    gl.uniform2f(this.locations.u_resolution ?? null, this.canvas.width, this.canvas.height);
    gl.uniform1f(this.locations.u_pixelRatio ?? null, this.pixelRatio);
    gl.bindVertexArray(this.vao);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    gl.bindVertexArray(null);
  }

  /** Merges new uniform values and redraws the current frame. */
  setUniforms(uniforms: GradientLavaUniforms): void {
    this.uniforms = { ...this.uniforms, ...uniforms };
    this.uploadUniforms();
    this.draw();
  }

  setSpeed(speed: number): void {
    this.speed = speed;
    this.loop.setRunning(speed !== 0);
  }

  setSeed(seed: number): void {
    this.elapsedMs = seed * SEED_STEP_MS;
    this.draw();
  }

  /** Stops (true) or resumes (false) the frame loop. The last frame stays on screen. */
  setPaused(paused: boolean): void {
    this.loop.setPaused(paused);
  }

  /** Frees every GL object and observer. Safe to call twice. */
  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.loop.dispose();
    this.resizeObserver.disconnect();
    const { gl } = this;
    if (this.program) gl.deleteProgram(this.program);
    if (this.buffer) gl.deleteBuffer(this.buffer);
    if (this.vao) gl.deleteVertexArray(this.vao);
    this.program = null;
    this.buffer = null;
    this.vao = null;
  }
}
