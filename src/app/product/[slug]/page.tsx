import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import PlatformCard from "@/components/ott/platform-card";
import PlanPicker from "@/components/product/plan-picker";
import ProductMark from "@/components/product/product-mark";
import RelatedLinksSection from "@/components/sections/related-links-section";
import { getCatalogForClient } from "@/data/catalog";
import { billingSummary } from "@/lib/product";
import { formatPrice } from "@/lib/utils";

// This route reads params outside Suspense; allow blocking navigation rather
// than the instant-shell warning.
export const instant = false;

/** Pre-render one details page per active catalog product. */
export function generateStaticParams() {
  return getCatalogForClient()
    .products.filter((p) => p.isActive)
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getCatalogForClient().products.find(
    (p) => p.isActive && p.slug === slug,
  );
  return {
    title: product ? `${product.name} — Runemark` : "Runemark",
    description:
      product?.tagline ??
      product?.variants[0]?.description.split(/\n/)[0] ??
      "Digital subscriptions from the Runemark catalog, priced in BDT.",
  };
}

const ASSURANCES = [
  {
    title: "On-site checkout",
    body: "Confirm your order on Runemark in BDT without leaving the site.",
  },
  {
    title: "Instant digital delivery",
    body: "Your access is delivered digitally so the plan is ready to use right away.",
  },
  {
    title: "Replacement guarantee",
    body: "Every digital order is backed by a replacement guarantee for its full term.",
  },
] as const;

/** View-details page: product masthead, interactive plan picker, and the
 *  surrounding catalog. Data comes from the server catalog payload. */
export default async function ProductDetailsPage({
  params,
}: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const catalog = getCatalogForClient();
  const product = catalog.products.find(
    (p) => p.isActive && p.slug === slug,
  );
  if (!product) notFound();

  const category = catalog.categories.find((c) => c.id === product.categoryId);
  const fromVariant =
    product.variants.length > 0
      ? product.variants.reduce((a, b) =>
          b.priceBdt < a.priceBdt ? b : a,
        )
      : null;

  // Siblings: same category first, padded with the rest of the catalog.
  const activeProducts = catalog.products.filter((p) => p.isActive);
  const sameCategory = activeProducts.filter(
    (p) => p.id !== product.id && p.categoryId === product.categoryId,
  );
  const others = activeProducts.filter(
    (p) => p.id !== product.id && !sameCategory.includes(p),
  );
  const siblings = [...sameCategory, ...others].slice(0, 3);

  return (
    <>
      <section className="border-b border-[#24242C] bg-[#0A0A0D]">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          {/* Breadcrumb row */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-between gap-3 border-b border-[#24242C] py-4 font-chrome text-[13px]"
          >
            <Link
              href="/#catalog"
              className="rounded-[4px] inline-flex h-8 items-center text-[#94A3B8] transition-colors duration-150 hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
            >
              Back to catalog
            </Link>
            <span className="flex flex-wrap items-center gap-2 text-[#94A3B8]">
              <span>{category?.name ?? "Catalog"}</span>
              {product.bestSelling ? (
                <span className="border border-[#FF5722] px-2 py-0.5 text-[11px] font-bold text-[#FF5722]">
                  Best selling
                </span>
              ) : null}
            </span>
          </nav>

          {/* Masthead: identity left, pitch + price entry right */}
          <div className="grid gap-8 py-10 md:py-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:items-end lg:gap-16">
            <div className="min-w-0">
              <div className="flex items-center gap-4 md:gap-5">
                <ProductMark
                  product={{
                    id: product.id,
                    name: product.name,
                    iconUrl: product.iconUrl,
                  }}
                />
                <p className="min-w-0 font-chrome text-[13px] leading-relaxed text-[#94A3B8]">
                  {product.variants.length > 0
                    ? `${product.variants.length} plan${
                        product.variants.length === 1 ? "" : "s"
                      } · ${billingSummary(product.variants)}`
                    : "Plans coming soon"}
                </p>
              </div>
              <h1 className="mt-6 [overflow-wrap:anywhere] font-display text-[clamp(2.75rem,2rem+5vw,5.5rem)] font-semibold leading-[0.98] text-[#F8FAFC]">
                {product.name}
                <span className="text-[#FF5722]">.</span>
              </h1>
            </div>
            <div className="min-w-0 lg:border-l lg:border-[#24242C] lg:pl-8">
              <p className="[text-wrap:pretty] max-w-md text-base leading-relaxed text-[#94A3B8] md:text-lg">
                {product.tagline ??
                  "A digital subscription from the Runemark catalog, priced in BDT."}
              </p>
              {fromVariant ? (
                <p className="mt-5 font-chrome text-[13px] text-[#94A3B8]">
                  Starting at{" "}
                  <span className="font-semibold tabular-nums text-[#F8FAFC]">
                    {formatPrice(fromVariant.priceBdt)} BDT
                  </span>
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <PlanPicker key={product.id} product={product} />

      {/* Assurance ledger */}
      <section className="border-b border-[#24242C] bg-[#0A0A0D]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-6 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="font-display text-[clamp(2.25rem,1.6rem+2vw,3rem)] font-semibold leading-[1.1] [text-wrap:balance] text-[#F8FAFC]">
              Order with <span className="text-[#FF5722]">confidence.</span>
            </h2>
            <p className="[text-wrap:pretty] mt-4 max-w-md text-base leading-relaxed text-[#94A3B8]">
              The same standard on every plan in the Runemark catalog.
            </p>
          </div>
          <dl className="border-t border-[#24242C]">
            {ASSURANCES.map((item) => (
              <div
                key={item.title}
                className="grid gap-2 border-b border-[#24242C] py-5 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-6"
              >
                <dt className="font-chrome text-[14px] font-semibold text-[#F8FAFC]">
                  {item.title}
                </dt>
                <dd className="[overflow-wrap:anywhere] text-[14px] leading-relaxed text-[#94A3B8]">
                  {item.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* You might also want — same category first */}
      {siblings.length > 0 && (
        <section className="border-b border-[#24242C] bg-[#0A0A0D]">
          <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#24242C] pb-6">
              <h2 className="font-display text-[clamp(2.25rem,1.6rem+2vw,3rem)] font-semibold leading-[1.1] [text-wrap:balance] text-[#F8FAFC]">
                You might{" "}
                <span className="text-[#FF5722]">also want.</span>
              </h2>
              <Link
                href="/#catalog"
                className="rounded-[4px] inline-flex h-8 items-center font-chrome text-[13px] text-[#94A3B8] transition-colors duration-150 hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
              >
                Browse the catalog
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-px border border-[#24242C] bg-[#24242C] md:grid-cols-3">
              {siblings.map((sibling) => (
                <PlatformCard key={sibling.id} product={sibling} />
              ))}
            </div>
          </div>
        </section>
      )}

      <RelatedLinksSection />
    </>
  );
}
