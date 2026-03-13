export default function ResultsSection({ loading, graphData, error }) {
    const hasData = graphData && graphData.imageData;
    const imageUrl = hasData ? `data:image/png;base64,${graphData.imageData}` : null;

    return (
        <section className="glass-container" style={{ marginTop: '2rem', minHeight: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>

            {loading && (
                <div style={{ textAlign: 'center' }}>
                    <div className="spinner"></div>
                    <p style={{ marginTop: '1.5rem', color: 'var(--fluid-highlight)', fontSize: '1.2rem', letterSpacing: '1px' }}>
                        Computing Flow Equations...
                    </p>
                </div>
            )}

            {error && !loading && (
                <div style={{ textAlign: 'center', color: '#ff4d4d' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Simulation Error</h3>
                    <p>{error}</p>
                </div>
            )}

            {hasData && !loading && !error && (
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', animation: 'fadeIn 0.5s ease-in' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#f0f7f4' }}>Fluid Phase Behavior Analysis</h3>
                    <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}>
                        <img
                            src={imageUrl}
                            alt={`Phase Envelope Plot - ${graphData.hashcode}`}
                            style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}
                        />
                    </div>
                    <p style={{ marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        Reference Hash: <span style={{ fontFamily: 'monospace', color: '#ffb347' }}>{graphData.hashcode}</span>
                    </p>
                </div>
            )}

            {graphData && !hasData && !loading && !error && (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    <p style={{ marginBottom: '1rem', color: '#ffb347' }}>
                        Simulation completed, but no image data was returned.
                    </p>
                    <div style={{ background: 'rgba(0,0,0,0.5)', padding: '1rem', borderRadius: '8px', textAlign: 'left', overflowX: 'auto', fontSize: '0.85rem', color: '#f0f7f4' }}>
                        <p style={{ marginBottom: '0.5rem', color: '#8aa19d' }}>Raw Backend Output:</p>
                        <pre>{JSON.stringify(graphData, null, 2)}</pre>
                    </div>
                </div>
            )}

        </section>
    );
}
