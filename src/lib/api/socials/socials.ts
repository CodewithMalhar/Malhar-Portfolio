import type { ButtonColorVariants } from '$lib/components/colors';
import { FULL_NAME, USERNAME } from '$lib/config';

export const githubLink = 'https://github.com/CodewithMalhar';
// Paste your LinkedIn profile URL here and the LinkedIn buttons appear automatically.
export const linkedInLink: string = '';

export interface Social {
  social: string;
  name: string;
  link: string;
  colorVariant: keyof ButtonColorVariants;
  icon: string;
}

export const socials: Social[] = [
  {
    social: 'Github',
    name: `@${USERNAME}`,
    link: githubLink,
    colorVariant: 'github',
    icon: 'simple-icons:github'
  },
  ...(linkedInLink
    ? [
        {
          social: 'LinkedIn',
          name: FULL_NAME,
          link: linkedInLink,
          colorVariant: 'linkedIn' as const,
          icon: 'simple-icons:linkedin'
        }
      ]
    : [])
];
