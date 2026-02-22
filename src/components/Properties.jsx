import { useRef, useEffect } from 'react';
import { useGsap, gsap, ScrollTrigger } from '../hooks/useGsap';
import PropertyCard from './PropertyCard';
import '../styles/Properties.css';

/**
 * Properties Section Component
 * Grid layout with property cards
 * Uses ScrollTrigger for stagger animation on scroll
 */
const Properties = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef([]);

  const properties = [
    {
      id: 1,
      name: 'Seaside Villa',
      location: 'Malibu, California',
      type: 'Villa',
      price: '12,500,000',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=500&fit=crop',
    },
    {
      id: 2,
      name: 'Modern Penthouse',
      location: 'New York, NY',
      type: 'Penthouse',
      price: '8,750,000',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=500&fit=crop',
    },
    {
      id: 3,
      name: 'Contemporary Estate',
      location: 'Miami, Florida',
      type: 'Estate',
      price: '7,200,000',
      image: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=600&h=500&fit=crop',
    },
    {
      id: 4,
      name: 'Luxury Townhouse',
      location: 'London, UK',
      type: 'Townhouse',
      price: '6,500,000',
      image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&h=800&fit=crop',
    },
    {
      id: 5,
      name: 'Beachfront Manor',
      location: 'Gold Coast, Australia',
      type: 'Manor',
      price: '9,100,000',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=800&fit=crop',
    },
    {
      id: 6,
      name: 'Alpine Chalet',
      location: 'Zermatt, Switzerland',
      type: 'Chalet',
      price: '5,800,000',
      image: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=600&h=500&fit=crop',
    },
  ];

  useGsap((ctx) => {
    // Animate section title
    ctx.add(() => {
      gsap.fromTo(
        titleRef.current,
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    // Stagger animation for property cards on scroll
    ctx.add(() => {
      const cards = cardsRef.current;
      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });
  }, []);

  return (
    <section ref={sectionRef} id="properties" className="properties">
      <div className="properties-container">
        <h2 ref={titleRef} className="section-title">
          Featured Properties
        </h2>
        <div className="properties-grid">
          {properties.map((property, index) => (
            <div
              key={property.id}
              ref={(el) => cardsRef.current.push(el)}
            >
              <PropertyCard property={property} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Properties;
