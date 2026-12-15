import type { SiteAsset } from '@/shared/site/logos/types';

export type TechLogoImageProps = {
  /** An entry of `TECH_LOGOS`. */
  asset: SiteAsset;
  name: string;
};

/** A technology logo from `TECH_LOGOS`, contained in the square icon slot of a tech tile, so every logo gets the same box. */
export function TechLogoImage({ asset, name }: TechLogoImageProps) {
  return (
    <img
      alt={`${name} logo`}
      className="size-full object-contain"
      height={asset.height}
      loading="lazy"
      src={asset.src}
      width={asset.width}
    />
  );
}
