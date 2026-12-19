"use client";

import { useState } from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import type { PublicProduct, PublicProductVariant } from "@/types/catalog";
import type {
  ComboPricing,
  ComboSelection,
} from "@/data/combo-rules";

/* ─── Props ─── */

interface CheckoutFormProps {
  product?: PublicProduct;
  variant?: PublicProductVariant;
  /** Combo handoff from /combo — itemized order with tiered discount. */
  combo?: {
    items: ComboSelection[];
    pricing: ComboPricing;
  };
}

/* ─── Form fields ─── */

const FIELDS = [
  { id: "name", label: "Full name", type: "text", placeholder: "Your name" },
  {
    id: "email",
    label: "Email",
    type: "email",
    placeholder: "you@example.com",
  },
  {
    id: "phone",
    label: "Phone / WhatsApp",
    type: "tel",
    placeholder: "+880 1XXX XXXXXX",
  },
] as const;

/* ─── Helpers ─── */

function formatBdt(amount: number): string {
  return `৳${amount.toLocaleString("en-IN")}`;
}

function validate(values: Record<string, string>): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!values.name.trim()) errors.name = "Enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim()))
    errors.email = "Enter a valid email address.";
  if (values.phone.replace(/\D/g, "").length < 8)
    errors.phone = "Enter a reachable phone number.";
  return errors;
}

/* ─── Component ─── */

/** Demo on-site checkout: order summary plus contact capture; payment ships next. */
export default function CheckoutForm({
  product,
  variant,
  combo,
}: CheckoutFormProps) {
  const [values, setValues] = useState<Record<string, string>>({
    name: "",
    email: "",
    phone: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [reference, setReference] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const comboMode = Boolean(combo && combo.items.length > 0);

  if (!comboMode && (!product || !variant)) {
    return (
      <section className="border-b border-[#24242C]">
        <div className="mx-auto max-w-7xl px-4 py-24 md:px-6 md:py-32">
          <p className="font-chrome text-[14px] font-medium uppercase text-[#94A3B8]">
            CHECKOUT
          </p>
          <h1 className="mt-6 max-w-2xl font-heading text-[clamp(2.25rem,1.6rem+2vw,3rem)] font-semibold text-[#F8FAFC] md:leading-[1.05]">
            Pick a plan <span className="text-[#FF5722]">first.</span>
          </h1>
          <p className="[text-wrap:pretty] mt-6 max-w-xl text-base leading-relaxed text-[#94A3B8]">
            Choose a platform and plan from the digital catalog, then checkout
            opens with that order.
          </p>
          <Link
            href="/#catalog"
            className="mt-10 inline-flex h-11 items-center border border-[#3A3A46] px-5 font-chrome text-[14px] font-bold uppercase text-[#F8FAFC] transition-colors duration-150 hover:border-[#FF5722] hover:bg-[#FF5722] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
          >
            BROWSE CATALOG
          </Link>
        </div>
      </section>
    );
  }

  const accessLabel = comboMode
    ? ""
    : variant!.accessType.replace(/_/g, " ").toUpperCase();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    // Demo processing beat — shimmer sweeps the CTA before the reference.
    // Demo reference until order storage exists; not a payment confirmation.
    setPending(true);
    window.setTimeout(() => {
      setPending(false);
      setReference(`RM-${Date.now().toString(36).toUpperCase()}`);
    }, 900);
  };

  /* ─── Order rows: single product or itemized combo ─── */
  const confirmationRows: [string, string][] = comboMode
    ? [
        ...combo!.items.map(
          ({ product, variant }) =>
            [product.name.toUpperCase(), `${variant.label} · ${variant.sku}`] as [
              string,
              string,
            ],
        ),
        ["TOTAL", `${combo!.pricing.totalBdt.toLocaleString("en-IN")} BDT`],
      ]
    : [
        ["PLATFORM", product!.name],
        ["PLAN", variant!.label],
        ["SKU", variant!.sku],
        ["TOTAL", `${variant!.priceBdt.toLocaleString("en-IN")} BDT`],
      ];

  const summaryRows: [string, string][] = comboMode
    ? [
        ["ITEMS", `${combo!.pricing.itemCount}`],
        ["ACCESS", "MIXED · SEE ITEMS"],
      ]
    : [
        ["PLATFORM", product!.name],
        ["PLAN", variant!.label],
        ["SKU", variant!.sku],
        ["ACCESS", accessLabel],
      ];

  return (
    <section className="border-b border-[#24242C] bg-[#0A0A0D]">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
        {/* Section Header */}
        <p className="font-chrome text-[14px] font-medium uppercase text-[#94A3B8]">
          CHECKOUT
        </p>
        <h1 className="mt-6 max-w-2xl font-heading text-[clamp(2.25rem,1.6rem+2vw,3rem)] font-semibold text-[#F8FAFC] md:leading-[1.05]">
          Confirm <span className="text-[#FF5722]">your order.</span>
        </h1>

        {reference ? (
          /* ─── Confirmation ─── */
          <div className="mt-12 max-w-xl border border-[#24242C]">
            <div className="border-b border-[#24242C] px-6 py-5">
              <p className="font-chrome text-[14px] uppercase text-[#94A3B8]">
                ORDER RECORDED
              </p>
              <p className="mt-2 font-chrome text-xl font-semibold tabular-nums text-[#FF5722]">
                {reference}
              </p>
            </div>
            <dl className="font-chrome text-[14px]">
              {confirmationRows.map(([term, value]) => (
                <div
                  key={term}
                  className={cn(
                    "flex items-baseline justify-between gap-3 border-b border-[#24242C] px-6 py-2.5",
                    term === "TOTAL" && "border-b-0",
                  )}
                >
                  <dt className={cn("uppercase", term === "TOTAL" ? "text-[#F8FAFC]" : "text-[#94A3B8]")}>
                    {term}
                  </dt>
                  <dd
                    className={cn(
                      "text-right text-[#F8FAFC]",
                      term === "TOTAL" && "font-semibold",
                    )}
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-[#24242C] px-6 py-5">
              <p className="font-inter text-sm leading-relaxed text-[#94A3B8]">
                Your order details are captured. Payment and delivery
                confirmation are the next steps. Nothing has been charged yet.
              </p>
              <Link
                href="/#catalog"
                className="mt-5 inline-flex h-11 items-center border border-[#3A3A46] px-5 font-chrome text-[14px] font-bold uppercase text-[#F8FAFC] transition-colors duration-150 hover:border-[#FF5722] hover:bg-[#FF5722] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
              >
                BACK TO CATALOG
              </Link>
            </div>
          </div>
        ) : (
          /* ─── Summary + Form ─── */
          <div className="mt-12 grid gap-px border border-[#24242C] bg-[#24242C] lg:grid-cols-[1fr_1.2fr]">
            {/* Order summary */}
            <div className="flex flex-col bg-[#0A0A0D]">
              <div className="border-b border-[#24242C] px-6 py-5">
                <p className="font-chrome text-[14px] uppercase text-[#94A3B8]">
                  ORDER SUMMARY
                </p>
              </div>
              <dl className="font-chrome text-[14px]">
                {summaryRows.map(([term, value]) => (
                  <div
                    key={term}
                    className="flex items-baseline justify-between gap-3 border-b border-[#24242C] px-6 py-2.5"
                  >
                    <dt className="uppercase text-[#94A3B8]">
                      {term}
                    </dt>
                    <dd className="text-right text-[#F8FAFC]">{value}</dd>
                  </div>
                ))}
              </dl>
              {comboMode ? (
                /* ─── Itemized combo order ─── */
                <div className="px-6 py-5">
                  <ul className="flex flex-col gap-3">
                    {combo!.items.map(({ product, variant }, i) => (
                      <li
                        key={variant.sku}
                        className="flex items-baseline justify-between gap-3 font-chrome text-[14px]"
                      >
                        <span className="min-w-0">
                          <span className="text-[#FF5722]">
                            {String(i + 1).padStart(2, "0")}{" "}
                          </span>
                          <span className="text-[#F8FAFC]">
                            {product.name}
                          </span>
                          <span className="block text-xs text-[#94A3B8]">
                            {variant.label}
                          </span>
                        </span>
                        <span className="shrink-0 tabular-nums text-[#F8FAFC]">
                          {variant.priceBdt.toLocaleString("en-IN")}{" "}
                          <span className="text-[10px] text-[#94A3B8]">BDT</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-col gap-2 border-t border-[#24242C] pt-4 font-chrome text-[14px]">
                    <div className="flex justify-between">
                      <span className="uppercase text-[#94A3B8]">Subtotal</span>
                      <span
                        className={cn(
                          "tabular-nums",
                          combo!.pricing.discountPercent > 0
                            ? "text-[#94A3B8] line-through"
                            : "text-[#F8FAFC]",
                        )}
                      >
                        {combo!.pricing.subtotalBdt.toLocaleString("en-IN")} BDT
                      </span>
                    </div>
                    {combo!.pricing.discountPercent > 0 ? (
                      <div className="flex justify-between">
                        <span className="uppercase text-[#FF5722]">
                          COMBO · −{combo!.pricing.discountPercent}%
                        </span>
                        <span className="tabular-nums text-[#FF5722]">
                          −{combo!.pricing.discountBdt.toLocaleString("en-IN")}{" "}
                          BDT
                        </span>
                      </div>
                    ) : null}
                    <div className="mt-1 flex justify-between border-t border-[#24242C] pt-3">
                      <span className="uppercase text-[#F8FAFC]">TOTAL</span>
                      <span className="text-xl font-semibold tabular-nums text-[#F8FAFC]">
                        {combo!.pricing.totalBdt.toLocaleString("en-IN")}{" "}
                        <span className="text-xs font-medium text-[#94A3B8]">
                          BDT
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-auto px-6 py-5">
                  <p className="font-chrome text-[14px] uppercase text-[#94A3B8]">
                    TOTAL · BDT
                  </p>
                  <p className="mt-2 font-chrome text-3xl font-semibold tabular-nums text-[#F8FAFC]">
                    {formatBdt(variant!.priceBdt)}
                  </p>
                </div>
              )}
            </div>

            {/* Contact form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#0A0A0D] px-6 py-6"
            >
              <div className="flex flex-col gap-5">
                {FIELDS.map(({ id, label, type, placeholder }) => (
                  <div key={id}>
                    <label
                      htmlFor={id}
                      className="font-chrome text-[14px] uppercase text-[#94A3B8]"
                    >
                      {label}
                    </label>
                    <input
                      id={id}
                      name={id}
                      type={type}
                      autoComplete={
                        id === "name"
                          ? "name"
                          : id === "email"
                            ? "email"
                            : "tel"
                      }
                      placeholder={placeholder}
                      value={values[id]}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, [id]: e.target.value }))
                      }
                      aria-invalid={Boolean(errors[id])}
                      aria-describedby={errors[id] ? `${id}-error` : undefined}
                      className="mt-2 w-full border border-[#24242C] bg-[#0A0A0D] px-3 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8] transition-colors duration-150 focus:border-[#3A3A46] focus:outline-none"
                    />
                    {errors[id] ? (
                      <p
                        id={`${id}-error`}
                        className="mt-1.5 font-chrome text-[14px] uppercase text-[#FF5722]"
                      >
                        {errors[id]}
                      </p>
                    ) : null}
                  </div>
                ))}

                <div>
                  <label
                    htmlFor="notes"
                    className="font-chrome text-[14px] uppercase text-[#94A3B8]"
                  >
                    Notes (optional)
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={3}
                    placeholder="Anything we should know"
                    value={values.notes}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, notes: e.target.value }))
                    }
                    className="mt-2 w-full resize-none border border-[#24242C] bg-[#0A0A0D] px-3 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8] transition-colors duration-150 focus:border-[#3A3A46] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={pending}
                  className={cn(
                    "mt-1 inline-flex h-11 w-full items-center justify-center bg-[#FF5722] font-chrome text-[14px] font-bold uppercase text-[#0A0A0D] transition-colors duration-150 hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]",
                    pending && "rm-shimmer cursor-wait",
                  )}
                >
                  {pending ? "PLACING ORDER…" : "PLACE ORDER"}
                </button>
                <p className="font-inter text-xs leading-relaxed text-[#94A3B8]">
                  No payment is taken on this page yet — a confirmation step
                  follows your order.
                </p>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
