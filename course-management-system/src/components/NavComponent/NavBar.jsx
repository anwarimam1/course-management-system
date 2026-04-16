import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Auth } from "../../context/AuthContext";
import { Cart } from "../../context/CartContext";
import {
  FaBookOpen,
  FaSignInAlt,
  FaUserPlus,
  FaShoppingCart,
  FaSignOutAlt,
} from "react-icons/fa";

const Navbar = () => {
  const { user, logout } = useContext(Auth);
  const { cartCount } = useContext(Cart);

  return (
    <nav className="flex justify-end px-8 py-4 bg-white shadow-md sticky top-0 z-50">
      <div className="flex items-center space-x-6 text-gray-700 font-medium">
        
        <Link to="/" className="flex items-center gap-2 hover:text-blue-600">
          <FaBookOpen />
          Courses
        </Link>

        {user?.role === "admin" && (
          <Link to="/add" className="flex items-center gap-2 hover:text-blue-600">
            Add Course
          </Link>
        )}

        {user ? (
          <button
            onClick={logout}
            className="flex items-center gap-2 text-red-500 hover:text-red-600"
          >
            <FaSignOutAlt />
            Logout
          </button>
        ) : (
          <Link to="/login" className="flex items-center gap-2 hover:text-blue-600">
            <FaSignInAlt />
            Login
          </Link>
        )}

        <Link to="/signup" className="flex items-center gap-2 hover:text-blue-600">
          <FaUserPlus />
          Sign Up
        </Link>

        <Link
          to="/cart"
          className="flex items-center gap-2 relative hover:text-blue-600"
        >
          <FaShoppingCart />
          Cart
          <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-1.5 rounded-full">
            {cartCount}
          </span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;