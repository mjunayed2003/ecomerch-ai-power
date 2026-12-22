import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const catalogProducts = [
  // Top Selling / Oil & Ghee
  {
    name: 'Khati Gawa Ghee 1kg',
    slug: 'khati-gawa-ghee-1kg',
    description:
      '100% pure, traditionally churned Bangladeshi Pabna cow milk ghee with rich aroma and granular texture.',
    price: 1650,
    costPrice: 1250,
    stockQty: 50,
    batchNo: 'GG-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/gawa-ghee.jpg',
  },
  {
    name: 'Deshi Mustard Oil 5 Liter',
    slug: 'deshi-mustard-oil-5l',
    description:
      'Wood-pressed (Ghani Bhanga) 100% pure deshi mustard oil family jar with authentic pungency and zero additives.',
    price: 1700,
    costPrice: 1320,
    stockQty: 45,
    batchNo: 'MO-2026-05',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/mustard-oil.svg',
  },
  {
    name: 'Cold-Pressed Mustard Oil 1L',
    slug: 'cold-pressed-mustard-oil-1l',
    description:
      'Wood-pressed (Ghani Bhanga) 100% pure deshi mustard oil with authentic pungency and zero additives.',
    price: 380,
    costPrice: 280,
    stockQty: 120,
    batchNo: 'MO-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/mustard-oil.svg',
  },
  {
    name: 'Gawa Ghee 500g',
    slug: 'gawa-ghee-500g',
    description:
      'Pure Pabna cow milk ghee in a convenient 500g glass jar for daily family cooking.',
    price: 920,
    costPrice: 700,
    stockQty: 70,
    batchNo: 'GG-2026-02',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/gawa-ghee.jpg',
  },

  // All Natural Honey
  {
    name: 'Sundarban Raw Honey 500g',
    slug: 'sundarban-raw-honey-500g',
    description:
      'Unprocessed, wild multifloral raw honey collected directly from the Sundarbans mangrove forest.',
    price: 750,
    costPrice: 520,
    stockQty: 80,
    batchNo: 'SH-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/raw-honey.svg',
  },
  {
    name: 'Black Seed Honey 1kg',
    slug: 'black-seed-honey-1kg',
    description:
      'Authentic Kalojira (Black Seed) flower honey harvested during winter bloom, rich in antioxidants.',
    price: 1550,
    costPrice: 1180,
    stockQty: 65,
    batchNo: 'BH-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/raw-honey.svg',
  },
  {
    name: 'Black Seed Honey 500g',
    slug: 'black-seed-honey-500g',
    description:
      'Pure Kalojira flower raw honey in a 500g airtight glass jar.',
    price: 800,
    costPrice: 590,
    stockQty: 90,
    batchNo: 'BH-2026-02',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/raw-honey.svg',
  },
  {
    name: 'Sundarban Honey 1kg',
    slug: 'sundarban-honey-1kg',
    description:
      'Wild Sundarban mangrove raw honey 1kg family pack, lab-tested for 100% purity.',
    price: 2400,
    costPrice: 1850,
    stockQty: 40,
    batchNo: 'SH-2026-02',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/raw-honey.svg',
  },
  {
    name: 'Honey Nuts 800gm',
    slug: 'honey-nuts-800gm',
    description:
      'Crunchy roasted almonds, cashews, walnuts, and pistachios infused in pure raw honey.',
    price: 1600,
    costPrice: 1220,
    stockQty: 55,
    batchNo: 'HN-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/nuts-seeds.svg',
  },
  {
    name: 'Lychee Flower Honey 500g',
    slug: 'lychee-flower-honey-500g',
    description:
      'Light, aromatic single-origin honey collected from Dinajpur lychee orchards.',
    price: 700,
    costPrice: 500,
    stockQty: 75,
    batchNo: 'LH-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/raw-honey.svg',
  },
  {
    name: 'Honey with Comb 500g',
    slug: 'honey-with-comb-500g',
    description:
      'Raw unprocessed honey packed with natural edible beeswax honeycomb chunks.',
    price: 1000,
    costPrice: 740,
    stockQty: 35,
    batchNo: 'HC-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/raw-honey.svg',
  },

  // Premium Dates
  {
    name: 'Medjool Dates 1kg',
    slug: 'medjool-dates-1kg',
    description:
      'Premium jumbo-grade soft and naturally sweet Medjool dates, hygienically packed for freshness.',
    price: 1450,
    costPrice: 1100,
    stockQty: 60,
    batchNo: 'MD-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/medjool-dates.svg',
  },
  {
    name: 'Ajwa Premium Fresh Dates 1kg',
    slug: 'ajwa-premium-fresh-dates-1kg',
    description:
      'Authentic Madinah Ajwa dates — soft, dark, and rich in natural minerals.',
    price: 1900,
    costPrice: 1480,
    stockQty: 50,
    batchNo: 'AD-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/medjool-dates.svg',
  },
  {
    name: 'Egyptian Medjool (Jumbo) 1kg',
    slug: 'egyptian-medjool-jumbo-1kg',
    description:
      'Extra-large jumbo Egyptian Medjool dates with caramel-like softness.',
    price: 2500,
    costPrice: 1950,
    stockQty: 30,
    batchNo: 'EM-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/medjool-dates.svg',
  },
  {
    name: 'Safawi / Kalmi Dates (A Grade) 1kg',
    slug: 'safawi-kalmi-dates-1kg',
    description:
      'Grade-A dark fleshy Safawi/Kalmi dates, naturally sweet and nutritious.',
    price: 1300,
    costPrice: 980,
    stockQty: 65,
    batchNo: 'SD-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/medjool-dates.svg',
  },
  {
    name: 'Sukkari Mufattal Dates 1kg',
    slug: 'sukkari-mufattal-dates-1kg',
    description:
      'Golden-amber Saudi Sukkari dates with a melt-in-the-mouth honeyed flavor.',
    price: 1500,
    costPrice: 1150,
    stockQty: 45,
    batchNo: 'SK-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/medjool-dates.svg',
  },

  // Gurr (Date Palm Jaggery)
  {
    name: 'Patali Gurr 2kg',
    slug: 'patali-gurr-2kg',
    description:
      'Traditional winter Khejur Patali Gurr sourced directly from Jashore palm growers, zero sugar added.',
    price: 1550,
    costPrice: 1150,
    stockQty: 60,
    batchNo: 'PG-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/patali-gurr.svg',
  },
  {
    name: 'Danadar Jhola Gurr 2kg',
    slug: 'danadar-jhola-gurr-2kg',
    description:
      'Aromatic granular liquid Khejur Jhola Gurr, perfect for winter pithas and payesh.',
    price: 1450,
    costPrice: 1080,
    stockQty: 55,
    batchNo: 'JG-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/patali-gurr.svg',
  },
  {
    name: 'Jhola Gurr 2kg',
    slug: 'jhola-gurr-2kg',
    description:
      'Pure liquid date palm jaggery freshly tapped and slow-cooked in clay pots.',
    price: 1410,
    costPrice: 1040,
    stockQty: 50,
    batchNo: 'JG-2026-02',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/patali-gurr.svg',
  },

  // Cooking Essentials & Spices
  {
    name: 'Kala Bhuna Masala 500gm',
    slug: 'kala-bhuna-masala-500gm',
    description:
      'Authentic Chattogram-style hand-roasted Kala Bhuna spice blend with 18 whole spices.',
    price: 1500,
    costPrice: 1080,
    stockQty: 40,
    batchNo: 'KB-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/organic-spices.svg',
  },
  {
    name: 'Cumin (Jira) Powder 500gm',
    slug: 'cumin-jira-powder-500gm',
    description:
      'Freshly stone-ground pure cumin powder with intense natural aroma.',
    price: 880,
    costPrice: 640,
    stockQty: 85,
    batchNo: 'JP-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/organic-spices.svg',
  },
  {
    name: 'Shahi Masala 500gm',
    slug: 'shahi-masala-500gm',
    description:
      'Premium aromatic Shahi Garam Masala for biryani, roast, and festive dishes.',
    price: 1500,
    costPrice: 1100,
    stockQty: 50,
    batchNo: 'SM-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/organic-spices.svg',
  },
  {
    name: 'Lal Chal (Red Rice) 5kg',
    slug: 'lal-chal-5kg',
    description:
      'Unpolished fiber-rich Bangladeshi red rice, ideal for healthy daily meals.',
    price: 675,
    costPrice: 510,
    stockQty: 90,
    batchNo: 'RC-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/organic-spices.svg',
  },

  // Organic Certified & Nuts
  {
    name: 'Glarvest Organic Extra Virgin Olive Oil 1L',
    slug: 'glarvest-organic-olive-oil-1l',
    description:
      'First cold-pressed USDA Organic Extra Virgin Olive Oil for salads and healthy cooking.',
    price: 2700,
    costPrice: 2100,
    stockQty: 35,
    batchNo: 'OO-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/olive-oil.jpg',
  },
  {
    name: 'Glarvest Organic Extra Virgin Olive Oil 500ml',
    slug: 'glarvest-organic-olive-oil-500ml',
    description:
      'Certified organic extra virgin olive oil in a UV-protected dark glass bottle.',
    price: 1400,
    costPrice: 1080,
    stockQty: 50,
    batchNo: 'OO-2026-02',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/olive-oil.jpg',
  },
  {
    name: 'Ashwagandha Powder 100g (USDA Organic)',
    slug: 'ashwagandha-powder-100g',
    description:
      '100% pure USDA Organic Ashwagandha root powder for energy and stress relief.',
    price: 600,
    costPrice: 410,
    stockQty: 70,
    batchNo: 'AW-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/organic-spices.svg',
  },
  {
    name: 'Cashew Nuts Medium Size 1kg',
    slug: 'cashew-nuts-1kg',
    description:
      'Whole W320 premium crunchy cashew nuts, vacuum-sealed for peak freshness.',
    price: 2000,
    costPrice: 1580,
    stockQty: 45,
    batchNo: 'CN-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/nuts-seeds.svg',
  },
  {
    name: 'Almond (Kath Badam) 1kg',
    slug: 'almond-1kg',
    description:
      'California Grade-A raw whole almonds rich in vitamin E and healthy fats.',
    price: 1600,
    costPrice: 1240,
    stockQty: 55,
    batchNo: 'AL-2026-01',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/nuts-seeds.svg',
  },

  // Exclusive Combo Deals (isCombo: true)
  {
    name: 'Patali Danadar Combo Pack',
    slug: 'patali-danadar-combo-pack',
    description:
      'Winter combo pack with 1kg Patali Gurr + 1kg Danadar Jhola Gurr at a special bundle discount.',
    price: 1450,
    costPrice: 1050,
    stockQty: 40,
    batchNo: 'CB-2026-01',
    isCombo: true,
    imageUrl: '/ghorerbazar/products/combo-pack.svg',
  },
  {
    name: 'Ghee & Gurr Winter Combo Pack',
    slug: 'ghee-gurr-winter-combo-pack',
    description:
      '1kg Khati Gawa Ghee + 1kg Jashore Patali Gurr — the ultimate winter family bundle.',
    price: 2600,
    costPrice: 1980,
    stockQty: 30,
    batchNo: 'CB-2026-02',
    isCombo: true,
    imageUrl: '/ghorerbazar/products/combo-pack.svg',
  },
  {
    name: 'Honey & Patali Combo Pack',
    slug: 'honey-patali-combo-pack',
    description:
      '1kg Sundarban Raw Honey + 1kg Khejur Patali Gurr combo pack with free gift packaging.',
    price: 2700,
    costPrice: 2050,
    stockQty: 30,
    batchNo: 'CB-2026-03',
    isCombo: true,
    imageUrl: '/ghorerbazar/products/combo-pack.svg',
  },
  {
    name: 'Khejuri Gurr Special Combo Pack',
    slug: 'khejuri-gurr-special-combo-pack',
    description:
      'Complete 3kg Gurr sampler: Patali, Jhola, and Danadar Khejur Gurr.',
    price: 2100,
    costPrice: 1580,
    stockQty: 35,
    batchNo: 'CB-2026-04',
    isCombo: true,
    imageUrl: '/ghorerbazar/products/combo-pack.svg',
  },
  {
    name: 'Family Kitchen Essentials Combo',
    slug: 'family-kitchen-essentials-combo',
    description:
      'Khati Gawa Ghee 500g + Cold-Pressed Mustard Oil 1L + Sundarban Honey 500g.',
    price: 1950,
    costPrice: 1480,
    stockQty: 40,
    batchNo: 'CB-2026-05',
    isCombo: true,
    imageUrl: '/ghorerbazar/combos/patali-winter-combo.jpg',
  },
  {
    name: 'Patali Jhola Combo Pack',
    slug: 'patali-jhola-combo-pack',
    description:
      '1kg Patali Gurr + 1kg Jhola Gurr winter authentic Jashore bundle.',
    price: 1430,
    costPrice: 1040,
    stockQty: 45,
    batchNo: 'CB-2026-06',
    isCombo: true,
    imageUrl: '/ghorerbazar/combos/patali-jhola-combo.jpg',
  },
  {
    name: 'Patali Winter Combo Pack',
    slug: 'patali-winter-combo-pack',
    description:
      'Patali Gurr + Winter Pitha essentials combo at special savings.',
    price: 1750,
    costPrice: 1320,
    stockQty: 35,
    batchNo: 'CB-2026-07',
    isCombo: true,
    imageUrl: '/ghorerbazar/combos/patali-winter-combo.jpg',
  },
  {
    name: 'Danadar Jhola Winter Combo Pack',
    slug: 'danadar-jhola-winter-combo-pack',
    description:
      'Danadar Jhola Gurr + Patali Gurr family winter saver bundle.',
    price: 1600,
    costPrice: 1200,
    stockQty: 38,
    batchNo: 'CB-2026-08',
    isCombo: true,
    imageUrl: '/ghorerbazar/combos/patali-danadar-combo.jpg',
  },
  {
    name: 'Patali Gurr Family Pack',
    slug: 'patali-gurr-family-pack',
    description:
      '3kg Pure Jashore Patali Gurr family pack with special combo discount.',
    price: 2250,
    costPrice: 1690,
    stockQty: 30,
    batchNo: 'CB-2026-09',
    isCombo: true,
    imageUrl: '/ghorerbazar/combos/khejuri-gurr-special-combo.jpg',
  },
  {
    name: 'Jhola Gurr Family Pack',
    slug: 'jhola-gurr-family-pack',
    description:
      '3kg Pure Khejur Jhola Gurr family pack for winter desserts.',
    price: 2040,
    costPrice: 1520,
    stockQty: 32,
    batchNo: 'CB-2026-10',
    isCombo: true,
    imageUrl: '/ghorerbazar/combos/patali-jhola-combo.jpg',
  },
  {
    name: 'Sundarban Honey 15g X 24 pcs (BOX)',
    slug: 'sundarban-honey-15g-box',
    description:
      'Convenient single-serve 15g raw Sundarban honey sachets (24 pcs box).',
    price: 768,
    costPrice: 540,
    stockQty: 60,
    batchNo: 'SH-2026-24',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/sundarban-honey-box.jpg',
  },
  {
    name: 'Lychee Flower Honey 1kg',
    slug: 'lychee-flower-honey-1kg',
    description:
      '1kg family jar of Dinajpur single-origin Lychee Flower raw honey.',
    price: 1400,
    costPrice: 1020,
    stockQty: 45,
    batchNo: 'LH-2026-02',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/lychee-honey-500g.jpg',
  },
  {
    name: 'Ajwa Premium Fresh Dates 500gm',
    slug: 'ajwa-premium-fresh-dates-500gm',
    description:
      'Soft authentic Madinah Ajwa dates in a convenient 500gm box.',
    price: 1100,
    costPrice: 820,
    stockQty: 70,
    batchNo: 'AD-2026-02',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/medjool-dates.svg',
  },
  {
    name: 'Safawi / Kalmi Dates 500g',
    slug: 'safawi-kalmi-dates-500g',
    description:
      'Grade-A soft Safawi dates in a 500g freshness-sealed pack.',
    price: 700,
    costPrice: 510,
    stockQty: 80,
    batchNo: 'SD-2026-02',
    isCombo: false,
    imageUrl: '/ghorerbazar/products/medjool-dates.svg',
  },
];

async function main() {
  for (const product of catalogProducts) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
  }

  console.log(`Seeded ${catalogProducts.length} products successfully.`);
}

main()
  .catch((error) => {
    console.error('Error seeding database:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
