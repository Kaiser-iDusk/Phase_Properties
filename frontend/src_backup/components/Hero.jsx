export default function Hero() {
    return (
        <div className="glass-container" style={{ marginTop: '2rem', textAlign: 'center' }}>
            <h1 className="hero-title">
                <span className="gradient-text">Molecular Property Simulator</span>
            </h1>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '500', marginBottom: '1.5rem', color: 'var(--text-main)', opacity: 0.8 }}>
                Fluid Dynamics & Thermodynamic Insights
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
                Run composition-based simulations and receive structured thermodynamic outputs
                from a robust backend solver. Analyze phase behaviors across complex continuous streams.
            </p>
        </div>
    );
}