import { useState } from "react";

export default function SaveForms({
  topics,
  activePreset,
  params,
  liveExpr,
  onSavePreset,
  onSaveWorkspace,
}) {
  const [presetTitle, setPresetTitle] = useState("");
  const [presetFormula, setPresetFormula] = useState(activePreset?.formula || "");
  const [presetExpr, setPresetExpr] = useState(liveExpr || activePreset?.expr || "");
  const [presetTopicId, setPresetTopicId] = useState(
    String(activePreset?.topic_id || topics[0]?.id || "")
  );
  const [presetMode, setPresetMode] = useState(activePreset?.mode || "surface");
  const [presetStepsText, setPresetStepsText] = useState("");
  const [savingPreset, setSavingPreset] = useState(false);

  const [wsName, setWsName] = useState("");
  const [wsNotes, setWsNotes] = useState("");
  const [savingWs, setSavingWs] = useState(false);

  const handlePresetSubmit = async (e) => {
    e.preventDefault();
    if (!presetTitle.trim() || !presetFormula.trim() || !presetExpr.trim() || !presetTopicId) {
      return;
    }
    setSavingPreset(true);
    try {
      const steps = presetStepsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);
      await onSavePreset({
        title: presetTitle.trim(),
        mode: presetMode,
        formula: presetFormula.trim(),
        expr: presetExpr.trim(),
        topic_id: Number(presetTopicId),
        params,
        steps,
      });
      setPresetTitle("");
      setPresetStepsText("");
    } finally {
      setSavingPreset(false);
    }
  };

  const handleWorkspaceSubmit = async (e) => {
    e.preventDefault();
    if (!wsName.trim() || !activePreset) return;
    setSavingWs(true);
    try {
      await onSaveWorkspace({
        name: wsName.trim(),
        notes: wsNotes.trim(),
        preset_id: activePreset.id,
        params,
      });
      setWsName("");
      setWsNotes("");
    } finally {
      setSavingWs(false);
    }
  };

  return (
    <div className="save-grid">
      <form className="form-card" onSubmit={handleWorkspaceSubmit}>
        <h4 className="form-title">Save Scene &amp; Notes</h4>
        <p className="muted-text">
          Snapshot <strong>{activePreset?.title || "current preset"}</strong> with{" "}
          <code>a={params.a.toFixed(2)}</code>, <code>b={params.b.toFixed(2)}</code>,{" "}
          <code>c={params.c.toFixed(2)}</code>.
        </p>
        <label className="field">
          <span>Scene Name</span>
          <input
            type="text"
            className="input"
            placeholder="e.g. Steep Ripple Study"
            value={wsName}
            onChange={(e) => setWsName(e.target.value)}
            required
          />
        </label>
        <label className="field">
          <span>Notes</span>
          <textarea
            className="input textarea"
            rows={3}
            placeholder="Observations, questions, or derivation notes..."
            value={wsNotes}
            onChange={(e) => setWsNotes(e.target.value)}
          />
        </label>
        <button type="submit" className="btn btn-primary" disabled={savingWs || !wsName.trim()}>
          {savingWs ? "Saving..." : "Save Scene Snapshot"}
        </button>
      </form>

      <form className="form-card" onSubmit={handlePresetSubmit}>
        <h4 className="form-title">Save as Custom Preset</h4>
        <div className="field-row">
          <label className="field">
            <span>Title</span>
            <input
              type="text"
              className="input"
              placeholder="e.g. Twisted Cosine Bowl"
              value={presetTitle}
              onChange={(e) => setPresetTitle(e.target.value)}
              required
            />
          </label>
          <label className="field">
            <span>Topic</span>
            <select
              className="input"
              value={presetTopicId}
              onChange={(e) => setPresetTopicId(e.target.value)}
              required
            >
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="field-row">
          <label className="field">
            <span>Mode</span>
            <select
              className="input"
              value={presetMode}
              onChange={(e) => setPresetMode(e.target.value)}
            >
              <option value="surface">3D Surface z = f(x, y)</option>
              <option value="vector">3D Vectors / Transform</option>
            </select>
          </label>
          <label className="field">
            <span>Display Formula</span>
            <input
              type="text"
              className="input"
              placeholder="z = a · cos(x) + b · sin(y)"
              value={presetFormula}
              onChange={(e) => setPresetFormula(e.target.value)}
              required
            />
          </label>
        </div>

        <label className="field">
          <span>{presetMode === "surface" ? "JS Expression (x, y, a, b, c)" : "Transform Type (scale | shear)"}</span>
          <input
            type="text"
            className="input mono-input"
            placeholder={presetMode === "surface" ? "a * Math.cos(x) + b * Math.sin(y) + c" : "scale"}
            value={presetExpr}
            onChange={(e) => setPresetExpr(e.target.value)}
            required
          />
        </label>

        <label className="field">
          <span>Derivation Steps (one per line, optional)</span>
          <textarea
            className="input textarea"
            rows={2}
            placeholder={"Step 1: ...\nStep 2: ..."}
            value={presetStepsText}
            onChange={(e) => setPresetStepsText(e.target.value)}
          />
        </label>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={savingPreset || !presetTitle.trim() || !presetExpr.trim()}
        >
          {savingPreset ? "Creating..." : "Create Custom Preset"}
        </button>
      </form>
    </div>
  );
}
