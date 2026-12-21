import Link from 'next/link';

import type { CatalogMeta } from '@/types/catalog';
import { formatPrice } from '@/lib/utils';

/** Sample INR amounts shown in the conversion table. */
const SAMPLE_AMOUNTS = [500, 1000, 5000, 10000] as const;

interface ExchangePreviewSectionProps {
  meta: CatalogMeta;
}

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-US')}`;
}

function formatBdt(amount: number): string {
  return `৳${formatPrice(amount)}`;
}

/** Flat exchange section: money-cat split on top, live rates below. */
export default function ExchangePreviewSection({ meta }: ExchangePreviewSectionProps) {
  const rate = meta.exchangeRateInrToBdt;
  const rateDate = new Date(`${meta.rateDate}T00:00:00Z`).toLocaleDateString(
    'en-GB',
    { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' },
  );

  return (
    <section
      id="exchange"
      data-reveal
      className="border-b border-[#24242C] bg-[#0A0A0D]"
    >
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-20 md:px-6">
        {/* ─── Split: money cat on the left, pitch on the right ─── */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Cat — left on desktop, stacks first on mobile */}

          {/* Copy + action — right */}
          <div data-reveal>
            <h2 className="font-display text-[clamp(2.25rem,1.6rem+2vw,3rem)] font-semibold leading-[1.1] [text-wrap:balance] text-[#F8FAFC]">
              <span className="text-[#FF5722]"> Wanna</span> swap cash?
            </h2>
            <p className="[text-wrap:pretty] mt-5 max-w-md font-chrome text-sm leading-relaxed text-[#94A3B8] md:text-base">
              Send INR, receive BDT at the live rate. No hidden spread, and the
              rate locks in the moment your order is confirmed.
            </p>
            <Link
              href="/exchange"
              className="rounded-[4px] mt-8 inline-flex h-11 items-center gap-2 bg-[#FF5722] px-5 font-chrome text-[14px] font-bold  text-white transition-colors duration-150 hover:bg-[#E4501C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
            >
              Check rates
            </Link>
          </div>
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
        </div>

        {/* ─── Live rate band ─── */}
        <div className="mt-16 grid gap-px border border-[#24242C] bg-[#24242C] lg:grid-cols-[1.2fr_1fr]">
          {/* ─── Rate block ─── */}
          <div className="flex flex-col justify-between gap-8 bg-[#0A0A0D] p-6 md:p-8">
            <div>
              <p className="font-chrome text-[14px]  text-[#94A3B8]">
                Current Rate · {rateDate}
              </p>
              <p className="mt-3 font-chrome text-[clamp(2rem,1.5rem+2vw,3rem)] font-semibold tabular-nums text-[#F8FAFC] md:text-5xl">
                ₹1 <span className="text-[#FF5722]">=</span> ৳{rate.toFixed(4)}
              </p>
            </div>
            <p className="[text-wrap:pretty] max-w-md text-sm leading-relaxed text-[#94A3B8]">
              Send the exact amount in INR and receive BDT at the rate above.
              Rates refresh with every catalog update and are locked in when
              your order is confirmed.
            </p>
          </div>

          {/* ─── Conversion table ─── */}
          <div className="bg-[#0A0A0D]">
            <div className="grid grid-cols-2 divide-x divide-[#24242C] border-b border-[#24242C] font-chrome text-[14px]  text-[#94A3B8]">
              <span className="px-6 py-3">You Send</span>
              <span className="px-6 py-3">You Receive</span>
            </div>
            {SAMPLE_AMOUNTS.map((amount) => (
              <div
                key={amount}
                className="grid grid-cols-2 divide-x divide-[#24242C] border-b border-[#24242C] font-chrome text-base tabular-nums last:border-b-0"
              >
                <span className="px-6 py-4 text-[#F8FAFC]">
                  {formatInr(amount)}
                </span>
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
