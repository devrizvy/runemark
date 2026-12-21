"use client";

import MetaBalls from "@/components/MetaBalls";
import { ButtonLink } from "@/components/ui/button";

/** Featured showcase: copy, then MetaBalls, then actions on mobile;
 *  framed MetaBalls left, copy and actions right from lg. */
export default function ShowcaseCarouselSection() {
  return (
    <section
      id="showcase"
      aria-labelledby="showcase-title"
      className="border-b border-[#24242C] bg-[#0A0A0D]"
    >
      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center gap-y-6 px-4 py-16 md:gap-y-8 md:px-6 md:py-20 lg:grid lg:grid-cols-[0.96fr_1fr] lg:items-center lg:gap-x-12 lg:gap-y-0 lg:py-16">
        {/* Visual — framed metaballs panel; second on mobile, left from lg */}
        <div
          aria-hidden="true"
          className="order-2 aspect-[5/4] w-full overflow-hidden border border-[#24242C] bg-[#141419] md:aspect-[16/9] lg:order-none lg:col-start-1 lg:row-start-1 lg:aspect-square"
        >
          <MetaBalls
            color="#FF5722"
            cursorBallColor="#FF5722"
            variant="solid"
            motion="orbit"
            ballCount={15}
            animationSize={26}
            gooeyness={0.5}
            stretch={0.5}
            wobble={0.5}
            enableTransparency
          />
        </div>

        {/* Copy + actions — wrapper dissolves on mobile so actions follow the visual */}
        <div className="contents lg:col-start-2 lg:row-start-1 lg:flex lg:flex-col">
          <div className="order-1">
            <h2
              id="showcase-title"
              className="font-display text-[clamp(2.25rem,1.6rem+2vw,3rem)] font-semibold leading-[1.1] [text-wrap:balance] text-[#F8FAFC]"
            >
              Built for creators,{" "}
              <span className="text-[#FF5722]">streamers &amp; teams.</span>
            </h2>
            <p className="[text-wrap:pretty] mt-5 max-w-lg text-sm leading-relaxed text-[#94A3B8] md:text-base">
              Premium OTT subscriptions, creative software and upcoming gadgets,
              priced in BDT and funded through a live INR to BDT exchange with no
              hidden spread. Order on site, get instant delivery, backed by a full
              term warranty.
            </p>
          </div>

          <div className="order-3 flex w-full flex-col gap-3 border-t border-[#24242C] pt-6 sm:flex-row lg:mt-8 lg:w-auto">
            <ButtonLink
              href="/combo"
              variant="primary"
              className="w-full sm:w-auto"
            >
              Build Combo
            </ButtonLink>
            <ButtonLink
              href="/deals"
              variant="outline"
              className="w-full sm:w-auto"
            >
              Mega Deals
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
