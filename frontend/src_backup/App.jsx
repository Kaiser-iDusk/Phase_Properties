import { useState } from 'react';
import Hero from "./components/Hero";
import TheorySection from "./components/TheorySection";
import SolverForm from "./components/SolverForm";
import ResultsSection from "./components/ResultsSection";

function App() {
  const [loading, setLoading] = useState(false);
  const [graphData, setGraphData] = useState(null);
  const [error, setError] = useState(null);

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
      </div>

      {/* Dark scrim for readability */}
      <div className="animated-bg-overlay"></div>

      <main className="main-wrapper">
        <Hero />

        <TheorySection />

        <SolverForm
          setLoading={setLoading}
          setGraphData={setGraphData}
          setError={setError}
        />

        {/* Results will be conditionally rendered based on state */}
        {(loading || graphData || error) && (
          <ResultsSection
            loading={loading}
            graphData={graphData}
            error={error}
          />
        )}
      </main>
    </>
  );
}

export default App;