import type { Product } from '@/lib/api';

export type CategoryFilterKey =
  | 'all'
  | 'oil-ghee'
  | 'organic'
  | 'gurr'
  | 'honey'
  | 'dates'
  | 'spices'
  | 'nuts-seeds'
  | 'beverage'
  | 'rice'
  | 'flours-lentils'
  | 'functional-food'
  | 'combos';

export interface ShowcaseItem {
  id: string;
  name: string;
  slug: string;
  price: number;
  oldPrice?: number;
  saveBadge?: string;
  badge?: string;
  image: string;
  category: CategoryFilterKey;
  isCombo?: boolean;
  /** Keyword to link this showcase card to a live backend product for real checkout */
  backendMatchKeyword: string;
}

export interface FeaturedCategoryItem {
  key: CategoryFilterKey;
  label: string;
  image: string;
}

export interface BrandItem {
  name: string;
  tagline: string;
  accent: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  initials: string;
  avatarBg: string;
}

export function resolveProductImage(product: {
  slug?: string;
  name?: string;
  imageUrl?: string | null;
  isCombo?: boolean;
}): string {
  const text = `${product.slug ?? ''} ${product.name ?? ''}`.toLowerCase();
  if (product.isCombo || text.includes('combo')) {
    if (text.includes('danadar')) return '/ghorerbazar/combos/patali-danadar-combo.jpg';
    if (text.includes('jhola')) return '/ghorerbazar/combos/patali-jhola-combo.jpg';
    if (text.includes('khejuri')) return '/ghorerbazar/combos/khejuri-gurr-special-combo.jpg';
    if (text.includes('ghee')) return '/ghorerbazar/combos/ghee-gurr-winter-combo.jpg';
    return '/ghorerbazar/combos/patali-winter-combo.jpg';
  }
  if (text.includes('honey-nuts') || text.includes('honey nuts')) {
    return '/ghorerbazar/products/honey-nuts-800gm.jpg';
  }
  if (text.includes('lychee')) {
    return '/ghorerbazar/products/lychee-honey-500g.jpg';
  }
  if (text.includes('comb')) {
    return '/ghorerbazar/products/honey-comb-500g.jpg';
  }
  if (text.includes('black-seed-honey-500')) {
    return '/ghorerbazar/products/black-seed-honey-500g.jpg';
  }
  if (text.includes('black-seed') || text.includes('black seed')) {
    return '/ghorerbazar/products/black-seed-honey-1kg.jpg';
  }
  if (text.includes('sundarban') || text.includes('honey')) {
    return '/ghorerbazar/products/sundarban-honey-1kg.jpg';
  }
  if (text.includes('ghee')) {
    return '/ghorerbazar/products/gawa-ghee-1kg.jpg';
  }
  if (text.includes('date') || text.includes('medjool') || text.includes('ajwa')) {
    return '/ghorerbazar/products/medjool-dates.svg';
  }
  if (text.includes('olive')) {
    return '/ghorerbazar/products/olive-oil.jpg';
  }
  if (text.includes('mustard') || text.includes('oil')) {
    return '/ghorerbazar/products/deshi-mustard-oil-5l.jpg';
  }
  if (text.includes('gurr') || text.includes('patali') || text.includes('jhola')) {
    return '/ghorerbazar/products/patali-gurr.svg';
  }
  if (
    text.includes('masala') ||
    text.includes('cumin') ||
    text.includes('spice') ||
    text.includes('foron')
  ) {
    return '/ghorerbazar/products/organic-spices.svg';
  }
  if (text.includes('nut') || text.includes('almond') || text.includes('cashew')) {
    return '/ghorerbazar/products/nuts-seeds.svg';
  }
  return '/ghorerbazar/products/gawa-ghee.jpg';
}

export function resolveBackendProduct(
  item: ShowcaseItem,
  backendProducts: Product[],
): Product {
  const exact = backendProducts.find((p) => p.slug === item.slug);
  if (exact) return exact;

  const byKeyword = backendProducts.find((p) =>
    `${p.name} ${p.slug}`.toLowerCase().includes(item.backendMatchKeyword),
  );
  if (byKeyword) return byKeyword;

  if (backendProducts.length > 0) {
    return backendProducts[0];
  }

  return {
    id: item.id,
    name: item.name,
    slug: item.slug,
    description: null,
    price: item.price,
    costPrice: 0,
    stockQty: 25,
    batchNo: null,
    expiryDate: null,
    isCombo: Boolean(item.isCombo),
    imageUrl: item.image,
    createdAt: '',
    updatedAt: '',
  };
}

export interface NavSubItem {
  label: string;
  key: CategoryFilterKey;
  query?: string;
}

export interface NavItemConfig {
  label: string;
  key: CategoryFilterKey;
  children?: NavSubItem[];
}

export const NAV_ITEMS: NavItemConfig[] = [
  { label: 'Offer Zone', key: 'all' },
  { label: 'Combos', key: 'combos' },
  {
    label: 'Honey',
    key: 'honey',
    children: [
      { label: 'Sundarban Raw Honey', key: 'honey', query: 'Sundarban' },
      { label: 'Black Seed (Kalojira) Honey', key: 'honey', query: 'Black Seed' },
      { label: 'Lychee Flower Honey', key: 'honey', query: 'Lychee' },
      { label: 'Honey with Comb', key: 'honey', query: 'Comb' },
      { label: 'Honey Nuts', key: 'honey', query: 'Honey Nuts' },
    ],
  },
  {
    label: 'Oil & Ghee',
    key: 'oil-ghee',
    children: [
      { label: 'Khati Gawa Ghee', key: 'oil-ghee', query: 'Ghee' },
      { label: 'Cold-Pressed Mustard Oil', key: 'oil-ghee', query: 'Mustard' },
      { label: 'Organic Extra Virgin Olive Oil', key: 'oil-ghee', query: 'Olive' },
    ],
  },
  {
    label: 'Gurr',
    key: 'gurr',
    children: [
      { label: 'Patali Gurr', key: 'gurr', query: 'Patali' },
      { label: 'Danadar Jhola Gurr', key: 'gurr', query: 'Danadar' },
      { label: 'Jhola Gurr', key: 'gurr', query: 'Jhola' },
    ],
  },
  {
    label: 'Dates',
    key: 'dates',
    children: [
      { label: 'Ajwa Premium Dates', key: 'dates', query: 'Ajwa' },
      { label: 'Medjool Jumbo Dates', key: 'dates', query: 'Medjool' },
      { label: 'Safawi / Kalmi Dates', key: 'dates', query: 'Safawi' },
      { label: 'Sukkari Mufattal Dates', key: 'dates', query: 'Sukkari' },
    ],
  },
  {
    label: 'Spices',
    key: 'spices',
    children: [
      { label: 'Kala Bhuna Masala', key: 'spices', query: 'Kala Bhuna' },
      { label: 'Shahi Masala', key: 'spices', query: 'Shahi' },
      { label: 'Cumin (Jira) Powder', key: 'spices', query: 'Cumin' },
    ],
  },
  {
    label: 'Nuts & Seeds',
    key: 'nuts-seeds',
    children: [
      { label: 'Cashew Nuts (Kaju)', key: 'nuts-seeds', query: 'Cashew' },
      { label: 'Almond (Kath Badam)', key: 'nuts-seeds', query: 'Almond' },
      { label: 'Honey Nuts Mix', key: 'nuts-seeds', query: 'Honey Nuts' },
    ],
  },
  {
    label: 'Beverage',
    key: 'beverage',
    children: [
      { label: 'Organic Honey Drinks', key: 'honey', query: 'Honey' },
      { label: 'Ashwagandha Wellness', key: 'organic', query: 'Ashwagandha' },
    ],
  },
  { label: 'Rice', key: 'rice' },
  {
    label: 'Flours & Lentils',
    key: 'flours-lentils',
    children: [
      { label: 'Lal Chal (Red Rice)', key: 'rice', query: 'Lal Chal' },
      { label: 'Organic Essentials', key: 'organic', query: '' },
    ],
  },
  { label: 'Certified', key: 'organic' },
  { label: 'Pickle', key: 'spices' },
  { label: 'Tabaya', key: 'functional-food' },
];

export const FEATURED_CATEGORIES: FeaturedCategoryItem[] = [
  { key: 'oil-ghee', label: 'Oil & Ghee', image: '/ghorerbazar/products/gawa-ghee.jpg' },
  { key: 'organic', label: 'Organic', image: '/ghorerbazar/categories/organic.png' },
  { key: 'gurr', label: 'Gurr', image: '/ghorerbazar/categories/gurr.png' },
  { key: 'honey', label: 'Honey', image: '/ghorerbazar/categories/honey.png' },
  { key: 'dates', label: 'Dates', image: '/ghorerbazar/categories/dates.png' },
  { key: 'spices', label: 'Spices', image: '/ghorerbazar/categories/spices.png' },
  { key: 'nuts-seeds', label: 'Nuts & Seeds', image: '/ghorerbazar/categories/nuts-seeds.png' },
  { key: 'beverage', label: 'Beverage', image: '/ghorerbazar/categories/beverage.png' },
  { key: 'rice', label: 'Rice', image: '/ghorerbazar/categories/rice.png' },
  { key: 'flours-lentils', label: 'Flours & Lentils', image: '/ghorerbazar/categories/flours-lentils.png' },
  { key: 'functional-food', label: 'Functional Food', image: '/ghorerbazar/categories/functional-food.png' },
];

export const OUR_BRANDS: BrandItem[] = [
  { name: 'GhorerBazar', tagline: 'Pure Organic Foods', accent: '#f48721' },
  { name: 'Glarvest', tagline: 'Certified Organic Oils', accent: '#2e7d32' },
  { name: 'Khejuri', tagline: 'Authentic Date Gurr', accent: '#b45309' },
  { name: 'Shosti Food', tagline: 'Everyday Essentials', accent: '#0f766e' },
  { name: 'Honeyraj', tagline: 'Wild Forest Honey', accent: '#d97706' },
];

export const HONEY_SHOWCASE: ShowcaseItem[] = [
  {
    id: 'honey-1',
    name: 'Sundarban Raw Honey 500g',
    slug: 'sundarban-raw-honey-500g',
    price: 750,
    oldPrice: 850,
    badge: 'Best Selling',
    saveBadge: 'Save 12%',
    image: '/ghorerbazar/products/raw-honey.svg',
    category: 'honey',
    backendMatchKeyword: 'honey',
  },
  {
    id: 'honey-2',
    name: 'Black Seed Honey 500g',
    slug: 'black-seed-honey-500g',
    price: 800,
    image: '/ghorerbazar/products/raw-honey.svg',
    category: 'honey',
    backendMatchKeyword: 'honey',
  },
  {
    id: 'honey-3',
    name: 'Honey Nuts 800gm',
    slug: 'honey-nuts-800gm',
    price: 1600,
    oldPrice: 1700,
    badge: 'Best Selling',
    saveBadge: 'Save 6%',
    image: '/ghorerbazar/products/nuts-seeds.svg',
    category: 'honey',
    backendMatchKeyword: 'honey',
  },
  {
    id: 'honey-4',
    name: 'Lychee Flower Honey 500g',
    slug: 'lychee-flower-honey-500g',
    price: 700,
    image: '/ghorerbazar/products/raw-honey.svg',
    category: 'honey',
    backendMatchKeyword: 'honey',
  },
  {
    id: 'honey-5',
    name: 'Sundarban Honey 1kg',
    slug: 'sundarban-honey-1kg',
    price: 2400,
    oldPrice: 2500,
    saveBadge: 'Save 4%',
    image: '/ghorerbazar/products/raw-honey.svg',
    category: 'honey',
    backendMatchKeyword: 'honey',
  },
];

export const COMBO_SHOWCASE: ShowcaseItem[] = [
  {
    id: 'combo-1',
    name: 'Patali Danadar Combo Pack',
    slug: 'patali-danadar-combo-pack',
    price: 1450,
    oldPrice: 1650,
    saveBadge: 'Save 12.1%',
    badge: 'Combo Offer',
    image: '/ghorerbazar/products/combo-pack.svg',
    category: 'combos',
    isCombo: true,
    backendMatchKeyword: 'ghee',
  },
  {
    id: 'combo-2',
    name: 'Patali Jhola Combo Pack',
    slug: 'patali-jhola-combo-pack',
    price: 1430,
    oldPrice: 1630,
    saveBadge: 'Save 12.3%',
    badge: 'Combo Offer',
    image: '/ghorerbazar/products/patali-gurr.svg',
    category: 'combos',
    isCombo: true,
    backendMatchKeyword: 'honey',
  },
  {
    id: 'combo-3',
    name: 'Khejuri Gurr Special Combo Pack',
    slug: 'khejuri-gurr-special-combo',
    price: 2100,
    oldPrice: 2430,
    saveBadge: 'Save 13.6%',
    badge: 'Combo Offer',
    image: '/ghorerbazar/products/combo-pack.svg',
    category: 'combos',
    isCombo: true,
    backendMatchKeyword: 'dates',
  },
  {
    id: 'combo-4',
    name: 'Ghee & Gurr Winter Combo Pack',
    slug: 'ghee-gurr-winter-combo',
    price: 2600,
    oldPrice: 2900,
    saveBadge: 'Save 10.3%',
    badge: 'Combo Offer',
    image: '/ghorerbazar/products/gawa-ghee.jpg',
    category: 'combos',
    isCombo: true,
    backendMatchKeyword: 'ghee',
  },
  {
    id: 'combo-5',
    name: 'Honey & Patali Combo Pack',
    slug: 'honey-patali-combo-pack',
    price: 2700,
    oldPrice: 2950,
    saveBadge: 'Save 8.5%',
    badge: 'Combo Offer',
    image: '/ghorerbazar/products/raw-honey.svg',
    category: 'combos',
    isCombo: true,
    backendMatchKeyword: 'honey',
  },
];

export const DATES_SHOWCASE: ShowcaseItem[] = [
  {
    id: 'dates-1',
    name: 'Medjool Dates 1kg',
    slug: 'medjool-dates-1kg',
    price: 1450,
    oldPrice: 1650,
    badge: 'Best Selling',
    saveBadge: 'Save 12%',
    image: '/ghorerbazar/products/medjool-dates.svg',
    category: 'dates',
    backendMatchKeyword: 'dates',
  },
  {
    id: 'dates-2',
    name: 'Ajwa Premium Fresh Dates 1kg',
    slug: 'ajwa-premium-fresh-dates-1kg',
    price: 1900,
    oldPrice: 2200,
    saveBadge: 'Save 14%',
    image: '/ghorerbazar/products/medjool-dates.svg',
    category: 'dates',
    backendMatchKeyword: 'dates',
  },
  {
    id: 'dates-3',
    name: 'Egyptian Medjool (Jumbo) 1kg',
    slug: 'egyptian-medjool-jumbo-1kg',
    price: 2500,
    image: '/ghorerbazar/products/medjool-dates.svg',
    category: 'dates',
    backendMatchKeyword: 'dates',
  },
  {
    id: 'dates-4',
    name: 'Safawi / Kalmi Dates (A Grade) 1kg',
    slug: 'safawi-kalmi-dates-1kg',
    price: 1300,
    image: '/ghorerbazar/products/medjool-dates.svg',
    category: 'dates',
    backendMatchKeyword: 'dates',
  },
  {
    id: 'dates-5',
    name: 'Sukkari Mufattal Dates 1kg',
    slug: 'sukkari-mufattal-dates-1kg',
    price: 1500,
    oldPrice: 1680,
    saveBadge: 'Save 11%',
    image: '/ghorerbazar/products/medjool-dates.svg',
    category: 'dates',
    backendMatchKeyword: 'dates',
  },
];

export const COOKING_SHOWCASE: ShowcaseItem[] = [
  {
    id: 'cook-1',
    name: 'Khati Gawa Ghee 1kg',
    slug: 'khati-gawa-ghee-1kg',
    price: 1650,
    oldPrice: 1750,
    badge: 'Best Selling',
    saveBadge: 'Save 6%',
    image: '/ghorerbazar/products/gawa-ghee.jpg',
    category: 'oil-ghee',
    backendMatchKeyword: 'ghee',
  },
  {
    id: 'cook-2',
    name: 'Cold-Pressed Mustard Oil 1L',
    slug: 'cold-pressed-mustard-oil-1l',
    price: 380,
    oldPrice: 420,
    saveBadge: 'Save 10%',
    image: '/ghorerbazar/products/mustard-oil.svg',
    category: 'oil-ghee',
    backendMatchKeyword: 'mustard',
  },
  {
    id: 'cook-3',
    name: 'Kala Bhuna Masala 500gm',
    slug: 'kala-bhuna-masala-500gm',
    price: 1500,
    image: '/ghorerbazar/products/organic-spices.svg',
    category: 'spices',
    backendMatchKeyword: 'mustard',
  },
  {
    id: 'cook-4',
    name: 'Cumin (Jira) Powder 500gm',
    slug: 'cumin-jira-powder-500gm',
    price: 880,
    image: '/ghorerbazar/products/organic-spices.svg',
    category: 'spices',
    backendMatchKeyword: 'mustard',
  },
  {
    id: 'cook-5',
    name: 'Shahi Masala Combo',
    slug: 'shahi-masala-combo',
    price: 1700,
    badge: 'Best Selling',
    image: '/ghorerbazar/products/organic-spices.svg',
    category: 'spices',
    backendMatchKeyword: 'ghee',
  },
];

export const ORGANIC_CERTIFIED_SHOWCASE: ShowcaseItem[] = [
  {
    id: 'org-1',
    name: 'Glarvest Organic Extra Virgin Olive Oil 1L',
    slug: 'glarvest-organic-olive-oil-1l',
    price: 2700,
    badge: 'USDA Organic',
    image: '/ghorerbazar/products/olive-oil.jpg',
    category: 'organic',
    backendMatchKeyword: 'mustard',
  },
  {
    id: 'org-2',
    name: 'Organic Apple Cider Vinegar 500ml',
    slug: 'organic-apple-cider-vinegar-500ml',
    price: 795,
    image: '/ghorerbazar/products/olive-oil.jpg',
    category: 'organic',
    backendMatchKeyword: 'honey',
  },
  {
    id: 'org-3',
    name: 'Ashwagandha Powder 100g (USDA Organic)',
    slug: 'ashwagandha-powder-100g',
    price: 600,
    image: '/ghorerbazar/products/organic-spices.svg',
    category: 'organic',
    backendMatchKeyword: 'honey',
  },
  {
    id: 'org-4',
    name: 'Ceylon Organic Coconut Sugar 200g',
    slug: 'ceylon-organic-coconut-sugar-200g',
    price: 650,
    image: '/ghorerbazar/products/patali-gurr.svg',
    category: 'organic',
    backendMatchKeyword: 'dates',
  },
  {
    id: 'org-5',
    name: 'Organic Cashew & Almond Mix 1kg',
    slug: 'organic-cashew-almond-mix-1kg',
    price: 1850,
    oldPrice: 2000,
    saveBadge: 'Save 8%',
    image: '/ghorerbazar/products/nuts-seeds.svg',
    category: 'nuts-seeds',
    backendMatchKeyword: 'dates',
  },
];

export const JUST_FOR_YOU_SHOWCASE: ShowcaseItem[] = [
  ...COOKING_SHOWCASE.slice(0, 2),
  ...HONEY_SHOWCASE.slice(0, 2),
  ...DATES_SHOWCASE.slice(0, 2),
  {
    id: 'jfy-7',
    name: 'Patali Gurr 2kg',
    slug: 'patali-gurr-2kg',
    price: 1550,
    oldPrice: 1700,
    saveBadge: 'Save 9%',
    image: '/ghorerbazar/products/patali-gurr.svg',
    category: 'gurr',
    backendMatchKeyword: 'ghee',
  },
  {
    id: 'jfy-8',
    name: 'Cashew Nuts Medium Size 1kg',
    slug: 'cashew-nuts-1kg',
    price: 2000,
    image: '/ghorerbazar/products/nuts-seeds.svg',
    category: 'nuts-seeds',
    backendMatchKeyword: 'dates',
  },
  {
    id: 'jfy-9',
    name: 'Glarvest Organic Olive Oil 500ml',
    slug: 'glarvest-organic-olive-oil-500ml',
    price: 1400,
    image: '/ghorerbazar/products/olive-oil.jpg',
    category: 'organic',
    backendMatchKeyword: 'mustard',
  },
  {
    id: 'jfy-10',
    name: 'Shahi Masala 500gm',
    slug: 'shahi-masala-500gm',
    price: 1500,
    image: '/ghorerbazar/products/organic-spices.svg',
    category: 'spices',
    backendMatchKeyword: 'ghee',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Ahmod Al Kamran',
    role: 'Student',
    quote:
      'আমি একজন ঘরের বাজারের নিয়মিত কাস্টমার। আমি শুধু ঘরের বাজার থেকে এই যে প্রোডাক্ট আনি এমন নয়। আমি অনেক জায়গা থেকে এই প্রোডাক্ট এনেছি। তবে আমার মতে এসব পেজ থেকে ঘরের বাজার সেরা।',
    initials: 'AK',
    avatarBg: 'bg-amber-100 text-amber-900',
  },
  {
    name: 'Shahriar Khan Abir',
    role: 'Service Holder',
    quote:
      "I don't like ghee, but my father really loves it. So I bought some ghee for him. He said this ghee is the best he has ever had.",
    initials: 'SA',
    avatarBg: 'bg-emerald-100 text-emerald-900',
  },
  {
    name: 'Fariha Akter Tumpa',
    role: 'Entrepreneur',
    quote: 'এই অবিশ্বাসের জগতে আস্থাশীল একটি প্রতিষ্ঠান ঘরের বাজার।',
    initials: 'FT',
    avatarBg: 'bg-orange-100 text-orange-900',
  },
  {
    name: 'Ayesha Khan',
    role: 'Banker',
    quote:
      '২য় বার Ghorerbazar থেকে অর্ডার করলাম। আগের মতো এবারও দারুণ কোয়ালিটি আর দ্রুত ডেলিভারি পেয়েছি। একদম সন্তুষ্ট।',
    initials: 'AK',
    avatarBg: 'bg-lime-100 text-lime-900',
  },
  {
    name: 'Sultana Yesmin',
    role: 'Housewife',
    quote:
      'Thanks Ghorerbazar for free Honeyraj. Of course, I got it for being a regular customer.',
    initials: 'SY',
    avatarBg: 'bg-stone-200 text-stone-900',
  },
];
