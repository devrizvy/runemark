import type { Metadata } from "next";
import { Suspense } from "react";

import ComboBuilder from "@/components/combo/combo-builder";
import { getCatalogForClient } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Build Combo — Runemark",
};

function BuilderFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-12 md:px-6">
      <div className="grid grid-cols-1 gap-px border border-[#24242C] bg-[#24242C] md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex min-h-[220px] flex-col justify-end bg-[#0A0A0D] p-6"
          >
            <div className="h-4 w-1/2 bg-[#141419]" />
            <div className="mt-3 h-3 w-3/4 bg-[#141419]" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Build Combo — assemble multi-product bundles with tiered BDT discounts. */
export default function ComboPage() {
  const catalog = getCatalogForClient();

  return (
    <main>
      <Suspense fallback={<BuilderFallback />}>
        <ComboBuilder catalog={catalog} />
      </Suspense>
    </main>
  );
}
