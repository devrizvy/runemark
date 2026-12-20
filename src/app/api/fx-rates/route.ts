import { NextResponse } from "next/server";

import type { FxRatesPayload } from "@/lib/fx";
import { getCatalog } from "@/data/catalog";

/* ─── GET /api/fx-rates ───
   Live indicative FX rates, cached at the edge (10 min revalidation).
   INTERNAL margin/spread math lives only in this file (see INTERNAL_SPREAD
   below) — the public payload carries the final indicative rates and never
   any margin, spread or cost fields. Falls back to the catalog's locked
   INR→BDT rate when the upstream feed is unreachable. */

/** Upstream revalidation happens on the fetch itself (next.revalidate = 600).
   Route segment `revalidate` config is incompatible with cacheComponents. */

/** Server-only indicative spread over mid-market (internal — stripped from
 *  the payload). Tune or move behind a legal-vetted config later. */
const INTERNAL_SPREAD_PCT = 0.01;

/** ISO-4217 currencies the board exposes. Kept explicit so the payload stays
 *  small and so unsupported/exotic codes never reach the UI. */
const EXPOSED = [
  "BDT", "INR", "USD", "EUR", "GBP", "AUD", "CAD", "SGD", "MYR", "AED",
  "SAR", "QAR", "JPY", "CNY", "CHF", "SEK", "NOK", "KRW", "THB", "PKR",
  "NPR", "LKR", "TRY", "ZAR", "NZD", "HKD",
] as const;

interface UpstreamRates {
  result: string;
  rates?: Record<string, number>;
}

async function fetchUpstream(): Promise<Record<string, number> | null> {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD", {
      next: { revalidate: 600 },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as UpstreamRates;
    if (data.result !== "success" || !data.rates) return null;
    return data.rates;
  } catch {
    return null;
  }
}

/** Catalog fallback: the locked INR→BDT rate only, honest about the gap. */
function catalogFallbackRates(): Record<string, number> | null {
  const { meta } = getCatalog();
  const inrToBdt = meta.exchangeRateInrToBdt;
  if (!inrToBdt || inrToBdt <= 0) return null;
  return { BDT: 1, INR: 1 / inrToBdt };
}

export async function GET() {
  const upstream = await fetchUpstream();
  let payload: FxRatesPayload;

  if (upstream) {
    // Apply the internal spread server-side; publish only indicative rates.
    const rates: Record<string, number> = {};
    for (const code of EXPOSED) {
      const mid = upstream[code];
      if (typeof mid === "number" && mid > 0) {
        rates[code] = Number((mid * (1 - INTERNAL_SPREAD_PCT)).toFixed(4));
      }
    }
    payload = {
      base: "USD",
      rates,
      updatedAt: new Date().toISOString(),
      stale: false,
      source: "live",
    };
  } else {
    const rates = catalogFallbackRates();
    if (!rates) {
      return NextResponse.json(
        { error: "FX rates unavailable" },
        { status: 503 },
      );
    }
    payload = {
      base: "USD",
      rates,
      updatedAt: new Date().toISOString(),
      stale: true,
      source: "catalog-fallback",
    };
  }

  return NextResponse.json(payload, {
    headers: { "Cache-Control": "public, s-maxage=600, stale-while-revalidate=1800" },
  });
}
