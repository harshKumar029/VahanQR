import LazySection from '@/components/common/lazy-section';
import SectionSkeleton from '@/components/common/section-skeliton';
import Footer from '@/components/footer';
import Header from '@/components/header';
import { Outlet } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <Header />
      <Outlet />
      <LazySection fallback={<SectionSkeleton height="200px" />}>
        <Footer />
      </LazySection>
    </>
  );
};

export default Home;
