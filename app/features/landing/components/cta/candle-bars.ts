/** Spacing between bars, in CSS px. */
const STEP = 9;
/** One full loop: the light sweeps for `SWEEP` ms, then the card rests. */
export const LOOP_MS = 9500;
export const SWEEP_MS = 6500;

/** The skyline as shares of the card's width and height: tall on the left, a dip in the middle, climbing to the top right. */
const SKY: readonly (readonly [number, number])[] = [
  [0, 0.4],
  [0.05, 0.45],
  [0.15, 0.46],
  [0.2, 0.44],
  [0.24, 0.5],
  [0.28, 0.62],
  [0.32, 0.68],
  [0.42, 0.66],
  [0.5, 0.74],
  [0.62, 0.79],
  [0.68, 0.72],
  [0.75, 0.67],
  [0.78, 0.62],
  [0.81, 0.49],
  [0.87, 0.48],
  [0.91, 0.38],
  [0.94, 0.46],
  [0.97, 0.24],
  [1, 0.12],
];

/** Extra bars: [left, right, top, length], all as shares of the card. */
const CLUSTERS: readonly (readonly [number, number, number, number])[] = [
  [0, 0.024, 0.08, 0.12],
  [0.163, 0.19, 0.31, 0.07],
  [0.915, 0.945, 0.31, 0.06],
  [0.955, 0.985, 0.02, 0.18],
];

export interface Candle {
  end: number;
  len: number;
  mid: number;
  t: number;
  top: number;
  wick: number;
  x: number;
}

/** A repeatable pseudo-random number in [0, 1) so the picture is the same on every load. */
function rnd(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function skyAt(t: number) {
  for (let i = 1; i < SKY.length; i += 1) {
    const [x1, y1] = SKY[i];
    if (t <= x1) {
      const [x0, y0] = SKY[i - 1];
      return y0 + ((y1 - y0) * (t - x0)) / (x1 - x0);
    }
  }
  return SKY[SKY.length - 1][1];
}

/** One bar: a thin wick behind a round-capped body. The stroke colour is the context's `strokeStyle`. */
function bar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y0: number,
  y1: number,
  alpha: number,
  wick: number,
) {
  ctx.globalAlpha = alpha;
  ctx.lineCap = 'round';
  if (wick) {
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y0 - wick);
    ctx.lineTo(x, y1 + wick * 0.7);
    ctx.stroke();
  }
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, y0 + 2);
  ctx.lineTo(x, Math.max(y0 + 3, y1 - 2));
  ctx.stroke();
}

/** Draws the resting skyline onto `ctx` (already scaled to CSS px) and returns the main bars for the moving light. */
export function paintBars(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const trend: Candle[] = [];
  const n = Math.ceil(width / STEP);

  for (let i = 0; i < n; i += 1) {
    const t = i / (n - 1 || 1);
    const x = i * STEP + 4;
    const g = Math.floor((i + 2) / 6);
    const q = Math.floor(i / 4);
    const top = (skyAt(t) + (rnd(g + 7) - 0.5) * 0.06 + (rnd(i + 19) - 0.5) * 0.015) * height;
    const len = (0.16 + rnd(q + 3) * 0.1 + rnd(i + 5) * 0.03) * height;
    const wick = (0.02 + rnd(i + 41) * 0.05) * height;
    const mid = top + len * 0.62;
    const end = top + len + (0.05 + rnd(q + 61) * 0.13) * height;
    const floor =
      (0.7 + rnd(Math.floor((i + 1) / 5) + 83) * 0.18 + (rnd(i + 29) - 0.5) * 0.03) * height;

    bar(ctx, x, top, top + len, 0.17, wick);
    if (rnd(i + 97) > 0.12)
      bar(ctx, x, mid, Math.min(end, height), 0.16, rnd(i + 11) * 0.03 * height);
    bar(
      ctx,
      x,
      Math.max(floor, top + len * 0.4),
      height + 4,
      0.26,
      (0.02 + rnd(i + 53) * 0.07) * height,
    );
    trend.push({ end: Math.min(end, height), len, mid, t, top, wick, x });
  }

  CLUSTERS.forEach(([left, right, top, length], j) => {
    for (let x = left * width + 4; x <= right * width + 4; x += STEP) {
      const y = (top + (rnd(x + j) - 0.5) * 0.04) * height;
      bar(ctx, x, y, y + length * height * (0.7 + rnd(x * 3) * 0.5), 0.16, 0.04 * height);
    }
  });
  ctx.globalAlpha = 1;

  return trend;
}

/** Lights the bars the soft light is passing at time `at` (ms into the loop); it is quieter behind the heading. */
export function paintLight(
  ctx: CanvasRenderingContext2D,
  trend: readonly Candle[],
  width: number,
  at: number,
) {
  if (at >= SWEEP_MS) return;

  const head = -0.15 + (1.3 * at) / SWEEP_MS;
  const quietUntil = width > 700 ? 0.55 : 0.75;

  for (const b of trend) {
    const d = (b.t - head) / 0.085;
    let k = Math.exp(-d * d);
    if (k < 0.03) continue;
    if (b.t < quietUntil) k *= 0.45;
    bar(ctx, b.x, b.top, b.top + b.len, 0.72 * k, b.wick);
    bar(ctx, b.x, b.mid, b.end, 0.34 * k, 0);
  }
  ctx.globalAlpha = 1;
}
