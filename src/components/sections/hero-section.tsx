'use client';

import Link from 'next/link';

import GradientBlinds from '@/components/effects/gradient-blinds';
import ParticleText from '@/components/ParticleText';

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
      className="relative flex w-full min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden border-b border-[#24242C] bg-[#0A0A0D]"
    >
      {/* ─── Background: GradientBlinds ─── */}
      <div className="absolute inset-0 z-0">
        <GradientBlinds
          gradientColors={['#141419', '#0A0A0D', '#A82F08', '#FF5722']}
          angle={16}
          blindCount={18}
          blindMinWidth={64}
          clickEffect="ripple"
          glow={0.35}
          hoverTilt={0.55}
          idle="drift"
          lightColor="#FF8A65"
          lightMode={false}
          mixBlendMode="screen"
          mouseDampening={0.15}
          noise={0.55}
          relief={0.6}
          shine={0.35}
          speed={0.95}
          spotlightOpacity={0.95}
          spotlightRadius={0.75}
          spotlightSoftness={1.1}
          sway={0.25}
        />
        {/* Dark vignette overlay — pointer events pass through to GradientBlinds */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(10,10,13,0.45)_0%,rgba(10,10,13,0.88)_100%)]" />
      </div>

      {/* ─── Foreground Content ─── */}
      <div className="pointer-events-none relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-20 text-center md:px-6">
        {/* Editorial kicker */}
        {/*<div className="pointer-events-auto mb-6 border border-[#24242C] bg-[#0A0A0D]/90 px-3 py-1.5 font-mono text-[14px] font-medium uppercase text-[#94A3B8]">
          <span className="text-[#FF5722]">00/</span> OTT VAULT · FX EXCHANGE
          · TECH
        </div>*/}

        {/* Particle brand title */}
        <h1 className="pointer-events-auto w-full max-w-xl font-display text-[#F8FAFC]">
          <ParticleText
            text="Runemark"
            particleSize={2}
            density={4}
            color="currentColor"
            highlightColor="#ff5a36"
            highlightMode="motion"
            shape="circle"
            intro="scan"
            scatter={180}
            gatherDuration={1600}
            stagger={420}
            clickBurst
            burstStrength={1}
            pointerRepel={40}
            repelRadius={120}
            idleDrift={0.7}
            trigger="mount"
            fontSize="clamp(3rem, 12vw, 8rem)"
            fontWeight={400}
            fontFamily="inherit"
            glow
            className="h-[240px] sm:h-[300px] lg:h-[360px]"
          />
        </h1>

        {/* Subtitle */}
        <p className=" max-w-xl text-base font-mono leading-[1.6] text-white md:text-lg">
          Instant OTT subscriptions, transparent money exchange, and upcoming
          hardware essentials—built for speed, zero fluff.
        </p>

        {/* CTA row */}
        <div className="pointer-events-auto mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/ott"
            className="inline-flex h-12 items-center gap-2 bg-[#FF5722] px-7 font-mono text-[14px] font-bold uppercase text-[#0A0A0D] transition-colors duration-150 hover:bg-[#F8FAFC]"
          >
            Explore OTT Vault
          </Link>
          <Link
            href="/exchange"
            className="inline-flex h-12 items-center gap-2 border border-[#3A3A46] bg-[#0A0A0D]/80 px-7 font-mono text-[14px] font-bold uppercase text-[#F8FAFC] transition-colors duration-150 hover:bg-[#F8FAFC] hover:text-[#0A0A0D]"
          >
            Money Exchange
          </Link>
        </div>
      </div>

      {/* ─── Bottom Spec Bar ─── */}
      <div className="relative z-10 w-full border-t border-[#24242C] bg-[#0A0A0D]/90 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#24242C] font-mono text-[14px] uppercase text-[#94A3B8] md:grid-cols-4">
          {SPECS.map((spec) => (
            <div key={spec} className="px-4 py-3.5 text-center">
              {spec}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
