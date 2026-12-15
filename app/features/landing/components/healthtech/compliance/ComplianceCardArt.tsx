import type { ComplianceCardId } from '../../../healthtech-compliance-content';

const IMAGES = '/images/healthtech';

interface Piece {
  /** Centre of the piece in the 422 x 436 design card, and its width, all in design px. */
  cx: number;
  cy: number;
  file: string;
  height: number;
  width: number;
}

const CARD = { height: 436, width: 422 } as const;

/** Floating user rows of the access-control card, placed by their centre in the design card. */
const RBAC_PIECES: readonly Piece[] = [
  { cx: 211, cy: 110, file: 'compliance-rbac-1', height: 63, width: 265 },
  { cx: 211, cy: 133, file: 'compliance-rbac-2', height: 79, width: 336 },
  { cx: 60, cy: 59, file: 'compliance-rbac-3', height: 57, width: 137 },
  { cx: 360, cy: 37, file: 'compliance-rbac-4', height: 64, width: 143 },
  { cx: 211, cy: 214, file: 'compliance-rbac-5', height: 173, width: 374 },
];

interface PieceImageProps {
  piece: Piece;
}

function PieceImage({ piece }: PieceImageProps) {
  return (
    <img
      alt=""
      aria-hidden
      className="absolute max-w-none -translate-1/2"
      decoding="async"
      height={piece.height * 2}
      loading="lazy"
      src={`${IMAGES}/${piece.file}.webp`}
      style={{
        left: `${(piece.cx / CARD.width) * 100}%`,
        top: `${(piece.cy / CARD.height) * 100}%`,
        width: `${(piece.width / CARD.width) * 100}%`,
      }}
      width={piece.width * 2}
    />
  );
}

function FillImage({ file, height, width }: { file: string; height: number; width: number }) {
  return (
    <img
      alt=""
      aria-hidden
      className="absolute inset-0 size-full object-cover"
      decoding="async"
      height={height}
      loading="lazy"
      src={`${IMAGES}/${file}.webp`}
      width={width}
    />
  );
}

export function ComplianceCardArt({ id }: { id: ComplianceCardId }) {
  switch (id) {
    case 'phi':
      return <FillImage file="compliance-phone" height={1788} width={794} />;
    case 'audit':
      return <FillImage file="compliance-audit" height={872} width={844} />;
    case 'rbac':
      return (
        <>
          {RBAC_PIECES.map((piece) => (
            <PieceImage key={piece.file} piece={piece} />
          ))}
        </>
      );
    case 'baa':
      return (
        <PieceImage piece={{ cx: 211, cy: 169, file: 'compliance-baa', height: 288, width: 376 }} />
      );
    case 'routing':
      return (
        <>
          <img
            alt=""
            aria-hidden
            className="absolute top-0 right-0 w-4/5 max-w-none"
            decoding="async"
            height={561}
            loading="lazy"
            src={`${IMAGES}/compliance-people-glow.webp`}
            width={674}
          />
          <img
            alt=""
            aria-hidden
            className="absolute bottom-0 left-[8%] w-[88%] max-w-none"
            decoding="async"
            height={754}
            loading="lazy"
            src={`${IMAGES}/compliance-people.webp`}
            width={754}
          />
        </>
      );
  }
}
