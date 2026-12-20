import type { Metadata } from "next";
import Link from "next/link";

import FxBoard from "@/components/exchange/fx-board";
import FxTicker from "@/components/exchange/fx-ticker";
import { FX_COMPLIANCE } from "@/config/fx";

export const metadata: Metadata = {
  title: "Global Money Exchange — Runemark",
  description:
    "Live indicative INR to BDT and worldwide FX rates. Quote board and chat handoff only — no funds are settled on-site.",
};

/** How-it-works steps — a real sequence, so numbered markers are earned. */
const STEPS = [
  {
    title: "Send the INR",
    body: "Transfer the exact amount agreed in chat, with your RM-FX reference.",
  },
  {
    title: "We convert at the locked rate",
    body: "No hidden spread. The rate confirmed in chat is the rate you get.",
  },
  {
    title: "BDT settles with your order",
    body: "Instant delivery on your plan, backed by the full-term warranty.",
  },
] as const;

/** Money exchange — indicative quote board, terms gate, chat handoff. */
export default function ExchangePage() {
  return (
    <main>
      {/* ─── Header + FX board (the page's dealt surface) ─── */}
      <section className="relative border-b border-[#24242C] bg-[#0A0A0D]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_40%_at_50%_0%,rgba(255,87,34,0.05),transparent)]" />
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-16 md:px-6">
          <h1 className="max-w-2xl font-heading text-[clamp(2.25rem,1.6rem+2vw,3rem)] font-semibold leading-[1.05] [text-wrap:balance] text-[#F8FAFC]">
            Money exchange,{" "}
            <span className="text-[#FF5722]">without the queue</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#94A3B8]">
            Pick your currencies, see an indicative rate, learn which
            verification tier your deal size triggers — then continue in chat
            with a trade reference. Worldwide ISO-4217 corridors, INR → BDT
            featured.
          </p>

          <div className="mt-10 border border-[#24242C]">
            <FxTicker />
            <FxBoard />
          </div>

          {/* Compliance separation note */}
          <p className="mt-6 border-l-2 border-[#FF5722] bg-[#141419] px-5 py-4 text-sm leading-relaxed text-[#94A3B8]">
            {FX_COMPLIANCE.note} The storefront checkout remains a separate,
            separately-vetted flow.
          </p>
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
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-[4px] bg-[#FF5722] px-5 font-chrome text-[14px] font-bold text-white transition-colors duration-150 hover:bg-[#E4501C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
            >
              Browse the OTT Vault
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
