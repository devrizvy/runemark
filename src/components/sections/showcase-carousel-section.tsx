"use client";

import Link from "next/link";

import MetaBalls from "@/components/MetaBalls";

/** Featured Showcase: title → MetaBalls → actions on mobile; MetaBalls left,
 *  pitch + actions right from lg. */
export default function ShowcaseCarouselSection() {
  return (
    <section id="showcase" data-reveal className="border-b border-[#24242C] bg-[#0A0A0D]">
      <div className="mx-auto grid max-w-7xl items-center gap-x-16 gap-y-8 px-4 pb-20 pt-20 md:px-6 lg:grid-cols-[3fr_2fr]">
        {/* MetaBalls — left column on desktop, after the title on mobile */}
        <div className="relative order-2 h-[420px] lg:order-1 lg:col-start-1 lg:row-start-1 lg:h-[480px]">
          <MetaBalls
            color="#FF5722"
            cursorBallColor="#FF5722"
            variant="solid"
            motion="orbit"
            ballCount={15}
            animationSize={30}
            gooeyness={0.5}
            stretch={0.5}
            wobble={0.5}
            enableTransparency
          />
        </div>

        {/* Title + description — first on mobile, right column on desktop */}
        <div className="order-1 lg:col-start-2 lg:row-start-1" data-reveal>
          <h2 className="font-display text-[clamp(2.25rem,1.6rem+2vw,3rem)] font-semibold leading-[1.1] [text-wrap:balance] text-[#F8FAFC]">
            Built for <span className="text-[#FF5722]">creators</span>, streamers
            &amp; <span className="text-[#FF5722]">teams</span>.
          </h2>
          <p className="[text-wrap:pretty] mt-5 max-w-md font-chrome text-sm leading-relaxed text-[#94A3B8] md:text-base">
            Premium OTT subscriptions, creative software and upcoming gadgets,
            priced in BDT, funded through a live INR to BDT exchange with no hidden
            spread. Order on-site, get instant delivery, backed by a full-term
            warranty.
          </p>
        </div>

        {/* Actions — after the MetaBalls on mobile, under the copy on desktop */}
        <div className="order-3 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-start-2 lg:row-start-2 lg:w-auto">
          <Link
            href="/ott"
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[4px] bg-[#FF5722] px-5 font-chrome text-[14px] font-bold text-white transition-colors duration-150 hover:bg-[#E4501C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46] sm:w-auto"
          >
            Explore OTT Vault
          </Link>
          <Link
            href="/combo"
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[4px] border border-[#3A3A46] bg-[#0A0A0D]/80 px-5 font-chrome text-[14px] font-bold text-[#F8FAFC] transition-colors duration-150 hover:bg-[#F8FAFC] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46] sm:w-auto"
          >
            Build Combo
          </Link>
          <Link
            href="/deals"
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[4px] border border-[#3A3A46] bg-[#0A0A0D]/80 px-5 font-chrome text-[14px] font-bold text-[#F8FAFC] transition-colors duration-150 hover:bg-[#F8FAFC] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46] sm:w-auto"
          >
            Mega Deals
          </Link>
        </div>
      </div>
    </section>
  );
}
