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

/** Flat exchange section driven by the live INR → BDT rate in catalog meta. */
export default function ExchangePreviewSection({ meta }: ExchangePreviewSectionProps) {
  const rate = meta.exchangeRateInrToBdt;
  const rateDate = new Date(`${meta.rateDate}T00:00:00Z`).toLocaleDateString(
    'en-GB',
    { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' },
  );

  return (
    <section id="exchange" className="border-b border-[#24242C] bg-[#0A0A0D]">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 md:px-6 xl:pl-48">
        {/* ─── Section Header ─── */}
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#94A3B8]">
          <span className="text-[#FF5722]">03/</span> MONEY EXCHANGE
        </p>
        <h2 className="mt-4 font-archivo text-3xl font-semibold tracking-[-0.03em] text-[#F8FAFC] md:text-4xl">
          Live INR → BDT rates. No hidden spread.
        </h2>

        <div className="mt-10 grid gap-px border border-[#24242C] bg-[#24242C] lg:grid-cols-[1.2fr_1fr]">
          {/* ─── Rate block ─── */}
          <div className="flex flex-col justify-between gap-8 bg-[#0A0A0D] p-6 md:p-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#94A3B8]">
                CURRENT RATE · {rateDate}
              </p>
              <p className="mt-3 font-mono text-4xl font-semibold tabular-nums tracking-[-0.02em] text-[#F8FAFC] md:text-5xl">
                ₹1 <span className="text-[#FF5722]">=</span> ৳{rate.toFixed(4)}
              </p>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#94A3B8]">
              Send the exact amount in INR and receive BDT at the rate above.
              Rates refresh with every catalog update and are locked in when
              your order is confirmed.
            </p>
            <div>
              <Link
                href="/exchange"
                className="inline-flex h-11 items-center border border-[#FF5722] bg-[#FF5722] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#0A0A0D] transition-colors duration-150 hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
              >
                START EXCHANGE →
              </Link>
            </div>
          </div>

          {/* ─── Conversion table ─── */}
          <div className="bg-[#0A0A0D]">
            <div className="grid grid-cols-2 divide-x divide-[#24242C] border-b border-[#24242C] font-mono text-[10px] uppercase tracking-[0.15em] text-[#94A3B8]">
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
