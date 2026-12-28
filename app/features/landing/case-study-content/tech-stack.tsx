import { TechLogoImage, type TechStackItem } from '@/shared/site/case-study';
import { TECH_LOGOS } from '@/shared/site/logos';

export const BLIV_TECH_STACK: readonly TechStackItem[] = [
  {
    category: 'Framework',
    glow: 'var(--color-brand-rails)',
    icon: <TechLogoImage asset={TECH_LOGOS.rails} name="Ruby on Rails" />,
    name: 'Ruby on Rails',
  },
  {
    category: 'Frontend',
    glow: 'var(--color-brand-react)',
    icon: <TechLogoImage asset={TECH_LOGOS.react} name="React" />,
    light: true,
    name: 'React',
  },
  {
    category: 'Database',
    glow: 'var(--color-brand-postgresql)',
    icon: <TechLogoImage asset={TECH_LOGOS.postgresql} name="PostgreSQL" />,
    name: 'PostgreSQL',
  },
  {
    category: 'Cloud',
    glow: 'var(--color-brand-aws)',
    icon: <TechLogoImage asset={TECH_LOGOS.aws} name="AWS" />,
    light: true,
    name: 'AWS',
  },
];
