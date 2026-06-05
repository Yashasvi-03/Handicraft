import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  // Only show on home page
  if (pathname !== '/') {
    return null;
  }
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className="absolute -top-12 right-4 z-[100] p-3 bg-[#8B4513] text-white rounded-full shadow-lg hover:bg-[#A0522D] transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-[#8B4513] focus:ring-opacity-50 animate-bounce"
      aria-label="Scroll to top"
    >
      <ArrowUp size={24} />
    </button>
  );
};

export default ScrollToTop;
