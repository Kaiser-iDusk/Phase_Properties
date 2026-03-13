import { useState, useEffect } from 'react';
import Hero from "./components/Hero";
import TheorySection from "./components/TheorySection";
import SolverForm from "./components/SolverForm";
import ResultsSection from "./components/ResultsSection";
import Footer from "./components/Footer";

function App() {
  const [loading, setLoading] = useState(false);
  const [graphData, setGraphData] = useState(null);
  const [error, setError] = useState(null);

  // Scroll-reveal IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* SVG gooey filter — makes blobs melt into each other */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <defs>
          <filter id="gooey">
            <feGaussianBlur in="SourceGraphic" stdDeviation="28" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0
                      0 1 0 0 0
                      0 0 1 0 0
                      0 0 0 50 -16"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Fluid background layer */}
      <div className="animated-bg">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
        <div className="blob blob-4"></div>
        <div className="blob blob-5"></div>
        <div className="blob blob-6"></div>
        <div className="animated-bg-overlay"></div>
      </div>

      <main className="main-wrapper">
        <Hero />
        <TheorySection />

        <SolverForm
          setLoading={setLoading}
          setGraphData={setGraphData}
          setError={setError}
        />

        <ResultsSection
          loading={loading}
          graphData={graphData}
          error={error}
        />

        <Footer />
      </main>
    </>
  );
}

export default App;