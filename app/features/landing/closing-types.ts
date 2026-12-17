export type TestimonialTone = 'cream' | 'lilac' | 'teal';

export interface QuoteTestimonial {
  avatar: string;
  kind: 'quote';
  name: string;
  quote: readonly string[];
  role: string;
  tone: TestimonialTone;
}

export interface VideoTestimonial {
  kind: 'video';
  name: string;
  poster: string;
  role: string;
  /** Video file shown in the lightbox (under `public/videos`). The poster alone shows until it is set. */
  video?: string;
}

export type Testimonial = QuoteTestimonial | VideoTestimonial;

/** Portion of the source photo that shows, as fractions of its width and height (Figma image transform). */
export interface TeamPhotoCrop {
  h: number;
  w: number;
  x: number;
  y: number;
}

export interface TeamPhoto {
  alt: string;
  /** Source crop; the photo covers its box when omitted. */
  crop?: TeamPhotoCrop;
  /** Layer height in px at desktop; fills the slot when omitted. */
  height?: number;
  src: string;
}

export interface TeamSlot {
  photos: readonly TeamPhoto[];
  /** Slot width in px at desktop. */
  width: number;
}

export interface FaqEntry {
  answer: string;
  question: string;
  value: string;
}

export interface FaqCategory {
  copy: {
    description?: string;
    /** Small violet label above the title. */
    eyebrow?: string;
    /** Line under the questions, with a mail link. */
    footnote?: { email: string; label: string };
    titleAccent?: string;
    titleLead: string;
  };
  id: string;
  items: readonly FaqEntry[];
  /** Open the first question on load. */
  openFirst: boolean;
  /** DOM id of the section, used for anchors and heading ids. */
  sectionId: string;
}
