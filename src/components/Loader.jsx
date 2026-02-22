import { useRef } from "react";
import { useGsap, gsap } from "../hooks/useGsap";
import "../styles/Loader.css";

/**
 * Premium Loader Component
 * Fullscreen luxury real estate loader with cinematic animations
 * Features:
 * - Background image with zoom effect
 * - Text fade-in and slide-up animation
 * - Animated progress line (0% to 100%)
 * - Smooth fade-out and callback on complete
 */
const Loader = ({ onLoadingComplete }) => {
  const loaderRef = useRef(null);
  const bgImageRef = useRef(null);
  const contentRef = useRef(null);
  const textRef = useRef(null);
  const progressLineRef = useRef(null);

  useGsap(
    (ctx) => {
      // Create main timeline for sequential animations
      const tl = gsap.timeline({
        onComplete: () => {
          // Call callback when all animations are done
          if (onLoadingComplete) {
            onLoadingComplete();
          }
        },
      });

      // ===== ANIMATION 1: Background Cinematic Zoom =====
      // Scale the background from 1.1 to 1 for a cinematic "zoom in" effect
      // This creates a sense of movement and luxury
      tl.fromTo(
        bgImageRef.current,
        {
          scale: 1.1, // Start slightly zoomed out
          opacity: 0,
        },
        {
          scale: 1, // Zoom to normal size
          opacity: 1,
          duration: 2.5,
          ease: "power2.inOut",
        },
        0, // Start at time 0
      );

      // ===== ANIMATION 2: Text Fade-in and Slide-up =====
      // Main heading text fades in while sliding up from below
      tl.fromTo(
        textRef.current,
        {
          opacity: 0,
          y: 50, // Start 50px below
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power2.out",
        },
        0.3, // Start at 0.3 seconds (while zoom is still happening)
      );

      // ===== ANIMATION 3: Progress Line Animation =====
      // Animated progress line that fills from 0% to 100%
      // This gives the illusion of loading while the other animations play
      tl.fromTo(
        progressLineRef.current,
        {
          width: "0%",
          opacity: 0,
        },
        {
          width: "100%",
          opacity: 1,
          duration: 2.2,
          ease: "power1.inOut",
        },
        0.5, // Start slightly after text animation begins
      );

      // ===== ANIMATION 4: Hold and then Fade Out =====
      // Let the animations settle, then fade out the entire loader
      tl.to(
        loaderRef.current,
        {
          opacity: 0,
          duration: 0.8,
          ease: "power2.inOut",
          pointerEvents: "none", // Disable interactions
        },
        2.8, // Start after progress line completes
      );
    },
    [onLoadingComplete],
  );

  return (
    <div ref={loaderRef} className="loader">
      {/* Background Image with Gradient Overlay */}
      <div
        ref={bgImageRef}
        className="loader-bg"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), 
          url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&h=900&fit=crop')`,
        }}
      />

      {/* Dark Overlay for additional contrast */}
      <div className="loader-overlay" />

      {/* Loader Content */}
      <div className="loader-content">
        {/* Main Text */}
        <div ref={textRef} className="loader-text">
          Finding Your Dream Home
        </div>

        {/* Progress Line */}
        <div className="loader-progress-container">
          <div ref={progressLineRef} className="loader-progress-line" />
        </div>

        {/* Subtitle */}
        <p className="loader-subtitle">Luxury Real Estate Awaits</p>
      </div>
    </div>
  );
};

export default Loader;
