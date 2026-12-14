import catalogJson from '@/data/demo-catalog.json';
import type {
  CatalogResponse,
  PublicCatalogResponse,
} from '@/types/catalog';

/**
 * Typed accessor for the demo catalog dataset.
 *
 * The JSON module is widened to `string` for its literal unions (e.g.
 * `billingType`), so it is cast once here rather than at every call site.
 * `GET /api/catalog` serves the same payload for client-side consumers.
 */
export function getCatalog(): CatalogResponse {
  return catalogJson as unknown as CatalogResponse;
}

/** Client-safe catalog: strips supplierCostInr so internal INR costs never
 *  reach any "use client" component payload. */
export function getCatalogForClient(): PublicCatalogResponse {
  const catalog = getCatalog();
  return {
    ...catalog,
    products: catalog.products.map((product) => ({
      ...product,
      variants: product.variants.map((variant) => {
        // Strip supplierCostInr: internal INR costs never reach client payloads.
        const { supplierCostInr: _supplierCostInr, ...publicVariant } =
          variant;
        void _supplierCostInr;
        return publicVariant;
      }),
    })),
  };
}
