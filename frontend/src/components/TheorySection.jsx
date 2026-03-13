import { useState } from "react";
import { createPortal } from "react-dom";

export default function TheorySection() {
    const [expandedImg, setExpandedImg] = useState(null);

    return (
        <section>
            <h2 className="section-title reveal">
                <span className="gradient-text">Theoretical Foundation</span>
            </h2>

            <p className="reveal" style={{ textAlign: 'center', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto 3rem auto', fontSize: '1.05rem', lineHeight: '1.7' }}>
                Here's the science behind the solver — how mixing different hydrocarbons changes the way fluids behave under pressure and temperature.
            </p>

            {/* Phase Equilibrium description */}
            <div className="glass-container reveal" style={{ marginBottom: '3rem' }}>
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.7', fontSize: '1.05rem', textAlign: 'justify' }}>
                    <strong style={{ color: 'var(--accent-gold)', fontSize: '1.1rem' }}>Phase Equilibrium of Natural Gases</strong>
                    <br /><br />
                    We pit two heavyweights against each other: the <strong className="text-highlight">Peng-Robinson EOS</strong>
                    {' '}— a cubic model the oil & gas industry has trusted for decades — against the
                    <strong className="text-highlight"> PC-SAFT EOS</strong>, a statistical-mechanics model built from the ground up.
                    <br /><br />
                    By zeroing out binary interaction parameters, we're running a <em className="text-emphasis">pure prediction</em> test — no
                    tuning knobs, just raw model accuracy on dew points, bubble points, and critical points.
                </p>

                <div style={{
                    marginTop: '1.5rem',
                    paddingLeft: '1.2rem',
                    borderLeft: '3px solid var(--accent-gold)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    flexWrap: 'wrap'
                }}>
                    <div>
                        <p style={{ color: 'var(--text-main)', fontWeight: '600', fontSize: '1rem' }}>
                            Simulation Profile: <span className="gradient-text" style={{ fontSize: '1.05rem' }}>SNG-2 Gas Mixture</span>
                        </p>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginTop: '0.3rem' }}>
                            Methane (C1) + n-Butane (n-C4) + n-Decane (n-C10)
                        </p>
                    </div>
                    <span className="badge badge-gold" style={{ marginLeft: 'auto' }}>3-Component</span>
                </div>
            </div>

            {/* EOS Theory Cards */}
            <div className="reveal-stagger" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
                {/* Peng-Robinson EOS Card */}
                <div
                    className="glass-card reveal"
                    style={{ display: 'flex', flexDirection: 'column', gap: '1rem', cursor: 'pointer' }}
                    onClick={() => setExpandedImg({ src: '/pr_es.jpg', alt: 'Peng-Robinson Equation of State' })}
                >
                    <div style={{ borderRadius: '12px', overflow: 'hidden', position: 'relative' }}>
                        <img
                            src="/pr_es.jpg"
                            alt="Peng-Robinson Equation of State"
                            style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px', transition: 'transform 0.4s ease' }}
                            onMouseOver={e => e.target.style.transform = 'scale(1.05)'}
                            onMouseOut={e => e.target.style.transform = 'scale(1)'}
                        />
                        <span className="badge badge-gold" style={{ position: 'absolute', top: '0.8rem', left: '0.8rem' }}>Cubic</span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: '600' }}>Peng-Robinson EOS</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                        The <strong style={{ color: 'var(--text-main)' }}>industry standard</strong> cubic equation of state — trusted across oil & gas for predicting vapor-liquid equilibria in hydrocarbon mixtures.
                    </p>
                </div>

                {/* PC-SAFT EOS Card */}
                <div
                    className="glass-card reveal"
                    style={{ display: 'flex', flexDirection: 'column', gap: '1rem', cursor: 'pointer' }}
                    onClick={() => setExpandedImg({ src: '/pcsaft_eos.jpg', alt: 'PC-SAFT Equation of State' })}
                >
                    <div style={{ borderRadius: '12px', overflow: 'hidden', position: 'relative' }}>
                        <img
                            src="/pcsaft_eos.jpg"
                            alt="PC-SAFT Equation of State"
                            style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px', transition: 'transform 0.4s ease' }}
                            onMouseOver={e => e.target.style.transform = 'scale(1.05)'}
                            onMouseOut={e => e.target.style.transform = 'scale(1)'}
                        />
                        <span className="badge badge-rose" style={{ position: 'absolute', top: '0.8rem', left: '0.8rem' }}>Statistical</span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: '600' }}>PC-SAFT EOS</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                        A <strong style={{ color: 'var(--text-main)' }}>molecular-level</strong> model capturing chain, dispersion, and association forces — built for accuracy in complex fluid systems.
                    </p>
                </div>
            </div>

            {/* Benchmark Comparison */}
            <div className="glass-container reveal" style={{ textAlign: 'center' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                    Benchmark <span className="gradient-text-ember">Comparison</span>
                </h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                    Comparing solver accuracy against standard empirical phase charts
                </p>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>
                    <span className="text-highlight">C1:</span> 81.4%&nbsp;&nbsp;·&nbsp;&nbsp;
                    <span className="text-highlight">n-C4:</span> 13.5%&nbsp;&nbsp;·&nbsp;&nbsp;
                    <span className="text-highlight">n-C10:</span> 5.1%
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
                        background: 'rgba(0, 0, 0, 0.88)',
                        backdropFilter: 'blur(12px)',
                        WebkitBackdropFilter: 'blur(12px)',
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
                        border: '1px solid rgba(212, 162, 78, 0.15)',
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