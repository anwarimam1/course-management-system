import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-200 py-6 mt-12">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="text-lg font-semibold mb-4 md:mb-0">EduSpiders</div>
        <div className="flex space-x-6 text-sm">
          <a
            href="/"
            className="hover:text-white transition-colors duration-200"
          >
            Home
          </a>
          <a
            href="/about"
            className="hover:text-white transition-colors duration-200"
          >
            About
          </a>
          <a
            href="/contact"
            className="hover:text-white transition-colors duration-200"
          >
            Contact
          </a>
          <a
            href="/privacy"
            className="hover:text-white transition-colors duration-200"
          >
            Privacy
          </a>
        </div>
      </div>
      <div className="mt-4 text-center text-xs text-gray-400">
        &copy; {new Date().getFullYear()} EduSpiders. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
