import { useRef } from "react";
import { useGsap, gsap, ScrollTrigger } from "../hooks/useGsap";
import "../styles/FeaturedProperty.css";

/**
 * Featured Property Scroll Story Component
 * Premium section with advanced ScrollTrigger animations
 * Features:
 * - Section pins during scroll
 * - Property image stays fixed
 * - Text content animates with scroll progress (scrub)
 * - Parallax effects on image
 * - Smooth transitions between elements
 */
const FeaturedProperty = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);
  const titleRef = useRef(null);
  const detailsRef = useRef(null);
  const descriptionRef = useRef(null);
  const ctaRef = useRef(null);

  useGsap((ctx) => {
    // ===== FEATURED PROPERTY SCROLL STORY =====
    // Main timeline that pins section and controls all animations
    ctx.add(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true, // Pin section while scrolling
          start: "top top",
          end: "bottom top",
          scrub: 1, // Smooth 1 second delay between scroll and animation
          markers: false,
        },
      });

      // ===== ANIMATION 1: Image Parallax Zoom =====
      // Image scales down slightly for parallax effect
      tl.fromTo(
        imageRef.current,
        {
          scale: 1.2,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
        },
        0,
      );

      // ===== ANIMATION 2: Title Reveal =====
      // Main property title fades in and slides up
      tl.fromTo(
        titleRef.current,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
        },
        0.1,
      );

      // ===== ANIMATION 3: Property Details Stagger =====
      // Details animate in with stagger
      tl.fromTo(
        detailsRef.current.querySelectorAll(".detail-item"),
        {
          opacity: 0,
          x: 30,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.1,
        },
        0.2,
      );

      // ===== ANIMATION 4: Description Reveal =====
      // Property description slides in
      tl.fromTo(
        descriptionRef.current,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
        },
        0.4,
      );

      // ===== ANIMATION 5: CTA Button =====
      // Call-to-action button scales and fades in
      tl.fromTo(
        ctaRef.current,
        {
          opacity: 0,
          scale: 0.8,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: "back.out(1.7)",
        },
        0.5,
      );
    });

    // ===== PREMIUM HOVER EFFECTS =====
    // Button hover animation
    ctx.add(() => {
      const btn = ctaRef.current;
      if (btn) {
        btn.addEventListener("mouseenter", () => {
          gsap.to(btn, {
            scale: 1.08,
            boxShadow: "0 15px 40px rgba(212, 175, 55, 0.4)",
            duration: 0.3,
            ease: "power2.out",
          });
        });

        btn.addEventListener("mouseleave", () => {
          gsap.to(btn, {
            scale: 1,
            boxShadow: "0 10px 25px rgba(212, 175, 55, 0.2)",
            duration: 0.3,
            ease: "power2.out",
          });
        });
      }
    });
  }, []);

  return (
    <section ref={sectionRef} id="featured" className="featured-property">
      <div ref={contentRef} className="featured-content">
        {/* Property Image with Parallax */}
        <div className="featured-image-wrapper">
          <img
            ref={imageRef}
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=700&fit=crop"
            alt="Featured Property"
            className="featured-image"
          />
        </div>

        {/* Property Information */}
        <div className="featured-info">
          <h2 ref={titleRef} className="featured-title">
            The Prestige Manor
          </h2>
          <div ref={detailsRef} className="featured-details">
            <div className="detail-item">
              <span className="detail-label">Location</span>
              <span className="detail-value">Beverly Hills, CA</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Bedrooms</span>
              <span className="detail-value">7</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Bathrooms</span>
              <span className="detail-value">8</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Size</span>
              <span className="detail-value">15,000 sqft</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Price</span>
              <span className="detail-value">$28,500,000</span>
            </div>
          </div>
          <p ref={descriptionRef} className="featured-description">
            An architectural masterpiece featuring floor-to-ceiling windows,
            infinity pool, smart home automation, and breathtaking city views.
            Meticulously designed for the discerning luxury buyer.
          </p>
          <button ref={ctaRef} className="featured-cta">
            Schedule a Viewing
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperty;
