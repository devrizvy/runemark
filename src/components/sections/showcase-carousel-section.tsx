"use client";

import Link from "next/link";

import OrbitImages from "@/components/OrbitImages";

/** Orbit ring images — the client's own stills from public/orbit/. */
const ORBIT_IMAGES = [
  "/orbit/619d85004ab0dd878bb1f2064e8c6332.jpg",
  "/orbit/6d6692dcd3a0b5f04bd67f4e67748db9.jpg",
  "/orbit/b75efab1ffc7fa867edac88d0870f406.jpg",
  "/orbit/c94b99a54b23ed63cf4f17cadca4f13a.jpg",
  "/orbit/ea3f0678f20b26c1335ba38cb2d6313d.jpg",
  "/orbit/ea51b7b61b93ef49c45ff7e731c5b3b6.jpg",
  "/orbit/619d85004ab0dd878bb1f2064e8c6332.jpg",
  "/orbit/6d6692dcd3a0b5f04bd67f4e67748db9.jpg",
  "/orbit/b75efab1ffc7fa867edac88d0870f406.jpg",
  "/orbit/c94b99a54b23ed63cf4f17cadca4f13a.jpg",
  "/orbit/ea3f0678f20b26c1335ba38cb2d6313d.jpg",
  "/orbit/ea51b7b61b93ef49c45ff7e731c5b3b6.jpg",
];

/** 01/Featured Showcase: orbit on the left, pitch + actions on the right. */
export default function ShowcaseCarouselSection() {
  return (
    <section id="showcase" className="border-b border-[#24242C] bg-[#0A0A0D]">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 pb-20 pt-20 md:px-6 lg:grid-cols-[3fr_2fr]">
        {/* Orbit — left, widened past its column so the ellipse reads large */}
        <div className="order-2 lg:order-1 lg:-mx-16">
          <OrbitImages
            images={ORBIT_IMAGES}
            shape="ellipse"
            radiusX={340}
            radiusY={80}
            rotation={-8}
            duration={30}
            itemSize={90}
            depth={0.6}
            showPath
          />
        </div>
        {/* 


<OrbitImages
  images={images}
  shape="ellipse"
  radiusX={340}
  radiusY={80}
  rotation={-8}
  duration={30}
  itemSize={90}
  depth={0.6}
  showPath
  centerContent={<h2>Moments</h2>}
/>

*/}

        {/* Copy + actions — right */}
        <div className="order-1 lg:order-2" data-reveal>
          <p className="font-mono text-[14px] uppercase text-[#94A3B8]">
            <span className="text-[#FF5722]">01/</span> FEATURED SHOWCASE
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-[#F8FAFC] md:text-4xl">
            Built for creators, streamers &amp; teams.
          </h2>
          <p className="mt-5 max-w-md font-mono text-sm leading-relaxed text-[#94A3B8] md:text-base">
            Premium OTT subscriptions, creative software and upcoming gadgets —
            priced in BDT, funded through a live INR→BDT exchange with no hidden
            spread. Order on-site, get instant delivery, backed by a full-term
            warranty.
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/ott"
              className="inline-flex h-11 items-center gap-2 bg-[#FF5722] px-6 font-mono text-[14px] font-bold uppercase text-[#0A0A0D] transition-colors duration-150 hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
            >
              Explore OTT Vault
            </Link>
            <Link
              href="/tech"
              className="inline-flex h-11 items-center gap-2 border border-[#3A3A46] bg-[#0A0A0D]/80 px-6 font-mono text-[14px] font-bold uppercase text-[#F8FAFC] transition-colors duration-150 hover:bg-[#F8FAFC] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
            >
              Explore Gadgets
            </Link>
            <Link
              href="/exchange"
              className="inline-flex h-11 items-center gap-2 border border-[#3A3A46] bg-[#0A0A0D]/80 px-6 font-mono text-[14px] font-bold uppercase text-[#F8FAFC] transition-colors duration-150 hover:bg-[#F8FAFC] hover:text-[#0A0A0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A3A46]"
            >
              Exchange Money
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
