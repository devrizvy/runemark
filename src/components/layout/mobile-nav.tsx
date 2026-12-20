"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import TrackOrderDialog from "@/components/layout/track-order-dialog";
import { NAV_ITEMS } from "@/config/navigation";
import { cn } from "@/lib/utils";

/** Right-side drawer holding the full navigation on small screens. */
export default function MobileNav() {
  const pathname = usePathname();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Open navigation menu"
          className="flex size-11 items-center justify-center rounded-full border border-[#F8FAFC]/15 bg-[#F8FAFC]/10 text-[#F8FAFC] backdrop-blur-sm transition-colors duration-150 hover:bg-[#F8FAFC]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46] xl:hidden"
        >
          <span aria-hidden="true" className="flex flex-col gap-[5px]">
            <span className="block h-px w-5 bg-current" />
            <span className="block h-px w-5 bg-current" />
            <span className="block h-px w-5 bg-current" />
          </span>
        </button>
      </SheetTrigger>

      <SheetContent side="right" className="w-full sm:max-w-sm">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>

        <nav aria-label="Mobile navigation" className="flex flex-col">
          <ul className="divide-y divide-[#24242C] border-y border-[#24242C]">
            {NAV_ITEMS.map(({ label, href, badge }) => {
              const isActive = pathname === href;

              return (
                <li key={href}>
                  <SheetClose asChild>
                    <Link
                      href={href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn("rounded-[4px] ", 
                        "flex items-center justify-between px-6 py-4",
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
                        <span className="border border-[#24242C] px-1.5 py-0.5 text-[9px] text-[#94A3B8]">
                          {badge}
                        </span>
                      ) : null}
                    </Link>
                  </SheetClose>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-col gap-4 px-6 py-6">
            <TrackOrderDialog>
              <button
                type="button"
                className="rounded-[4px] w-full border border-[#24242C] px-5 py-3 font-chrome text-[14px] font-medium  text-[#F8FAFC] transition-colors duration-150 hover:border-[#3A3A46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
              >
                Track order
              </button>
            </TrackOrderDialog>

            <Link
              href="/ott"
              className="rounded-[4px] w-full border border-[#FF5722] bg-[#FF5722] px-5 py-3 text-center font-chrome text-[14px] font-medium  text-white transition-colors duration-150 hover:bg-[#E4501C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
            >
              Order now
            </Link>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
