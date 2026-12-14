/** Strict TypeScript interfaces for the demo catalog JSON payload. */

export interface CatalogMeta {
  currency: string;
  baseCurrency: string;
  exchangeRateInrToBdt: number;
  rateDate: string;
  totalCategories: number;
  totalProducts: number;
  totalVariants: number;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  sortOrder: number;
}

export interface ProductVariant {
  id: string;
  sku: string;
  label: string;
  billingType: 'subscription' | 'one_time';
  durationMonths: number;
  accessType: string;
  edition?: string;
  supplierCostInr: number;
  priceBdt: number;
  inStock: boolean;
  description: string;
}

export interface Product {
  id: string;
  categoryId: string;
  slug: string;
  name: string;
  iconUrl: string;
  /** One-line description shown under the logo on catalog cards. */
  tagline?: string;
  isActive: boolean;
  /** Editorially marked in the demo catalog; powers the BEST SELLING tag. */
  bestSelling?: boolean;
  variants: ProductVariant[];
}

export interface CatalogResponse {
  meta: CatalogMeta;
  categories: Category[];
  products: Product[];
}

/** Client-safe shapes: supplierCostInr is stripped before any "use client" component. */
export type PublicProductVariant = Omit<ProductVariant, "supplierCostInr">;
export type PublicProduct = Omit<Product, "variants"> & {
  variants: PublicProductVariant[];
};
export type PublicCatalogResponse = Omit<CatalogResponse, "products"> & {
  products: PublicProduct[];
};
