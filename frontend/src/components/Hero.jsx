export default function Hero() {
    return (
        <div className="glass-container reveal" style={{ marginTop: '2rem', textAlign: 'center', animation: 'fadeIn 0.8s ease-out' }}>
            <div style={{ marginBottom: '1.2rem' }}>
                <span className="badge badge-gold">Phase Equilibrium Solver</span>
            </div>
            <h1 className="hero-title">
                <span className="gradient-text">Molecular Property</span>
                <br />
                <span style={{ color: 'var(--text-bright)' }}>Simulator</span>
            </h1>
            <h2 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.3rem',
                fontWeight: '500',
                marginBottom: '1.5rem',
                color: 'var(--text-main)',
                opacity: 0.7,
                letterSpacing: '0.02em'
            }}>
                Fluid Dynamics & Thermodynamic Insights
            </h2>
            <p style={{
                fontSize: '1.05rem',
                color: 'var(--text-muted)',
                maxWidth: '650px',
                margin: '0 auto',
                lineHeight: '1.7'
            }}>
                Punch in your gas mixture composition and watch the solver crunch
                <strong style={{ color: 'var(--accent-gold)' }}> dew points</strong>,
                <strong style={{ color: 'var(--accent-rose)' }}> bubble points</strong>, and
                <strong style={{ color: 'var(--accent-ember)' }}> critical points</strong> in real time.
            </p>
        </div>
    );
}