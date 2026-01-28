import ProductsPage from '../../home/products';

const Shop = () => {
  return (
    <div>
      <div className="h-[80vh] w-full bg-[#1E1E1E] flex items-center justify-center">
        <h1 className="text-white text-center text-2xl sm:text-4xl font-semibold px-6 leading-relaxed">
          Some of our products. <br />
          Checkout, try and you will understand.
        </h1>
      </div>
      <ProductsPage />
    </div>
  );
};

export default Shop;
