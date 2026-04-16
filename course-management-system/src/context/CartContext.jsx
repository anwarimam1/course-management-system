import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const Cart = createContext();

const CartContext = ({ children }) => {
  const [cartCount, setCartCount] = useState(0);

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchCart = async () => {
    if (!user) return;

    let res = await axios.get(
      `http://localhost:3000/cart?userId=${user.id}`
    );
    setCartCount(res.data.length);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <Cart.Provider value={{ cartCount, fetchCart }}>
      {children}
    </Cart.Provider>
  );
};

export default CartContext;