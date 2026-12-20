"use client";

import Link from "next/link";

import MetaBalls from "@/components/MetaBalls";

/** Featured Showcase: MetaBalls animation on the left, pitch + actions on the right. */
export default function ShowcaseCarouselSection() {
  return (
    <section id="showcase" data-reveal className="border-b border-[#24242C] bg-[#0A0A0D]">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 pb-20 pt-20 md:px-6 lg:grid-cols-[3fr_2fr]">
        {/* MetaBalls — left, full column height */}
        <div className="relative order-2 h-[420px] lg:order-1 lg:h-[480px]">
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
        {/* 




*/}

        {/* Copy + actions — right */}
        <div className="order-1 lg:order-2" data-reveal>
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

          {/* Actions */}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/ott"
              className="rounded-[4px] inline-flex h-10 items-center gap-2 bg-[#FF5722] px-5 font-chrome text-[14px] font-bold  text-white transition-colors duration-150 hover:bg-[#E4501C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
            >
              Explore OTT Vault
            </Link>
            <Link
              href="/tech"
              className="rounded-[4px] inline-flex h-10 items-center gap-2 border border-[#3A3A46] bg-[#0A0A0D]/80 px-5 font-chrome text-[14px] font-bold  text-[#F8FAFC] transition-colors duration-150 hover:bg-[#F8FAFC] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
            >
              Explore Gadgets
            </Link>
            <Link
              href="/exchange"
              className="rounded-[4px] inline-flex h-10 items-center gap-2 border border-[#3A3A46] bg-[#0A0A0D]/80 px-5 font-chrome text-[14px] font-bold  text-[#F8FAFC] transition-colors duration-150 hover:bg-[#F8FAFC] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
            >
              Exchange Money
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
