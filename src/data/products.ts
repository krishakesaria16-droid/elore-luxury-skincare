import { Product } from '../types';
import { BRAND_IMAGES } from './assets';

export const PRODUCTS: Product[] = [
  {
    id: 'elore-01',
    slug: 'the-renewal-serum',
    name: 'The Renewal Serum',
    subtitle: 'Multi-Molecular Hydration & Barrier Concentrate',
    category: 'Serums',
    price: 2490,
    size: '30 ml',
    description:
      'A weightless, silky concentrate designed to replenish surface moisture and refine skin texture. Formulated with multi-weight Hyaluronic Acid and Niacinamide, it absorbs effortlessly to leave skin supple and luminous.',
    editorialNote: 'An essential daily layer for clarity, bounce, and understated radiance.',
    images: [
      BRAND_IMAGES.serumBottle,
      BRAND_IMAGES.heroCampaign,
      BRAND_IMAGES.editorialRitual,
    ],
    ingredients: [
      'Aqua (Purified Water)',
      'Propanediol',
      'Niacinamide (4%)',
      'Sodium Hyaluronate (Multi-Molecular)',
      'Glycerin',
      'Panthenol (Provitamin B5)',
      'Centella Asiatica Leaf Extract',
      'Allantoin',
      'Phenoxyethanol',
      'Ethylhexylglycerin',
    ],
    keyActives: [
      {
        name: 'Multi-Weight Hyaluronic Acid',
        role: 'Binds hydration across surface layers for lasting suppleness.',
      },
      {
        name: 'Niacinamide (4%)',
        role: 'Supports an even-toned, balanced complexion.',
      },
      {
        name: 'Panthenol & Centella',
        role: 'Calms dry or sensitised skin with gentle comfort.',
      },
    ],
    benefits: [
      'Delivers immediate, cushiony hydration without tackiness',
      'Visibly smooths texture and refines the appearance of pores',
      'Pairs seamlessly beneath sunscreen and moisturiser',
      'Fragrance-free and suitable for humid Indian climates',
    ],
    usage:
      'Morning and evening, dispense 3 to 4 drops onto damp skin after applying The Botanical Essence. Gently press into the face and neck with warm palms.',
    skinTypes: ['All Skin Types', 'Dehydrated', 'Combination', 'Sensitive'],
    stockStatus: 'In Stock',
    collectionSlugs: ['the-essential-ritual', 'cellular-hydration'],
  },
  {
    id: 'elore-02',
    slug: 'the-barrier-cream',
    name: 'The Barrier Cream',
    subtitle: 'Whipped Ceramide & Squalane Moisture Veil',
    category: 'Moisturisers',
    price: 1990,
    size: '50 g',
    description:
      'A richly comforting yet breathable emulsion crafted with plant-derived Squalane and skin-identical lipids. Envelops the complexion in lasting nourishment without feeling heavy.',
    editorialNote: 'Soft, tactile comfort housed in frosted weighted glass.',
    images: [
      BRAND_IMAGES.barrierCream,
      BRAND_IMAGES.editorialRitual,
      BRAND_IMAGES.heroCampaign,
    ],
    ingredients: [
      'Aqua (Purified Water)',
      'Squalane (Olive-Derived)',
      'Caprylic/Capric Triglyceride',
      'Cetearyl Olivate',
      'Butyrospermum Parkii (Shea) Butter',
      'Ceramide NP',
      'Avena Sativa (Oat) Kernel Extract',
      'Tocopherol (Vitamin E)',
      'Sodium PCA',
    ],
    keyActives: [
      {
        name: 'Plant Squalane',
        role: 'Mimics natural skin lipids for weightless emollience.',
      },
      {
        name: 'Ceramide Complex',
        role: 'Reinforces moisture retention throughout the day.',
      },
      {
        name: 'Colloidal Oat Extract',
        role: 'Soothes skin exposed to urban stress and air-conditioning.',
      },
    ],
    benefits: [
      'Seals in hydration from water-based serums',
      'Leaves a velvety, soft-matte editorial finish',
      'Comforts dryness caused by travel or climate shifts',
      'Non-comedogenic formula suited to day and night wear',
    ],
    usage:
      'Warm a pearl-sized amount between fingertips and sweep upward across the face and neck as the final moisturising step of your morning or evening ritual.',
    skinTypes: ['Normal', 'Dry', 'Sensitive', 'Balanced'],
    stockStatus: 'In Stock',
    collectionSlugs: ['the-essential-ritual', 'cellular-hydration'],
  },
  {
    id: 'elore-03',
    slug: 'the-purity-cleanser',
    name: 'The Purity Cleanser',
    subtitle: 'pH-Balanced Amino & Botanical Gel Wash',
    category: 'Cleansers',
    price: 1490,
    size: '100 ml',
    description:
      'A quiet first step in every ritual. This low-foam, sulfate-free gel lifts daily sunscreen, pollution, and excess sebum while preserving the skin’s natural moisture mantle.',
    editorialNote: 'Purifying clarity without a whisper of tightness.',
    images: [
      BRAND_IMAGES.cleanserEssence,
      BRAND_IMAGES.serumBottle,
      BRAND_IMAGES.editorialRitual,
    ],
    ingredients: [
      'Aqua (Purified Water)',
      'Sodium Cocoyl Glutamate',
      'Coco-Glucoside',
      'Glycerin',
      'Betaine',
      'Camellia Sinensis (Green Tea) Leaf Extract',
      'Aloe Barbadensis Leaf Juice',
      'Citric Acid (pH 5.3)',
    ],
    keyActives: [
      {
        name: 'Amino Surfactants',
        role: 'Gently emulsify impurities without stripping.',
      },
      {
        name: 'Green Tea Polyphenols',
        role: 'Offer soothing antioxidant care during cleansing.',
      },
      {
        name: 'Sugar Beet Betaine',
        role: 'Maintains surface hydration after rinsing.',
      },
    ],
    benefits: [
      'Respects natural skin pH (5.2–5.5)',
      'Rinses cleanly with lukewarm water and zero residue',
      'Prepares skin to absorb subsequent essences and serums',
      'Gentle enough for morning and evening double cleansing',
    ],
    usage:
      'Emulsify a small coin-sized amount with water in clean palms. Massage onto damp skin in slow circular motions for 45 seconds, then rinse thoroughly.',
    skinTypes: ['All Skin Types', 'Oily', 'Combination', 'Sensitive'],
    stockStatus: 'In Stock',
    collectionSlugs: ['the-essential-ritual'],
  },
  {
    id: 'elore-04',
    slug: 'the-botanical-essence',
    name: 'The Botanical Essence',
    subtitle: 'Restorative Rosewater, Ferment & Electrolyte Mist',
    category: 'Essences',
    price: 1790,
    size: '100 ml',
    description:
      'Bridging cleansing and treatment, this delicate essence floods freshly washed skin with cooling Kannauj rose hydrosol, bio-ferments, and humectants to awaken radiance.',
    editorialNote: 'A meditative pause between cleansing and serum application.',
    images: [
      BRAND_IMAGES.cleanserEssence,
      BRAND_IMAGES.editorialRitual,
      BRAND_IMAGES.barrierCream,
    ],
    ingredients: [
      'Rosa Damascena (Kannauj Rose) Flower Water',
      'Aqua',
      'Galactomyces Ferment Filtrate',
      'Niacinamide',
      'Glycerin',
      'Sodium Hyaluronate',
      'Zinc PCA',
      'Panthenol',
    ],
    keyActives: [
      {
        name: 'Kannauj Rose Hydrosol',
        role: 'Steam-distilled botanical water that calms and refreshes.',
      },
      {
        name: 'Bio-Ferment Filtrate',
        role: 'Enhances surface luminosity and skin suppleness.',
      },
      {
        name: 'Humectant Matrix',
        role: 'Optimises absorption of serums layered afterward.',
      },
    ],
    benefits: [
      'Instantly cools and re-balances skin post-cleanse',
      'Enhances spreadability and absorption of active serums',
      'Doubles as a midday hydration veil over bare skin',
      'Subtle natural botanical aroma with zero synthetic perfume',
    ],
    usage:
      'Press 4 to 5 drops directly into the skin with fingertips, or mist lightly from 20 cm away immediately after cleansing.',
    skinTypes: ['All Skin Types', 'Dehydrated', 'Dullness', 'Sensitive'],
    stockStatus: 'In Stock',
    collectionSlugs: ['the-essential-ritual', 'cellular-hydration'],
  },
  {
    id: 'elore-05',
    slug: 'the-eye-elixir',
    name: 'The Eye Elixir',
    subtitle: 'Peptide & Squalane Restorative Eye Concentrate',
    category: 'Eye Care',
    price: 2190,
    size: '15 g',
    description:
      'Formulated specifically for the delicate orbital contour, this silky balm-serum blends peptides, caffeine, and cushiony squalane to soften fine lines and refresh tired eyes.',
    editorialNote: 'Precision care for morning light and late evenings.',
    images: [
      BRAND_IMAGES.barrierCream,
      BRAND_IMAGES.goldenElixir,
      BRAND_IMAGES.serumBottle,
    ],
    ingredients: [
      'Aqua',
      'Squalane',
      'Glycerin',
      'Acetyl Hexapeptide-8',
      'Caffeine',
      'Niacinamide',
      'Sodium Hyaluronate',
      'Camellia Japonica Seed Oil',
    ],
    keyActives: [
      {
        name: 'Biomimetic Peptides',
        role: 'Support smooth skin elasticity around the eye contour.',
      },
      {
        name: 'Botanical Caffeine',
        role: 'Visibly refreshes the look of morning puffiness.',
      },
      {
        name: 'Camellia & Squalane',
        role: 'Nourish without migrating into sensitive eyes.',
      },
    ],
    benefits: [
      'Creates a smooth, hydrated canvas under concealer',
      'Softens the look of dehydration lines around the eye area',
      'Lightweight texture absorbs cleanly without milia-prone heaviness',
    ],
    usage:
      'Tap a rice-grain amount along the orbital bone using your ring finger morning and night, gliding softly from inner to outer corner.',
    skinTypes: ['All Skin Types', 'Delicate Eye Area'],
    stockStatus: 'In Stock',
    collectionSlugs: ['evening-botanicals'],
  },
  {
    id: 'elore-06',
    slug: 'the-golden-elixir',
    name: 'The Golden Elixir',
    subtitle: 'Cold-Pressed Squalane, Bakuchiol & Saffron Night Oil',
    category: 'Facial Oils',
    price: 2790,
    size: '30 ml',
    description:
      'Our signature evening treatment. A golden lipid blend marrying olive Squalane, cold-pressed Rosehip, gentle Bakuchiol, and Kashmiri Saffron infusion to restore suppleness while you sleep.',
    editorialNote: 'Warm evening radiance distilled in UV-protective amber glass.',
    images: [
      BRAND_IMAGES.goldenElixir,
      BRAND_IMAGES.heroCampaign,
      BRAND_IMAGES.serumBottle,
    ],
    ingredients: [
      'Squalane (Plant-Derived)',
      'Rosa Canina (Rosehip) Seed Oil',
      'Simmondsia Chinensis (Jojoba) Seed Oil',
      'Bakuchiol (1%)',
      'Crocus Sativus (Kashmiri Saffron) Extract',
      'Tocopherol',
    ],
    keyActives: [
      {
        name: 'Botanical Bakuchiol (1%)',
        role: 'Gently supports overnight skin renewal without irritation.',
      },
      {
        name: 'Kashmiri Saffron Infusion',
        role: 'Rich in antioxidants that nurture luminous tone.',
      },
      {
        name: 'Squalane & Rosehip',
        role: 'Replenish essential fatty acids overnight.',
      },
    ],
    benefits: [
      'Locks in moisture for noticeably softer morning skin',
      'Dry-touch lipid finish absorbs smoothly without greasiness',
      'A warm, grounding final step for your evening wind-down',
    ],
    usage:
      'Warm 3 drops between palms in the evening and press over The Barrier Cream—or blend 1 drop directly into your moisturiser for deeper nourishment.',
    skinTypes: ['Normal', 'Dry', 'Mature', 'Combination'],
    stockStatus: 'Limited Edition',
    collectionSlugs: ['evening-botanicals', 'the-essential-ritual'],
  },
];

export const getProductBySlug = (slug: string): Product | undefined =>
  PRODUCTS.find((p) => p.slug === slug);
