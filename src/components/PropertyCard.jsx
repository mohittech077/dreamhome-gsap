import { useRef } from 'react';
import { useGsap, gsap } from '../hooks/useGsap';
import '../styles/PropertyCard.css';

/**
 * PropertyCard Component
 * Individual property card with hover animations
 * Features: image zoom, shadow increase, and scale effect
 */
const PropertyCard = ({ property, index }) => {
  const cardRef = useRef(null);
  const imageRef = useRef(null);

  useGsap((ctx) => {
    // Add hover animations to card
    ctx.add(() => {
      const card = cardRef.current;
      const image = imageRef.current;

      card.addEventListener('mouseenter', () => {
        // Card scale and shadow increase
        gsap.to(card, {
          y: -10,
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
          duration: 0.4,
          ease: 'power2.out',
        });

        // Image zoom
        gsap.to(image, {
          scale: 1.08,
          duration: 0.4,
          ease: 'power2.out',
        });
      });

      card.addEventListener('mouseleave', () => {
        // Reset card
        gsap.to(card, {
          y: 0,
          boxShadow: '0 5px 15px rgba(0, 0, 0, 0.08)',
          duration: 0.4,
          ease: 'power2.out',
        });

        // Reset image
        gsap.to(image, {
          scale: 1,
          duration: 0.4,
          ease: 'power2.out',
        });
      });
    });
  }, []);

  return (
    <div ref={cardRef} className="property-card">
      <div className="property-image-wrapper">
        <img
          ref={imageRef}
          src={property.image}
          alt={property.name}
          className="property-image"
        />
      </div>
      <div className="property-info">
        <h3 className="property-name">{property.name}</h3>
        <p className="property-location">
          📍 {property.location}
        </p>
        <p className="property-type">{property.type}</p>
        <div className="property-footer">
          <span className="property-price">${property.price}</span>
          <button className="property-btn">View Details</button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
