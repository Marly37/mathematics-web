import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function ProblemsPanel({
  problems,
  showAllMode,
  onToggleScope,
  onCheckAnswer,
  onToggleSolved,
  onSelectPreset,
}) {
  const [answers, setAnswers] = useState({});
  const [openHints, setOpenHints] = useState({});
  const [openSolutions, setOpenSolutions] = useState({});
  const [feedback, setFeedback] = useState({});
  const [checkingId, setCheckingId] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const cards = containerRef.current.querySelectorAll(".problem-card");
    if (!cards.length) return;
    const tween = gsap.fromTo(
      cards,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.32, stagger: 0.06, ease: "power2.out", clearProps: "transform" }
    );
    return () => {
      tween.kill();
    };
  }, [showAllMode, problems.length]);

  const handleCheck = async (problemId) => {
    const raw = answers[problemId] ?? "";
    if (!raw.trim()) {
      setFeedback((prev) => ({
        ...prev,
        [problemId]: { ok: false, text: "Enter an answer first." },
      }));
      return;
    }

    setCheckingId(problemId);
    try {
      const result = await onCheckAnswer(problemId, raw);
      setFeedback((prev) => ({
        ...prev,
        [problemId]: result.correct
          ? { ok: true, text: `Correct! Answer is ${result.answer}.` }
          : { ok: false, text: "Not quite — check the hint or tweak the 3D sliders." },
      }));
    } catch (err) {
      setFeedback((prev) => ({
        ...prev,
        [problemId]: { ok: false, text: err.message || "Could not check answer." },
      }));
    } finally {
      setCheckingId(null);
    }
  };

  return (
    <div className="problems-panel">
      <div className="panel-toolbar">
        <span className="muted-text">
          {problems.length} {problems.length === 1 ? "problem" : "problems"}{" "}
          {showAllMode ? "across all topics" : "for this preset"}
        </span>
        <div className="btn-row">
          <button
            type="button"
            className={`btn btn-sm ${!showAllMode ? "btn-primary" : "btn-ghost"}`}
            onClick={() => onToggleScope(false)}
          >
            This Preset
          </button>
          <button
            type="button"
            className={`btn btn-sm ${showAllMode ? "btn-primary" : "btn-ghost"}`}
            onClick={() => onToggleScope(true)}
          >
            All Problems
          </button>
        </div>
      </div>

      {!problems.length ? (
        <div className="empty-state">No practice problems found for this selection.</div>
      ) : (
        <div ref={containerRef} className="problems-list">
          {problems.map((prob) => {
            const fb = feedback[prob.id];
            return (
              <div
                key={prob.id}
                className={`problem-card ${prob.solved ? "problem-solved" : ""}`}
              >
                <div className="problem-header">
                  <div>
                    {showAllMode && prob.preset_title && (
                      <button
                        type="button"
                        className="preset-jump-link"
                        onClick={() => onSelectPreset?.(prob.preset_id)}
                      >
                        {prob.topic_title ? `${prob.topic_title} · ` : ""}
                        {prob.preset_title}
                      </button>
                    )}
                    <div className="problem-prompt">{prob.prompt}</div>
                  </div>
                  <button
                    type="button"
                    className={`btn btn-sm ${prob.solved ? "btn-success" : "btn-ghost"}`}
                    onClick={() => onToggleSolved(prob.id)}
                  >
                    {prob.solved ? "✓ Solved" : "Mark Solved"}
                  </button>
                </div>

                <div className="problem-check-row">
                  <input
                    type="text"
                    className="input"
                    placeholder="Type your answer..."
                    value={answers[prob.id] ?? ""}
                    onChange={(e) =>
                      setAnswers((prev) => ({ ...prev, [prob.id]: e.target.value }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleCheck(prob.id);
                    }}
                  />
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    disabled={checkingId === prob.id}
                    onClick={() => handleCheck(prob.id)}
                  >
                    {checkingId === prob.id ? "Checking..." : "Check"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() =>
                      setOpenHints((prev) => ({ ...prev, [prob.id]: !prev[prob.id] }))
                    }
                  >
                    {openHints[prob.id] ? "Hide Hint" : "Hint"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() =>
                      setOpenSolutions((prev) => ({
                        ...prev,
                        [prob.id]: !prev[prob.id],
                      }))
                    }
                  >
                    {openSolutions[prob.id] ? "Hide Answer" : "Solution"}
                  </button>
                </div>

                {fb && (
                  <div className={`problem-feedback ${fb.ok ? "fb-ok" : "fb-err"}`}>
                    {fb.text}
                  </div>
                )}

                {openHints[prob.id] && (
                  <div className="problem-reveal">
                    <strong>Hint:</strong> {prob.hint}
                  </div>
                )}

                {openSolutions[prob.id] && (
                  <div className="problem-reveal solution-reveal">
                    <strong>Answer:</strong> <code>{prob.answer}</code>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
