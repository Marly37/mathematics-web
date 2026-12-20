import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function StepDerivation({ presetKey, steps = [] }) {
  const [revealedCount, setRevealedCount] = useState(steps.length ? 1 : 0);
  const listRef = useRef(null);
  const prevCountRef = useRef(0);

  // Reset revealed count when switching presets without synchronous setState in effect:
  // parent passes key={activePreset.id} to StepDerivation so state initializes fresh per preset.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const cards = list.querySelectorAll(".step-card");
    if (!cards.length) return;

    const startIdx = Math.min(prevCountRef.current, cards.length - 1);
    const toAnimate = Array.from(cards).slice(prevCountRef.current === 0 ? 0 : startIdx);

    const tween = gsap.fromTo(
      toAnimate,
      { opacity: 0, y: 12, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.38,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
      }
    );
    prevCountRef.current = revealedCount;

    return () => {
      tween.kill();
    };
  }, [revealedCount, presetKey]);

  if (!steps.length) {
    return (
      <div className="empty-state">
        No derivation steps attached to this preset yet. You can save custom steps when creating a preset.
      </div>
    );
  }

  const visibleSteps = steps.slice(0, revealedCount);
  const allRevealed = revealedCount >= steps.length;

  return (
    <div className="steps-panel">
      <div className="panel-toolbar">
        <span className="muted-text">
          Showing {revealedCount} of {steps.length} derivation steps
        </span>
        <div className="btn-row">
          <button
            type="button"
            className="btn btn-primary"
            disabled={allRevealed}
            onClick={() => setRevealedCount((c) => Math.min(steps.length, c + 1))}
          >
            {allRevealed ? "All Steps Shown" : "Reveal Next Step"}
          </button>
          {!allRevealed && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setRevealedCount(steps.length)}
            >
              Show All
            </button>
          )}
          {revealedCount > 1 && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                prevCountRef.current = 0;
                setRevealedCount(1);
              }}
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <div ref={listRef} className="steps-list">
        {visibleSteps.map((step, idx) => (
          <div key={`${presetKey}-${idx}`} className="step-card">
            <span className="step-badge">{idx + 1}</span>
            <p className="step-text">{step}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
