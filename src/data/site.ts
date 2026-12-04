import type { ImageMetadata } from 'astro';
import uncovered from '../assets/images/work-uncovered.png';
import capmint from '../assets/images/work-capmint.png';
import paisasmart from '../assets/images/work-paisasmart.png';
import masaba from '../assets/images/work-masaba.png';
import theCraft from '../assets/originals/the-craft-studio.jpg';
import servicePodcasts from '../assets/services/podcasts.jpeg';
import serviceDocumentaries from '../assets/services/documentaries.png';
import serviceVideoEssays from '../assets/services/video-essays.jpeg';
import serviceBrandStrategy from '../assets/services/brand-strategy.jpeg';
import serviceConsulting from '../assets/services/consulting.jpeg';
import { withBase } from '../lib/paths';
import type { ClientLogoKey } from './logos';

/**
 * Where every "Talk to us" / "Start a conversation" button goes (header,
 * home intro, approach intro, footer). Set to undefined to make them dummy
 * buttons that do nothing.
 */
export const contactHref: string | undefined = 'mailto:palash@cozm.in';

export const navLinks = [
  { label: 'Featured work', href: '/work' },
  { label: 'Services', href: '/#services' },
  { label: 'Approach', href: '/approach' },
  { label: 'About', href: '/about' },
  { label: 'COZM Originals', href: '/originals' },
];

/**
 * Home intro statement (Figma 428:6931): lit with a moving edge as the page
 * scrolls. The first paragraph is the page's h1.
 */
export const homeStatement = [
  'COZM is a media studio that builds content IPs for companies and creators.',
  'We have produced Podcasts, documentary series, video essays and other long-form properties for D2C brands, Fintechs, SaaS cos., family offices and legacy creators.',
  'Our teams are highly qualified creatives with backgrounds in business and technology. We understand content, and we understand business.',
];

/**
 * Hero video, also used by the Originals showcase. Always muted, so encoded without
 * audio: hero.webm (AV1: SVT-AV1 preset 2, CRF 46) and hero.mp4 (H.264 High@4.0,
 * two-pass 400 kb/s, +faststart), each with a keyframe at startAt so the #t= start
 * decodes at once. hero.jpg is the frame at startAt, shown in the player card before
 * playback and as the "now playing" artwork.
 * title / subtitle are the labels shown on the player and "now playing" cards.
 */
export const heroVideo = {
  /** H.264 MP4, plays everywhere. */
  src: withBase('/video/hero.mp4'),
  type: 'video/mp4',
  /** Every encoding, best first (AV1 is about half the MP4's size). */
  sources: [
    { src: withBase('/video/hero.webm'), type: 'video/webm; codecs="av01.0.05M.08"' },
    { src: withBase('/video/hero.mp4'), type: 'video/mp4; codecs="avc1.640028"' },
  ],
  /** Frame of the video at `startAt` (the clip opens on black, so the first frame isn't usable). */
  poster: withBase('/video/hero.jpg') as string | undefined,
  /** Seconds into the video to show in the card and start playing from. */
  startAt: 3,
  title: 'All Risk is creative',
  subtitle: 'Cozm Originals',
  /** Shown until the video's real duration loads. */
  duration: '0:47',
};

export const services = [
  'Podcasts',
  'Documentaries',
  'Long-form interviews',
  'Video essays',
  'YouTube channels',
  'Short-form video',
  'Content strategy',
  'Format & IP development',
  'Editorial direction',
  'Launch & release strategy',
  'Publishing systems',
  'In-house teams',
];

/** URL slug for a work project (used to deep-link into /work?project=<slug>). */
export const workSlug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export type WorkItem = {
  title: string;
  description: string;
  /** Cover image (/work). Featured-only items (no /work entry yet) can leave it out. */
  image?: ImageMetadata;
  /** CSS object-position reproducing the Figma crop. */
  position?: string;
  /** Looping muted reel shown in the Featured work card. */
  video?: string;
};

/** Featured work (home and approach), in this order. */
export const featuredWork: WorkItem[] = [
  {
    title: 'The Uncovered Podcast',
    description: 'Philosophical conversations with India’s top business leaders.',
    image: uncovered,
    video: withBase('/video/work/uncovered.mp4'),
  },
  {
    title: 'CapMint Stories',
    description: 'Documentaries chronicling human moments in the lives of India’s most popular traders and investors.',
    image: capmint,
    position: '21.2% 50%',
    video: withBase('/video/work/capmint.mp4'),
  },
  {
    title: 'How I Masaba',
    description: 'Masaba Gupta speaks to the world’s most influential women in business, arts and philanthropy.',
    image: masaba,
    video: withBase('/video/work/masaba.mp4'),
  },
  {
    title: 'PaisaSmart',
    description:
      'Video essays and Podcast series for Elixir Equities’ PaisaSmart, a mutual fund distribution platform.',
    image: paisasmart,
    position: '18.6% 50%',
    video: withBase('/video/work/paisasmart.mp4'),
  },
  {
    title: 'Musings',
    description: 'A Podcast series on pop-culture, dating and sex for MyMuse.',
    video: withBase('/video/work/musings.mp4'),
  },
];

export interface HeroPlaylistItem {
  title: string;
  subtitle: string;
  src: string;
  workHref: string;
}

/** Hero player playlist: all Featured work reels, starting with The Uncovered Podcast. */
export const heroPlaylist: HeroPlaylistItem[] = featuredWork
  .filter((item): item is WorkItem & { video: string } => Boolean(item.video))
  .map((item) => ({
    title: item.title,
    subtitle: 'Produced by Cozm',
    src: item.video,
    workHref: withBase(`/work?project=${workSlug(item.title)}`),
  }));

/* ---------- Work page ---------- */

export interface WorkProject {
  /** The cover, title and one-line description, shared with the featured work tiles. */
  item: WorkItem;
  /** Format, shown in the list (e.g. 'Podcast'). */
  category: string;
  /** Longer description. */
  about: string;
  /** Label / value facts (host, views, guests…). Set `newRow` to start a new row. */
  facts: { label: string; value: string; newRow?: boolean }[];
  /** Closing credit line. */
  credit?: string;
  /** Where to watch (YouTube). */
  watch?: string;
  /** Where to listen (Spotify). */
  listen?: string;
  /** Video beside the details while this project is open on /work. */
  video: NonNullable<Original['video']>;
}

/**
 * A project's links, in order: "Watch on YouTube", then "Listen on Spotify".
 * The first is its main link (the ↗ in the /work list, the featured work CTA).
 */
export const projectLinks = (p: WorkProject) => [
  ...(p.watch ? [{ label: 'Watch on YouTube', href: p.watch }] : []),
  ...(p.listen ? [{ label: 'Listen on Spotify', href: p.listen }] : []),
];

const work = (title: string): WorkItem => {
  const item = featuredWork.find((w) => w.title === title);
  if (!item) throw new Error(`No featured work titled "${title}"`);
  return item;
};

/**
 * Placeholder for a subscriber / view count not filled in yet (the numbers may
 * later be fetched from YouTube at build time).
 */
export const COUNT_TBC = '—';

/** The /work page list (same order as featured work and the hero playlist). Copy from the Notion "Work" page. */
export const workProjects: WorkProject[] = [
  {
    item: work('The Uncovered Podcast'),
    category: 'Podcast',
    about:
      'Long, unhurried conversations that go past the press release: how India’s most consequential business leaders think, decide and live. Made for people who want the story behind the companies they invest in, work for and compete with.',
    facts: [
      { label: 'Host', value: 'Suketu Shah' },
      { label: 'Views (till date)', value: '3 million+' },
      {
        label: 'Notable guests',
        value: 'Sajjan Jindal, Harsh Mariwala, Ronnie Screwvala, Ajay Piramal, Ashish Dhawan, Falguni Nayar',
      },
    ],
    watch: 'https://www.youtube.com/@UncoveredwithSuketuShah',
    video: { src: withBase('/video/work/uncovered.mp4') },
  },
  {
    item: work('CapMint Stories'),
    category: 'Documentaries',
    about:
      'Tight, cinematic portraits of people who built wealth in Indian markets, and the thinking behind it. Made for investors who would rather learn from practitioners than from tips.',
    facts: [
      { label: 'Made for', value: 'CapMint' },
      { label: 'Acquired by', value: 'AlphaGrep' },
      { label: 'Episodes', value: '25', newRow: true },
      { label: 'Views (till date)', value: '2.5 million+' },
      { label: 'Subscribers', value: COUNT_TBC },
    ],
    watch: 'https://www.youtube.com/@CapMintStories',
    video: { src: withBase('/video/work/capmint.mp4') },
  },
  {
    item: work('How I Masaba'),
    category: 'Podcast',
    about:
      'Masaba Gupta in conversation with women at the top of their fields, on the work, the doubts and the discipline behind it.',
    facts: [
      { label: 'Host', value: 'Masaba Gupta' },
      { label: 'Commissioned by', value: 'Luminary' },
      {
        label: 'Notable guests',
        value: 'Sania Mirza, Faye D’Souza, Anoushka Shankar, Maitreyi Ramakrishnan and Mithali Raj',
        newRow: true,
      },
    ],
    watch: 'https://www.youtube.com/playlist?list=PLjJcxDJbsFFnbhpNviAMv3iKYK9OXOoQP',
    listen: 'https://open.spotify.com/show/1BbbeOZBVAbcXWubGM5nHW',
    video: { src: withBase('/video/work/masaba.mp4') },
  },
  {
    item: work('PaisaSmart'),
    category: 'YouTube channel',
    about:
      'A YouTube channel of smart, nuanced explainers on India’s economy and markets. We joined at about 500 subscribers. We made the first episodes, built the production setup and defined the tone, then trained the team to run it themselves.',
    facts: [
      { label: 'Made for', value: 'Elixir Equities' },
      { label: 'Views (till date)', value: COUNT_TBC },
      { label: 'Subscribers', value: '186k+' },
    ],
    credit: 'Built with COZM, run in-house since the handover',
    watch: 'https://www.youtube.com/@paisasmart',
    video: { src: withBase('/video/work/paisasmart.mp4') },
  },
  {
    item: work('Musings'),
    category: 'Podcast',
    about:
      'Candid conversations featuring two star employees of MyMuse. The property was built with an objective to attract the best culture-fit employees to MyMuse.\nRIP Arman Ahluwalia <3',
    facts: [],
    watch: 'https://www.youtube.com/playlist?list=PLZQfh7ogITTKVADa-ohO41WQXhZinhsnv',
    video: { src: withBase('/video/work/musings.mp4') },
  },
];

/* ---------- Originals page ---------- */

export interface Original {
  title: string;
  /** Format, shown in the list. */
  category: string;
  /** Shows a "Coming soon!" tag next to the title. */
  comingSoon?: boolean;
  /** One-line premise. */
  description: string;
  /** Longer description. */
  about?: string;
  facts: { label: string; value: string }[];
  /** A line above the actions (e.g. what the notify form is for). */
  note?: string;
  /** Where to listen / watch. A coming-soon original shows the notify form instead. */
  links?: { label: string; href: string }[];
  /** Background still while this original is selected, instead of a video. */
  image?: ImageMetadata;
  /** Background video while this original is selected (the first original needs one). */
  video?: {
    /** Fallback file; also identifies the video (same src = same video, just restarted). */
    src: string;
    /** Encodings, best first; the browser plays the first one it supports. */
    sources?: { src: string; type: string }[];
    poster?: string;
    startAt?: number;
  };
}

/** Cozm's own shows, in Figma's order. The first is selected by default. */
export const originals: Original[] = [
  {
    title: 'All Risk is Creative',
    category: 'Podcast',
    description: 'Stories of people who bet everything on an idea.',
    about:
      'Podcasts and video essays on the lives of history’s greatest in business, politics, arts and sciences. PV Narasimha Rao, Lee Kuan Yew, Ramanujan, Christopher Nolan, Kurt Gödel, Jamsetji Tata and many more.',
    facts: [
      { label: 'Host', value: 'Palash Kulkarni' },
      { label: 'Platform', value: 'Spotify, YouTube' },
    ],
    links: [
      { label: 'Listen on Spotify', href: 'https://open.spotify.com/show/3C7zA4W2DQ9HIDvGUxjYhu' },
      { label: 'Watch on YouTube', href: 'https://www.youtube.com/@AllRiskIsCreativePod' },
    ],
    video: { src: withBase('/video/originals/all-risk-is-creative.mp4') },
  },
  {
    title: 'The Craft',
    category: 'Documentaries',
    comingSoon: true,
    description: 'The meaning to your life lies in the work you love, and the work you do.',
    facts: [],
    note: 'A new COZM original. Get the first episode the day it’s out.',
    image: theCraft,
  },
];

/* ---------- About page ---------- */

export const aboutIntro = {
  heading: 'India’s smartest deserve',
  accent: 'intelligent content.',
  subheading: 'COZM exists to make it, and to enable India’s companies to make it themselves.',
};

/** Why COZM exists — shown beside the illustration. */
export const manifesto: { body: (string | (string | { label: string; href: string })[])[] } = {
  body: [
    'Indian media has long underestimated its audience. From films to podcasts, the instinct has been to serve the lowest common denominator.',
    'So the most curious and ambitious Indians, hungry to learn and to grow, spend their attention elsewhere. Their media diet is mostly Western, not about them, and not made by them. COZM’s raison d’être is to change that.',
    'It is also a sound business. India’s top 10% is about 140 million people, and they are its emerging consumer class. Get a piece of their mind and you get a piece of their wallet.',
    [
      'We do it two ways: ',
      { label: 'with companies', href: '/work' },
      ', by building great content and media capability inside them, and on our own, through ',
      { label: 'COZM Originals', href: '/originals' },
      '.',
    ],
  ],
};

/** "Our philosophy" — four principles, shown 2 × 2. */
export const philosophy = [
  { title: 'Media is a capability', description: 'Build it once and it keeps paying off for years' },
  { title: 'Consistency beats virality', description: 'Showing up every week matters more than one lucky hit' },
  {
    title: 'Own what you make',
    description: 'Every rupee spent renting creativity is a rupee not spent building your own',
  },
  { title: 'Craft is the strategy', description: 'India’s top 10% can tell the difference' },
];

/** Bio paragraphs; a paragraph can be a list of text and link parts. */
type BioPart = string | { label: string; href: string };
export const team = {
  name: 'Palash Kulkarni',
  bio: [
    'Palash Kulkarni leads a team of creatives with strong business, tech or generalist backgrounds for projects.',
    'Palash is a writer, producer and creator working where business and storytelling meet. He studied engineering at IIT Bombay and has worked with Bain & Company, Disney+ Hotstar and Rainshine Entertainment, a media investment fund. That mix of consultant, investor and creator is COZM’s edge: he translates business goals into creative ones.',
    [
      'Palash hosts ',
      { label: 'All Risk Is Creative', href: '/originals' },
      ', writes about the business of creativity on ',
      { label: 'Substack', href: 'https://substack.com/@palashk' },
      ', and makes ',
      { label: 'short films', href: 'https://shorted.in/short-films/body-life-nature/' },
      '.',
    ],
  ] as (string | BioPart[])[],
  social: {
    x: 'https://x.com/ABiggerSpalash',
    linkedin: 'https://www.linkedin.com/in/palash-kulkarni-a6696525/',
    substack: 'https://substack.com/@palashk',
    /** wa.me link for the Contact drawer (opens a chat prefilled with "Hi Palash"). */
    whatsapp: 'https://wa.me/919004280148?text=Hi%20Palash',
  },
};

/* ---------- Approach page ---------- */

export interface ApproachStep {
  /** Day of the 90-day programme, shown as a large numeral (e.g. '01'). */
  day: string;
  description: string;
}

/** The six milestones shown on the dial (notches at 0°, 30°, 44°, 134°, 180°, 270°). */
export const approachSteps: ApproachStep[] = [
  {
    day: '01',
    description: 'We conceptualize and co-create the IP with your in-house team.',
  },
  {
    day: '10',
    description: 'We begin testing, mock shoots, and rough production.',
  },
  {
    day: '15',
    description: 'We start full production and release the first 5 to 8 content pieces, end to end.',
  },
  {
    day: '45',
    description: 'We identify and hire in-house talent from our database of high-quality creatives.',
  },
  {
    day: '60',
    description: 'We transfer our knowledge and skills to your in-house team.',
  },
  {
    day: '90',
    description: 'We leave.',
  },
];

/** "By day 90, you'd get:" — what the team is left with. */
export const dayNinetyOne = [
  '5-6 content pieces, produced, and released by us',
  'A clear creative and operational strategy for your content IP going forward',
  'An adept in-house team fully capable of producing your content at low cost, seamlessly',
  'A content IP you own for perpetuity that keeps compounding your brand',
  'Our success is tied to yours, so you get lifelong free advice and consulting from COZM :-)',
];

/** Typical agency vs Cozm comparison table. */
export const agencyComparison = {
  heading: 'Media only pays off if you keep showing up, and that’s hard to do through an agency.',
  columns: ['A typical agency', 'Cozm'] as const,
  rows: [
    ['Stays as long as you pay', 'Works with you for 90 days'],
    ['Only delivers the episodes', 'Delivers the episodes and the skills to make more'],
    ['Their team learns the craft', 'Your team learns the craft, or we help you hire within your budget'],
    ['Costs keep growing', 'Each episode gets cheaper to make'],
    ['Works to keep you coming back', 'Works to make you independent'],
    ['After day 90, sends another invoice', 'After day 90, your team runs it'],
  ] as const,
};

export interface Offering {
  name: string;
  /** Optional subtitle shown under the name only while this offering is active. */
  subtitle?: string;
  /** One line, shown when this offering is highlighted. */
  description: string;
  /** Optional closing line shown at the end of the card. */
  note?: string;
  /** Clients for this offering ("Clients include:" logos under the description). Empty hides the row. */
  clients: ClientLogoKey[];
  /** Image for the card version. Until real images exist, a blank white card is shown. */
  image?: ImageMetadata;
}

/**
 * "What we do" — the studio's offerings, highlighted one by one as the visitor
 * scrolls (/approach). The first description and its clients are from Figma; the
 * rest are drafts to review.
 */
export const offerings: Offering[] = [
  {
    name: 'Podcasts',
    description:
      'Narrative and conversation podcasts. End-to-end: Conceptualization, research, production, editing, mixing, marketing and release.',
    clients: ['myMuse', 'autoX', 'audible', 'luminary', 'uncovered'],
    image: servicePodcasts,
  },
  {
    name: 'Documentaries',
    description: 'Long-form and short documentaries, from research and script through shoot, edit and finishing.',
    clients: ['capMint', 'theCraft', 'sopa'],
    image: serviceDocumentaries,
  },
  {
    name: 'Video essays',
    description:
      'Long-form video essays (think Veritasium). Includes research, scripting, production, editing, release.',
    clients: ['paisaSmart', 'allRiskIsCreative'],
    image: serviceVideoEssays,
  },
  {
    name: 'Brand & content strategy',
    description:
      'Pure-play brand and content strategy for your company. Discovery of voice, design language, tone — your interface to the world.',
    clients: ['cokeStudio', 'sopa'],
    image: serviceBrandStrategy,
  },
  {
    name: 'Consulting for\nindividual creators',
    subtitle: 'especially for beginners!',
    description:
      'A series of weekly consulting calls for a month with Palash Kulkarni for individuals wanting to create content. By the end of the month, you will have your very own content property, the first few content pieces created and released, and a clear path forward for creating content consistently.',
    note: 'Contact us for pricing and approach.',
    clients: [],
    image: serviceConsulting,
  },
];
