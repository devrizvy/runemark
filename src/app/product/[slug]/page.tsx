import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import PlatformCard from "@/components/ott/platform-card";
import RelatedLinksSection from "@/components/sections/related-links-section";
import { getCatalogForClient } from "@/data/catalog";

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
  const product = getCatalogForClient().products.find((p) => p.isActive && p.slug === slug);
  return { title: product ? `${product.name} — Runemark` : "Runemark" };
}

/** View-details page: the product, its features, and every plan to choose from. */
export default async function ProductDetailsPage({
  params,
}: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const product = getCatalogForClient().products.find(
    (p) => p.isActive && p.slug === slug,
  );
  if (!product) notFound();

  // Descriptions repeat product + plan on the first two lines, then one feature per line.
  // shortcut: data-shape assumption; move features into structured JSON fields if the shape changes.
  const fromVariant = product.variants.reduce((a, b) =>
    b.priceBdt < a.priceBdt ? b : a,
  );
  const accessLabel = fromVariant.accessType.replace(/_/g, " ").toUpperCase();
  const [featureBlock, ...prose] = fromVariant.description.split(/\n{2,}/);
  const features = featureBlock
    .split("\n")
    .slice(2)
    .filter((line) => line.trim());

  // Sibling products: same category first, padded with the rest of the catalog.
  const catalog = getCatalogForClient();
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
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-16 md:px-6">
        <Link
          href="/#catalog"
          className="inline-block py-2 font-mono text-[14px] uppercase text-[#94A3B8] transition-colors duration-150 hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
        >
          ← Back to catalog
        </Link>

        {/* Brand + name */}
        <div className="mt-10 flex items-center gap-5" data-reveal>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.iconUrl}
            alt=""
            width={64}
            height={64}
            className="h-14 w-14 shrink-0 object-contain"
            draggable={false}
          />
          <h1 className="font-display text-[clamp(2.25rem,1.6rem+3.4vw,3.75rem)] font-semibold text-[#F8FAFC]">
            {product.name}
          </h1>
        </div>
        <p className="mt-3 font-mono text-[14px] uppercase text-[#94A3B8]" data-reveal>
          {accessLabel} · {product.variants.length} PLANS
        </p>

        {/* Features + plans */}
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[2fr_3fr]">
          {/* Left: features & description */}
          <div data-reveal>
            {features.length > 0 && (
              <ul className="border border-[#24242C] font-mono text-[14px] text-[#94A3B8]">
                {features.map((feature, i) => (
                  <li
                    key={`${feature}-${i}`}
                    className="border-b border-[#24242C] px-4 py-2.5 last:border-b-0"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            )}
            {prose.map((paragraph, i) => (
              <p
                key={i}
                className="mt-4 max-w-md font-inter text-sm leading-relaxed text-[#94A3B8]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Right: every plan, number first then BDT */}
          <div data-reveal>
            <p className="font-mono text-[14px] uppercase text-[#94A3B8]">
              CHOOSE YOUR PLAN
            </p>
            <ul
              className="mt-4 border border-[#24242C]"
              aria-label={`${product.name} plans`}
            >
              {product.variants.map((variant) => (
                <li
                  key={variant.id}
                  className="group flex flex-wrap items-center justify-between gap-3 border-b border-[#24242C] bg-[#0A0A0D] px-5 py-4 transition-colors duration-150 last:border-b-0 hover:bg-[#141419]"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[14px] text-[#F8FAFC]">
                      {variant.label}
                      {!variant.inStock && (
                        <span className="ml-2 uppercase text-[#FF5722]">
                          OUT OF STOCK
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-4">
                    <p className="font-mono text-xl font-semibold tabular-nums text-[#F8FAFC]">
                      {variant.priceBdt.toLocaleString("en-IN")}{" "}
                      <span className="text-[14px] font-medium text-[#94A3B8]">
                        BDT
                      </span>
                    </p>
                    {variant.inStock && (
                      <Link
                        href={`/checkout?product=${product.slug}&variant=${variant.id}`}
                        className="inline-flex h-10 items-center whitespace-nowrap border border-[#3A3A46] bg-[#FF5722] px-5 font-mono text-[14px] font-bold uppercase text-[#0A0A0D] transition-colors duration-150 hover:bg-[#F8FAFC] hover:border-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
                      >
                        Order{' '}
                        <span
                          aria-hidden="true"
                          className="inline-block transition-transform duration-150 group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>

    {/* You might also want — same category first */}
    {siblings.length > 0 && (
      <section className="border-b border-[#24242C] bg-[#0A0A0D]">
        <div className="mx-auto max-w-7xl px-4 pb-24 pt-20 md:px-6">
          <h2 className="font-display text-[clamp(2.25rem,1.6rem+2vw,3rem)] font-semibold text-[#F8FAFC]">
            You might{" "}
            <span className="text-[#FF5722]">also want.</span>
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-px border border-[#24242C] bg-[#24242C] md:grid-cols-3">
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
