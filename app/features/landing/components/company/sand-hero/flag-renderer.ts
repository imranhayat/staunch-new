export type FlagRenderer = {
  draw: (seconds: number) => void;
  dispose: () => void;
};

type FlagOptions = {
  /** Alpha mask of the mark printed on the cloth. */
  logoSrc: string;
  maxPixelRatio: number;
  /** Called once the logo has loaded and the cloth was repainted. */
  onReady: () => void;
};

type Rgb = readonly [number, number, number];

// The artwork's own colours, as channel values.
const CLOTH_TOP: Rgb = [130, 71, 255];
const CLOTH_BOTTOM: Rgb = [91, 31, 224];
const POLE_LIGHT: Rgb = [87, 56, 158];
const POLE_MID: Rgb = [33, 15, 71];
const POLE_DARK: Rgb = [10, 3, 28];
const FINIAL: Rgb = [237, 230, 255];
const BASE_RING: Rgb = [185, 166, 245];
const SAND_BRIGHT: Rgb = [115, 55, 242];
const SAND_DEEP: Rgb = [61, 18, 168];
const SHADOW: Rgb = [36, 8, 94];
const MOUND: Rgb = [41, 10, 115];
const SHEEN: Rgb = [214, 190, 255];
const FOLD: Rgb = [12, 0, 60];

const colour = ([r, g, b]: Rgb, alpha = 1) => `rgba(${r}, ${g}, ${b}, ${alpha})`;

const WIDTH = 440;
const HEIGHT = 320;
const POLE_X = 50;
const GROUND_Y = 224;
const POLE_TOP = GROUND_Y - 196;
const CLOTH_LENGTH = 146;
const CLOTH_HEIGHT = 93;

/** One point on the waving cloth: its top edge and how light or dark the fold is. */
function wave(u: number, t: number) {
  const p1 = 6.283185 * (u * 1.35 - 1.375 * t);
  const p2 = 6.283185 * (u * 2.7 - 2.375 * t + 0.3);
  return {
    shade: u * (0.3 * Math.cos(p1) + 0.12 * Math.cos(p2)),
    y: POLE_TOP + 6 + u * (10 * Math.sin(p1) + 3 * Math.sin(p2)) + 14 * u * u,
  };
}

function paintCloth(texture: HTMLCanvasElement, logo: HTMLImageElement | null) {
  const context = texture.getContext('2d');
  if (!context) return;
  const gradient = context.createLinearGradient(0, 0, 0, texture.height);
  gradient.addColorStop(0, colour(CLOTH_TOP));
  gradient.addColorStop(1, colour(CLOTH_BOTTOM));
  context.fillStyle = gradient;
  context.fillRect(0, 0, texture.width, texture.height);
  if (!logo) return;

  const markHeight = texture.height * 0.66;
  const markWidth = (markHeight * logo.width) / logo.height;
  const mark = document.createElement('canvas');
  mark.width = Math.round(markWidth);
  mark.height = Math.round(markHeight);
  const markContext = mark.getContext('2d');
  if (!markContext) return;
  markContext.drawImage(logo, 0, 0, mark.width, mark.height);
  markContext.globalCompositeOperation = 'source-in';
  markContext.fillStyle = 'white';
  markContext.fillRect(0, 0, mark.width, mark.height);
  context.drawImage(
    mark,
    (texture.width - markWidth) / 2,
    (texture.height - markHeight) / 2,
    markWidth,
    markHeight,
  );
}

/** The waving flag, its pole and the shadow it throws on the sand, drawn on a 2D canvas. */
export function createFlagRenderer(
  canvas: HTMLCanvasElement,
  { logoSrc, maxPixelRatio, onReady }: FlagOptions,
): FlagRenderer | null {
  const g = canvas.getContext('2d');
  if (!g) return null;

  const texture = document.createElement('canvas');
  texture.width = CLOTH_LENGTH * 4;
  texture.height = CLOTH_HEIGHT * 4;
  paintCloth(texture, null);

  const logo = new Image();
  logo.onload = () => {
    paintCloth(texture, logo);
    onReady();
  };
  logo.src = logoSrc;

  const draw = (t: number) => {
    const d = Math.min(window.devicePixelRatio || 1, maxPixelRatio);
    if (canvas.width !== WIDTH * d) {
      canvas.width = WIDTH * d;
      canvas.height = HEIGHT * d;
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, canvas.width, canvas.height);
    const length = CLOTH_LENGTH * (1 - 0.03 * (1 + Math.sin(6.283185 * t)));

    // The shadow: the same silhouette laid flat onto the ground, down and to the right.
    const skewX = 0.66;
    const skewY = 0.27;
    g.setTransform(d, 0, -skewX * d, -skewY * d, skewX * GROUND_Y * d, (1 + skewY) * GROUND_Y * d);
    g.filter = `blur(${1.6 * d}px)`;
    g.fillStyle = colour(SHADOW, 0.48);
    g.beginPath();
    g.rect(POLE_X - 7, POLE_TOP, 14, GROUND_Y - POLE_TOP);
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      g[i ? 'lineTo' : 'moveTo'](POLE_X + 3 + u * length, wave(u, t).y);
    }
    for (let i = 40; i >= 0; i--) {
      const u = i / 40;
      g.lineTo(POLE_X + 3 + u * length, wave(u, t).y + CLOTH_HEIGHT);
    }
    g.closePath();
    g.fill();
    g.filter = 'none';

    g.setTransform(d, 0, 0, d, 0, 0);
    for (const [rx, ry, dx, alpha] of [
      [52, 10, 26, 0.16],
      [30, 7, 14, 0.3],
      [13, 4.5, 3, 0.55],
    ] as const) {
      g.fillStyle = colour(MOUND, alpha);
      g.beginPath();
      g.ellipse(POLE_X + dx, GROUND_Y + 2, rx, ry, 0.04, 0, 6.2832);
      g.fill();
    }
    const pole = g.createLinearGradient(POLE_X - 2, 0, POLE_X + 3, 0);
    pole.addColorStop(0, colour(POLE_LIGHT));
    pole.addColorStop(0.4, colour(POLE_MID));
    pole.addColorStop(1, colour(POLE_DARK));
    g.fillStyle = pole;
    g.fillRect(POLE_X - 2, POLE_TOP, 4, GROUND_Y - POLE_TOP + 2);
    g.fillStyle = colour(FINIAL);
    g.beginPath();
    g.arc(POLE_X, POLE_TOP - 2, 3.6, 0, 6.2832);
    g.fill();
    g.fillStyle = colour(BASE_RING);
    g.beginPath();
    g.ellipse(POLE_X, GROUND_Y + 2, 14, 4.5, 0, 3.14159, 6.28318);
    g.fill();

    let seed = 3;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    for (let i = 0; i < 150; i++) {
      const dx = (random() + random() + random() - 1.5) * 14;
      g.fillStyle = colour(random() < 0.6 ? SAND_BRIGHT : SAND_DEEP);
      g.fillRect(
        POLE_X + dx,
        GROUND_Y + 2 - random() * 4 * Math.max(0, 1 - Math.abs(dx) / 18),
        1.2,
        1.2,
      );
    }

    // The cloth, one device-pixel column at a time.
    g.setTransform(1, 0, 0, 1, 0, 0);
    const startX = Math.round((POLE_X + 2) * d);
    const columns = Math.round(length * d);
    for (let i = 0; i < columns; i++) {
      const u = i / columns;
      const point = wave(u, t);
      const top = point.y * d;
      const height = CLOTH_HEIGHT * d;
      g.drawImage(
        texture,
        u * (texture.width - 2),
        0,
        1.5,
        texture.height,
        startX + i,
        top,
        1.25,
        height,
      );
      g.fillStyle =
        point.shade > 0
          ? colour(SHEEN, Number((point.shade * 0.75).toFixed(3)))
          : colour(FOLD, Number((-point.shade * 0.9).toFixed(3)));
      g.fillRect(startX + i, top, 1, height);
    }
  };

  return {
    dispose() {
      logo.onload = null;
    },
    draw,
  };
}

export const FLAG_CANVAS = { height: HEIGHT, width: WIDTH } as const;
