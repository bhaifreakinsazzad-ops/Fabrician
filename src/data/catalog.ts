import heroFutureWoven from '../assets/images/hero_future_woven_1796652447113.jpg';
import heroWovenNarratives from '../assets/images/hero_woven_narratives_1796652448886.jpg';
import heroInnovativeTextiles from '../assets/images/hero_innovative_textiles_1796652449012.jpg';
import productAtelierCoat from '../assets/images/product_atelier_coat_1796652447123.jpg';
import productDrapedShirt from '../assets/images/product_draped_shirt_1796652448524.jpg';
import productPleatedTrouser from '../assets/images/product_pleated_trouser_1796652448979.jpg';
import type { Collection, Product } from '../types/store';

export const HERO_MEDIA = {
  futureWoven: heroFutureWoven,
  wovenNarratives: heroWovenNarratives,
  innovativeTextiles: heroInnovativeTextiles,
};

export const COLLECTIONS: Collection[] = [
  {
    id: 'womens-casual-wear-example-products',
    handle: 'all',
    title: 'Featured Collection',
    description:
      'Meticulously sourced natural fibers and technical weaves shaped into quiet architectural silhouettes for everyday movement.',
    heroImage: heroFutureWoven,
  },
  {
    id: 'outerwear-atelier',
    handle: 'outerwear',
    title: 'Structured Outerwear',
    description:
      'Double-faced virgin wool, brushed cashmere blends, and storm-treated gabardine tailored with clean seams.',
    heroImage: heroWovenNarratives,
  },
  {
    id: 'tactile-separates',
    handle: 'separates',
    title: 'Tactile Separates',
    description:
      'Raw-edge organic linens, pleated wool trousers, and sculptural knitwear engineered for subtle depth.',
    heroImage: heroInnovativeTextiles,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'fab-01',
    handle: 'monolith-belted-wool-trench',
    title: 'Monolith Belted Wool Trench',
    collectionId: 'outerwear-atelier',
    collectionTitle: 'Structured Outerwear',
    category: 'Outerwear',
    price: 540,
    compareAtPrice: 620,
    inStock: true,
    isNew: true,
    description:
      'Cut from dense double-faced Italian virgin wool with an architectural storm lapel and removable waist belt. Designed with dropped shoulders and deep welt pockets for effortless layering.',
    composition: '90% Virgin Wool, 10% Cashmere · Unlined hand-finished seams',
    care: 'Specialist dry clean only. Steam lightly on reverse.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    swatches: [
      { name: 'Charcoal Slate', hex: '#2f343a', image: productAtelierCoat },
      { name: 'Deep Petrol', hex: '#104556', image: productAtelierCoat },
      { name: 'Obsidian', hex: '#121212', image: productAtelierCoat },
    ],
    images: [productAtelierCoat, heroFutureWoven],
    tags: ['wool', 'trench', 'outerwear', 'winter', 'charcoal'],
  },
  {
    id: 'fab-02',
    handle: 'raw-hem-ice-linen-tunic',
    title: 'Raw-Hem Ice Linen Tunic',
    collectionId: 'tactile-separates',
    collectionTitle: 'Tactile Separates',
    category: 'Shirts & Tunics',
    price: 235,
    inStock: true,
    isNew: true,
    description:
      'Woven from stone-washed Belgian flax linen in our signature pale ice hue. Features a mandarin collar, half-placket corozo buttons, side-seam pockets, and articulated raw-frayed cuffs.',
    composition: '100% Organic Belgian Flax Linen · 210gsm',
    care: 'Cold gentle hand wash. Line dry in shade.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    swatches: [
      { name: 'Ice Mist', hex: '#cddfe5', image: productDrapedShirt },
      { name: 'Powder Sky', hex: '#add8e6', image: productDrapedShirt },
      { name: 'Chalk White', hex: '#eef4f6', image: productDrapedShirt },
    ],
    images: [productDrapedShirt, heroWovenNarratives],
    tags: ['linen', 'shirt', 'tunic', 'ice blue', 'organic'],
  },
  {
    id: 'fab-03',
    handle: 'atelier-double-pleat-trouser',
    title: 'Atelier Double-Pleat Trouser',
    collectionId: 'tactile-separates',
    collectionTitle: 'Tactile Separates',
    category: 'Trousers',
    price: 310,
    inStock: true,
    description:
      'High-waisted wide-leg trouser sculpted with twin forward pleats and crisp pressed creases. Tailored from fluid tropical-weight merino cavalry twill that holds movement cleanly.',
    composition: '100% Extrafine Merino Wool · Horn button closure',
    care: 'Dry clean recommended. Press with damp cloth.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    swatches: [
      { name: 'Deep Petrol', hex: '#104556', image: productPleatedTrouser },
      { name: 'Midnight Slate', hex: '#343c56', image: productPleatedTrouser },
      { name: 'Charcoal', hex: '#333333', image: productPleatedTrouser },
    ],
    images: [productPleatedTrouser, heroInnovativeTextiles],
    tags: ['trousers', 'pleated', 'merino', 'tailored', 'teal'],
  },
  {
    id: 'fab-04',
    handle: 'ribbed-kinetic-drape-knit',
    title: 'Ribbed Kinetic Drape Knit',
    collectionId: 'tactile-separates',
    collectionTitle: 'Tactile Separates',
    category: 'Knitwear',
    price: 380,
    compareAtPrice: 440,
    inStock: true,
    description:
      'Asymmetric dimensional rib knit crafted on 5-gauge Japanese flatbed looms. Multi-directional tension ribs contour and drape across the shoulder for sculptural volume.',
    composition: '65% Merino Wool, 25% Mulberry Silk, 10% Polyamide',
    care: 'Hand wash cold, reshape and dry flat.',
    sizes: ['XS', 'S', 'M', 'L'],
    swatches: [
      { name: 'Slate Indigo', hex: '#434d70', image: heroInnovativeTextiles },
      { name: 'Deep Petrol', hex: '#104556', image: heroInnovativeTextiles },
    ],
    images: [heroInnovativeTextiles, productPleatedTrouser],
    tags: ['knitwear', 'drape', 'textured', 'silk'],
  },
  {
    id: 'fab-05',
    handle: 'brutalist-lapel-overcoat',
    title: 'Brutalist Lapel Overcoat',
    collectionId: 'outerwear-atelier',
    collectionTitle: 'Structured Outerwear',
    category: 'Outerwear',
    price: 680,
    inStock: true,
    isNew: true,
    description:
      'Extended-shoulder architectural overcoat cut from brushed melton wool. Diagonal welt seaming and a concealed placket keep the front silhouette minimal and unbroken.',
    composition: '85% Virgin Wool, 15% Alpaca · Cupro lining',
    care: 'Specialist dry clean only.',
    sizes: ['S', 'M', 'L', 'XL'],
    swatches: [
      { name: 'Anthracite', hex: '#333333', image: heroFutureWoven },
      { name: 'Abyss Black', hex: '#090b11', image: productAtelierCoat },
    ],
    images: [heroFutureWoven, productAtelierCoat],
    tags: ['coat', 'overcoat', 'brutalist', 'wool'],
  },
  {
    id: 'fab-06',
    handle: 'cascade-wrap-silk-dress',
    title: 'Cascade Wrap Silk Dress',
    collectionId: 'tactile-separates',
    collectionTitle: 'Tactile Separates',
    category: 'Dresses & Wraps',
    price: 465,
    inStock: true,
    description:
      'Two-piece layered silk-linen wrap dress with billowing raglan sleeves and an asymmetric woven sash that ties effortlessly around the waist.',
    composition: '60% Organic Linen, 40% Raw Tussah Silk',
    care: 'Dry clean or gentle cold hand wash.',
    sizes: ['XS', 'S', 'M', 'L'],
    swatches: [
      { name: 'Ice Blue', hex: '#add8e6', image: heroWovenNarratives },
      { name: 'Glacier Mist', hex: '#e1edf5', image: productDrapedShirt },
    ],
    images: [heroWovenNarratives, productDrapedShirt],
    tags: ['dress', 'silk', 'wrap', 'linen', 'ice blue'],
  },
  {
    id: 'fab-07',
    handle: 'storm-weave-field-jacket',
    title: 'Storm-Weave Field Jacket',
    collectionId: 'outerwear-atelier',
    collectionTitle: 'Structured Outerwear',
    category: 'Outerwear',
    price: 425,
    inStock: true,
    description:
      'Weather-resistant high-twist organic cotton gabardine jacket with concealed snap placket, adjustable waist drawcord, and tonal topstitching.',
    composition: '100% High-Density Organic Cotton Gabardine',
    care: 'Machine wash cold gentle. Re-proof with beeswax spray.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    swatches: [
      { name: 'Deep Petrol', hex: '#104556', image: productAtelierCoat },
      { name: 'Charcoal', hex: '#2f343a', image: productAtelierCoat },
    ],
    images: [productAtelierCoat, productPleatedTrouser],
    tags: ['jacket', 'gabardine', 'cotton', 'outerwear'],
  },
  {
    id: 'fab-08',
    handle: 'poplin-architect-overshirt',
    title: 'Poplin Architect Overshirt',
    collectionId: 'tactile-separates',
    collectionTitle: 'Tactile Separates',
    category: 'Shirts & Tunics',
    price: 215,
    compareAtPrice: 260,
    inStock: false,
    description:
      'Boxy Japanese crisp cotton poplin overshirt featuring wide gusseted cuffs, twin chest pockets, and a curved architectural hem.',
    composition: '100% Supima Cotton Poplin · Mother-of-pearl buttons',
    care: 'Machine wash 30°C. Warm iron.',
    sizes: ['XS', 'S', 'M', 'L'],
    swatches: [
      { name: 'Ice Mist', hex: '#cddfe5', image: productDrapedShirt },
      { name: 'Slate', hex: '#343c56', image: productPleatedTrouser },
    ],
    images: [productDrapedShirt, heroWovenNarratives],
    tags: ['shirt', 'poplin', 'overshirt', 'cotton'],
  },
];

export const BRAND_HOUSES = [
  {
    handle: 'fabrician-atelier',
    name: 'FABRICIAN Atelier',
    nameBn: 'ফেব্রিসিয়ান আতেলিয়ের',
    slogan: 'Architectural Luxury · Made in Bangladesh',
    sloganBn: 'আর্কিটেকচারাল লাক্সারি · মেইড ইন বাংলাদেশ',
    description:
      'Signature virgin wool outerwear, Belgian flax tunics, and sculpted merino trousers anchoring the master house.',
    descriptionBn:
      'ভার্জিন উল আউটারওয়্যার, বেলজিয়ান ফ্ল্যাক্স টিউনিক এবং নিখুঁত টেইলর্ড মেরিনো ট্রাউজার নিয়ে গঠিত মূল কালেকশন।',
    logoSrc: '/assets/aistudio/Untitled_design_a468bd14_a468bd14.png',
    accentBg: '#141210',
    accentText: '#D8B36A',
    accentBorder: 'rgba(216, 179, 106, 0.35)',
    collectionSummary: '8 Core Silhouettes · Outerwear & Tactile Separates',
    collectionHandle: 'all',
  },
  {
    handle: 'farizas-territory',
    name: "Fariza's Territory",
    nameBn: 'ফারিজাস টেরিটরি',
    slogan: 'Contemporary Folk & Heritage Textiles',
    sloganBn: 'সমসাময়িক লোকজ ও ঐতিহ্যবাহী বস্ত্রশিল্প',
    description:
      'Swiss lawn and embroidered three-piece ensembles paired with hand-painted mirrors, folk pendants, and artisan bangles.',
    descriptionBn:
      'সুইস লন ও এমব্রয়ডারি থ্রি-পিস, হাতে আঁকা আয়না, লোকজ পেনডেন্ট এবং কারুশিল্পী বালা—৫৩টি স্টুডিও পিস (শপিফাই ড্রাফট হিসেবে প্রস্তুত)।',
    logoSrc: '/assets/brands/farizas-territory-logo.webp',
    accentBg: '#FDF0DD',
    accentText: '#794722',
    accentBorder: 'rgba(121, 71, 34, 0.28)',
    collectionSummary: '53 Verified SKUs Staged in Shopify Import CSV (Draft)',
    collectionHandle: 'separates',
  },
];

export const CURRENCY_RATES: Record<'BDT' | 'USD' | 'EUR' | 'GBP', { symbol: string; rate: number }> = {
  BDT: { symbol: '৳', rate: 120 },
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 },
};

