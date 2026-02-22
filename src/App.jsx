import { useState, useRef, useEffect } from "react";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Properties from "./components/Properties";
import HorizontalGallery from "./components/HorizontalGallery";
import ImageReveal from "./components/ImageReveal";
import FeaturedProperty from "./components/FeaturedProperty";
import ParallaxSection from "./components/ParallaxSection";
import Stats from "./components/Stats";
import Contact from "./components/Contact";
import "./styles/App.css";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      {isLoading && <Loader onLoadingComplete={handleLoadingComplete} />}
      <Navbar />
      <main className={isLoading ? "hidden" : "visible"}>
        <Hero />
        <Properties />
        <HorizontalGallery />
        <ImageReveal />
        <FeaturedProperty />
        <ParallaxSection />
        <Stats />
        <Contact />
        <footer className="footer">
          <div className="footer-content">
            <p>&copy; 2026 DreamHome. All rights reserved.</p>
            <p>Luxury Real Estate at Its Finest</p>
          </div>
        </footer>
      </main>
    </>
  );
}

export default App;
