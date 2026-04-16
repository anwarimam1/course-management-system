import React from "react";
import Navbar from "./Navbar";
import Logo from "./Logo";

const NavContainer = () => {
  return (
    <header className="flex items-center justify-between px-8 py-4 bg-white shadow-md sticky top-0 z-50">
      <Logo />
      <Navbar />
    </header>
  );
};

export default NavContainer;
