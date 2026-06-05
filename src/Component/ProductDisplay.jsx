import React, { useContext } from "react";
import { motion } from "framer-motion";

import ProductItem from "./ProductItem";
import { product_list } from "../assets/handicraft product/assets";

// import { StoreContext } from "../Context/StoreContext";

const ProductDisplay = ({ category, limit }) => { // Add limit prop
  // const {product_list}=useContext(StoreContext)

  const displayedProducts = product_list.filter(item => { // Filter by category first
    return category === "All" || category === item.category;
  }).slice(0, limit);

  // Animation variants
  const containerCurrent = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.8
      }
    }
  };

  const itemCurrent = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="max-w-6xl mb-10 p-4 flex flex-col justify-center items-center mx-auto">
      <h2 className="mt-5 text-3xl font-semibold">Top Product for You.</h2>
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-5 gap-7 px-4"
        variants={containerCurrent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.1 }}
      >
        {displayedProducts.map((item, index) => { // Map over displayedProducts
            return (
              <motion.div 
                key={index} 
                className="h-full" 
                variants={itemCurrent}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
              >
                <ProductItem
                  product={item}
                  showAddToCart={false}
                  showRating={false}
                />
              </motion.div>
            );
        })}
      </motion.div>
    </div>
  );
};

export default ProductDisplay;