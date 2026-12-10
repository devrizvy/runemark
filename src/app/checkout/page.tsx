import type { Metadata } from "next";
import { Suspense } from "react";

import CheckoutForm from "@/components/checkout/checkout-form";
import { getCatalog } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Checkout — Runemark",
  description:
    "Confirm your Runemark order: plan, price in BDT, and contact details for instant delivery.",
};

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default function CheckoutPage(props: PageProps<"/checkout">) {
  return (
    <Suspense fallback={null}>
      <Checkout searchParams={props.searchParams} />
    </Suspense>
  );
}

async function Checkout({
  searchParams,
}: Pick<PageProps<"/checkout">, "searchParams">) {
  const params = await searchParams;
  const catalog = getCatalog();
  const product = catalog.products.find(
    (p) => p.isActive && p.slug === first(params.product),
  );
  const variant =
    product?.variants.find((v) => v.id === first(params.variant)) ??
    product?.variants[0];

  return <CheckoutForm product={product} variant={variant} />;
}
