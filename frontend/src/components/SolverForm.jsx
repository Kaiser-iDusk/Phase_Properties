import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import axios from "axios";

const components = [
    { name: "Methane (C-1)", placeholder: "e.g. 0.814" },
    { name: "n-Butane (nC-4)", placeholder: "e.g. 0.135" },
    { name: "n-Decane (nC-10)", placeholder: "e.g. 0.051" },
];

export default function SolverForm({ setLoading, setGraphData, setError }) {
    const [z, setZ] = useState(["", "", ""]);
    const [toast, setToast] = useState(null);

    const update = (i, val) => {
        const newz = [...z];
        newz[i] = val;
        setZ(newz);
    };

    // Auto-dismiss toast after 4s
    useEffect(() => {
        if (!toast) return;
        const timer = setTimeout(() => setToast(null), 4000);
        return () => clearTimeout(timer);
    }, [toast]);

    // Compute live sum
    const liveSum = z.reduce((acc, v) => acc + (parseFloat(v) || 0), 0);

    const solve = async () => {
        // Check for empty fields
        if (z.some(v => v === "" || v === undefined)) {
            setToast("All three composition fields are required. Please fill in every component.");
            return;
        }

        if (liveSum > 1) {
            setToast(`Composition sum is ${liveSum.toFixed(4)}, which exceeds 1.0. Please adjust your values.`);
            return;
        }

        try {
            setLoading(true);
            setError(null);
            setGraphData(null);

            const res = await axios.post(
                "http://localhost:5000/api/v1/solve",
                { composition: z }
            );

            console.log("Solver Response:", res.data);
            setGraphData(res.data);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch data from the solver backend.");
        } finally {
            setLoading(false);
        }
    };

    const sumColor = liveSum > 1.00001
        ? '#ff6b6b'
        : Math.abs(liveSum - 1) < 1e-6
            ? '#6bff8a'
            : 'var(--text-muted)';

    return (
        <>
            <section className="glass-container reveal" style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '0.5rem', textAlign: 'center' }}>
                    Run <span className="gradient-text-ember">Simulation</span>
                </h2>
                <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.95rem' }}>
                    Enter the 3 component mole fractions — they should sum to <strong style={{ color: 'var(--accent-gold)' }}>1.0</strong>
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem', marginBottom: '1.2rem' }}>
                    {components.map((comp, i) => (
                        <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginLeft: '4px', fontWeight: '500' }}>
                                {comp.name}
                            </label>
                            <input
                                type="number"
                                step="any"
                                value={z[i]}
                                onChange={(e) => update(i, e.target.value)}
                                placeholder={comp.placeholder}
                                className="glass-input"
                            />
                        </div>
                    ))}
                </div>

                {/* Live sum indicator */}
                <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
                    <span style={{
                        fontSize: '0.85rem',
                        color: sumColor,
                        fontWeight: '600',
                        fontFamily: 'var(--font-body)',
                        transition: 'color 0.3s ease',
                    }}>
                        Σ = {liveSum.toFixed(4)}
                    </span>
                </div>

                <button onClick={solve} className="glass-btn">
                    Initialize Solver
                </button>
            </section>

            {/* Toast rendered via portal */}
            {toast && createPortal(
                <div style={{
                    position: 'fixed',
                    top: '2rem',
                    right: '2rem',
                    zIndex: 9999,
                    maxWidth: '380px',
                    background: 'rgba(60, 10, 10, 0.75)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 80, 80, 0.25)',
                    borderRadius: '12px',
                    padding: '1.2rem 1.5rem',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                    animation: 'slideInToast 0.35s ease-out',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.8rem',
                }}>
                    <div style={{ flex: 1 }}>
                        <p style={{ color: '#ff6b6b', fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.3rem' }}>
                            ⚠ Composition Error
                        </p>
                        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem', lineHeight: '1.4' }}>
                            {toast}
                        </p>
                    </div>
                    <button
                        onClick={() => setToast(null)}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'rgba(255,255,255,0.5)',
                            fontSize: '1.2rem',
                            cursor: 'pointer',
                            padding: '0 0.2rem',
                            lineHeight: 1,
                        }}
                        aria-label="Dismiss"
                    >
                        ✕
                    </button>
                </div>,
                document.body
            )}
        </>
    );
}