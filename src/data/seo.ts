/**
 * Site-wide SEO facts: brand, company and share-image details used by the
 * <head> (components/head/Seo.astro), robots.txt and llms.txt. Per-page titles
 * and descriptions live on each page's <BaseLayout> tag.
 */
import { contactHref, team } from './site';

/** The only host search engines may index. Every other deploy (staging/preview builds) is noindex. */
const PRODUCTION_HOSTNAME = 'cozm.in';

export const isProductionSite = (site: URL | undefined): boolean => site?.hostname === PRODUCTION_HOSTNAME;

export const seo = {
  siteName: 'COZM',
  alternateName: 'Cozm',
  legalName: 'COZM Entertainment Private Limited',
  email: (contactHref ?? 'mailto:palash@cozm.in').replace(/^mailto:/, ''),
  defaultTitle: 'Cozm — Original media for India’s top 10%',
  defaultDescription:
    'Cozm is a media studio in India that builds original podcasts, documentaries and video essays with brands, for India’s top 10%.',
  contactTitle: 'Contact Cozm — Start a content IP conversation',
  contactDescription:
    'Contact COZM and founder Palash Kulkarni via email, WhatsApp, LinkedIn or X to build original podcasts, documentaries and video essays.',
  locale: 'en_IN',
  lang: 'en-IN',
  /** Butter, the page background. */
  themeColor: '#fefdde',
  ogImage: '/og.jpg',
  ogImageAlt: 'COZM — Original media for India’s top 10%',
  /** Square logo for JSON-LD (Google wants ≥112×112). */
  logo: '/icon-512.png',
  address: { addressLocality: 'Indore', addressRegion: 'Madhya Pradesh', addressCountry: 'IN' },
  knowsAbout: [
    'Podcast production',
    'Documentary production',
    'Video essays',
    'Brand and content strategy',
    'In-house media team building',
    'Branded content IP',
  ],
  founder: {
    name: team.name,
    jobTitle: 'Founder',
    description:
      'Writer, producer, creator and founder of COZM. IIT Bombay alumnus with experience at Bain & Company, Disney+ Hotstar and Rainshine Entertainment.',
    alumniOf: 'Indian Institute of Technology Bombay',
    /** Public identity profiles only (excludes chat links like WhatsApp). */
    sameAs: [team.social.x, team.social.linkedin, team.social.substack],
  },
  /** COZM's own profiles (Instagram, LinkedIn page, YouTube…). None are known yet. */
  sameAs: [] as string[],
};
