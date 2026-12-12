"use client";

import OrbitImages from "@/components/OrbitImages";

/** Orbit ring images — the client's own stills from public/orbit/. */
const ORBIT_IMAGES = [
  "/orbit/619d85004ab0dd878bb1f2064e8c6332.jpg",
  "/orbit/6d6692dcd3a0b5f04bd67f4e67748db9.jpg",
  "/orbit/b75efab1ffc7fa867edac88d0870f406.jpg",
  "/orbit/c94b99a54b23ed63cf4f17cadca4f13a.jpg",
  "/orbit/ea3f0678f20b26c1335ba38cb2d6313d.jpg",
  "/orbit/ea51b7b61b93ef49c45ff7e731c5b3b6.jpg",
];

/** 01/Featured Showcase section: an elliptical orbit of images around MOMENTS. */
export default function ShowcaseCarouselSection() {
  return (
    <section id="showcase" className="border-b border-[#24242C] bg-[#0A0A0D]">
      {/* Section header */}
      <div className="mx-auto max-w-7xl px-4 pb-4 pt-20 md:px-6">
        <p className="font-mono text-[14px] uppercase text-[#94A3B8]">
          <span className="text-[#FF5722]">01/</span> FEATURED SHOWCASE
        </p>
        <h2 className="mt-4 font-display text-3xl font-semibold text-[#F8FAFC] md:text-4xl">
          Built for creators, streamers & teams.
        </h2>
      </div>

      {/* Orbit container */}
      <div className="border-y border-[#24242C] px-4 py-14 md:px-6">
        <div className="mx-auto max-w-7xl">
          <OrbitImages
            images={ORBIT_IMAGES}
            shape="ellipse"
            radiusX={330}
            radiusY={100}
            rotation={-8}
            duration={30}
            itemSize={90}
            depth={0.6}
            showPath
            centerContent={
              <p className="font-display text-[20px] uppercase text-[#94A3B8]">
                Click what you want ! 
              </p>
            }
            itemRadius={22}
            hoverScale={1.14}
            hoverSpeed={0.5}
            pathDash={4}
            direction="reverse"
            shadow={0}
          />
        </div>
      </div>
    </section>
  );
}
