"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import type { PublicProduct } from "@/types/catalog";
import { flyToCombo } from "@/lib/fly-to-combo";
import {
  COMBO_PRESETS,
  calculateComboPricing,
  resolvePresetSelections,
  snapSkusToDuration,
  suggestPairing,
} from "@/data/combo-rules";

import ComboPresets from "@/components/combo/combo-presets";
import ComboProgress from "@/components/combo/combo-progress";
import ComboControls, {
  type SyncDuration,
} from "@/components/combo/combo-controls";
import ComboProductCard from "@/components/combo/combo-product-card";
import {
  ComboMobileBar,
  ComboSummaryBar,
} from "@/components/combo/combo-tray";

/** Interactive combo builder: URL-synced SKUs, tiered discounts, sticky tray.
 *  The URL (?skus=…) is the initial source of truth; after the first
 *  interaction an override takes over, and every change rewrites the URL. */
export default function ComboBuilder({
  catalog,
}: {
  catalog: {
    categories: { id: string; slug: string; name: string; sortOrder: number }[];
    products: PublicProduct[];
  };
}) {
  const products = catalog.products;
  const router = useRouter();
  const searchParams = useSearchParams();

  /* ─── Selection: URL-following until the first interaction ─── */
  const [overrideSkus, setOverrideSkus] = useState<string[] | null>(null);

  const skus = useMemo(() => {
    if (overrideSkus) return overrideSkus;
    // Follow the URL, validated: in-stock SKUs only, one variant per product.
    const seenProducts = new Set<string>();
    const out: string[] = [];
    for (const sku of (searchParams.get("skus") ?? "").split(",")) {
      if (!sku) continue;
      const product = products.find((p) =>
        p.variants.some((v) => v.sku === sku && v.inStock),
      );
      if (!product || seenProducts.has(product.id)) continue;
      seenProducts.add(product.id);
      out.push(sku);
    }
    return out;
  }, [overrideSkus, searchParams, products]);

  const selections = useMemo(() => {
    const seenProducts = new Set<string>();
    const out: {
      product: PublicProduct;
      variant: (typeof products)[number]["variants"][number];
    }[] = [];
    for (const sku of skus) {
      const product = products.find((p) =>
        p.variants.some((v) => v.sku === sku),
      );
      const variant = product?.variants.find((v) => v.sku === sku);
      if (!product || !variant) continue;
      if (seenProducts.has(product.id)) continue;
      seenProducts.add(product.id);
      out.push({ product, variant });
    }
    return out;
  }, [products, skus]);

  const pricing = useMemo(() => calculateComboPricing(selections), [selections]);

  /* ─── Keep ?skus= in sync (no scroll jump) ─── */
  useEffect(() => {
    const query = skus.length ? `?skus=${skus.join(",")}` : "";
    if (window.location.search !== query) {
      router.replace(`/combo${query}`, { scroll: false });
    }
  }, [skus, router]);

  /* ─── Selection ops ───
     Every mutation re-applies the duration sync (when a cycle is chosen) so
     the SYNC control never lies about the bundle. */

  /** Clicking the active variant removes it; clicking another variant of the
   *  same product replaces it. One active variant per product. */
  const selectOrToggle = (sku: string, source?: Element | null) => {
    const product = products.find((p) => p.variants.some((v) => v.sku === sku));
    if (!product) return;
    const sameProductSkus = new Set(product.variants.map((v) => v.sku));
    const activeSku = skus.find((s) => sameProductSkus.has(s));
    const cleaned = skus.filter((s) => !sameProductSkus.has(s));
    const adding = activeSku !== sku;
    const next = adding ? [...cleaned, sku] : cleaned;
    setOverrideSkus(
      syncDuration === "off"
        ? next
        : snapSkusToDuration(next, products, Number(syncDuration.replace("M", ""))),
    );
    // Basket fly: only on a genuine add (sync may swallow the pick when the
    // chosen cycle is unavailable, so guard on selection delta).
    if (adding) flyToCombo(source ?? null);
  };

  const remove = (sku: string) => {
    const sameProductSkus = new Set(
      products
        .filter((p) => p.variants.some((v) => v.sku === sku))
        .flatMap((p) => p.variants.map((v) => v.sku)),
    );
    setOverrideSkus(skus.filter((s) => !sameProductSkus.has(s)));
  };

  const clear = () => setOverrideSkus([]);

  const loadKit = (kitSkus: string[]) => setOverrideSkus(kitSkus);

  /* ─── Duration sync: snap selected subscriptions to one cycle ─── */
  const [syncDuration, setSyncDuration] = useState<SyncDuration>("off");
  const applySync = (value: SyncDuration) => {
    setSyncDuration(value);
    const months = Number(value.replace("M", ""));
    if (!months) return;
    setOverrideSkus(snapSkusToDuration(skus, products, months));
  };

  /* ─── Filters ─── */
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [bestOnly, setBestOnly] = useState(false);

  const filtered = useMemo(
    () =>
      products
        .filter(
          (p) =>
            p.isActive &&
            (category === "all" ||
              catalog.categories.find((c) => c.id === p.categoryId)?.slug ===
                category) &&
            (!bestOnly || p.bestSelling) &&
            p.name.toLowerCase().includes(query.trim().toLowerCase()),
        )
        .sort((a, b) => a.name.localeCompare(b.name)),
    [products, category, bestOnly, query, catalog.categories],
  );

  /* ─── Presets ─── */
  const presets = useMemo(
    () =>
      COMBO_PRESETS.map((preset) => {
        const items = resolvePresetSelections(
          preset,
          products,
          catalog.categories,
        );
        const kitPricing = calculateComboPricing(items);
        return {
          preset,
          items,
          subtotalBdt: kitPricing.subtotalBdt,
          totalBdt: kitPricing.totalBdt,
          discountPercent: kitPricing.discountPercent,
        };
      }),
    [products, catalog.categories],
  );

  /* ─── Upsell suggestion ─── */
  const suggestion = useMemo(
    () =>
      selections.length > 0 && pricing.itemCount < 4
        ? suggestPairing(products, catalog.categories, selections)
        : null,
    [products, catalog.categories, selections, pricing.itemCount],
  );

  return (
    <div className="pb-28 lg:pb-24">
      {/* ─── Sticky summary bar (desktop) ─── */}
      <ComboSummaryBar
        wrapperClass="hidden lg:block"
        selections={selections}
        pricing={pricing}
        suggestion={suggestion}
        onRemove={remove}
        onClear={clear}
        onAddSuggestion={() => {
          if (suggestion) selectOrToggle(suggestion.variant.sku);
        }}
      />

      <div className="mx-auto max-w-7xl px-4 pt-12 md:px-6">
        {/* ─── Page heading ─── */}
        <h1 className="font-display text-[clamp(2.25rem,1.6rem+2vw,3rem)] font-semibold leading-[1.1] [text-wrap:balance] text-[#F8FAFC]">
          Build <span className="text-[#FF5722]">combo.</span>
        </h1>
        <p className="mt-4 max-w-md font-chrome text-sm leading-relaxed text-[#94A3B8]">
          Stack any plans from the catalog — 8% off at two apps, 12% at three,
          15% at four. The summary does the math.
        </p>

        {/* ─── Preset strip ─── */}
        <h2 className="mt-10 font-display text-xl font-semibold text-[#F8FAFC]">
          Starter kits
        </h2>
        <ComboPresets presets={presets} activeSkus={skus} onLoad={loadKit} />

        {/* ─── Tiered progress ─── */}
        <div className="mt-10">
          <ComboProgress itemCount={selections.length} pricing={pricing} />
        </div>

        {/* ─── Controls ─── */}
        <div className="mt-8 border border-[#24242C] p-4 md:p-6">
          <ComboControls
            categories={catalog.categories}
            activeCategory={category}
            onCategory={setCategory}
            query={query}
            onQuery={setQuery}
            bestOnly={bestOnly}
            onBestOnly={setBestOnly}
            syncDuration={syncDuration}
            onSyncDuration={applySync}
          />
        </div>

        {/* ─── Product list (pure vertical) ─── */}
        <div className="mt-8 flex flex-col divide-y divide-[#24242C]">
          {filtered.map((product) => {
            const selectedVariant = selections.find(
              (s) => s.product.id === product.id,
            );
            return (
              <ComboProductCard
                key={product.id}
                product={product}
                categoryLabel={catalog.categories.find((c) => c.id === product.categoryId)?.name ?? ""}
                selectedSku={selectedVariant?.variant.sku ?? null}
                onSelect={selectOrToggle}
              />
            );
          })}
          {filtered.length === 0 ? (
            <p className="col-span-full py-12 text-center font-chrome text-[14px] uppercase text-[#3A3A46]">
              No products match the filters.
            </p>
          ) : null}
        </div>
      </div>

      {/* Mobile bottom bar + sheet */}
      <div className="lg:hidden">
        <ComboMobileBar
          selections={selections}
          pricing={pricing}
          suggestion={suggestion}
          onRemove={remove}
          onClear={clear}
          onAddSuggestion={() => {
            if (suggestion) selectOrToggle(suggestion.variant.sku);
          }}
        />
      </div>
    </div>
  );
}
