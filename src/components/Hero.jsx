import { useRef } from "react";
import { useGsap, gsap } from "../hooks/useGsap";
import "../styles/Hero.css";

/**
 * Hero Section Component
 * Fullscreen hero with background image and staggered text animation
 * Features scale animation on background image
 */
const Hero = () => {
  const heroRef = useRef(null);
  const bgImageRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);

  useGsap((ctx) => {
    // Timeline for hero animations
    const tl = gsap.timeline();

    // Animate background image with scale effect (zoom in)
    tl.fromTo(
      bgImageRef.current,
      {
        scale: 1.1,
        opacity: 0,
      },
      {
        scale: 1,
        opacity: 1,
        duration: 1.2,
        ease: "power2.out",
      },
      0,
    );

    // Animate title with stagger effect
    tl.fromTo(
      ".hero-title",
      {
        opacity: 0,
        y: 40,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
      },
      0.2,
    );

    // Animate subtitle
    tl.fromTo(
      subtitleRef.current,
      {
        opacity: 0,
        y: 30,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
      },
      0.4,
    );

    // Animate CTA button
    tl.fromTo(
      ctaRef.current,
      {
        opacity: 0,
        y: 20,
        scale: 0.9,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: "back.out(1.7)",
      },
      0.6,
    );

    // Add hover animation for CTA button
    ctx.add(() => {
      const cta = ctaRef.current;
      cta.addEventListener("mouseenter", () => {
        gsap.to(cta, {
          scale: 1.05,
          duration: 0.3,
          ease: "power2.out",
        });
      });

      cta.addEventListener("mouseleave", () => {
        gsap.to(cta, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });
      });
    });
  }, []);

  return (
    <section ref={heroRef} id="home" className="hero">
      <div
        ref={bgImageRef}
        className="hero-bg"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&h=900&fit=crop')`,
        }}
      ></div>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">
          Discover Your
          <br />
          Dream Home
        </h1>
        <p ref={subtitleRef} className="hero-subtitle">
          Luxury properties in the most exclusive locations worldwide
        </p>
        <button ref={ctaRef} className="hero-cta">
          Explore Properties
        </button>
      </div>
    </section>
  );
};

export default Hero;
