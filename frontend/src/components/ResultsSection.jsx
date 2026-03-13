export default function ResultsSection({ loading, graphData, error }) {
    const hasData = graphData && graphData.imageData;
    const imageUrl = hasData ? `data:image/png;base64,${graphData.imageData}` : null;
    const isActive = loading || graphData || error;

    return (
        <div className={`results-expansion-container ${isActive ? 'expanded' : ''}`}>
            <div className="results-expansion-content">
                <section className="glass-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>

                    {loading && (
                        <div style={{ textAlign: 'center', animation: 'fadeIn 0.4s ease-out' }}>
                            <div className="spinner"></div>
                            <p style={{
                                marginTop: '1.5rem',
                                color: 'var(--accent-gold)',
                                fontSize: '1.1rem',
                                fontWeight: '500',
                                letterSpacing: '0.5px'
                            }}>
                                Computing Phase Envelope…
                            </p>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                                Running PR & PC-SAFT solvers in parallel
                            </p>
                        </div>
                    )}

                    {error && !loading && (
                        <div style={{ textAlign: 'center', animation: 'fadeIn 0.4s ease-out' }}>
                            <div style={{
                                width: '50px', height: '50px',
                                borderRadius: '50%',
                                background: 'rgba(255, 77, 77, 0.15)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                margin: '0 auto 1rem',
                                fontSize: '1.5rem',
                            }}>⚠</div>
                            <h3 style={{ fontSize: '1.3rem', marginBottom: '0.8rem', color: '#ff6b6b', fontFamily: 'var(--font-display)' }}>
                                Simulation Error
                            </h3>
                            <p style={{ color: 'var(--text-muted)' }}>{error}</p>
                        </div>
                    )}

                    {hasData && !loading && !error && (
                        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', animation: 'fadeIn 0.6s ease-out' }}>
                            <div style={{ marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                <h3 style={{ fontSize: '1.4rem', color: 'var(--text-bright)', fontFamily: 'var(--font-display)' }}>
                                    Phase Envelope
                                </h3>
                                <span className="badge badge-gold">Result</span>
                            </div>

                            <div style={{
                                padding: '0.5rem',
                                background: 'rgba(255,255,255,0.04)',
                                borderRadius: '14px',
                                boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                                border: '1px solid rgba(212, 162, 78, 0.08)',
                            }}>
                                <img
                                    src={imageUrl}
                                    alt={`Phase Envelope Plot - ${graphData.hashcode}`}
                                    style={{ maxWidth: '100%', height: 'auto', borderRadius: '10px' }}
                                />
                            </div>

                            <p style={{ marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                Hash: <code style={{ color: 'var(--accent-gold)', fontFamily: 'monospace', fontSize: '0.82rem' }}>{graphData.hashcode}</code>
                            </p>
                        </div>
                    )}

                    {graphData && !hasData && !loading && !error && (
                        <div style={{ textAlign: 'center', color: 'var(--text-muted)', animation: 'fadeIn 0.4s ease-out' }}>
                            <p style={{ marginBottom: '1rem', color: 'var(--accent-ember)' }}>
                                Simulation completed, but no image data was returned.
                            </p>
                            <div style={{ background: 'rgba(0,0,0,0.5)', padding: '1rem', borderRadius: '10px', textAlign: 'left', overflowX: 'auto', fontSize: '0.85rem' }}>
                                <p style={{ marginBottom: '0.5rem', color: 'var(--text-muted)', fontWeight: '500' }}>Raw Backend Output:</p>
                                <pre style={{ color: 'var(--text-main)' }}>{JSON.stringify(graphData, null, 2)}</pre>
                            </div>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}
