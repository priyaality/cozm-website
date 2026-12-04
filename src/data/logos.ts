import type { ImageMetadata } from 'astro';
import luminary from '../assets/logos/luminary.svg';
import myMuse from '../assets/logos/mymuse.png';
import audible from '../assets/logos/audible.svg';
import autoX from '../assets/logos/autox.svg';
import cokeStudio from '../assets/logos/coke-studio.png';
import capMint from '../assets/logos/capmint.png';
import paisaSmart from '../assets/logos/paisasmart.svg';
import theCraft from '../assets/logos/the-craft.svg';
import uncovered from '../assets/logos/uncovered.svg';
import sopa from '../assets/logos/sopa.png';
import allRiskIsCreative from '../assets/logos/all-risk-is-creative.svg';

/**
 * Client logos (butter, for brick red / black backgrounds), at their Figma
 * sizes in the homepage ticker. Some images have empty space around the logo;
 * `crop` places the image in its box as Figma does (percentages of the box:
 * image width/height, left/top offset).
 */
export interface ClientLogo {
  src: ImageMetadata;
  name: string;
  width: number;
  height: number;
  crop?: { w: number; h: number; left: number; top: number };
  /** Optical vertical padding (px at scale 1) to align baselines in logo rows. */
  padTop?: number;
  padBottom?: number;
}

export const clientLogos = {
  luminary: { src: luminary, name: 'Luminary', width: 202.377, height: 44.8, padBottom: 6 },
  myMuse: { src: myMuse, name: 'MyMuse', width: 104, height: 45, crop: { w: 101.54, h: 99.56, left: -1.09, top: 0 } },
  audible: { src: audible, name: 'Audible', width: 131, height: 55 },
  autoX: { src: autoX, name: 'autoX', width: 121.2, height: 38.4 },
  cokeStudio: {
    src: cokeStudio,
    name: 'Coke Studio',
    width: 196,
    height: 31,
    crop: { w: 110.06, h: 295.21, left: -6.01, top: -91.16 },
  },
  capMint: {
    src: capMint,
    name: 'CapMint',
    width: 152,
    height: 44,
    crop: { w: 99.07, h: 145.2, left: 0.66, top: -16.69 },
    padTop: 6,
  },
  paisaSmart: { src: paisaSmart, name: 'PaisaSmart', width: 229.682, height: 38.4 },
  theCraft: { src: theCraft, name: 'The Craft', width: 92, height: 42, padBottom: 6 },
  uncovered: { src: uncovered, name: 'Uncovered with Suketu Shah', width: 142, height: 34 },
  sopa: { src: sopa, name: 'SOPA', width: 110, height: 32 },
  allRiskIsCreative: { src: allRiskIsCreative, name: 'All Risk is Creative', width: 86, height: 42 },
} satisfies Record<string, ClientLogo>;

export type ClientLogoKey = keyof typeof clientLogos;

/** Partner logos shown in the homepage ticker (excludes COZM Originals like The Craft). */
export const tickerLogos: ClientLogo[] = [
  clientLogos.luminary,
  clientLogos.myMuse,
  clientLogos.audible,
  clientLogos.autoX,
  clientLogos.cokeStudio,
  clientLogos.capMint,
  clientLogos.paisaSmart,
  clientLogos.sopa,
];
