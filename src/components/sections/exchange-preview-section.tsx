import Link from 'next/link';

import type { CatalogMeta } from '@/types/catalog';

/** Sample INR amounts shown in the conversion table. */
const SAMPLE_AMOUNTS = [500, 1000, 5000, 10000] as const;

interface ExchangePreviewSectionProps {
  meta: CatalogMeta;
}

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

function formatBdt(amount: number): string {
  return `৳${amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
}

/** Flat exchange section: money-cat split on top, live rates below. */
export default function ExchangePreviewSection({ meta }: ExchangePreviewSectionProps) {
  const rate = meta.exchangeRateInrToBdt;
  const rateDate = new Date(`${meta.rateDate}T00:00:00Z`).toLocaleDateString(
    'en-GB',
    { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' },
  );

  return (
    <section id="exchange" className="border-b border-[#24242C] bg-[#0A0A0D]">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-20 md:px-6">
        {/* ─── Split: money cat on the left, pitch on the right ─── */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Cat — left on desktop, stacks first on mobile */}
          <div className="flex justify-center lg:order-1" data-reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/money_cat.png"
              alt=""
              width={400}
              height={480}
              loading="lazy"
              className="w-56 select-none md:w-72 lg:w-80"
              draggable={false}
            />
          </div>

          {/* Copy + action — right */}
          <div data-reveal>
            <h2 className="font-display text-[clamp(2.25rem,1.6rem+2vw,3rem)] font-semibold text-[#F8FAFC]">
              Wanna <span className="text-[#FF5722]">swap cash?</span>
            </h2>
            <p className="mt-5 max-w-md font-mono text-sm leading-relaxed text-[#94A3B8] md:text-base">
              Send INR, receive BDT at the live rate — no hidden spread, and
              the rate locks in the moment your order is confirmed.
            </p>
            <Link
              href="/exchange"
              className="mt-8 inline-flex h-12 items-center gap-2 bg-[#FF5722] px-7 font-mono text-[14px] font-bold uppercase text-[#0A0A0D] transition-colors duration-150 hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
            >
              Check rates{' '}
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-150 hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </div>

        {/* ─── Live rate band ─── */}
        <div className="mt-16 grid gap-px border border-[#24242C] bg-[#24242C] lg:grid-cols-[1.2fr_1fr]">
          {/* ─── Rate block ─── */}
          <div className="flex flex-col justify-between gap-8 bg-[#0A0A0D] p-6 md:p-8">
            <div>
              <p className="font-mono text-[14px] uppercase text-[#94A3B8]">
                CURRENT RATE · {rateDate}
              </p>
              <p className="mt-3 font-mono text-[clamp(2rem,1.5rem+2vw,3rem)] font-semibold tabular-nums text-[#F8FAFC] md:text-5xl">
                ₹1 <span className="text-[#FF5722]">=</span> ৳{rate.toFixed(4)}
              </p>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#94A3B8]">
              Send the exact amount in INR and receive BDT at the rate above.
              Rates refresh with every catalog update and are locked in when
              your order is confirmed.
            </p>
          </div>

          {/* ─── Conversion table ─── */}
          <div className="bg-[#0A0A0D]">
            <div className="grid grid-cols-2 divide-x divide-[#24242C] border-b border-[#24242C] font-mono text-[14px] uppercase text-[#94A3B8]">
              <span className="px-6 py-3">YOU SEND</span>
              <span className="px-6 py-3">YOU RECEIVE</span>
            </div>
            {SAMPLE_AMOUNTS.map((amount) => (
              <div
                key={amount}
                className="grid grid-cols-2 divide-x divide-[#24242C] border-b border-[#24242C] font-mono text-base tabular-nums last:border-b-0"
              >
                <span className="px-6 py-4 text-[#F8FAFC]">{formatInr(amount)}</span>
                <span className="px-6 py-4 text-[#F8FAFC]">
                  {formatBdt(amount * rate)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
