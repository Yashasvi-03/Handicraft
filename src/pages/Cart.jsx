import { useContext } from "react";
import { StoreContext } from "../Context/StoreContext";
import { useNavigate } from "react-router-dom";
import { IoTrashOutline } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";

const Cart = () => {
  const { cartItem, product_list, removeFromCart, addToCart, deleteFromCart, getTotalAmount } = useContext(StoreContext); // Destructure deleteFromCart and addToCart
  const navigate = useNavigate();

  const totalAmount = getTotalAmount();
  const totalItems = Object.values(cartItem).filter((item) => item > 0).length;
  const deliveryFee = totalAmount > 0 ? 50 : 0; // Example delivery fee

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.5 } }
  };

  return (
    <div className='max-w-6xl mx-auto pt-20 pb-20 px-4'>
      <div className='flex flex-col gap-6'>
        <h1 className='text-3xl font-bold text-orange-800 border-b-2 border-orange-200 pb-2'>Your Cart ({totalItems} items)</h1>
        
        {totalAmount === 0 ? (
           <div className="flex flex-col items-center justify-center py-20">
             <h2 className='text-2xl font-semibold text-gray-500'>Your cart is empty</h2>
             <button onClick={()=>navigate('/product')} className='mt-5 bg-orange-800 text-white px-6 py-2 rounded-md hover:bg-orange-900 transition-colors'>Browse Products</button>
           </div>
        ) : (
          <>
            <div className='hidden md:grid grid-cols-6 items-center text-gray-500 text-sm font-medium border-b border-gray-200 pb-2'>
              <p className='col-span-2'>Items</p>
              <p>Title</p>
              <p>Price</p>
              <p>Quantity</p>
              <p>Total</p>
            </div>
            
            <motion.div 
              className='flex flex-col gap-4'
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <AnimatePresence>
                {product_list.map((item, index) => {
                  if (cartItem[item.id] > 0) {
                    return (
                      <motion.div 
                        key={item.id} 
                        className='grid grid-cols-1 md:grid-cols-6 items-center gap-4 py-4 border-b border-gray-100'
                        variants={itemVariants}
                        layout
                      >
                        <div className='col-span-2 flex items-center gap-4 cursor-pointer' onClick={() => navigate(`/singleproduct/${item.id}`)}>
                           <img src={item.image} alt={item.name} className='w-20 h-20 object-cover rounded-md shadow-sm' />
                           <p className='md:hidden font-semibold'>{item.name}</p>
                        </div>
                        <p className='hidden md:block font-medium text-gray-800 cursor-pointer' onClick={() => navigate(`/singleproduct/${item.id}`)}>{item.name}</p>
                        <p className='text-gray-600'>Rs. {item.price}</p>
                        
                        <div className='flex items-center gap-2'>
                          <button onClick={()=> removeFromCart(item.id)} className='bg-gray-200 px-2 py-1 rounded hover:bg-gray-300'>-</button>
                          <p className='font-semibold bg-gray-100 w-8 h-8 flex items-center justify-center rounded-md'>{cartItem[item.id]}</p>
                          <button onClick={()=> addToCart(item.id)} className='bg-gray-200 px-2 py-1 rounded hover:bg-gray-300'>+</button>
                        </div>

                        <div className='flex items-center gap-4'>
                          <p className='font-bold text-orange-800'>Rs. {item.price * cartItem[item.id]}</p>
                          <p onClick={() => deleteFromCart(item.id)} className='cursor-pointer text-red-500 hover:text-red-700 w-fit'>
                            <IoTrashOutline size={22} />
                          </p>
                        </div>
                      </motion.div>
                    );
                  }
                  return null;
                })}
              </AnimatePresence>
            </motion.div>

            <div className='flex flex-col-reverse md:flex-row justify-between gap-12 mt-12'>
              <div className='flex-1 flex flex-col gap-4'>
                <h2 className='text-2xl font-bold text-gray-800'>Cart Totals</h2>
                <div className='flex flex-col gap-2 border-t border-gray-200 pt-4'>
                  <div className='flex justify-between text-gray-600'>
                    <p>Subtotal</p>
                    <p>Rs. {totalAmount}</p>
                  </div>
                  <div className='flex justify-between text-gray-600'>
                    <p>Delivery Fee</p>
                    <p>Rs. {deliveryFee}</p>
                  </div>
                  <div className='flex justify-between text-xl font-bold text-gray-800 border-t border-gray-200 pt-2 mt-2'>
                    <p>Total</p>
                    <p>Rs. {totalAmount + deliveryFee}</p>
                  </div>
                </div>
                <button className='bg-orange-800 text-white py-3 rounded-md font-semibold hover:bg-orange-900 transition-colors uppercase tracking-wider mt-4' onClick={()=>navigate('/payment')}>
                  Place Order
                </button>
              </div>
              <div className='flex-1'>
                 {/* Optional: Promo code could go here */}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
