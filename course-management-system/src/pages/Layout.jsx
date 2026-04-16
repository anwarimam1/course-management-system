import React from "react";
import NavContainer from "../components/NavComponent/NavContainer";
import { Outlet } from "react-router-dom";
import Footer from "../components/footerComponent/Footer";

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <NavContainer />

      {/* Main content grows to fill remaining space */}
      <main className="flex-grow p-8">
        <Outlet />
      </main>

      {/* Footer sticks to the bottom */}
      <Footer />
    </div>
  );
};

export default Layout;
