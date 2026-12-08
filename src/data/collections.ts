import { Collection } from '../types';
import { BRAND_IMAGES } from './assets';

export const COLLECTIONS: Collection[] = [
  {
    id: 'col-01',
    slug: 'the-essential-ritual',
    title: 'The Essential Ritual',
    eyebrow: 'CURATION 01',
    description: 'Four foundational steps designed for calm, balanced daily skin.',
    longDescription:
      'Created as the cornerstone of the ÉLORE wardrobe, The Essential Ritual strips skincare back to what truly matters: gentle purification, botanical hydration, targeted renewal, and barrier comfort.',
    image: BRAND_IMAGES.heroCampaign,
    productSlugs: [
      'the-purity-cleanser',
      'the-botanical-essence',
      'the-renewal-serum',
      'the-barrier-cream',
    ],
  },
  {
    id: 'col-02',
    slug: 'cellular-hydration',
    title: 'Cellular Hydration',
    eyebrow: 'CURATION 02',
    description: 'Layered humectants and ceramides tailored for resilient moisture.',
    longDescription:
      'Crafted for skin navigating urban air-conditioning, monsoon humidity, and travel, this collection layers rose hydrosol, multi-weight hyaluronic acid, and olive-derived squalane for weightless bounce.',
    image: BRAND_IMAGES.barrierCream,
    productSlugs: [
      'the-botanical-essence',
      'the-renewal-serum',
      'the-barrier-cream',
    ],
  },
  {
    id: 'col-03',
    slug: 'evening-botanicals',
    title: 'Evening Botanicals',
    eyebrow: 'CURATION 03',
    description: 'Restorative nocturnal elixirs steeped in saffron and peptides.',
    longDescription:
      'When daylight softens, skin turns toward repair. Evening Botanicals pairs delicate orbital peptide care with cold-pressed rosehip, bakuchiol, and Kashmiri saffron.',
    image: BRAND_IMAGES.goldenElixir,
    productSlugs: [
      'the-eye-elixir',
      'the-golden-elixir',
      'the-barrier-cream',
    ],
  },
];

export const getCollectionBySlug = (slug: string): Collection | undefined =>
  COLLECTIONS.find((c) => c.slug === slug);
