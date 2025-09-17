"use client";

import { useState, useEffect } from "react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-1">
            <span className="text-xl font-bold text-gray-900">Sync</span>
            <div className="w-8 aspect-square bg-gradient-to-r from-primary-red to-primary-coral rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-sm">IT</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#problem"
              className="text-gray-600 hover:text-primary-red transition-colors duration-200"
            >
              Problem
            </a>
            <a
              href="#solution"
              className="text-gray-600 hover:text-primary-red transition-colors duration-200"
            >
              Solution
            </a>
            <a
              href="#how-it-works"
              className="text-gray-600 hover:text-primary-red transition-colors duration-200"
            >
              How It Works
            </a>
          </nav>

          <button className="cta-button text-sm px-6 py-2">
            🚀 Early Access
          </button>
        </div>
      </div>
    </header>
  );
}
