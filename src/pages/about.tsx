import About from '@/components/about';
import LazySection from '@/components/common/lazy-section';
import SectionSkeleton from '@/components/common/section-skeliton';

const AboutPage = () => {
  return (
    <LazySection fallback={<SectionSkeleton />}>
      <About />
    </LazySection>
  );
};

export default AboutPage;
