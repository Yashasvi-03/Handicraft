import React, { useState, useContext, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { product_list } from "../assets/handicraft product/assets";
import { IoCartOutline } from "react-icons/io5";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { StoreContext } from "../Context/StoreContext";

const SingleProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const productId = parseInt(id, 10);
  const currentData = product_list.find((v) => v.id === productId);

  // Scroll to top when the component mounts or id changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useContext(StoreContext);

  const increaseQuantity = () => setQuantity(quantity + 1);
  const decreaseQuantity = () => setQuantity(quantity > 1 ? quantity - 1 : 1);

  if (!currentData) {
    return <div className="text-center mt-10 text-xl font-bold">Product not found.</div>;
  }

  return (
    <div className="max-w-6xl mx-auto mb-10 mt-10">
      <div className="grid grid-cols-1 md:grid-cols-2 p-6 gap-10 justify-between items-start">
        {/* product image */}
        <div className="w-full flex justify-center items-stretch">
          <img
            src={currentData.image}
            alt={currentData.name}
            className="rounded-2xl w-full min-h-[500px] object-cover shadow-lg"
          />
        </div>
        {/* product info */}
        <div className="flex flex-col gap-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">{currentData.name}</h1>
          <p className="text-lg text-gray-600 font-medium">
            {currentData.description}
          </p>
          <div className="flex items-center gap-4">
             <h1 className="text-3xl font-bold text-orange-800">Rs. {currentData.price}</h1>
             <span className="text-sm text-gray-500 font-semibold bg-gray-100 px-2 py-1 rounded-md">In Stock</span>
          </div>
          
          <div className="flex items-center gap-4 mt-2">
            <span className="font-semibold text-gray-700">Quantity:</span>
            <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                <button 
                    onClick={decreaseQuantity} 
                    className="bg-gray-100 px-4 py-2 hover:bg-gray-200 transition-colors font-bold text-lg"
                >
                    -
                </button>
                <span className="px-4 py-2 text-lg font-medium min-w-[3rem] text-center">{quantity}</span>
                <button 
                    onClick={increaseQuantity} 
                    className="bg-gray-100 px-4 py-2 hover:bg-gray-200 transition-colors font-bold text-lg"
                >
                    +
                </button>
            </div>
          </div>

          <div className="flex flex-row mt-4">
            {/* button */}
            <button 
              className="bg-orange-800 text-white px-8 py-4 flex flex-row items-center gap-3 hover:bg-orange-900 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 text-lg font-semibold"
              onClick={() => {
                const alreadyExists = addToCart(productId, quantity);
                if (alreadyExists) {
                    toast.info("Item already exists in cart. Quantity increased!");
                } else {
                    toast.success("Successfully added to cart");
                }
                navigate('/cart'); 
              }}
            >
              <IoCartOutline className="w-7 h-7"/>
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
