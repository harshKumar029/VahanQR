import AvailableOnPage from '@/components/home/availableONPage';
import TestimonialPage from '@/components/home/testimonial';
import ProductsPage from '@/components/home/products';
import ServicePage from '@/components/home/service';
import FeaturesPage from '@/components/home/features';
import DownloadPage from '@/components/home/download';
import LazySection from '../components/common/lazy-section';
import SectionSkeleton from '../components/common/section-skeliton';
import Hero from '@/components/home/hero';

const HomePage = () => {
  return (
    <>
      <Hero />
      <ServicePage />
      <LazySection fallback={<SectionSkeleton height="260px" />}>
        <AvailableOnPage />
      </LazySection>

      <LazySection fallback={<SectionSkeleton height="420px" />}>
        <FeaturesPage />
      </LazySection>

      <LazySection fallback={<SectionSkeleton height="360px" />}>
        <TestimonialPage />
      </LazySection>

      <LazySection fallback={<SectionSkeleton height="520px" />}>
        <ProductsPage noheader={false} />
      </LazySection>

      <LazySection fallback={<SectionSkeleton height="300px" />}>
        <DownloadPage />
      </LazySection>
    </>
  );
};

export default HomePage;
