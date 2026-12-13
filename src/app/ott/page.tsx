import type { Metadata } from "next";

import OttCatalogSection from "@/components/sections/ott-catalog-section";
import RelatedLinksSection from "@/components/sections/related-links-section";
import { getCatalog } from "@/data/catalog";

export const metadata: Metadata = {
  title: "OTT Vault — Runemark",
};

/** OTT Vault — the full catalog, then the rest of Runemark. */
export default function OttPage() {
  const catalog = getCatalog();

  return (
    <>
      <OttCatalogSection catalogData={catalog} />
      <RelatedLinksSection />
    </>
  );
}
