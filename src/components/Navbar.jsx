import { useState, useRef, useEffect } from "react";
import { useGsap, gsap } from "../hooks/useGsap";
import "../styles/Navbar.css";

/**
 * Navbar Component
 * Fixed top navigation with smooth scroll to sections
 * Shows shadow on scroll
 */
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);

  // Handle scroll effect on navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useGsap((ctx) => {
    // Animate navbar on mount
    ctx.add(() => {
      gsap.fromTo(
        navRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
      );

      // Animate nav links with stagger
      gsap.fromTo(
        ".nav-link",
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.1,
          delay: 0.3,
          ease: "power2.out",
        },
      );
    });
  }, []);

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      gsap.to(window, {
        scrollTo: { y: element, offsetY: 80 },
        duration: 1,
        ease: "power2.inOut",
      });
    }
  };

  return (
    <nav ref={navRef} className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        <div className="logo">
          <span className="logo-text">DreamHome</span>
        </div>
        <ul className="nav-links">
          <li>
            <a
              href="#home"
              className="nav-link"
              onClick={(e) => handleSmoothScroll(e, "#home")}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#properties"
              className="nav-link"
              onClick={(e) => handleSmoothScroll(e, "#properties")}
            >
              Properties
            </a>
          </li>
          <li>
            <a
              href="#featured"
              className="nav-link"
              onClick={(e) => handleSmoothScroll(e, "#featured")}
            >
              Featured
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="nav-link"
              onClick={(e) => handleSmoothScroll(e, "#contact")}
            >
              Contact
            </a>
          </li>
        </ul>
        <button className="contact-btn">Get Started</button>
      </div>
    </nav>
  );
};

export default Navbar;
