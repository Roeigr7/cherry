import { useState, useEffect } from 'react';

/**
 * Custom hook for managing element visibility based on scroll percentage
 * @param {number} threshold - Scroll percentage threshold (0-100) to show element
 * @returns {boolean} - Whether the element should be visible
 */
export const useScrollVisibility = (threshold = 30) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;

      setIsVisible(scrollPercent > threshold);
    };

    window.addEventListener('scroll', handleScroll);

    // Check initial scroll position
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return isVisible;
};
