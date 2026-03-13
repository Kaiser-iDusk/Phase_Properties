import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import axios from "axios";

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

    const solve = async () => {
        // Client-side composition check
        const nums = z.map(v => parseFloat(v) || 0);
        const sum = nums.reduce((a, b) => a + b, 0);
        if (sum > 1) {
            setToast(`Composition sum is ${sum.toFixed(4)}, which exceeds 1.0. Please adjust your values.`);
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

    return (
        <>
            <section className="glass-container" style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', textAlign: 'center' }}>
                    Run <span className="gradient-text">Simulation</span>
                </h2>

                <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2rem' }}>
                    Enter the 3 component composition values to generate thermodynamic phase charts.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                    {[
                        { name: "Methane (C-1)", placeholder: "e.g. 0.1" },
                        { name: "n-Butane (nC-4)", placeholder: "e.g. 0.2" },
                        { name: "n-Decane (nC-10)", placeholder: "e.g. 0.3" },
                    ].map((comp, i) => (
                        <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginLeft: '4px' }}>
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

                <button onClick={solve} className="glass-btn">
                    Initialize Solver
                </button>
            </section>

            {/* Toast rendered via portal to escape backdrop-filter stacking context */}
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