"use client";

import { useEffect, useState } from "react";

import { convert, type FxRatesPayload } from "@/lib/fx";

/* ─── Rate ticker — key BDT corridors scrolling like a trading strip.
       Static row under prefers-reduced-motion. ─── */

const TICKER_CODES = ["INR", "EUR", "GBP", "USD", "AUD", "CAD", "AED", "SGD", "MYR"] as const;

export default function FxTicker() {
  const [payload, setPayload] = useState<FxRatesPayload | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch("/api/fx-rates")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("fx"))))
      .then((data: FxRatesPayload) => {
        if (alive) setPayload(data);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const items = payload
    ? TICKER_CODES.filter((code) => payload.rates[code] && payload.rates.BDT)
    : [];

  const cell = (code: string, ariaHidden: boolean) => {
    const rate = payload ? convert(1, code, "BDT", payload.rates) : 0;
    return (
      <span
        key={`${code}-${ariaHidden}`}
        aria-hidden={ariaHidden || undefined}
        className="flex shrink-0 items-center gap-3 px-6"
      >
        <span className="font-chrome text-[13px] font-bold text-[#F8FAFC]">
          {code}
        </span>
        <span aria-hidden="true" className="h-1 w-1 bg-[#FF5722]" />
        <span className="font-chrome text-[13px] tabular-nums text-[#94A3B8]">
          {payload ? `৳${rate.toFixed(4)}` : "—"}
        </span>
      </span>
    );
  };

  return (
    <div
      className="relative overflow-hidden border-b border-[#24242C] bg-[#0A0A0D]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {payload ? (
        <div
          className={`flex w-max py-3 ${paused ? "[animation-play-state:paused]" : "animate-[rm-marquee_36s_linear_infinite]"}`}
        >
          <div className="flex">{items.map((c) => cell(c, false))}</div>
          <div aria-hidden="true" className="flex">
            {items.map((c) => cell(c, true))}
          </div>
        </div>
      ) : (
        <div className="py-3 text-center font-chrome text-[13px] text-[#3A3A46]">
          Loading rates…
        </div>
      )}
    </div>
  );
}
