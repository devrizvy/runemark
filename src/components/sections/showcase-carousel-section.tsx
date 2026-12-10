'use client';

import FlexCarousel, {
  type CarouselItem,
} from '@/components/effects/flex-carousel';

/** CORS-safe Unsplash showcase images representing Runemark's 6 categories. */
const SHOWCASE_ITEMS = [
  {
    url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80&auto=format&fit=crop',
    title: '4K Streaming Vault',
    subtitle: 'Netflix · Prime · JioHotstar · Spotify',
  },
  {
    url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80&auto=format&fit=crop',
    title: 'AI & Design Suite',
    subtitle: 'ChatGPT · Canva · Adobe Creative Cloud',
  },
  {
    url: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80&auto=format&fit=crop',
    title: 'Video & Motion Tools',
    subtitle: 'Filmora · InVideo · CapCut Pro',
  },
  {
    url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80&auto=format&fit=crop',
    title: 'Autodesk & CAD',
    subtitle: 'AutoCAD · Revit · Lumion · 3ds Max',
  },
  {
    url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80&auto=format&fit=crop',
    title: 'VPN & Security',
    subtitle: 'NordVPN · Private Browsing',
  },
  {
    url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80&auto=format&fit=crop',
    title: 'Microsoft Office',
    subtitle: 'Office 365 · Visio · Power BI',
  },
] satisfies CarouselItem[];

/** 01/Featured Showcase section wrapping FlexCarousel. */
export default function ShowcaseCarouselSection() {
  return (
    <section id="showcase" className="border-b border-[#24242C] bg-[#0A0A0D]">
      {/* Section header */}
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-20 md:px-6 xl:pl-48">
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#94A3B8]">
          <span className="text-[#FF5722]">01/</span> FEATURED SHOWCASE
        </p>
        <h2 className="mt-4 font-archivo text-3xl font-semibold tracking-[-0.03em] text-[#F8FAFC] md:text-4xl">
          Built for creators, streamers & teams.
        </h2>
      </div>

      {/* Carousel container */}
      <div className="relative h-[460px] w-full border-y border-[#24242C] md:h-[540px] xl:pl-48">
        <FlexCarousel
          items={SHOWCASE_ITEMS}
          autoplay
          captions
          captureWheel={false}
          cardHeight={0.54}
          fit="landscape"
          focusOnClick
          gap={14}
          interval={2.5}
          intro="rise"
          preset="liquid"
          radius={0}
          squeeze={0.2}
        />
      </div>
    </section>
  );
}
