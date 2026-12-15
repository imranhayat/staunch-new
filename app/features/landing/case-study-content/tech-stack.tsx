import { TechLogoImage, type TechStackItem } from '@/shared/site/case-study';
import { TECH_LOGOS } from '@/shared/site/logos';

export const BLIV_TECH_STACK: readonly TechStackItem[] = [
  {
    category: 'Framework',
    glow: 'var(--color-danger-250)',
    icon: <TechLogoImage asset={TECH_LOGOS.rails} name="Ruby on Rails" />,
    name: 'Ruby on Rails',
  },
  {
    category: 'Frontend',
    glow: 'var(--color-info-450)',
    icon: <TechLogoImage asset={TECH_LOGOS.react} name="React" />,
    name: 'React',
  },
  {
    category: 'Database',
    glow: 'var(--color-info-750)',
    icon: <TechLogoImage asset={TECH_LOGOS.postgresql} name="PostgreSQL" />,
    name: 'PostgreSQL',
  },
  {
    category: 'Cloud',
    glow: 'var(--color-warning-400)',
    icon: <TechLogoImage asset={TECH_LOGOS.aws} name="AWS" />,
    name: 'AWS',
  },
];
