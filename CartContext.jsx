import { createContext, useState } from "react";

export const CartContext = createContext();

function Cart({ children }) {
  const [cartItems, setCartItems] = useState([]);

  function addToCart(service) {
    setCartItems([...cartItems, service]);
  }

  return (
    <CartContext.Provider value={{ cartItems, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}

export default Cart;