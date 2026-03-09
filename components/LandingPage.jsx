import React, { useState, useCallback, useEffect, useRef } from "react";
import image from "../assets/ChatGPT Image Jan 14, 2026, 10_46_44 AM.png"
function LandingSection() {
  const [particles, setParticles] = useState([]);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [navHeight, setNavHeight] = useState(110); // fallback
  const sectionRef = useRef(null);
  
  const backgroundImageUrl = image

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });

    if (Math.random() > 0.85) {
      const newParticle = {
        id: Date.now() + Math.random(),
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        size: Math.random() * 5 + 2,
        duration: Math.random() * 2 + 2,
      };
      setParticles((prev) => [...prev, newParticle]);
      setTimeout(() => {
        setParticles((curr) => curr.filter((p) => p.id !== newParticle.id));
      }, newParticle.duration * 1000);
    }
  }, []);

  useEffect(() => {
    const createAmbientParticle = () => {
      const newParticle = {
        id: Date.now() + Math.random(),
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 4 + 2,
        duration: Math.random() * 6 + 4,
      };
      setParticles((prev) => [...prev, newParticle]);
      setTimeout(() => {
        setParticles((curr) => curr.filter((p) => p.id !== newParticle.id));
      }, newParticle.duration * 1000);
    };
    const interval = setInterval(createAmbientParticle, 900);
    return () => clearInterval(interval);
  }, []);

  // measure navbar height (and watch for changes)
  useEffect(() => {
    const measureNav = () => {
      const nav = document.querySelector("nav");
      if (nav) {
        const h = Math.ceil(nav.getBoundingClientRect().height);
        setNavHeight(h);
      } else {
        setNavHeight(110);
      }
    };

    measureNav();
    // Re-measure when window resizes (mobile <-> desktop)
    window.addEventListener("resize", measureNav);

    // Observe navbar size changes (e.g., mobile menu open or scrolled state changes)
    const nav = document.querySelector("nav");
    let observer;
    if (nav && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(measureNav);
      observer.observe(nav);
    }

    return () => {
      window.removeEventListener("resize", measureNav);
      if (observer && nav) observer.unobserve(nav);
    };
  }, []);

  // ensure the overlay covers full section (we use absolute overlay)
  // The section will be padded from top by navHeight + extra gap (20px)
  const topPadding = navHeight + 20;

  return (
    <section
  ref={sectionRef}
  className="landing-section"
  style={{
    paddingTop: `${topPadding}px`,
    boxSizing: "border-box",
  }}
>
  <style>{`
    .landing-section {
      position: relative;
      width: 100%;
      height: 100vh;
      overflow: hidden;
      background: url('${backgroundImageUrl}') center/cover no-repeat;
      font-family: 'Inter', sans-serif;
    }

    .dark-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.35);
      pointer-events: none;
    }

    .content-box {
      position: relative;
      margin-left: 7%;
      margin-right: 7%;
      max-width: 700px;
      padding: 2.5rem;
      border-radius: 20px;
      color: white;
      display:flex;
      flex-direction:column;
      gap:12vh;
      transform: translateY(0);
    }

    .main-heading {
      font-size: clamp(1.9rem, 4vw, 2.8rem);
      line-height: 1.05;
      margin: 0 0 0.6rem 0;
      color: white;
      letter-spacing: -0.02em;
      font-family: 'Trajan Pro', serif;
      text-transform: uppercase;
    }

    .sub-text {
      margin-top: 0.9rem;
      font-size: clamp(1rem, 1.9vw, 1.25rem);
      line-height: 1.6;
      padding: 0.65rem clamp(1rem, 6vw, 3.5rem);
      color: #f0f0f0;
      border-radius: 4px;
    }

    .cta-button {
      display: inline-block;
      margin-top: 1.4rem;
      padding: 10px 18px;
      background: #D9C6A6;
      color: white;
      border-radius: 10px;
      font-weight: 600;
      font-size: 1rem;
      width: 200px;
      align-self:center;
      transition: transform .25s ease, background .25s ease;
      cursor: pointer;
    }

    .cta-button:hover {
      transform: scale(1.04);
      background: #CBB690;
    }

    .AlignmentModifications {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 10;
      width:100vw;
    }
  `}
  </style>

  <div className="AlignmentModifications">
    <div
      className="content-box"
      style={{ background: "none", textAlign: "center" }}
    >
      <div>
        <h1 className="main-heading">THE GUIDING LIGHT WITHIN</h1>

        <p className="sub-text">
          Where consciousness meets clarity — and clarity allows evolution
        </p>
      </div>

      <a
        className="cta-button"
        onClick={() =>
          window.scrollBy({
            top: window.innerHeight,
            behavior: "smooth",
          })
        }
      >
        Explore Atmarisa
      </a>
    </div>
  </div>
</section>

  );
}

export default function App() {
  return (
    <div>
      <LandingSection />
    </div>
  );
}
