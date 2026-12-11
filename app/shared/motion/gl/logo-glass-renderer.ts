import { createFrameLoop, type FrameLoop } from './gl-frame-loop';
import {
  createProgram,
  getUniformLocations,
  setFloatUniform,
  type UniformLocations,
} from './gl-program';
import { LOGO_GLASS_FRAGMENT_SHADER, LOGO_GLASS_VERTEX_SHADER } from './logo-glass-shaders';
import { loadLogoGlassTextures, type LogoGlassTextures } from './logo-glass-textures';
import type { LogoGlassUniforms } from './logo-glass-uniforms';

export type LogoGlassRendererOptions = {
  /** Sized wrapper to measure. Absolute canvases often report 0x0 on mobile first paint. */
  container?: HTMLElement | null;
  uniforms: LogoGlassUniforms;
  /** Upper bound for devicePixelRatio. */
  maxPixelRatio: number;
};

const FIXED_UNIFORMS = [
  'u_time',
  'u_resolution',
  'u_deltaTime',
  'u_pixelRatio',
  'u_mousePosition',
  'u_mousePointerDown',
  'u_mouseHover',
  'u_image',
  'u_image_heightmap',
] as const;

/** x, y, u, v: fullscreen quad as two triangles. */
const QUAD = new Float32Array([
  -1, -1, 0, 0, 1, -1, 1, 0, -1, 1, 0, 1, -1, 1, 0, 1, 1, -1, 1, 0, 1, 1, 1, 1,
]);

/** WebGL2 renderer for the liquid-glass logo. Owns every GL object it creates. */
export class LogoGlassRenderer {
  private readonly canvas: HTMLCanvasElement;
  private readonly container: HTMLElement;
  private readonly gl: WebGL2RenderingContext;
  private readonly loop: FrameLoop;
  private readonly resizeObserver: ResizeObserver;
  private readonly abort = new AbortController();
  private readonly maxPixelRatio: number;
  private program: WebGLProgram | null = null;
  private vao: WebGLVertexArrayObject | null = null;
  private buffer: WebGLBuffer | null = null;
  private textures: LogoGlassTextures | null = null;
  private locations: UniformLocations = {};
  private uniforms: LogoGlassUniforms;
  private startTime = performance.now();
  private lastFrameTime = this.startTime;
  private pixelRatio = 1;
  private disposed = false;

  constructor(canvas: HTMLCanvasElement, options: LogoGlassRendererOptions) {
    const gl = canvas.getContext('webgl2', {
      alpha: true,
      // The shader writes premultiplied RGB, matching the CSS composite.
      premultipliedAlpha: true,
      antialias: true,
      powerPreference: 'default',
      // Helps iOS keep frames updating while a sticky parent moves.
      preserveDrawingBuffer: true,
    });
    if (!gl) throw new Error('WebGL2 is not supported');

    this.canvas = canvas;
    this.container = options.container ?? canvas;
    this.gl = gl;
    this.uniforms = options.uniforms;
    this.maxPixelRatio = options.maxPixelRatio;
    this.loop = createFrameLoop(this.onFrame);
    this.resizeObserver = new ResizeObserver(() => this.resize());

    try {
      this.program = createProgram(gl, LOGO_GLASS_VERTEX_SHADER, LOGO_GLASS_FRAGMENT_SHADER);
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

    this.resizeObserver.observe(this.container);
    this.resize();
  }

  private createGeometry(program: WebGLProgram): void {
    const gl = this.gl;
    this.vao = gl.createVertexArray();
    this.buffer = gl.createBuffer();
    gl.bindVertexArray(this.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, QUAD, gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'a_position');
    const texCoord = gl.getAttribLocation(program, 'a_texCoord');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 16, 0);
    gl.enableVertexAttribArray(texCoord);
    gl.vertexAttribPointer(texCoord, 2, gl.FLOAT, false, 16, 8);
    gl.bindVertexArray(null);
  }

  private uploadUniforms(): void {
    if (!this.program) return;
    const gl = this.gl;
    gl.useProgram(this.program);
    for (const [key, value] of Object.entries(this.uniforms)) {
      setFloatUniform(gl, this.locations[key], value);
    }
    gl.uniform4f(this.locations.u_mousePosition ?? null, -999, -999, 0, 0);
    gl.uniform1f(this.locations.u_mousePointerDown ?? null, 0);
    gl.uniform1f(this.locations.u_mouseHover ?? null, 0);
  }

  /** Replaces the tuning values. Takes effect on the next frame. */
  setUniforms(uniforms: LogoGlassUniforms): void {
    this.uniforms = uniforms;
    this.uploadUniforms();
  }

  /** Fetches the mask, builds the textures and starts rendering. Rejects on failure. */
  async loadLogo(src: string): Promise<void> {
    await this.waitForLayoutSize();
    if (this.disposed) return;

    const textures = await loadLogoGlassTextures(
      this.gl,
      src,
      this.abort.signal,
      () => this.disposed,
    );
    if (!textures) return;
    this.textures = textures;

    const gl = this.gl;
    gl.useProgram(this.program);
    gl.uniform1i(this.locations.u_image ?? null, 0);
    gl.uniform1i(this.locations.u_image_heightmap ?? null, 1);
    this.resize();
    this.draw(performance.now());
    this.loop.setRunning(true);
  }

  private waitForLayoutSize(): Promise<void> {
    const hasSize = () => this.container.clientWidth > 0 && this.container.clientHeight > 0;
    if (hasSize()) return Promise.resolve();

    return new Promise((resolve) => {
      let settled = false;
      const settle = () => {
        if (settled) return;
        settled = true;
        observer.disconnect();
        window.clearTimeout(timeoutId);
        resolve();
      };
      const observer = new ResizeObserver(() => {
        if (hasSize()) settle();
      });
      observer.observe(this.container);
      // Layout can lag one frame behind first paint on mobile Safari.
      requestAnimationFrame(() => {
        if (hasSize()) settle();
      });
      const timeoutId = window.setTimeout(settle, 1200);
    });
  }

  private resize(): void {
    if (this.disposed) return;
    const ratio = Math.min(window.devicePixelRatio || 1, this.maxPixelRatio);
    const cssWidth = this.container.clientWidth || this.canvas.clientWidth;
    const cssHeight = this.container.clientHeight || this.canvas.clientHeight;
    if (cssWidth <= 0 || cssHeight <= 0) return;

    const width = Math.max(1, Math.round(cssWidth * ratio));
    const height = Math.max(1, Math.round(cssHeight * ratio));
    this.pixelRatio = ratio;
    if (this.canvas.width === width && this.canvas.height === height) return;
    this.canvas.width = width;
    this.canvas.height = height;
    this.draw(performance.now());
  }

  private onFrame = (now: number): void => {
    this.draw(now);
  };

  private draw(now: number): void {
    const { gl, program, textures } = this;
    if (this.disposed || !program || !textures || gl.isContextLost()) return;

    const delta = Math.min(0.05, (now - this.lastFrameTime) / 1000);
    this.lastFrameTime = now;

    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);
    gl.bindVertexArray(this.vao);
    gl.uniform1f(this.locations.u_time ?? null, (now - this.startTime) / 1000);
    gl.uniform1f(this.locations.u_deltaTime ?? null, delta);
    gl.uniform2f(this.locations.u_resolution ?? null, this.canvas.width, this.canvas.height);
    gl.uniform1f(this.locations.u_pixelRatio ?? null, this.pixelRatio);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, textures.image);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, textures.heightmap);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    gl.bindVertexArray(null);
  }

  /** Stops (true) or resumes (false) the frame loop. The last frame stays on the canvas. */
  setPaused(paused: boolean): void {
    this.loop.setPaused(paused);
  }

  /** Frees every GL object, observer and pending fetch. Safe to call twice. */
  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.abort.abort();
    this.loop.dispose();
    this.resizeObserver.disconnect();
    const { gl } = this;
    if (this.textures) {
      gl.deleteTexture(this.textures.image);
      gl.deleteTexture(this.textures.heightmap);
    }
    if (this.program) gl.deleteProgram(this.program);
    if (this.buffer) gl.deleteBuffer(this.buffer);
    if (this.vao) gl.deleteVertexArray(this.vao);
    this.textures = null;
    this.program = null;
    this.buffer = null;
    this.vao = null;
  }
}
