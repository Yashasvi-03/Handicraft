import React, { useContext } from "react";
// import { assets } from "../assets/handicraft product/assets";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
import { StoreContext } from "../Context/StoreContext"; // Import StoreContext

const ProductItem = ({ product, showAddToCart = true, showRating = true }) => { // Add new props with default true
  const { id, name, description, price, image } = product;
  const navigate = useNavigate();
  const { cartItem, addToCart, removeFromCart, token } = useContext(StoreContext); // Use useContext
  const imgRef = React.useRef(null);

  // console.log("Product Image:", image); 
  
  return (
    <div className="w-full max-w-300px h-full flex flex-col hover:scale-105 mx-auto mb-3 rounded-2xl shadow-2xl shadow-orange-300 transition-3s">
      {/* Adjusted image container to better fit the layout */}
      <div className="w-full h-[200px] overflow-hidden rounded-xl flex-shrink-0"> 
        <img
          ref={imgRef}
          src={image}
          loading="Lazy"
          alt={name}
          className="w-full h-full object-cover cursor-pointer"
          onClick={() => {
            if(!token) {
                navigate('/login');
            } else {
                navigate(`/singleproduct/${id}`);
            }
          }}
        />
      </div>
      
      <div className="p-2 flex flex-col flex-grow"> 
        <div className="flex justify-between mt-2"> 
          <p className="font-semibold break-words line-clamp-2">{name}</p>
          {/* {showRating && <img src={assets.rating} alt="Rating" className="h-4 w-auto" />} Conditionally render rating */}
        </div>
        <p className="text-orange-800 font-medium mt-1">Rs.{price}</p> 
        {/* Add to Cart button - positioned below price and centered */}
        <div className="mt-auto pt-4 pb-4">
            {showAddToCart && ( // Conditionally render Add to Cart button
            <button
                className={`block w-full px-4 py-2 rounded-full text-white font-semibold text-sm cursor-pointer 
                            bg-orange-800 hover:bg-orange-900 transition-colors duration-200`}
                onClick={(e) => {
                e.stopPropagation(); // Prevent navigating to product detail page
                if(!token) {
                    navigate('/login');
                    return;
                }
                
                // Trigger Animation always (optional, keeps it fun)
                if (imgRef.current) {
                    const rect = imgRef.current.getBoundingClientRect();
                    const event = new CustomEvent('triggerFlyToCart', { 
                    detail: { imageSrc: image, startRect: rect } 
                    });
                    window.dispatchEvent(event);
                }

                // Check quantity BEFORE adding to decide which toast to show
                const currentQty = cartItem[id] || 0;
                
                // Add to cart logic
                addToCart(id);

                if (currentQty > 0) {
                     toast.warn("You have selected item is already exists");
                } else {
                     toast.success("Item added to cart");
                }
                }}
            >
                {cartItem[id] > 0 ? `Added (${cartItem[id]})` : 'Add to Cart'}
            </button>
            )}
        </div>
      </div>
    </div>
  );
};

export default ProductItem;