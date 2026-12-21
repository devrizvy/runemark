"use client";

import { useState } from "react";

import { PRODUCT_BRAND_COLORS } from "@/data/brand-colors";
import type { PublicProduct } from "@/types/catalog";

/** Framed product mark with a brand-colour initial fallback if the logo
 *  fails to load. */
export default function ProductMark({
  product,
}: {
  product: Pick<PublicProduct, "id" | "name" | "iconUrl">;
}) {
  const [failed, setFailed] = useState(false);
  const brandColor = PRODUCT_BRAND_COLORS[product.id] ?? "#FF5722";

  return (
    <span className="flex h-16 w-16 shrink-0 items-center justify-center border border-[#24242C] bg-[#141419] md:h-20 md:w-20">
      {failed ? (
        <span
          aria-hidden="true"
          className="font-chrome text-2xl font-bold"
          style={{ color: brandColor }}
        >
          {product.name.charAt(0)}
        </span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={product.iconUrl}
          alt=""
          width={48}
          height={48}
          draggable={false}
          onError={() => setFailed(true)}
          className="h-10 w-10 object-contain md:h-12 md:w-12"
        />
      )}
    </span>
  );
}
