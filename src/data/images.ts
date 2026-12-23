import { asset } from '@/lib/asset'

/**
 * Every photo on the site, in one place. Replace a file in public/images to change it everywhere.
 * All photos: Unsplash License (free for commercial use). Credits: README.md → "Photography".
 */
export interface SiteImage {
  src: string
  srcSet?: string
  alt: string
  width: number
  height: number
}

export const images = {
  talking: {
    src: asset('/images/talking-1600.webp'),
    srcSet: `${asset('/images/talking-960.webp')} 960w, ${asset('/images/talking-1600.webp')} 1600w`,
    alt: 'Two women talk over tall glasses of coffee at a café table by a window. One is laughing.',
    width: 1600,
    height: 1000,
  },
  table: {
    src: asset('/images/table-1200.webp'),
    srcSet: `${asset('/images/table-800.webp')} 800w, ${asset('/images/table-1200.webp')} 1200w`,
    alt: 'A woman in a striped sweater smiles and gestures as she talks with others at a long wooden table, a cup of coffee in her hand.',
    width: 1200,
    height: 800,
  },
} satisfies Record<string, SiteImage>
