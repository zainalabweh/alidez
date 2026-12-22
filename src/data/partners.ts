import type { ImageMetadata } from 'astro';
import type { Lang } from '@/i18n/utils';
import { IS_PREVIEW } from '@/config';
import angusLogo from '@/assets/partners/angus.png';
import cnogLogo from '@/assets/partners/cnog.webp';
import narcLogo from '@/assets/partners/narc.png';
import proinovaLogo from '@/assets/partners/proinova.png';

export type PartnerTier = 'pilot' | 'national' | 'global';

export interface Partner {
  id: string;
  tier: PartnerTier;
  label: Record<Lang, string>;
  /** Initials or a short name, shown in the logo's place while there's no logo to show */
  short: Record<Lang, string>;
  /** The logo file, from src/assets/partners */
  logo?: ImageMetadata;
  /** true once Zain has the partner's OK to show the logo; until then only previews show it */
  logoApproved?: boolean;
  url?: string;
}

export const partners: Partner[] = [
  // --- Pilot ---
  {
    id: 'proinova',
    tier: 'pilot',
    label: { es: 'Grupo Proinova', en: 'Grupo Proinova' },
    short: { es: 'Proinova', en: 'Proinova' },
    logo: proinovaLogo,
  },
  {
    id: 'sedrae',
    tier: 'pilot',
    label: {
      es: 'Secretaría de Desarrollo Rural y Agroempresarial',
      en: 'Ministry of Rural Development and Agribusiness',
    },
    short: { es: 'SEDRAE', en: 'SEDRAE' },
  },

  // --- National ---
  { id: 'inifap', tier: 'national', label: { es: 'INIFAP', en: 'INIFAP' }, short: { es: 'INIFAP', en: 'INIFAP' } },
  {
    id: 'angus',
    tier: 'national',
    label: { es: 'Asociación Angus Mexicana', en: 'Mexico Angus Beef Association' },
    short: { es: 'Angus', en: 'Angus' },
    logo: angusLogo,
  },
  {
    id: 'cnog',
    tier: 'national',
    label: {
      es: 'Confederación Nacional de Organizaciones Ganaderas',
      en: 'National Confederation of Livestock Organizations',
    },
    short: { es: 'CNOG', en: 'CNOG' },
    logo: cnogLogo,
  },
  {
    id: 'nopal-network',
    tier: 'national',
    label: { es: 'Red nacional de productores de nopal', en: 'National nopal producer network' },
    short: { es: 'Red de nopal', en: 'Nopal network' },
  },

  // --- Global ---
  { id: 'cactusnet', tier: 'global', label: { es: 'FAO CactusNet', en: 'FAO CactusNet' }, short: { es: 'CactusNet', en: 'CactusNet' } },
  {
    id: 'cactismundi',
    tier: 'global',
    label: { es: 'CactisMundi (Portugal)', en: 'CactisMundi (Portugal)' },
    short: { es: 'CactisMundi', en: 'CactisMundi' },
  },
  {
    id: 'konya',
    tier: 'global',
    label: { es: 'Instituto Konya (Türkiye)', en: 'Konya Institute (Türkiye)' },
    short: { es: 'Konya', en: 'Konya' },
  },
  {
    id: 'narc',
    tier: 'global',
    label: { es: 'NARC (Jordania)', en: 'NARC (Jordan)' },
    short: { es: 'NARC', en: 'NARC' },
    logo: narcLogo,
  },
];

export function partnersByTier(tier: PartnerTier) {
  return partners.filter((p) => p.tier === tier);
}

/** The logo to show, if any: previews show every logo, alidez.com only the approved ones */
export function shownLogo(p: Partner) {
  return p.logoApproved || IS_PREVIEW ? p.logo : undefined;
}

/** Whether any partner's logo shows. If none does, the tiles are just names. */
export const anyLogoShown = partners.some(shownLogo);
