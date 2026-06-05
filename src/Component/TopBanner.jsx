import React from 'react';
import { product_list } from '../assets/handicraft product/assets';

const TopBanner = () => {
  const featuredProducts = product_list.slice(0, 5); // First 5 products

  return (
    <div className="w-full max-w-6xl mx-auto py-4">
      <div className="overflow-x-scroll whitespace-nowrap scrollbar-hide">
        <div className="flex justify-start items-center gap-4">
          {featuredProducts.map((item, index) => (
            <div key={index} className="flex flex-col items-center min-w-[200px]">
              <img className="h-[150px] w-[150px] object-cover rounded-full" src={item.image} alt={item.name} />
              <p className="text-center text-lg font-semibold mt-2">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopBanner;