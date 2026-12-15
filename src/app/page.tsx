import ExchangePreviewSection from '@/components/sections/exchange-preview-section';
import HeroSection from '@/components/sections/hero-section';
import OttCatalogSection from '@/components/sections/ott-catalog-section';
import ScrollFx from '@/components/effects/scroll-fx';
import SectionWheel from '@/components/section-wheel';
import ShowcaseCarouselSection from '@/components/sections/showcase-carousel-section';
import TechPreviewSection from '@/components/sections/tech-preview-section';
import { getCatalogForClient } from '@/data/catalog';

/**
 * Home — Server Component. The catalog is loaded on the server and passed
 * down as serializable props; all interactivity lives in Client Components.
 */
export default function Home() {
  const catalog = getCatalogForClient();

  return (
    <>
      <ScrollFx />
      {/* Section wheel is desktop/tablet only — hidden on phones */}
      <div className="hidden md:block">
        <SectionWheel />
      </div>
      <HeroSection />
      <ShowcaseCarouselSection />
      <OttCatalogSection catalogData={catalog} />
      <ExchangePreviewSection meta={catalog.meta} />
      <TechPreviewSection />
    </>
  );
}
