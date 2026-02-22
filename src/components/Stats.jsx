import { useRef, useState } from "react";
import { useGsap, gsap, ScrollTrigger } from "../hooks/useGsap";
import "../styles/Stats.css";

/**
 * Stats Section Component
 * Displays animated counters for key metrics
 * Animates numbers on scroll using ScrollTrigger
 */
const Stats = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const [stats] = useState([
    { label: "Properties Sold", value: 2450, suffix: "+" },
    { label: "Happy Clients", value: 1890, suffix: "+" },
    { label: "Cities Covered", value: 35, suffix: "" },
  ]);

  useGsap(
    (ctx) => {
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
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      // Animate stat items
      ctx.add(() => {
        gsap.fromTo(
          ".stat-item",
          {
            opacity: 0,
            y: 30,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.15,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      // Animate numbers (counters)
      ctx.add(() => {
        stats.forEach((stat, index) => {
          const obj = { value: 0 };
          gsap.to(obj, {
            value: stat.value,
            duration: 2,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
            onUpdate: function () {
              const statNumber =
                document.querySelectorAll(".stat-number")[index];
              if (statNumber) {
                statNumber.textContent = Math.floor(obj.value);
              }
            },
          });
        });
      });
    },
    [stats],
  );

  return (
    <section ref={sectionRef} className="stats">
      <div className="stats-container">
        <h2 ref={titleRef} className="section-title">
          Our Track Record
        </h2>
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-number">0</div>
              <span className="stat-suffix">{stat.suffix}</span>
              <p className="stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
