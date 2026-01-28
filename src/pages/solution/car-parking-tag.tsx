import ProductCard from '@/components/solution/productCard';
import GrayHero from '@/components/reusable/grayHero';
import SolutionDetailsTab from '@/components/solution/solutionDetailsTab';
import LazySection from '@/components/common/lazy-section';
import SectionSkeleton from '@/components/common/section-skeliton';

const CarCarkingTag = () => {
  return (
    <div className=" mb-12">
      <GrayHero
        text={'Vahaan Car , Contact Vehicle Owner without sharing contact details.'}
        title={null}
      />
      <LazySection fallback={<SectionSkeleton />}>
        <ProductCard />
      </LazySection>
      <LazySection fallback={<SectionSkeleton />}>
        <SolutionDetailsTab />
      </LazySection>
    </div>
  );
};

export default CarCarkingTag;
