import ExchangePreviewSection from '@/components/sections/exchange-preview-section';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero-section';
import OttCatalogSection from '@/components/sections/ott-catalog-section';
import ScrollFx from '@/components/effects/scroll-fx';
import SectionWheel from '@/components/section-wheel';
import ShowcaseCarouselSection from '@/components/sections/showcase-carousel-section';
import TechPreviewSection from '@/components/sections/tech-preview-section';
import { getCatalog } from '@/data/catalog';

/**
 * Home — Server Component. The catalog is loaded on the server and passed
 * down as serializable props; all interactivity lives in Client Components.
 */
export default function Home() {
  const catalog = getCatalog();

  return (
    <>
      <ScrollFx />
      <SectionWheel />
      <HeroSection />
      <ShowcaseCarouselSection />
      <OttCatalogSection catalogData={catalog} />
      <ExchangePreviewSection meta={catalog.meta} />
      <TechPreviewSection />
      <Footer />
    </>
  );
}
