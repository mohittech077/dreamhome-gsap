import { useRef } from "react";
import { useGsap, gsap, ScrollTrigger } from "../hooks/useGsap";
import "../styles/ParallaxSection.css";

/**
 * Parallax Section Component
 * Background image moves slower than content (parallax effect)
 * Uses ScrollTrigger for smooth parallax animation
 */
const ParallaxSection = () => {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const contentRef = useRef(null);

  useGsap((ctx) => {
    // Parallax effect using ScrollTrigger
    ctx.add(() => {
      gsap.to(bgRef.current, {
        y: -100,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
          end: "bottom center",
          scrub: 0.5,
          markers: false,
        },
        ease: "none",
      });
    });

    // Animate content on scroll
    ctx.add(() => {
      gsap.fromTo(
        contentRef.current,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      );
    });

    // Animate text lines with stagger
    ctx.add(() => {
      gsap.fromTo(
        ".parallax-text-line",
        {
          opacity: 0,
          x: -30,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.15,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        },
      );
    });
  }, []);

  return (
    <section ref={sectionRef} className="parallax-section">
      <div
        ref={bgRef}
        className="parallax-bg"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600607688066-f84f1f70f935?w=1600&h=800&fit=crop')`,
        }}
      ></div>
      <div className="parallax-overlay"></div>
      <div ref={contentRef} className="parallax-content">
        <h2 className="parallax-title">Luxury Redefined</h2>
        <div className="parallax-text">
          <p className="parallax-text-line">
            Discover properties that transcend ordinary living
          </p>
          <p className="parallax-text-line">
            Each home carefully curated for discerning individuals
          </p>
          <p className="parallax-text-line">
            Where elegance meets exceptional architectural design
          </p>
        </div>
      </div>
    </section>
  );
};

export default ParallaxSection;
