"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

import MobileNav from "@/components/layout/mobile-nav";
import LanguageToggle from "@/components/layout/language-toggle";
import TrackOrderDialog from "@/components/layout/track-order-dialog";
import { NAV_ITEMS } from "@/config/navigation";
import { cn } from "@/lib/utils";

/** Sticky ArtCraft navbar: brand, nav rail, utilities. */
export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#24242C] bg-[#0A0A0DF2] backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        {/* Brand */}
        <Link
          href="/"
          aria-label="Runemark — Home"
          className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3A3A46]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.gif"
            alt=""
            width={32}
            height={32}
            className="size-8 select-none object-contain mix-blend-screen"
            draggable={false}
          />
          <span className="font-heading text-lg font-semibold tracking-[-0.03em] text-[#F8FAFC] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:text-[#FF5722]">
            RUNEMARK
          </span>
        </Link>

        {/* Nav rail */}
        <nav
          aria-label="Primary navigation"
          className="hidden h-full items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map(({ label, href, badge }) => {
            const isActive = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative flex h-full items-center gap-1.5",
                  "font-mono text-[11px] font-medium uppercase tracking-[0.15em]",
                  "transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)]",
                  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3A3A46]",
                  isActive
                    ? "text-[#F8FAFC]"
                    : "text-[#94A3B8] hover:text-[#F8FAFC]",
                )}
              >
                <span className="relative flex h-full items-center">
                  {label}
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#FF5722]"
                    />
                  ) : null}
                </span>
                {badge ? (
                  <span className="self-center border border-[#24242C] px-1.5 py-0.5 text-[9px] tracking-[0.05em] text-[#94A3B8]">
                    {badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Utilities */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <LanguageToggle />
          </div>

          <div className="hidden lg:block">
            <TrackOrderDialog>
              <button
                type="button"
                className="border border-[#24242C] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-[#F8FAFC] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:border-[#3A3A46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
              >
                Track order
              </button>
            </TrackOrderDialog>
          </div>

          <Link
            href="/ott"
            className="hidden h-10 items-center border border-[#FF5722] bg-[#FF5722] px-5 font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#0A0A0D] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46] lg:inline-flex"
          >
            Order now
          </Link>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}
