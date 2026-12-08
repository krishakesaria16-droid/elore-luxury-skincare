import { Article } from '../types';
import { BRAND_IMAGES } from './assets';

export const ARTICLES: Article[] = [
  {
    id: 'art-01',
    slug: 'the-art-of-a-thoughtful-skincare-routine',
    title: 'The Art of a Thoughtful Skincare Routine',
    category: 'RITUALS',
    readTime: '4 MIN READ',
    date: 'NOVEMBER 2026',
    excerpt:
      'Why editing your shelf down to four intentional formulations creates calmer skin—and a quieter morning.',
    coverImage: BRAND_IMAGES.editorialRitual,
    author: 'Ananya Deshmukh, ÉLORE Editorial Atelier',
    content: [
      'Modern skincare often mistakes abundance for care. Shelves crowd with overlapping actives, rushed layering, and conflicting textures—leaving skin overwhelmed rather than supported.',
      'At ÉLORE, we advocate for restraint. When you pare a routine down to four purposeful steps—a pH-balanced cleanse, a humectant essence, a focused serum, and a comforting barrier cream—each formulation is given space to work harmoniously.',
      'Consistency begins with pleasure. Notice the coolness of rose hydrosol against clean skin, the quiet warmth of palms pressing serum into the cheek, and the subtle pause before stepping into the day.',
      'Skincare, at its finest, is not an obligation to fix; it is a rhythm you look forward to returning to.',
    ],
  },
  {
    id: 'art-02',
    slug: 'understanding-the-beauty-of-hydration',
    title: 'Understanding the Beauty of Hydration',
    category: 'FORMULATION',
    readTime: '5 MIN READ',
    date: 'OCTOBER 2026',
    excerpt:
      'The subtle difference between water and oil—and how layered humectants transform skin luminosity.',
    coverImage: BRAND_IMAGES.cleanserEssence,
    author: 'Dr. Kavita Rao, Formulation Advisor',
    content: [
      'Across Indian cities—from coastal humidity in Mumbai to crisp dry winters in Delhi—skin frequently experiences dehydration even when surface oil is present.',
      'True hydration relies on two distinct gestures: drawing water into the upper layers with humectants such as Hyaluronic Acid and Glycerin, and preventing evaporation with breathable lipids like Squalane.',
      'Applying serums onto slightly damp skin immediately after an essence allows humectants to bind moisture cleanly, creating a plump, reflective surface without heavy occlusion.',
      'Balanced hydration is the quiet secret behind skin that looks rested in natural daylight.',
    ],
  },
  {
    id: 'art-03',
    slug: 'creating-your-own-everyday-ritual',
    title: 'Creating Your Own Everyday Ritual',
    category: 'WELLBEING',
    readTime: '3 MIN READ',
    date: 'SEPTEMBER 2026',
    excerpt:
      'Transforming three minutes at the vanity into an unhurried sensory anchor between day and night.',
    coverImage: BRAND_IMAGES.goldenElixir,
    author: 'Meera Iyer, Creative Director',
    content: [
      'A ritual differs from a habit through attention. The objects you touch—weighted amber glass, cool travertine, soft linen—quietly signal to the nervous system that the pace has shifted.',
      'In the morning, keep your ritual luminous and brisk: cool water, gentle amino gel, bright hydration, and broad-spectrum protection.',
      'In the evening, slow down. Warm three drops of The Golden Elixir between your palms, inhale softly, and press into the contours of your face to release the tension of the day.',
    ],
  },
];

export const getArticleBySlug = (slug: string): Article | undefined =>
  ARTICLES.find((a) => a.slug === slug);
