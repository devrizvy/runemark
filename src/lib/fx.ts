import { ACTIVE_CORRIDORS, TIER_THRESHOLDS } from "@/config/fx";

/* ─── Shared FX helpers: payload type, corridor badges, verification
       tiers, trade reference IDs and chat-message formatting. ─── */

export interface FxRatesPayload {
  base: "USD";
  /** Indicative units of currency per 1 USD — already net of any internal
   *  margin, which never leaves the server. */
  rates: Record<string, number>;
  updatedAt: string;
  stale: boolean;
  source: "live" | "catalog-fallback";
}

export type CorridorBadge = "ACTIVE CORRIDOR" | "MANUAL QUOTE";

export type SecurityTier = "Standard" | "Enhanced" | "High-Value";

/** Corridor badge for a src>tgt pair (direction-agnostic). */
export function corridorBadge(source: string, target: string): CorridorBadge {
  return ACTIVE_CORRIDORS.has(`${source}>${target}`) ||
    ACTIVE_CORRIDORS.has(`${target}>${source}`)
    ? "ACTIVE CORRIDOR"
    : "MANUAL QUOTE";
}

/** Convert an amount between two currencies using USD-keyed rates. */
export function convert(
  amount: number,
  source: string,
  target: string,
  rates: Record<string, number>,
): number {
  const from = rates[source];
  const to = rates[target];
  if (!from || !to || from <= 0) return 0;
  return amount * (to / from);
}

/** USD-equivalent value of an amount held in `source` currency. */
export function toUsd(
  amount: number,
  source: string,
  rates: Record<string, number>,
): number {
  const from = rates[source];
  if (!from || from <= 0) return 0;
  return amount / from;
}

export function getSecurityTier(usdAmount: number): SecurityTier {
  if (usdAmount > TIER_THRESHOLDS.highValue) return "High-Value";
  if (usdAmount >= TIER_THRESHOLDS.enhanced) return "Enhanced";
  return "Standard";
}

/** RM-FX-XXXX trade reference (crypto-random, unguessable-enough for chat). */
export function generateFxReference(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no I/O/0/1 lookalikes
  const bytes = new Uint32Array(4);
  crypto.getRandomValues(bytes);
  const code = [...bytes]
    .map((b) => alphabet[b % alphabet.length])
    .join("");
  return `RM-FX-${code}`;
}

/** Formatted multi-line trade summary shared across handoff targets. */
export function buildTradeSummary(opts: {
  reference: string;
  amount: number;
  source: string;
  target: string;
  indicativeRate: number;
  receiveAmount: number;
  tier: SecurityTier;
  updatedAt: string;
}): string {
  const { reference, amount, source, target, indicativeRate, receiveAmount, tier, updatedAt } = opts;
  return [
    `Runemark FX — ${reference}`,
    `Pair: ${amount.toLocaleString("en-US")} ${source} → ${target}`,
    `Indicative rate: ${indicativeRate.toFixed(4)} (updated ${updatedAt} UTC)`,
    `Est. receive: ${target === "BDT" ? "৳" : ""}${receiveAmount.toLocaleString("en-US", { maximumFractionDigits: 2 })} ${target}`,
    `Security tier: ${tier}`,
    "Indicative only — final rate confirmed in chat.",
  ].join("\n");
}

/** Curated names for common currencies; unknown codes fall back to the code. */
const CURRENCY_NAMES: Record<string, string> = {
  BDT: "Bangladeshi Taka",
  INR: "Indian Rupee",
  USD: "US Dollar",
  EUR: "Euro",
  GBP: "British Pound",
  AUD: "Australian Dollar",
  CAD: "Canadian Dollar",
  SGD: "Singapore Dollar",
  MYR: "Malaysian Ringgit",
  AED: "UAE Dirham",
  SAR: "Saudi Riyal",
  QAR: "Qatari Riyal",
  JPY: "Japanese Yen",
  CNY: "Chinese Yuan",
  CHF: "Swiss Franc",
  SEK: "Swedish Krona",
  NOK: "Norwegian Krone",
  KRW: "South Korean Won",
  THB: "Thai Baht",
  PKR: "Pakistani Rupee",
  NPR: "Nepalese Rupee",
  LKR: "Sri Lankan Rupee",
  TRY: "Turkish Lira",
  ZAR: "South African Rand",
  NZD: "New Zealand Dollar",
  HKD: "Hong Kong Dollar",
};

export function currencyName(code: string): string {
  return CURRENCY_NAMES[code] ?? code;
}
