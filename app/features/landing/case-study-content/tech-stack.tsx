import { TechLogoImage, type TechStackItem } from '@/shared/site/case-study';
import { TECH_LOGOS } from '@/shared/site/logos';

export const BLIV_TECH_STACK: readonly TechStackItem[] = [
  {
    category: 'Framework',
    glow: 'var(--color-site-cs-tile-rails)',
    icon: <TechLogoImage asset={TECH_LOGOS.rails} name="Ruby on Rails" />,
    name: 'Ruby on Rails',
  },
  {
    category: 'Frontend',
    glow: 'var(--color-site-cs-tile-react)',
    icon: <TechLogoImage asset={TECH_LOGOS.react} name="React" />,
    name: 'React',
  },
  {
    category: 'Database',
    glow: 'var(--color-site-cs-tile-postgres)',
    icon: <TechLogoImage asset={TECH_LOGOS.postgresql} name="PostgreSQL" />,
    name: 'PostgreSQL',
  },
  {
    category: 'Cloud',
    glow: 'var(--color-site-cs-tile-aws)',
    icon: <TechLogoImage asset={TECH_LOGOS.aws} name="AWS" />,
    name: 'AWS',
  },
];
