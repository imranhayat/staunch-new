/** Heightmap generation for the logo glass: turns the logo's alpha into a depth field. */

/** Heightfield relaxation (Gauss-Seidel step) on the interior mask. */
function relaxHeightField(
  neighbors: Int32Array,
  field: Float32Array,
  a: number,
  b: number,
  c: number,
): void {
  for (let i = 0; i < neighbors.length; i += 5) {
    const center = neighbors[i] ?? 0;
    const up = neighbors[i + 1] ?? -1;
    const down = neighbors[i + 2] ?? -1;
    const left = neighbors[i + 3] ?? -1;
    const right = neighbors[i + 4] ?? -1;
    const u = up >= 0 ? (field[up] ?? 0) : 0;
    const d = down >= 0 ? (field[down] ?? 0) : 0;
    const l = left >= 0 ? (field[left] ?? 0) : 0;
    const r = right >= 0 ? (field[right] ?? 0) : 0;
    field[center] = a * (field[center] ?? 0) + b * (c + u + d + l + r);
  }
}

/** Marks mask pixels whose 8 neighbours are all inside the mask. */
function findInterior(mask: Uint8Array, w: number, h: number): Uint8Array {
  const interior = new Uint8Array(w * h);
  for (let i = 0; i < mask.length; i++) {
    if (mask[i] === 0) continue;
    const x = i % w;
    const y = Math.floor(i / w);
    if (x === 0 || x === w - 1 || y === 0 || y === h - 1) continue;
    let edge = false;
    for (let dy = -1; dy <= 1 && !edge; dy++) {
      for (let dx = -1; dx <= 1 && !edge; dx++) {
        if (dx === 0 && dy === 0) continue;
        if (mask[(y + dy) * w + (x + dx)] === 0) edge = true;
      }
    }
    if (!edge) interior[i] = 1;
  }
  return interior;
}

/** Solves the depth field with red/black relaxation. Returns the field and its maximum. */
function solveDepth(interior: Uint8Array, w: number, h: number) {
  const field = new Float32Array(w * h);
  const even: number[] = [];
  const odd: number[] = [];
  for (let i = 0; i < interior.length; i++) {
    if (interior[i] === 0) continue;
    const x = i % w;
    const y = Math.floor(i / w);
    const entry = [
      i,
      y > 0 ? i - w : -1,
      y < h - 1 ? i + w : -1,
      x > 0 ? i - 1 : -1,
      x < w - 1 ? i + 1 : -1,
    ];
    ((x + y) % 2 === 0 ? even : odd).push(...entry);
  }
  const evenArr = new Int32Array(even);
  const oddArr = new Int32Array(odd);
  const a = 1 - 1.95;
  const b = 1.95 / 4;
  for (let iter = 0; iter < 50; iter++) {
    relaxHeightField(evenArr, field, a, b, 0.01);
    relaxHeightField(oddArr, field, a, b, 0.01);
  }
  let maxDepth = 0;
  for (const value of field) if (value > maxDepth) maxDepth = value;
  return { field, maxDepth };
}

/**
 * Builds the heightmap texture source from the logo alpha:
 * R = normalised interior depth, G = 1 - alpha (soft edge), B = hard mask, A = 255.
 * Returns a canvas at the source's native size, or null if a 2D context is unavailable.
 */
export function buildLogoHeightmap(source: ImageBitmap): HTMLCanvasElement | null {
  const { width, height } = source;
  if (!width || !height) return null;

  const maxSide = 1024;
  let scale = maxSide / Math.min(width, height);
  const area = width * scale * (height * scale);
  if (area > maxSide * maxSide) scale *= Math.sqrt((maxSide * maxSide) / area);

  const w = Math.max(1, Math.round(width * scale));
  const h = Math.max(1, Math.round(height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(source, 0, 0, w, h);
  const pixels = ctx.getImageData(0, 0, w, h).data;

  const count = w * h;
  const mask = new Uint8Array(count);
  for (let i = 0; i < count; i++) mask[i] = (pixels[i * 4 + 3] ?? 0) > 0 ? 1 : 0;

  const { field, maxDepth } = solveDepth(findInterior(mask, w, h), w, h);

  const hmCanvas = document.createElement('canvas');
  hmCanvas.width = w;
  hmCanvas.height = h;
  const hmCtx = hmCanvas.getContext('2d');
  if (!hmCtx) return null;
  const imageData = hmCtx.createImageData(w, h);
  for (let i = 0; i < count; i++) {
    const depth = maxDepth > 0 ? (field[i] ?? 0) / maxDepth : 0;
    imageData.data[i * 4] = Math.round(depth * 255);
    imageData.data[i * 4 + 1] = 255 - (pixels[i * 4 + 3] ?? 0);
    imageData.data[i * 4 + 2] = mask[i] ? 255 : 0;
    imageData.data[i * 4 + 3] = 255;
  }
  hmCtx.putImageData(imageData, 0, 0);

  const out = document.createElement('canvas');
  out.width = width;
  out.height = height;
  const outCtx = out.getContext('2d');
  if (!outCtx) return null;
  outCtx.imageSmoothingEnabled = true;
  outCtx.drawImage(hmCanvas, 0, 0, width, height);
  return out;
}
