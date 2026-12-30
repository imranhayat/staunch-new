// Content of the "new pages" canvas: the sections designers can reuse, and the guide that explains how.
// Used by build-new-pages.mjs for the Sections library board, the Guide board and README.md.

export const PAGES = [
  ['WebApp', 'Web app development'],
  ['MobileApp', 'Mobile app development'],
  ['CustomSoftware', 'Custom software development'],
];

// [name, what it is, options]. `render: false` is listed in the library but not drawn.
export const SECTION_GROUPS = [
  [
    'Home',
    [
      ['LogoWall', 'Reel of client logos.'],
      ['WhyStaunchSection', 'Why Staunch: proof points in cards.'],
      ['FeaturedGrid', 'Featured in: press and partner tiles.'],
    ],
  ],
  [
    'Shared by several pages',
    [
      ['TestimonialsSection', 'Client video testimonials.'],
      [
        'CtaBanner',
        'Closing call-to-action banner with the "Let’s talk" button. One banner, the same on every page.',
      ],
      ['TeamCarousel', 'Carousel of team and event photos.'],
      [
        'FaqSection',
        'FAQ accordion. Option: category="ai", "healthtech" or "proptech" picks the questions.',
      ],
      ['OutcomeStatsSection', 'Heading and outcome figures (the AI services wording).'],
    ],
  ],
  [
    'AI services',
    [
      ['AiOpportunitiesSection', 'Opportunity cards with counters.'],
      ['AiCapabilitiesSection', 'What we build with AI.'],
      ['AiIndustrySection', 'Industries served.'],
    ],
  ],
  [
    'Healthtech',
    [
      [
        'HealthtechCapabilitiesSection',
        'Capabilities stage with a phone and ribbons. Pins while you scroll.',
      ],
      ['HealthtechShowcaseSection', 'Product showcase with tabs.'],
      ['ComplianceSection', 'Compliance cards and badges. Pins while you scroll.'],
    ],
  ],
  [
    'Edtech',
    [
      ['EdtechSolutionsSection', 'Solutions grid.'],
      ['EdtechServeSection', 'Who we serve.'],
    ],
  ],
  [
    'Proptech',
    [
      ['ProptechCasesSection', 'Proptech case studies.'],
      ['ProptechSolutionsSection', 'Solutions grid.'],
    ],
  ],
  [
    'About us',
    [
      ['CompanyIntro', 'Intro statement.'],
      ['ValuesSection', 'Company values.'],
      ['StorySection', 'Our story: chapters.'],
      ['EngagementSection', 'Engagement models diagram.'],
    ],
  ],
];

export const snippet = (name, attrs = '') =>
  `<x-import component-from-global-scope="Staunch.Sections.${name}"${attrs}></x-import>`;

const EXAMPLE = `<main id="main">
  ${snippet('WhyStaunchSection')}
  ${snippet('LogoWall')}
  <div style="padding: 100px 24px"> ...your own section, drawn with tokens... </div>
  ${snippet('FaqSection', ' category="healthtech"')}
  ${snippet('CtaBanner')}
</main>`;

// The guide: [heading, [blocks]]. A block is a string (paragraph), { list: [...] } or { code: '...' }.
export const GUIDE = [
  [
    'What this canvas is for',
    [
      'You draw three new pages here from scratch: Web app development, Mobile app development and Custom software development. Each page has a 1440, a 768 and a 320 board. You can build a page from the sections the existing Staunch pages already use, and add your own where the design needs something new.',
    ],
  ],
  [
    '1. Find the section you want',
    [
      {
        list: [
          'Open the board "Sections library" (to the right of the page boards). Every section is drawn there, one under the other, each under a purple bar that shows its name and the line to copy.',
          'The same list, with a one-line description, is in README.md, and in the table at the end of this guide.',
          'Scroll the library: some sections animate or pin while you scroll, as they do on the site.',
        ],
      },
    ],
  ],
  [
    '2. Add it to a page',
    [
      'Ask Claude in the canvas chat, and name the board, the section and the place. For example:',
      {
        list: [
          '"On Web app 1440, add LogoWall under the navbar, then WhyStaunchSection, then FaqSection."',
          '"On Mobile app 320, put TestimonialsSection before CtaBanner."',
          '"Remove the placeholder on Custom software 1440 and add ProptechCasesSection."',
        ],
      },
      "Or edit the board yourself. A section is one line inside the page's main area. The sections run top to bottom in the order of the lines:",
      { code: EXAMPLE },
      {
        list: [
          'Put sections inside <main id="main">. Leave the navbar and footer lines as they are.',
          'A starter board has one placeholder block in main (the page title). Delete it when you add the first section.',
          "There are no hero sections in the library: draw each page's hero yourself (step 7) as the first block under the navbar, and leave room for the fixed navbar (about 100px at the top).",
        ],
      },
    ],
  ],
  [
    '3. Repeat on the other two widths',
    [
      'Add the same lines to the 768 and 320 boards of the same page. The sections adapt to the width by themselves, so the lines are identical. Then check each board by scrolling it top to bottom.',
    ],
  ],
  [
    '4. Options',
    [
      'A few sections take an option as an attribute on the line. FaqSection takes category="ai", "healthtech" or "proptech" to choose its questions. Ask Claude for the options of any other section before relying on one.',
    ],
  ],
  [
    '5. Rules for sections',
    [
      {
        list: [
          'Do not put a section inside a box that has overflow, a fixed height or a transform: sections that pin while you scroll (HealthtechCapabilitiesSection, HealthtechShowcaseSection, ComplianceSection) stop working there.',
          'Do not add margin or padding around a section to fix spacing. The sections keep the site spacing (40px, 64px or 100px between sections, by width). Stack them one after another.',
          'The text and pictures of a section come from the page it was built for and cannot be retyped on the board. For other wording, see "When a section is almost right".',
          'Videos are not in this canvas (file limit), so a section that has a background video shows its still picture.',
          'Links to the existing pages do nothing here, because those pages are not in this canvas.',
        ],
      },
    ],
  ],
  [
    '6. When a section is almost right',
    [
      {
        list: [
          'Different wording or pictures: write it in CHANGELOG.md as a change request ("WhyStaunchSection on Web app: heading X, figures Y") and use the section as it is for now. The developer applies it in the app.',
          'Different layout: draw your own section instead (next step), copying the look of the section you started from.',
          'A small look change to one component (a button, a card): add a rule to ds/staunch/overrides.css, as the design system README describes.',
        ],
      },
    ],
  ],
  [
    '7. Draw your own section next to the existing ones',
    [
      'Put your own markup between two section lines. Use tokens only: var(--color-primary), var(--color-white), the neutral colours, var(--radius-*), var(--spacing-*), var(--text-*). Never a raw hex value, a default Tailwind colour or a one-off shadow. Use the Staunch components for buttons, cards and tags (Staunch.Button, Staunch.Card and so on). Keep the content column at 1240px, with the page gutter of 16px (phone), 64px (tablet) and 100px (desktop). Type: Inter for text, Inter Tight for headings and buttons, DM Mono only for numbers.',
    ],
  ],
  [
    '8. Log every change',
    [
      'Add one entry to CHANGELOG.md (DC-0001, DC-0002 and so on) in the same save as the change: the board, the section names you used, and anything you drew or asked for by hand. The developer builds the page in the app from the boards and this log. Never edit or delete an earlier entry.',
    ],
  ],
];
