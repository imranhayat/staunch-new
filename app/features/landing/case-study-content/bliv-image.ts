import { caseImage } from './images';

export const blivImage = (
  name: string,
  w: number,
  h: number,
  alt: string,
  position?: string,
  viewBox?: string,
) => caseImage(`bliv/${name}`, w, h, alt, position, viewBox);
