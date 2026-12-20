/* ─── Runemark FX configuration ───
   Compliance separation: /exchange is an informational quote board and
   social handoff router ONLY. No funds are collected, held, processed, or
   settled on this website — all settlement happens off-site in chat. Keep
   this module (and the exchange route) decoupled from the DBID-registered
   storefront checkout so the two can be legally vetted separately. */

export const FX_COMPLIANCE = {
  /** Never true for this route: the site must not touch funds. */
  onSiteSettlement: false,
  /** Exchange is vetted separately from the storefront checkout flow. */
  separateLegalVetting: true,
  /** Public one-line compliance note shown on the board. */
  note: "Runemark Exchange is an informational quote board and chat handoff router. No funds are collected, held, processed, or settled on this website.",
} as const;

/** Corridors we actively settle in chat — every other pair is a manual quote. */
export const ACTIVE_CORRIDORS: ReadonlySet<string> = new Set([
  "INR>BDT",
  "USD>BDT",
  "EUR>BDT",
  "GBP>BDT",
  "AUD>BDT",
  "CAD>BDT",
  "SGD>BDT",
  "MYR>BDT",
]);

/** Verification tiers by USD-equivalent deal size. */
export const TIER_THRESHOLDS = {
  enhanced: 200,
  highValue: 1000,
} as const;

/** Social handoff handles — PLACEHOLDERS, replace with the real handles
 *  before launch (design rule: no real-format contact details in source). */
export const FX_HANDOFF = {
  whatsappNumber: "8801XXXXXXXXX", // wa.me target, digits only — TODO
  messengerUsername: "runemark.example", // m.me target — TODO
  instagramUsername: "runemark.example", // ig.me target — TODO
} as const;
