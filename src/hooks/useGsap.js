import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

// Register plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

/**
 * Custom hook for GSAP animations with automatic cleanup
 * Handles context creation and ScrollTrigger cleanup
 * @param {Function} callback - Animation callback function that receives gsap context
 * @param {Array} dependencies - Dependency array for effect
 */
export const useGsap = (callback, dependencies = []) => {
  const contextRef = useRef(null);

  useEffect(() => {
    // Create a context wrapper that will pass itself to the callback
    const ctx = gsap.context(function () {
      // 'this' inside a gsap.context callback refers to the context
      if (callback) {
        callback(this);
      }
    });

    contextRef.current = ctx;

    // Cleanup function
    return () => {
      // Revert animations and kill ScrollTriggers
      if (contextRef.current) {
        contextRef.current.revert();
      }
    };
  }, dependencies);

  return contextRef;
};

export { gsap, ScrollTrigger };
