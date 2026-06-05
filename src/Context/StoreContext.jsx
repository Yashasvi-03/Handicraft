import { createContext, useState, useEffect } from "react";
import { product_list } from "../assets/handicraft product/assets";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [cartItem, setCartItems] = useState({});
  
  const [token, setToken] = useState("");
  const [currentUserEmail, setCurrentUserEmail] = useState("");

  // Load token and user on mount
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const currentUser = localStorage.getItem("currentUser");
    
    if (savedToken && currentUser) {
      setToken(savedToken);
      const user = JSON.parse(currentUser);
      setCurrentUserEmail(user.email);
      
      // Load user-specific cart
      const userCartKey = `cart_${user.email}`;
      const savedCart = localStorage.getItem(userCartKey);
      if (savedCart) {
        try {
          setCartItems(JSON.parse(savedCart));
        } catch (error) {
          console.error("Failed to load user cart", error);
          setCartItems({});
        }
      }
    }
  }, []);

  // Save cart to user-specific key whenever it changes
  useEffect(() => {
    if (currentUserEmail) {
      const userCartKey = `cart_${currentUserEmail}`;
      console.log(`Saving cart for ${currentUserEmail}:`, cartItem);
      localStorage.setItem(userCartKey, JSON.stringify(cartItem));
    }
  }, [cartItem, currentUserEmail]);

  const [orders, setOrders] = useState(() => {
    try {
        const savedOrders = localStorage.getItem("orders");
        return savedOrders ? JSON.parse(savedOrders) : [];
    } catch (error) {
        console.error("Failed to load orders from localStorage", error);
        return [];
    }
  });

  useEffect(() => {
      localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const placeOrder = (deliveryData, finalAmount) => {
      const orderItems = [];
      for (const item in cartItem) {
        if (cartItem[item] > 0) {
          let itemInfo = product_list.find((product) => product.id === parseInt(item));
          if (itemInfo) {
            orderItems.push({
                ...itemInfo,
                quantity: cartItem[item]
            });
          }
        }
      }

      const newOrder = {
          id: Date.now().toString(),
          items: orderItems,
          amount: finalAmount,
          address: deliveryData,
          status: "Order Placed",
          date: new Date().toLocaleString(),
          userId: deliveryData.email // Associate order with user email
      };

      setOrders((prev) => [newOrder, ...prev]);
      clearCart();
  };

  const addToCart = (itemId, quantity = 1) => {
    console.log("addToCart called for itemId:", itemId, "quantity:", quantity);
    console.log("Current cart state:", cartItem);
    const alreadyExists = !!(cartItem[itemId] && cartItem[itemId] > 0);
    console.log("Already exists check:", alreadyExists, "cartItem[itemId]:", cartItem[itemId]);
    setCartItems((prev) => ({ ...prev, [itemId]: (prev[itemId] || 0) + quantity }));
    return alreadyExists; // Return true if item already existed
  };

  const removeFromCart = (itemId) => {
    console.log(itemId)
    setCartItems((prev) => {
      if (prev[itemId] > 0) {
        return { ...prev, [itemId]: prev[itemId] - 1 };
      }
      return prev;
    });
  };

  const deleteFromCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: 0 }));
  };

  const loadUserCart = (userEmail) => {
    console.log("Loading cart for user:", userEmail);
    setCurrentUserEmail(userEmail);
    const userCartKey = `cart_${userEmail}`;
    const savedCart = localStorage.getItem(userCartKey);
    console.log("Saved cart from localStorage:", savedCart);
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        console.log("Parsed cart:", parsedCart);
        setCartItems(parsedCart);
      } catch (error) {
        console.error("Failed to load user cart", error);
        setCartItems({});
      }
    } else {
      console.log("No saved cart found, starting with empty cart");
      setCartItems({});
    }
  };

  const clearCart = () => {
    console.log("Clearing cart...");
    setCartItems({});
    setCurrentUserEmail(""); // Clear user email too
  };

  const getTotalAmount = () => {
    let totalAmount = 0;
    for (const item in cartItem) {
      if (cartItem[item] > 0) {
        let itemInfo = product_list.find((product) => product.id === parseInt(item)); // ParseInt is crucial if IDs are numbers
        if (itemInfo) {
           totalAmount += itemInfo.price * cartItem[item];
        }
      }
    }
    return totalAmount;
  };

  const contextValue = {
    product_list,
    cartItem,
    setCartItems,
    addToCart,
    removeFromCart,
    deleteFromCart, 
    clearCart,
    loadUserCart, // Add loadUserCart
    getTotalAmount,
    token, // Add token to context
    setToken, // Add setToken to context
    orders,
    placeOrder,
    currentUser: currentUserEmail, // Exposing email as identifier, or we can expose full object if needed, but for now aligned with existing state
    updateUserProfile: (updatedData) => {
        // Implementation for updating user profile
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
            const user = JSON.parse(storedUser);
            const newUser = { ...user, ...updatedData };
            localStorage.setItem('currentUser', JSON.stringify(newUser));
            // Force re-render or update local state if we were storing full user object in state
            // Since we only store email in state 'currentUserEmail', and that doesn't change on profile edit usually,
            // we might need a way to signal update.
            // However, Profile.jsx reads from localStorage on mount/update, so a re-mount or state update there might be enough.
            // But to be safe and reactive, let's allow updating the email in state if it changes.
            if (updatedData.email) {
                setCurrentUserEmail(updatedData.email);
            }
             window.dispatchEvent(new Event("storage")); // Trigger storage event for other components if needed
        }
    },
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
