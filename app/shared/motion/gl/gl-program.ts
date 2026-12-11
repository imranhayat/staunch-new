/** Small WebGL2 helpers shared by the gl group: shader compile, program link, uniform upload. */

function compileShader(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('WebGL: could not create a shader');
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`WebGL: shader compile error: ${log ?? 'unknown'}`);
  }
  return shader;
}

/** Compiles and links a program. Throws (and frees partial objects) on failure. */
export function createProgram(
  gl: WebGL2RenderingContext,
  vertexSource: string,
  fragmentSource: string,
): WebGLProgram {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexSource);
  let fragment: WebGLShader;
  try {
    fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
  } catch (error) {
    gl.deleteShader(vertex);
    throw error;
  }
  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    throw new Error('WebGL: could not create a program');
  }
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.detachShader(program, vertex);
  gl.detachShader(program, fragment);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error(`WebGL: program link error: ${log ?? 'unknown'}`);
  }
  return program;
}

export type UniformLocations = Record<string, WebGLUniformLocation | null>;

/** Looks up every named uniform once. */
export function getUniformLocations(
  gl: WebGL2RenderingContext,
  program: WebGLProgram,
  names: readonly string[],
): UniformLocations {
  return Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(program, name)]));
}

/** Uploads a float or a float vector (2 to 4 components). The program must be in use. */
export function setFloatUniform(
  gl: WebGL2RenderingContext,
  location: WebGLUniformLocation | null | undefined,
  value: number | readonly number[],
): void {
  if (!location) return;
  if (typeof value === 'number') {
    gl.uniform1f(location, value);
    return;
  }
  const floats = Float32Array.from(value);
  if (floats.length === 2) gl.uniform2fv(location, floats);
  else if (floats.length === 3) gl.uniform3fv(location, floats);
  else if (floats.length === 4) gl.uniform4fv(location, floats);
}
