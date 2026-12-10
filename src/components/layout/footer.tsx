import Link from 'next/link';

const FOOTER_LINKS = [
  { href: '/ott', label: 'OTT VAULT' },
  { href: '/exchange', label: 'EXCHANGE' },
  { href: '/combo', label: 'BUILD COMBO' },
  { href: '/deals', label: 'MEGA DEALS' },
  { href: '/tech', label: 'TECH' },
  { href: '/track', label: 'TRACK ORDER' },
] as const;

/** Cached so the prerendered page has a stable copyright year. */
async function getYear(): Promise<number> {
  'use cache';
  return new Date().getFullYear();
}

/** Flat ArtCraft-style footer with hairline borders. */
export default async function Footer() {
  const year = await getYear();

  return (
    <footer
      id="footer"
      className="border-t border-[#24242C] bg-[#0A0A0D]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 xl:pl-48">
        {/* Top: brand + nav links */}
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div>
            <p className="font-archivo text-lg font-semibold tracking-[-0.03em] text-[#F8FAFC]">
              RUNEMARK
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#94A3B8]">
              Instant OTT subscriptions, transparent money exchange, and
              upcoming hardware essentials.
            </p>
          </div>

          {/* Nav links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-3"
          >
            {FOOTER_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#94A3B8] transition-colors duration-150 hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom rule */}
        <div className="mt-12 border-t border-[#24242C] pt-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#94A3B8]">
            © {year} Runemark · Dhaka · All rights
            reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
