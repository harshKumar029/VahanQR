import { useState } from 'react';
import CommentsTab from './comments';
import ProductDetails from './productDetails';
const Tabs = ['Product Details', 'Comments', 'Delivery'];
const SolutionDetailsTab = () => {
  const [currenttab, setTab] = useState('Product Details');
  return (
    <div className="mx-auto px-5 max-w-6xl">
      <div className="flex flex-row gap-10 content-cus">
        {Tabs.map((tab, i) => {
          return (
            <p
              onClick={() => {
                setTab(tab);
              }}
              key={i}
              className={`${currenttab === tab ? 'text-[#004BFF] border-b-[#004BFF] border-b' : 'text-black'} font-[Dm Sans] text-[16px] md:text-xl  cursor-pointer`}
            >
              {tab}
            </p>
          );
        })}
      </div>
      {currenttab === 'Product Details' && <ProductDetails />}
      {currenttab === 'Comments' && <CommentsTab />}
      {currenttab === 'Delivery' && (
        <p className="font-[DM Sans] mt-10">
          We will ship the order within 6 hrs of order confirmation, The delivery is usually by
          Delhivery, Shadowfax or bluedart. The courier company takes about
          <br /> 3 days for delivery. The Delivery is free of cost from NGF132.
        </p>
      )}
    </div>
  );
};

export default SolutionDetailsTab;
