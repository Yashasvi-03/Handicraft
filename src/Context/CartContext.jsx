// import { createContext, useContext, useState } from "react";

// export const cartContext = createContext(null);

// export const CartProvider = ({ children }) => {
//   const [cartItem, setCartItem] = useState({});

//   const addToCart = (itemId) => {
//     console.log(itemId);
//     if (!cartItem[itemId]) {
//       setCartItem((prev) => ({ ...prev, [itemId]: 1 }));
//     } else {
//       setCartItem((prev) => ({ ...prev, [itemId]: prev[itemId] }));
//     }
//   };

//   return (
//     <cartContext.Provider value={{ cartItem, setCartItem, addToCart }}>
//       {children}
//     </cartContext.Provider>
//   );
// };

// export const useCart = () => useContext(cartContext, CartProvider);
