import { useRef } from "react";
import { useGsap, gsap, ScrollTrigger } from "../hooks/useGsap";
import "../styles/ImageReveal.css";

/**
 * Image Reveal Animation Component
 * Property images reveal with elegant animations as they enter viewport
 * Features:
 * - Clip-path reveal from bottom
 * - Scale animations
 * - Staggered entrance effects
 */
const ImageReveal = () => {
  const sectionRef = useRef(null);
  const imagesRef = useRef([]);

  const imageItems = [
    {
      id: 1,
      title: "Modern Luxury",
      image: "https://picsum.photos/800/600?random=10",
    },
    {
      id: 2,
      title: "Coastal Living",
      image: "https://picsum.photos/800/600?random=11",
    },
    {
      id: 3,
      title: "Urban Elegance",
      image: "https://picsum.photos/800/600?random=12",
    },
  ];

  useGsap((ctx) => {
    // ===== IMAGE REVEAL WITH STAGGER =====
    // Each image reveals from bottom with slight delay
    ctx.add(() => {
      imagesRef.current.forEach((itemWrapper, index) => {
        if (!itemWrapper) return;

        const image = itemWrapper.querySelector(".reveal-image");
        if (!image) return;

        // Image reveal animation
        gsap.fromTo(
          image,
          {
            clipPath: "inset(100% 0 0 0)", // Hidden at bottom
            opacity: 0,
          },
          {
            clipPath: "inset(0% 0 0 0)", // Fully revealed
            opacity: 1,
            duration: 1.2,
            delay: index * 0.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: itemWrapper,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          },
        );

        // Scale animation for depth effect
        gsap.fromTo(
          image,
          {
            scale: 1.1,
          },
          {
            scale: 1,
            duration: 1.2,
            delay: index * 0.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: itemWrapper,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          },
          index * 0.2,
        );
      });
    });

    // ===== TEXT REVEAL =====
    // Titles animate in with stagger
    ctx.add(() => {
      gsap.fromTo(
        ".reveal-title",
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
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
    <section ref={sectionRef} className="image-reveal">
      <div className="reveal-container">
        <h2 className="reveal-section-title">Portfolio Showcase</h2>

        <div className="reveal-grid">
          {imageItems.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => (imagesRef.current[index] = el)}
              className="reveal-item"
            >
              <img src={item.image} alt={item.title} className="reveal-image" />
              <h3 className="reveal-title">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageReveal;
