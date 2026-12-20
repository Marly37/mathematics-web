import { useEffect, useRef } from "react";
import gsap from "gsap";
import { FUNCTIONS_CATALOG } from "../data/functionsCatalog";

const FEATURED_EQUATIONS = [
  {
    tag: "Complex & Exponential",
    title: "Euler’s Identity",
    equation: "e^(i·π) + 1 = 0",
    note: "Unites five fundamental constants (e, i, π, 1, 0) in one identity via e^(iθ) = cos θ + i sin θ.",
    actionLabel: "Explore e^(+bx)",
    targetView: "atlas",
    fnId: "exp_pos",
  },
  {
    tag: "Trigonometry",
    title: "Pythagorean Identity",
    equation: "sin²(θ) + cos²(θ) = 1",
    note: "Every point (cos θ, sin θ) on the unit circle x² + y² = 1 satisfies this core identity.",
    actionLabel: "Open sin(x) & Circle",
    targetView: "atlas",
    fnId: "sin",
  },
  {
    tag: "Hyperbolic",
    title: "Hyperbolic Identity",
    equation: "cosh²(x) − sinh²(x) = 1",
    note: "Defines the unit hyperbola x² − y² = 1 using exponential averages (eˣ ± e⁻ˣ) / 2.",
    actionLabel: "Open cosh(x)",
    targetView: "atlas",
    fnId: "cosh",
  },
  {
    tag: "Calculus",
    title: "Fundamental Theorem",
    equation: "∫ₐᵇ f′(x) dx = f(b) − f(a)",
    note: "Connects differentiation and integration as inverse operations across continuous functions.",
    actionLabel: "Explore x³",
    targetView: "atlas",
    fnId: "cubic",
  },
  {
    tag: "Analysis",
    title: "Natural Log & Inverse",
    equation: "d/dx [ln x] = 1 / x",
    note: "The slope of ln(x) at any x > 0 equals the reciprocal 1/x, linking growth to area.",
    actionLabel: "Open ln(x)",
    targetView: "atlas",
    fnId: "ln",
  },
  {
    tag: "Multivariable 3D",
    title: "Standing 3D Ripple",
    equation: "z = a · sin(b·x) · cos(b·y)",
    note: "Generates intersecting nodal lines and periodic peaks in 3D space with live parameters.",
    actionLabel: "Launch 3D Lab",
    targetView: "lab3d",
  },
];

export default function WelcomePage({ onNavigate, presetsCount = 6, solvedCount = 0, totalProblems = 9 }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!rootRef.current) return;
    const cards = rootRef.current.querySelectorAll(".welcome-anim");
    const tween = gsap.fromTo(
      cards,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.42, stagger: 0.05, ease: "power2.out", clearProps: "transform" }
    );
    return () => {
      tween.kill();
    };
  }, []);

  return (
    <div ref={rootRef} className="welcome-page">
      {/* Hero */}
      <section className="welcome-hero welcome-anim">
        <div className="welcome-hero-copy">
          <div className="header-badges">
            <span className="pill pill-surface">3D + 2D Mathematics Studio</span>
            <span className="pill">Sharp Red &amp; Blue Edition</span>
          </div>
          <h2 className="welcome-title">
            Visualize Equations, Rules &amp; 3D Surfaces in Real Time.
          </h2>
          <p className="welcome-lead">
            Explore {FUNCTIONS_CATALOG.length} functions with live graphs, Unit Circle &amp; Unit
            Hyperbola diagrams, complete Derivative and Integration rule tables, and an interactive
            Three.js 3D Surface &amp; Linear Algebra Lab.
          </p>
          <div className="btn-row" style={{ marginTop: 18 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate("atlas")}
            >
              Open Function Atlas ({FUNCTIONS_CATALOG.length})
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => onNavigate("lab3d")}
            >
              Launch 3D Surface Lab ({presetsCount})
            </button>
          </div>
        </div>

        <div className="welcome-hero-stats">
          <div className="welcome-stat-box">
            <span className="prop-label">Functions</span>
            <strong className="welcome-stat-num">{FUNCTIONS_CATALOG.length}</strong>
            <span className="muted-text small-text">Algebraic, Trig, Hyperbolic &amp; Inverses</span>
          </div>
          <div className="welcome-stat-box">
            <span className="prop-label">Calculus Rules</span>
            <strong className="welcome-stat-num">14</strong>
            <span className="muted-text small-text">7 Derivative + 7 Integration Groups</span>
          </div>
          <div className="welcome-stat-box">
            <span className="prop-label">3D Scenes</span>
            <strong className="welcome-stat-num">{presetsCount}</strong>
            <span className="muted-text small-text">Surfaces, Matrices &amp; Vectors</span>
          </div>
          <div className="welcome-stat-box">
            <span className="prop-label">Practice Progress</span>
            <strong className="welcome-stat-num">
              {solvedCount}/{totalProblems}
            </strong>
            <span className="muted-text small-text">Problems Solved in PostgreSQL</span>
          </div>
        </div>
      </section>

      {/* Equations Grid */}
      <section className="welcome-section welcome-anim">
        <div className="cat-header">
          <h3 className="sidebar-heading">Signature Mathematical Equations</h3>
          <span className="muted-text small-text">Click any equation to open it interactively</span>
        </div>

        <div className="welcome-eq-grid">
          {FEATURED_EQUATIONS.map((eq) => (
            <article key={eq.title} className="welcome-eq-card welcome-anim">
              <div className="preset-btn-top">
                <span className="prop-label">{eq.tag}</span>
                <span className="mode-badge badge-surface">
                  {eq.targetView === "lab3d" ? "3D" : "2D"}
                </span>
              </div>
              <h4 className="welcome-eq-title">{eq.title}</h4>
              <div className="welcome-eq-box">
                <code>{eq.equation}</code>
              </div>
              <p className="welcome-eq-note">{eq.note}</p>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => onNavigate(eq.targetView, eq.fnId)}
              >
                {eq.actionLabel} →
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Workspace Pillars */}
      <section className="welcome-pillars welcome-anim">
        <div className="def-card">
          <span className="prop-label">1. Rules &amp; Diagrams</span>
          <h4 className="form-title" style={{ marginTop: 6 }}>
            Trig &amp; Hyperbolic Identities
          </h4>
          <p className="def-body">
            Inspect Pythagorean, Sum/Difference, Double-Angle, and Osborne rules alongside
            interactive Unit Circle and Unit Hyperbola SVG diagrams.
          </p>
        </div>
        <div className="def-card">
          <span className="prop-label">2. Derivatives &amp; 3. Integrations</span>
          <h4 className="form-title" style={{ marginTop: 6 }}>
            Two Dedicated Calculus Parts
          </h4>
          <p className="def-body">
            Browse complete derivative and integral rule tables with one-click copy and
            function-specific formulas for every curve.
          </p>
        </div>
        <div className="def-card">
          <span className="prop-label">4. 3D Surface &amp; Vector Lab</span>
          <h4 className="form-title" style={{ marginTop: 6 }}>
            Real-Time Three.js + PostgreSQL
          </h4>
          <p className="def-body">
            Tweak parameters in real time, edit surface formulas, inspect 3×3 transformation
            matrices, and save custom presets and notes.
          </p>
        </div>
      </section>
    </div>
  );
}
