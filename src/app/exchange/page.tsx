import type { Metadata } from "next";
import Link from "next/link";

import ExchangeConverter from "@/components/exchange/exchange-converter";
import { getCatalogForClient } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Money Exchange — Runemark",
};

/** How-it-works steps — a real sequence, so numbered markers are earned. */
const STEPS = [
  {
    title: "Send the INR",
    body: "Transfer the exact amount shown in the converter above.",
  },
  {
    title: "We convert at the locked rate",
    body: "No hidden spread. The rate on screen is the rate you get.",
  },
  {
    title: "BDT settles with your order",
    body: "Instant delivery on your plan, backed by the full-term warranty.",
  },
] as const;

/** Money exchange — live rate, converter, how it works. */
export default function ExchangePage() {
  const { meta } = getCatalogForClient();
  const rate = meta.exchangeRateInrToBdt;

  return (
    <main>
      {/* ─── Header + converter (the page's dealt moment) ─── */}
      <section className="border-b border-[#24242C] bg-[#0A0A0D]">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-16 md:px-6">
          <div className="grid items-start gap-8 lg:grid-cols-[2fr_3fr] lg:gap-10">
            {/* Cat — leads the page on mobile, sits under the copy on desktop */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/money_cat.png"
              alt=""
              width={400}
              height={480}
              loading="lazy"
              className="order-1 w-56 select-none self-center justify-self-center md:w-72 lg:order-3 lg:col-start-1 lg:row-start-3 lg:w-80"
              draggable={false}
            />

            <h1 className="order-2 max-w-2xl font-heading text-[clamp(2.25rem,1.6rem+2vw,3rem)] font-semibold leading-[1.05] [text-wrap:balance] text-[#F8FAFC] lg:order-1 lg:col-span-2">
              Money exchange,{" "}
              <span className="text-[#FF5722]">without the queue</span>
            </h1>

            {/* Copy — after the title on mobile, left column on desktop */}
            <p className="order-3 [text-wrap:pretty] max-w-md font-chrome text-sm leading-relaxed text-[#94A3B8] md:text-base lg:order-2 lg:col-start-1 lg:row-start-2">
              Send INR from anywhere and receive BDT at the live rate above.
              No hidden spread, and the rate locks in the moment your order
              is confirmed.
            </p>

            {/* Converter — right column on desktop, last on mobile */}
            <div className="order-4 lg:col-start-2 lg:row-span-2 lg:row-start-2">
              <ExchangeConverter
                rate={rate}
                rateDate={meta.rateDate}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── How it works ─── */}
      <section className="border-b border-[#24242C] bg-[#0A0A0D]">
        <div className="mx-auto max-w-7xl px-4 pb-24 pt-20 md:px-6">
          <h2 className="font-display text-[clamp(2.25rem,1.6rem+2vw,3rem)] font-semibold leading-[1.1] [text-wrap:balance] text-[#F8FAFC]">
            Three steps, <span className="text-[#FF5722]">done.</span>
          </h2>

          <ol className="mt-10 grid grid-cols-1 gap-px border border-[#24242C] bg-[#24242C] md:grid-cols-3">
            {STEPS.map(({ title, body }, i) => (
              <li
                key={title}
                className="flex min-h-[200px] flex-col justify-between bg-[#0A0A0D] p-6"
              >
                <span className="font-chrome text-[14px] text-[#FF5722]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
                    {title}
                  </h3>
                  <p className="mt-3 font-chrome text-[14px] leading-relaxed text-[#94A3B8]">
                    {body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {/* Action band */}
          <div className="mt-px flex flex-col items-center justify-between gap-6 border border-[#24242C] bg-[#0A0A0D] p-8 md:flex-row">
            <p className="max-w-md text-center font-chrome text-[14px] leading-relaxed text-[#94A3B8] md:text-left">
              Pick the plan you want funded: we settle the INR to BDT side at the
              locked rate when you confirm.
            </p>
            <Link
              href="/ott"
              className="rounded-[4px] inline-flex h-11 shrink-0 items-center gap-2 bg-[#FF5722] px-5 font-chrome text-[14px] font-bold  text-white transition-colors duration-150 hover:bg-[#E4501C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
            >
              Browse the OTT Vault
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
