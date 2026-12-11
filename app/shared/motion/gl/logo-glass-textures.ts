import { buildLogoHeightmap } from './logo-glass-heightmap';

/** Uploads an image-like source as a clamped, linearly filtered RGBA texture. */
function createTexture(gl: WebGL2RenderingContext, source: TexImageSource): WebGLTexture | null {
  const texture = gl.createTexture();
  if (!texture) return null;
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  return texture;
}

/** createImageBitmap is flaky on some iOS versions: fall back to decoding through an Image. */
async function decodeMask(blob: Blob): Promise<ImageBitmap> {
  try {
    return await createImageBitmap(blob);
  } catch {
    const url = URL.createObjectURL(blob);
    try {
      const image = await new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error('Logo mask image failed to decode'));
        img.src = url;
      });
      return await createImageBitmap(image);
    } finally {
      URL.revokeObjectURL(url);
    }
  }
}

export type LogoGlassTextures = {
  image: WebGLTexture;
  heightmap: WebGLTexture;
};

/**
 * Fetches the mask, builds its heightmap and uploads both textures. Returns null if `isStale`
 * turns true while loading (the caller was disposed); nothing is leaked in that case.
 */
export async function loadLogoGlassTextures(
  gl: WebGL2RenderingContext,
  src: string,
  signal: AbortSignal,
  isStale: () => boolean,
): Promise<LogoGlassTextures | null> {
  const response = await fetch(src, { signal });
  if (!response.ok) throw new Error(`Failed to load logo mask: ${src}`);
  const bitmap = await decodeMask(await response.blob());
  if (isStale()) {
    bitmap.close();
    return null;
  }

  const heightmapSource = buildLogoHeightmap(bitmap);
  if (!heightmapSource) {
    bitmap.close();
    throw new Error('Failed to build logo heightmap');
  }

  const image = createTexture(gl, bitmap);
  const heightmap = createTexture(gl, heightmapSource);
  bitmap.close();
  if (!image || !heightmap || isStale()) {
    if (image) gl.deleteTexture(image);
    if (heightmap) gl.deleteTexture(heightmap);
    if (isStale()) return null;
    throw new Error('Failed to create logo textures');
  }
  return { image, heightmap };
}
