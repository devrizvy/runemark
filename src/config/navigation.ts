export type NavBadge = "SOON" | null;

export type NavItem = {
  /** Uppercase label rendered in the nav rail. */
  label: string;
  /** Route path. */
  href: string;
  /** Small square badge shown beside the label. */
  badge?: NavBadge;
};

/** Primary desktop/mobile navigation. */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: "OTT Vault", href: "/ott", badge: null },
  { label: "Exchange", href: "/exchange", badge: null },
  { label: "Build Combo", href: "/combo", badge: null },
  { label: "Mega Deals", href: "/deals", badge: null },
  { label: "Tech", href: "/tech", badge: "SOON" },
] as const;

/** Routes rendered as lightweight placeholder pages. */
export const SECTION_ROUTES = NAV_ITEMS.map((item) => item.href);
