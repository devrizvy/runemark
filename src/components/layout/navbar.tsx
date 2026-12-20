"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

import MobileNav from "@/components/layout/mobile-nav";
import TrackOrderDialog from "@/components/layout/track-order-dialog";
import { NAV_ITEMS } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { Button, ButtonLink } from "@/components/ui/button";

/** Sticky ArtCraft navbar: brand, numbered nav rail, utilities.
 *  On the homepage's mobile layout the bar floats transparently over the
 *  hero (absolute, safe-area padded); everywhere else it stays sticky. */
export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header
      className={cn(
        "w-full",
        isHome
          ? "absolute top-0 left-0 right-0 z-20 pt-[env(safe-area-inset-top)]"
          : "sticky top-0 z-50 border-b border-[#24242C] bg-[#0A0A0DF2] backdrop-blur-sm",
        "lg:sticky lg:top-0 lg:z-50 lg:border-b lg:border-[#24242C] lg:bg-[#0A0A0DF2] lg:backdrop-blur-sm lg:pt-0",
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-6">
        {/* Brand — cropped mark, black canvas blends away on the navbar */}
        {/* Brand — alpha-transparent mark, renders clean on every engine */}
        <Link
          href="/"
          aria-label="Runemark — Home"
          className="rounded-[4px] flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3A3A46]"
        >
          {/* Mobile — animated wordmark; desktop — compact mark */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/rm2.webp"
            alt="Runemark"
            width={512}
            height={288}
            className="h-22 w-auto select-none lg:hidden"
            draggable={false}
          />
          {/* Alpha-transparent mark for the desktop bar */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-mark.png"
            alt="Runemark"
            width={88}
            height={57}
            className="hidden h-8 w-auto select-none transition-transform duration-120 hover:scale-[1.06] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3A3A46] lg:block"
            draggable={false}
          />
        </Link>

        {/* Nav rail — numbered, underlines draw on hover */}
        <nav
          aria-label="Primary navigation"
          className="hidden h-full items-center gap-7 whitespace-nowrap xl:flex"
        >
          {NAV_ITEMS.map(({ label, href, badge }) => {
            const isActive = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn("rounded-[4px] ", 
                  "group relative flex h-full items-center gap-1.5",
                  "font-chrome text-[14px] font-medium ",
                  "transition-colors duration-150",
                  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3A3A46]",
                  isActive
                    ? "text-[#F8FAFC]"
                    : "text-[#94A3B8] hover:text-[#F8FAFC]",
                )}
              >
                <span>{label}</span>
                {badge ? (
                  <span className="self-center border border-[#24242C] px-1.5 py-0.5 text-[9px] text-[#94A3B8]">
                    {badge}
                  </span>
                ) : null}
                {/* Underline: draws on hover (white), sits full on active (vermilion) */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-0.5 origin-left",
                    "transition-transform duration-150",
                    "scale-x-0 group-hover:scale-x-100",
                    isActive
                      ? "scale-x-100 bg-[#FF5722]"
                      : "bg-[#F8FAFC]",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        {/* Utilities */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <TrackOrderDialog>
              <Button
                variant="outline"
                className="h-10 px-5 font-medium"
              >
                Track order
              </Button>
            </TrackOrderDialog>
          </div>

          <ButtonLink
            href="/ott"
            variant="primary"
            className="hidden h-10 px-5 whitespace-nowrap lg:inline-flex"
          >
            Order now
          </ButtonLink>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}
