import React from 'react';
import { product_list } from '../assets/handicraft product/assets';

const FeaturedProducts = () => {
  const featured = product_list.slice(0, 10); // First 10 products for scroll

  return (
    <div className="w-full max-w-6xl mx-auto py-4 px-4">
      <h2 className="text-2xl font-semibold mb-4">Featured Products</h2>
      <div className="overflow-x-scroll whitespace-nowrap scrollbar-hide">
        <div className="flex justify-start items-center gap-4">
          {featured.map((item, index) => (
            <div key={index} className="flex flex-col items-center min-w-[200px]">
              <img className="h-[150px] w-[150px] object-cover rounded-lg" src={item.image} alt={item.name} />
              <p className="text-center text-lg font-semibold mt-2">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedProducts;