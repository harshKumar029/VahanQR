import ProductsPage from '@/components/home/products';
import GrayHero from '@/components/reusable/grayHero';

const ShopPage = () => {
  return (
    <>
      <GrayHero text={'Some of our products. Checkout try and you will understand.'} title={null} />
      <ProductsPage noheader={true} />
    </>
  );
};

export default ShopPage;
