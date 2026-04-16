import axios from "axios";
import React, { useEffect, useState, useContext } from "react";
import { Auth } from "../context/AuthContext";

const Cart = () => {
  const { user } = useContext(Auth);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const fetchCart = async () => {
      let res = await axios.get(`http://localhost:3000/cart?userId=${user.id}`);
      setCartItems(res.data);
    };

    fetchCart();
  }, []);

  const handleRemove = async (id) => {
    await axios.delete(`http://localhost:3000/cart/${id}`);
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-white shadow-md p-4 rounded-xl mb-4 hover:shadow-lg transition"
          >
            {/* Left Side */}
            <div className="flex items-center gap-4">
              <img
                src={item.course.c_img}
                alt={item.course.c_name}
                className="w-20 h-20 object-cover rounded-lg border"
              />

              <div>
                <h3 className="font-semibold text-gray-800 text-lg">
                  {item.course.c_name}
                </h3>
                <p className="text-sm text-gray-500">
                  By {item.course.c_author}
                </p>
                <p className="text-green-600 font-bold mt-1">
                  ₹{item.course.c_fee}
                </p>
              </div>
            </div>

            {/* Remove Button */}
            <button
              onClick={() => handleRemove(item.id)}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition text-sm font-medium"
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default Cart;
