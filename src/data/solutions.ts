import { prefix, type Lang } from '@/i18n/utils';

// The four solution lines, in the order the site shows them. The nav menu, the
// footer and the 404 page all read this list. Names and one-liners live in the
// i18n files as lines.<id>.t and lines.<id>.d.
export interface Solution {
  id: 'animal' | 'fish' | 'snacks' | 'land';
  /** URL segment: /solutions/<slug> */
  slug: string;
  /** Icon.astro name */
  icon: string;
  /** false hides the line everywhere until its page is built and its content confirmed */
  ready: boolean;
}

export const solutions: Solution[] = [
  { id: 'animal', slug: 'animal-feed', icon: 'paw', ready: true },
  { id: 'fish', slug: 'fish-feed', icon: 'fish', ready: false },
  { id: 'snacks', slug: 'cactus-snacks', icon: 'utensils', ready: false },
  { id: 'land', slug: 'land-restoration', icon: 'mountain', ready: true },
];

export const readySolutions = solutions.filter((s) => s.ready);

export function solutionHref(s: Solution, lang: Lang): string {
  return `${prefix(lang)}/solutions/${s.slug}`;
}

/** Land Restoration's four services, linked from the Solutions menu. key is the name, d the description. */
export const landServices = [
  { key: 'lines.land.s1', d: 'land.services.1.d', icon: 'wind' },
  { key: 'lines.land.s2', d: 'land.services.2.d', icon: 'flame' },
  { key: 'lines.land.s3', d: 'land.services.3.d', icon: 'cloud' },
  { key: 'lines.land.s4', d: 'land.services.4.d', icon: 'sprout' },
];

/** Land Restoration's key benefits: four of the Impact page's cards */
export const landBenefits = [
  { key: 'impact.item3', icon: 'thermometer' },
  { key: 'impact.item4', icon: 'mountain' },
  { key: 'impact.item6', icon: 'bird' },
  { key: 'impact.item1', icon: 'droplet' },
];
