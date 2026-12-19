'use client';

import { useState } from 'react';

import { useCountUp } from '@/lib/use-count-up';

interface ExchangeConverterProps {
  rate: number;
  rateDate: string;
}

/** Live INR → BDT converter: type an amount, see the BDT at the locked rate. */
export default function ExchangeConverter({ rate, rateDate }: ExchangeConverterProps) {
  const [amount, setAmount] = useState('');
  const inr = Number(amount.replace(/[^0-9.]/g, ''));
  const valid = inr > 0;
  const bdtTarget = valid ? Math.round(inr * rate) : 0;
  const bdt = useCountUp(bdtTarget);

  const formattedDate = new Date(`${rateDate}T00:00:00Z`).toLocaleDateString(
    'en-GB',
    { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' },
  );

  return (
    <div className="border border-[#24242C] bg-[#0A0A0D]">
      <div className="border-b border-[#24242C] px-6 py-4 font-chrome text-[14px] uppercase text-[#94A3B8]">
        CURRENT RATE · {formattedDate}
      </div>
      <div className="grid sm:grid-cols-[1fr_auto_1fr] sm:items-center">
        {/* You send */}
        <div className="border-b border-[#24242C] p-6 sm:border-b-0 sm:border-r">
          <label
            htmlFor="inr-amount"
            className="font-chrome text-[14px] uppercase text-[#94A3B8]"
          >
            YOU SEND
          </label>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-chrome text-2xl font-semibold text-[#94A3B8]">
              ₹
            </span>
            <input
              id="inr-amount"
              type="text"
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              aria-label="Amount in INR"
              className="w-full border-b border-[#24242C] bg-transparent pb-2 font-chrome text-3xl font-semibold tabular-nums text-[#F8FAFC] placeholder:text-[#3A3A46] transition-colors duration-150 focus:border-[#FF5722] focus:outline-none"
            />
          </div>
        </div>

        {/* Rate */}
        <div className="flex items-center justify-center gap-3 border-b border-[#24242C] px-6 py-4 font-chrome text-sm uppercase text-[#94A3B8] sm:border-b-0 sm:border-r sm:flex-col sm:gap-1 sm:py-0">
          <span>₹1</span>
          <span className="text-[#FF5722] text-2xl font-semibold">=</span>
          <span>৳{rate.toFixed(4)}</span>
        </div>

        {/* You receive */}
        <div aria-live="polite" className="p-6">
          <p className="font-chrome text-[14px] uppercase text-[#94A3B8]">
            YOU RECEIVE
          </p>
          <p className="mt-3 font-chrome text-3xl font-semibold tabular-nums text-[#F8FAFC]">
            <span className={valid ? '' : 'text-[#3A3A46]'}>৳{bdt.toLocaleString('en-IN')}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
