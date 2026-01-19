import { useState } from 'react';

/**
 * Custom hook for managing individual card expansion state with text truncation
 * @param {boolean} initialState - Initial expansion state (default: false)
 * @param {number} maxLength - Maximum length for truncated text (default: 15)
 * @returns {Object} - Object containing isExpanded boolean, toggle function, and truncateText function
 */
export const useCardExpansion = (initialState = false, maxLength = 15) => {
  const [isExpanded, setIsExpanded] = useState(initialState);

  const toggle = () => setIsExpanded(prev => !prev);

  const truncateText = (text) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  return { isExpanded, toggle, truncateText };
};
