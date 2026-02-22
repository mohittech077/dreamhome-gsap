import { useRef, useState } from "react";
import { useGsap, gsap, ScrollTrigger } from "../hooks/useGsap";
import "../styles/HorizontalGallery.css";

/**
 * Horizontal Gallery Component
 * Premium horizontal scrolling property cards that animate as user scrolls vertically
 * Features:
 * - Section pins during scroll
 * - Cards scroll horizontally as user scrolls vertically
 * - Staggered image reveal animations
 * - Advanced hover effects
 */
const HorizontalGallery = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  const properties = [
    {
      id: 1,
      name: "Oceanfront Paradise",
      location: "Malibu, California",
      price: "$12.5M",
      image: "https://picsum.photos/600/500?random=1",
    },
    {
      id: 2,
      name: "Metropolitan Penthouse",
      location: "New York, NY",
      price: "$8.75M",
      image: "https://picsum.photos/600/500?random=2",
    },
    {
      id: 3,
      name: "Tropical Retreat",
      location: "Miami, Florida",
      price: "$7.2M",
      image: "https://picsum.photos/600/500?random=3",
    },
    {
      id: 4,
      name: "European Estate",
      location: "London, UK",
      price: "$6.5M",
      image: "https://picsum.photos/600/500?random=4",
    },
    {
      id: 5,
      name: "Beachfront Manor",
      location: "Gold Coast, Australia",
      price: "$9.1M",
      image: "https://picsum.photos/600/500?random=5",
    },
  ];

  useGsap((ctx) => {
    // ===== HORIZONTAL SCROLL ANIMATION =====
    // Section pins and container animates x position as user scrolls
    ctx.add(() => {
      // Calculate total scroll distance needed
      const container = containerRef.current;
      const distance = container.scrollWidth - window.innerWidth;

      gsap.to(container, {
        x: -distance,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${distance}`,
          scrub: 1, // 1 second delay between scroll and animation
          pin: true, // Pin the section during horizontal scroll
          markers: false,
        },
      });
    });

    // ===== IMAGE REVEAL ANIMATIONS =====
    // Each card image reveals from bottom as cards enter viewport
    ctx.add(() => {
      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        const imageWrapper = card.querySelector(".gallery-card-image-wrapper");
        if (!imageWrapper) return;

        // Image wrapper reveal with clip animation
        gsap.fromTo(
          imageWrapper,
          {
            clipPath: "inset(100% 0 0 0)", // Start fully hidden at bottom
            opacity: 0,
          },
          {
            clipPath: "inset(0% 0 0 0)", // Reveal fully
            opacity: 1,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    });

    // ===== HOVER EFFECTS FOR CARDS =====
    // Enhance card interactions with smooth animations
    ctx.add(() => {
      cardsRef.current.forEach((card) => {
        if (!card) return;

        const image = card.querySelector(".gallery-card-image");

        card.addEventListener("mouseenter", () => {
          // Scale card and increase shadow
          gsap.to(card, {
            scale: 1.05,
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.3)",
            duration: 0.3,
            ease: "power2.out",
          });

          // Zoom image
          if (image) {
            gsap.to(image, {
              scale: 1.1,
              duration: 0.3,
              ease: "power2.out",
            });
          }
        });

        card.addEventListener("mouseleave", () => {
          // Reset card
          gsap.to(card, {
            scale: 1,
            boxShadow: "0 5px 15px rgba(0, 0, 0, 0.08)",
            duration: 0.3,
            ease: "power2.out",
          });

          // Reset image
          if (image) {
            gsap.to(image, {
              scale: 1,
              duration: 0.3,
              ease: "power2.out",
            });
          }
        });
      });
    });

    // ===== STAGGERED CARD ENTRANCE =====
    // Cards animate in with stagger on initial load
    ctx.add(() => {
      gsap.fromTo(
        cardsRef.current,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      );
    });
  }, []);

  return (
    <section ref={sectionRef} className="horizontal-gallery">
      <div className="gallery-header">
        <h2 className="gallery-title">Curated Luxury Collection</h2>
        <p className="gallery-subtitle">
          Scroll to explore exquisite properties
        </p>
      </div>

      <div className="gallery-viewport">
        <div ref={containerRef} className="gallery-container">
          {properties.map((property, index) => (
            <div
              key={property.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className="gallery-card"
            >
              <div className="gallery-card-image-wrapper">
                <img
                  src={property.image}
                  alt={property.name}
                  className="gallery-card-image"
                />
              </div>
              <div className="gallery-card-info">
                <h3 className="gallery-card-name">{property.name}</h3>
                <p className="gallery-card-location">{property.location}</p>
                <p className="gallery-card-price">{property.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HorizontalGallery;
