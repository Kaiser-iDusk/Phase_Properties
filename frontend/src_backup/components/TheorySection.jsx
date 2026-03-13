import { useState } from "react";
import { createPortal } from "react-dom";

export default function TheorySection() {
    const [expandedImg, setExpandedImg] = useState(null);

    return (
        <section>
            <h2 className="section-title">
                <span className="gradient-text">Theoretical Foundation</span>
            </h2>

            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '700px', margin: '0 auto 3rem auto' }}>
                Here's the science behind the solver — how mixing different hydrocarbons changes the way fluids behave under pressure and temperature.
            </p>

            <div className="glass-container" style={{ marginBottom: '3rem' }}>
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', fontSize: '1.05rem', textAlign: 'justify' }}>
                    <strong style={{ color: 'var(--text-main)' }}>Phase Equilibrium of Natural Gases:</strong> Based on our core research model, we compare the performance of
                    cubic equations of state (specifically the Peng-Robinson EOS, long favored by the oil and gas industry)
                    against non-cubic statistical thermodynamic models like the PC-SAFT EOS. By setting binary interaction parameters
                    to zero, we stress-test the purely predictive capabilities of these models in calculating dew points,
                    bubble points, and critical points across complex synthetic natural gases.
                </p>
                <div style={{ marginTop: '1.5rem', paddingLeft: '1rem', borderLeft: '3px solid var(--fluid-highlight)' }}>
                    <p style={{ color: 'var(--text-main)', fontWeight: '500' }}>
                        Current Simulation Profile: <span className="gradient-text">SNG-2 Gas Mixture</span>
                    </p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                        Comprising Methane (C1), n-Butane (n-C4), and n-Decane (n-C10).
                    </p>
                </div>
            </div>

            {/* EOS Theory Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
                {/* Peng-Robinson EOS Card */}
                <div
                    className="glass-card"
                    style={{ display: 'flex', flexDirection: 'column', gap: '1rem', cursor: 'pointer' }}
                    onClick={() => setExpandedImg({ src: '/pr_es.jpg', alt: 'Peng-Robinson Equation of State' })}
                >
                    <div style={{ borderRadius: '12px', overflow: 'hidden' }}>
                        <img
                            src="/pr_es.jpg"
                            alt="Peng-Robinson Equation of State"
                            style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px', transition: 'transform 0.3s ease' }}
                        />
                    </div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: '600' }}>Peng-Robinson EOS</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                        A widely adopted cubic equation of state in the oil &amp; gas industry, known for its accuracy in predicting vapor-liquid equilibria of hydrocarbon mixtures.
                    </p>
                    {/* <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem' }}>Click to enlarge</span> */}
                </div>

                {/* PC-SAFT EOS Card */}
                <div
                    className="glass-card"
                    style={{ display: 'flex', flexDirection: 'column', gap: '1rem', cursor: 'pointer' }}
                    onClick={() => setExpandedImg({ src: '/pcsaft_eos.jpg', alt: 'PC-SAFT Equation of State' })}
                >
                    <div style={{ borderRadius: '12px', overflow: 'hidden' }}>
                        <img
                            src="/pcsaft_eos.jpg"
                            alt="PC-SAFT Equation of State"
                            style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px', transition: 'transform 0.3s ease' }}
                        />
                    </div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: '600' }}>PC-SAFT EOS</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                        A statistical-mechanics-based model capturing chain, dispersion, and association interactions for superior phase equilibrium prediction in complex fluids.
                    </p>
                    {/* <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem' }}>Click to enlarge</span> */}
                </div>
            </div>

            {/* Benchmark Comparison Card */}
            <div className="glass-container" style={{ textAlign: 'center' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Benchmark Comparison</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                    Comparing our solver's accuracy against standard empirical phase charts with compositions:
                </p>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                    C1 : 81.4%, n-C4: 13.5% and n-C10: 5.1%.
                </p>
                <img
                    src="/sng2.png"
                    alt="SNG-2 Benchmark Comparison"
                    style={{
                        width: '100%',
                        maxWidth: '700px',
                        borderRadius: '16px',
                        border: '1px solid rgba(255, 170, 0, 0.1)',
                        margin: '0 auto',
                        display: 'block'
                    }}
                />
            </div>

            {/* Lightbox modal via portal */}
            {expandedImg && createPortal(
                <div
                    onClick={() => setExpandedImg(null)}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        zIndex: 10000,
                        background: 'rgba(0, 0, 0, 0.85)',
                        backdropFilter: 'blur(10px)',
                        WebkitBackdropFilter: 'blur(10px)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'zoom-out',
                        animation: 'fadeIn 0.25s ease-out',
                    }}
                >
                    <div style={{
                        position: 'relative',
                        maxWidth: '90vw',
                        maxHeight: '90vh',
                        background: 'rgba(20, 15, 25, 0.6)',
                        border: '1px solid rgba(255, 170, 0, 0.15)',
                        borderRadius: '16px',
                        padding: '1rem',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
                        animation: 'slideInToast 0.3s ease-out',
                    }}>
                        <img
                            src={expandedImg.src}
                            alt={expandedImg.alt}
                            style={{
                                maxWidth: '100%',
                                maxHeight: '80vh',
                                borderRadius: '12px',
                                display: 'block',
                            }}
                            onClick={(e) => e.stopPropagation()}
                        />
                        <button
                            onClick={() => setExpandedImg(null)}
                            style={{
                                position: 'absolute',
                                top: '-12px',
                                right: '-12px',
                                width: '36px',
                                height: '36px',
                                borderRadius: '50%',
                                background: 'rgba(60, 10, 10, 0.8)',
                                border: '1px solid rgba(255,80,80,0.3)',
                                color: '#fff',
                                fontSize: '1.1rem',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backdropFilter: 'blur(10px)',
                            }}
                            aria-label="Close"
                        >
                            ✕
                        </button>
                    </div>
                </div>,
                document.body
            )}
        </section>
    );
}