/**
 * Runemark — OTT Vault & Digital Tools Catalog
 * All 17 platforms with exact INR pricing and approximate BDT pricing.
 */

/** WhatsApp number for order CTAs (replace with actual number). */
export const WHATSAPP_NUMBER = '8801XXXXXXXXX';

/* ─── Types ─── */

export type CategoryId = 'streaming' | 'youtube-music' | 'software-ai';

export interface PlanOption {
  /** Display label, e.g. "1 month", "Full Account · 12 month", "Lifetime" */
  label: string;
  /** Short pill label for the selector, e.g. "1M", "FULL 12M", "LIFETIME" */
  pill: string;
  /** INR price as a number (for display formatting). */
  inr: number;
  /** INR display string, e.g. "₹129", "₹4,199 / ₹4,249" */
  inrDisplay: string;
  /** Approximate BDT price as a number. */
  bdt: number;
  /** BDT display string, e.g. "~৳175" */
  bdtDisplay: string;
}

export interface CatalogProduct {
  /** Two-digit index: "01" through "17" */
  index: string;
  /** Platform name */
  name: string;
  /** Category */
  category: CategoryId;
  /** Category display label */
  categoryLabel: string;
  /** Short delivery note */
  note: string;
  /** Available plans */
  plans: PlanOption[];
}

/* ─── Category metadata ─── */

export const CATEGORIES: {
  id: CategoryId | 'all';
  label: string;
  count: number;
}[] = [
  { id: 'all', label: 'ALL', count: 17 },
  { id: 'streaming', label: 'STREAMING & OTT', count: 8 },
  { id: 'youtube-music', label: 'YOUTUBE & MUSIC', count: 2 },
  { id: 'software-ai', label: 'SOFTWARE & AI', count: 7 },
];

/* ─── Full product catalog ─── */

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  /* ── Category 1: Streaming & OTT ── */
  {
    index: '01',
    name: 'Netflix',
    category: 'streaming',
    categoryLabel: 'STREAMING',
    note: 'Instant WhatsApp & email delivery · Replacement guarantee',
    plans: [
      { label: '1 month', pill: '1M', inr: 129, inrDisplay: '₹129', bdt: 175, bdtDisplay: '~৳175' },
      { label: '3 month', pill: '3M', inr: 329, inrDisplay: '₹329', bdt: 446, bdtDisplay: '~৳446' },
      { label: '6 month', pill: '6M', inr: 779, inrDisplay: '₹779', bdt: 1056, bdtDisplay: '~৳1,056' },
      { label: '12 month', pill: '12M', inr: 1399, inrDisplay: '₹1,399', bdt: 1897, bdtDisplay: '~৳1,897' },
      { label: 'Full Account · 1 month', pill: 'FULL 1M', inr: 549, inrDisplay: '₹549', bdt: 744, bdtDisplay: '~৳744' },
      { label: 'Full Account · 12 month', pill: 'FULL 12M', inr: 5999, inrDisplay: '₹5,999', bdt: 8133, bdtDisplay: '~৳8,133' },
    ],
  },
  {
    index: '02',
    name: 'Prime Video',
    category: 'streaming',
    categoryLabel: 'STREAMING',
    note: 'Instant WhatsApp & email delivery · Replacement guarantee',
    plans: [
      { label: '6 month', pill: '6M', inr: 239, inrDisplay: '₹239', bdt: 324, bdtDisplay: '~৳324' },
      { label: 'Personal · 6 month', pill: 'PERSONAL 6M', inr: 349, inrDisplay: '₹349', bdt: 473, bdtDisplay: '~৳473' },
      { label: '12 month', pill: '12M', inr: 399, inrDisplay: '₹399', bdt: 541, bdtDisplay: '~৳541' },
      { label: 'Personal · 12 month', pill: 'PERSONAL 12M', inr: 549, inrDisplay: '₹549', bdt: 744, bdtDisplay: '~৳744' },
    ],
  },
  {
    index: '03',
    name: 'JioHotstar',
    category: 'streaming',
    categoryLabel: 'STREAMING',
    note: 'Instant WhatsApp & email delivery · Replacement guarantee',
    plans: [
      { label: '1 month', pill: '1M', inr: 39, inrDisplay: '₹39', bdt: 53, bdtDisplay: '~৳53' },
      { label: '3 month', pill: '3M', inr: 129, inrDisplay: '₹129', bdt: 175, bdtDisplay: '~৳175' },
      { label: '6 month', pill: '6M', inr: 239, inrDisplay: '₹239', bdt: 324, bdtDisplay: '~৳324' },
      { label: '12 month', pill: '12M', inr: 349, inrDisplay: '₹349', bdt: 473, bdtDisplay: '~৳473' },
      { label: '4K · 12 month', pill: '4K 12M', inr: 499, inrDisplay: '₹499 (₹449 alt)', bdt: 677, bdtDisplay: '~৳677 (~৳609 alt)' },
    ],
  },
  {
    index: '04',
    name: 'Sony LIV',
    category: 'streaming',
    categoryLabel: 'STREAMING',
    note: 'Instant WhatsApp & email delivery · Replacement guarantee',
    plans: [
      { label: '1 month', pill: '1M', inr: 49, inrDisplay: '₹49', bdt: 66, bdtDisplay: '~৳66' },
      { label: '6 month', pill: '6M', inr: 249, inrDisplay: '₹249', bdt: 338, bdtDisplay: '~৳338' },
      { label: '12 month', pill: '12M', inr: 349, inrDisplay: '₹349', bdt: 473, bdtDisplay: '~৳473' },
      { label: 'Personal · 12 month', pill: 'PERSONAL 12M', inr: 649, inrDisplay: '₹649', bdt: 880, bdtDisplay: '~৳880' },
    ],
  },
  {
    index: '05',
    name: 'ZEE5',
    category: 'streaming',
    categoryLabel: 'STREAMING',
    note: 'Instant WhatsApp & email delivery · Replacement guarantee',
    plans: [
      { label: '1 month', pill: '1M', inr: 49, inrDisplay: '₹49', bdt: 66, bdtDisplay: '~৳66' },
      { label: '6 month', pill: '6M', inr: 249, inrDisplay: '₹249', bdt: 338, bdtDisplay: '~৳338' },
      { label: '12 month', pill: '12M', inr: 299, inrDisplay: '₹299', bdt: 405, bdtDisplay: '~৳405' },
      { label: 'Personal · 12 month', pill: 'PERSONAL 12M', inr: 549, inrDisplay: '₹549', bdt: 744, bdtDisplay: '~৳744' },
    ],
  },
  {
    index: '06',
    name: 'Hoichoi',
    category: 'streaming',
    categoryLabel: 'STREAMING',
    note: 'Instant WhatsApp & email delivery · Replacement guarantee',
    plans: [
      { label: '1 month', pill: '1M', inr: 49, inrDisplay: '₹49', bdt: 66, bdtDisplay: '~৳66' },
      { label: '6 month', pill: '6M', inr: 189, inrDisplay: '₹189', bdt: 256, bdtDisplay: '~৳256' },
      { label: '12 month', pill: '12M', inr: 289, inrDisplay: '₹289', bdt: 392, bdtDisplay: '~৳392' },
    ],
  },
  {
    index: '07',
    name: 'Sun NXT',
    category: 'streaming',
    categoryLabel: 'STREAMING',
    note: 'Instant WhatsApp & email delivery · Replacement guarantee',
    plans: [
      { label: '1 month', pill: '1M', inr: 39, inrDisplay: '₹39', bdt: 53, bdtDisplay: '~৳53' },
    ],
  },
  {
    index: '08',
    name: 'EPIC ON',
    category: 'streaming',
    categoryLabel: 'STREAMING',
    note: 'Instant WhatsApp & email delivery · Replacement guarantee',
    plans: [
      { label: '1 month', pill: '1M', inr: 49, inrDisplay: '₹49', bdt: 66, bdtDisplay: '~৳66' },
      { label: '6 month', pill: '6M', inr: 219, inrDisplay: '₹219', bdt: 297, bdtDisplay: '~৳297' },
    ],
  },

  /* ── Category 2: YouTube & Music ── */
  {
    index: '09',
    name: 'YouTube Premium',
    category: 'youtube-music',
    categoryLabel: 'YOUTUBE & MUSIC',
    note: 'Instant WhatsApp & email delivery · Replacement guarantee',
    plans: [
      { label: '1 month', pill: '1M', inr: 39, inrDisplay: '₹39', bdt: 53, bdtDisplay: '~৳53' },
      { label: 'Family · 1 month', pill: 'FAMILY 1M', inr: 99, inrDisplay: '₹99', bdt: 134, bdtDisplay: '~৳134' },
      { label: '6 month', pill: '6M', inr: 549, inrDisplay: '₹549', bdt: 744, bdtDisplay: '~৳744' },
      { label: '12 month', pill: '12M', inr: 999, inrDisplay: '₹999', bdt: 1354, bdtDisplay: '~৳1,354' },
    ],
  },
  {
    index: '10',
    name: 'Spotify',
    category: 'youtube-music',
    categoryLabel: 'YOUTUBE & MUSIC',
    note: 'Instant WhatsApp & email delivery · Replacement guarantee',
    plans: [
      { label: '6 month', pill: '6M', inr: 589, inrDisplay: '₹589', bdt: 799, bdtDisplay: '~৳799' },
      { label: '12 month', pill: '12M', inr: 979, inrDisplay: '₹979', bdt: 1327, bdtDisplay: '~৳1,327' },
    ],
  },

  /* ── Category 3: Software, Design & AI Tools ── */
  {
    index: '11',
    name: 'ChatGPT',
    category: 'software-ai',
    categoryLabel: 'SOFTWARE & AI',
    note: 'ChatGPT Plus activation · Replacement guarantee',
    plans: [
      { label: '1 month', pill: '1M', inr: 749, inrDisplay: '₹749', bdt: 1015, bdtDisplay: '~৳1,015' },
    ],
  },
  {
    index: '12',
    name: 'Canva Edu Pro',
    category: 'software-ai',
    categoryLabel: 'SOFTWARE & AI',
    note: 'Instant activation · Replacement guarantee',
    plans: [
      { label: '1 month', pill: '1M', inr: 89, inrDisplay: '₹89', bdt: 121, bdtDisplay: '~৳121' },
      { label: '12 month', pill: '12M', inr: 299, inrDisplay: '₹299', bdt: 405, bdtDisplay: '~৳405' },
    ],
  },
  {
    index: '13',
    name: 'Adobe Creative Cloud',
    category: 'software-ai',
    categoryLabel: 'SOFTWARE & AI',
    note: 'Full Creative Suite activation · Replacement guarantee',
    plans: [
      { label: '1 month', pill: '1M', inr: 699, inrDisplay: '₹699', bdt: 948, bdtDisplay: '~৳948' },
      { label: '4 month', pill: '4M', inr: 1749, inrDisplay: '₹1,749', bdt: 2371, bdtDisplay: '~৳2,371' },
      { label: '12 month', pill: '12M', inr: 4199, inrDisplay: '₹4,199 / ₹4,249', bdt: 5693, bdtDisplay: '~৳5,693 / ~৳5,759' },
    ],
  },
  {
    index: '14',
    name: 'Adobe Acrobat Pro DC',
    category: 'software-ai',
    categoryLabel: 'SOFTWARE & AI',
    note: 'Lifetime license key · No subscription',
    plans: [
      { label: '2019 · Lifetime', pill: '2019 LT', inr: 1499, inrDisplay: '₹1,499', bdt: 2032, bdtDisplay: '~৳2,032' },
      { label: '2020 · Lifetime', pill: '2020 LT', inr: 1499, inrDisplay: '₹1,499', bdt: 2032, bdtDisplay: '~৳2,032' },
    ],
  },
  {
    index: '15',
    name: 'InVideo Studio',
    category: 'software-ai',
    categoryLabel: 'SOFTWARE & AI',
    note: 'Premium plan activation · Replacement guarantee',
    plans: [
      { label: '12 month', pill: '12M', inr: 2599, inrDisplay: '₹2,599', bdt: 3524, bdtDisplay: '~৳3,524' },
    ],
  },
  {
    index: '16',
    name: 'Envato Elements',
    category: 'software-ai',
    categoryLabel: 'SOFTWARE & AI',
    note: 'Downloader access · Replacement guarantee',
    plans: [
      { label: '12 month', pill: '12M', inr: 5499, inrDisplay: '₹5,499', bdt: 7455, bdtDisplay: '~৳7,455' },
    ],
  },
  {
    index: '17',
    name: 'Autodesk',
    category: 'software-ai',
    categoryLabel: 'SOFTWARE & AI',
    note: 'All Apps access · Replacement guarantee',
    plans: [
      { label: 'All Apps · 12 month', pill: 'ALL 12M', inr: 1199, inrDisplay: '₹1,199', bdt: 1626, bdtDisplay: '~৳1,626' },
      { label: '250 Users Panel · 12 month', pill: '250U 12M', inr: 4999, inrDisplay: '₹4,999', bdt: 6777, bdtDisplay: '~৳6,777' },
      { label: '3000 Users Panel · 36 month', pill: '3000U 36M', inr: 7999, inrDisplay: '₹7,999', bdt: 10845, bdtDisplay: '~৳10,845' },
    ],
  },
];
