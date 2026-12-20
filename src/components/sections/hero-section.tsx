'use client';

import Link from 'next/link';

import AcidSquares from '@/components/AcidSquares';

/** Bottom spec-bar cells. */
const SPECS = [
  '01 / INSTANT DELIVERY',
  '02 / FULL-TERM WARRANTY',
  '03 / LIVE FX RATES',
  '04 / TECH DROPPING SOON',
] as const;

/** Animated hero with GradientBlinds background and ParticleText brand title. */
export default function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Runemark"
      className="relative flex w-full min-h-[100dvh] flex-col justify-end overflow-hidden border-b border-[#24242C] bg-[#0A0A0D] lg:min-h-[calc(100dvh-4rem)] lg:justify-between"
    >
      {/* ─── Background: AcidSquares ─── */}
      <div className="absolute inset-0 z-0">
        <AcidSquares
          color="#120f17"
          accentColor="#ff7a1a"
          secondaryColor="#d61f45"
          tileSize={1}
          gap={0.08}
          roundness={0.25}
          rotation={-34}
          waves={0.85}
          pulse={1}
          lighting="split"
          tilt={0.8}
          grain={0.2}
          intro={true}
          mouseInteraction={true}
          bulge={0.4}
          gloss={0.55}
          waveScale={0.8}
          speed={1}
          mouseRadius={0.44}
        />
        {/* Content-shaped scrim — dark core behind the text, squares live at the edges */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_center,rgba(10,10,13,0.88)_0%,rgba(10,10,13,0.5)_55%,rgba(10,10,13,0)_100%)]" />
      </div>

      {/* ─── Foreground Content — bottom-left on mobile, centred from lg ─── */}
      {/* The alpha-transparent logos carry no blend modes — z-index is safe here. */}
      <div className="pointer-events-none relative mt-auto flex flex-col items-start px-5 pb-[max(env(safe-area-inset-bottom),1.25rem)] pt-20 text-left md:px-6 lg:mt-0 lg:flex-1 lg:items-center lg:justify-center lg:py-20 lg:text-center">
        {/* Editorial kicker */}
        {/*<div className="pointer-events-auto mb-6 border border-[#24242C] bg-[#0A0A0D]/90 px-3 py-1.5 font-chrome text-[14px] font-medium uppercase text-[#94A3B8]">
          <span className="text-[#FF5722]">00/</span> OTT VAULT · FX EXCHANGE
          · TECH
        </div>*/}

        {/* Particle brand title */}
        {/* <h1 className="pointer-events-auto w-full max-w-xl text-8xl mb-4 font-semibold font-display text-[#F8FAFC]">
          Runemark
        </h1> */}
        <Link
          href="/"
          aria-label="Runemark — Home"
          className="group flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3A3A46]"
        >
          <span className="flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/rm2.webp"
              alt="Runemark"
              width={512}
              height={288}
              className="w-76 max-w-2xl shrink-0 select-none md:w-2xl"
              draggable={false}
            />
          </span>
        </Link>
        {/* Subtitle — quiet, so the particle title leads */}
        <p className="[text-wrap:pretty] max-w-md font-chrome text-sm leading-relaxed text-[#94A3B8] md:text-base">
          Digital products, AI subscriptions, and global money exchange. Your
          single stop for the digital world.
        </p>

        {/* CTA row — full-width stacked buttons on mobile, row from lg */}
        <div className="pointer-events-auto mt-8 flex w-full flex-col gap-3 lg:w-auto lg:flex-row lg:items-center lg:justify-center">
          <Link
            href="/ott"
            className="inline-flex h-11 w-full items-center justify-center gap-2 bg-[#FF5722] px-5 font-chrome text-[14px] font-bold uppercase text-[#0A0A0D] transition-colors duration-150 hover:bg-[#F8FAFC] lg:w-auto"
          >
            Explore OTT Vault
          </Link>
          <Link
            href="/exchange"
            className="inline-flex h-11 w-full items-center justify-center gap-2 border border-[#3A3A46] bg-[#0A0A0D]/80 px-5 font-chrome text-[14px] font-bold uppercase text-[#F8FAFC] transition-colors duration-150 hover:bg-[#F8FAFC] hover:text-[#0A0A0D] lg:w-auto"
          >
            Money Exchange
          </Link>
        </div>

        {/* Spec tags — moved up from the old bottom bar */}
        <div className="pointer-events-auto mt-10 flex flex-wrap items-center gap-x-7 gap-y-2 font-chrome text-[10px] underline uppercase text-[#94A3B8] lg:justify-center">
          {SPECS.map((spec) => {
            const [, label] = spec.split(" / ");
            return (
              <span key={spec}>
                <span aria-hidden="true" className="hidden lg:inline">
                  #{" "}
                </span>
                {label}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
