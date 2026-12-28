import type {
  CaseChip,
  CaseImage,
  CaseStat,
  CaseVideo,
  ChallengePanel,
  ChallengeRow,
  IntegrationGroup,
  RelatedCase,
  SolutionStep,
} from '@/shared/site/case-study';

export type CaseStudySlug =
  'backops' | 'bliv' | 'homebldr' | 'instashowing' | 'karpa' | 'saferhealth';

type HeroBase = {
  blurb: string;
  chips: readonly CaseChip[];
  image: CaseImage;
  subtitle: string;
  title: string;
};

export type CaseStudyHero =
  | (HeroBase & {
      blurbClassName: string;
      /** The client logo at the top left on wide screens. */
      brandLogo?: CaseImage;
      /** Classes for the hero frame, e.g. its aspect ratio on wide screens. */
      className?: string;
      /** A decorative picture stretched over the whole frame, under the wash. */
      overlayImage?: CaseImage;
      /** A frosted layer under the wash, e.g. a masked backdrop blur on one edge. */
      blurClassName?: string;
      /** Extra classes for the hero picture, e.g. another `sm:object-*` position. The banner already stacks it under the copy on phones. */
      imageClassName?: string;
      /** Classes for the row of tag chips and for each chip. */
      kind: 'banner';
      overlayClassName?: string;
      textClassName?: string;
      subtitleClassName: string;
      /** The frosted pill under the copy; some pages have none. */
      summary?: {
        /** Width class of the pill on wide screens. */
        className?: string;
        logo: CaseImage;
        logoClassName?: string;
        mark: string;
        markClassName: string;
        /** Type size of the one-line summary when the default is too large. */
        textClassName?: string;
        after: string;
        before: string;
      };
      titleClassName: string;
      /** A looping video under the hero, or (when there is none) a still that rises in. */
      feature?: CaseImage;
      /** Aspect classes of the frame under the hero; 3 by 2 when left out. */
      featureFrameClassName?: string;
      video?: CaseVideo;
      /** Extra classes for the video, e.g. `object-contain` with a fade mask. */
      videoClassName?: string;
    })
  | (HeroBase & { feature: CaseImage; kind: 'card' });

export type CaseStudyContent = {
  accentClassName: string;
  challenge:
    | {
        frame: 'landscape' | 'portrait';
        /** Space under the heading, as a margin class. */
        headingClassName?: string;
        intro: string;
        kind: 'rows';
        /** CSS colour of each row's opening words; defaults to the light violet. */
        leadColor?: string;
        rows: readonly ChallengeRow[];
      }
    | { intro: string; kind: 'panels'; panels: readonly ChallengePanel[] };
  hero: CaseStudyHero;
  integrations?: {
    /** Accent of the timeline cards; lime unless the case study has its own colour. */
    accent?: 'blue' | 'lime';
    counts: readonly { label: string; value: string }[];
    groups: readonly IntegrationGroup[];
    intro: string;
    /** Brand tag above the heading; leave out for none. */
    pill?: string;
    title: string;
  };
  markClassName: string;
  overview: {
    headline: string;
    label: string;
    paragraphs: readonly string[];
    softFrom: number;
  };
  related: readonly RelatedCase[];
  screens: {
    durationSeconds: number;
    fit: 'contain' | 'cover';
    images: readonly CaseImage[];
    itemWidth?: number;
    /** Show the Pause / Play button; on by default. Leave it off only for a strip that already stops on hover. */
    pausable?: boolean;
    radiusClassName: string;
  };
  slug: CaseStudySlug;
  solution: {
    /** Extra classes for the solution section, e.g. `pb-0` to sit flush against the next one. */
    className?: string;
    intro: string;
    mediaAspect?: number;
    mediaShare: number;
    scrollPerStep: number;
    stageClassName?: string;
    headingClassName?: string;
    paragraphClassName?: string;
    titleClassName?: string;
    steps: readonly SolutionStep[];
  };
  stats: {
    /** Show the whole picture in its rounded frame instead of cropping it to the stats column's height. */
    fullFrame?: boolean;
    image: CaseImage;
    imageHeight?: number;
    items: readonly CaseStat[];
    variant: 'list' | 'tiles';
  };
  techStack: boolean;
};
