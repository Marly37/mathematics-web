import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { api } from "./api";
import MathViewport from "./components/MathViewport";
import FunctionAtlas from "./components/FunctionAtlas";
import Background3D from "./components/Background3D";
import WelcomePage from "./components/WelcomePage";
import { FUNCTIONS_CATALOG } from "./data/functionsCatalog";
import StepDerivation from "./components/StepDerivation";
import ProblemsPanel from "./components/ProblemsPanel";
import SaveForms from "./components/SaveForms";
import { COLOR_PALETTES, buildTransformMatrix, determinant3x3, fmtNum } from "./mathUtils";

function getParamLabels(preset) {
  if (preset?.mode === "vector") {
    return preset.expr === "shear"
      ? { a: "a (shear X/Y)", b: "b (shear X/Z)", c: "c (rotate Y)" }
      : { a: "a (scale X)", b: "b (scale Y)", c: "c (scale Z)" };
  }
  return { a: "a", b: "b", c: "c" };
}

export default function App() {
  const [topics, setTopics] = useState([]);
  const [presets, setPresets] = useState([]);
  const [allProblems, setAllProblems] = useState([]);
  const [workspaces, setWorkspaces] = useState([]);
  const [viewMode, setViewMode] = useState("welcome");
  const [topicFilter, setTopicFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(null);
  const [params, setParams] = useState({ a: 1.5, b: 1.2, c: 0 });
  const [liveExprOverride, setLiveExprOverride] = useState(null);
  const [showWireframe, setShowWireframe] = useState(false);
  const [showAxes, setShowAxes] = useState(true);
  const [palette, setPalette] = useState("redblue");
  const [searchQuery, setSearchQuery] = useState("");
  const [atlasFocusFnId, setAtlasFocusFnId] = useState(null);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("math3d-theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    try {
      return localStorage.getItem("math3d-sidebar") !== "closed";
    } catch {
      return true;
    }
  });
  const [resetSignal, setResetSignal] = useState(0);
  const [activeTab, setActiveTab] = useState("steps");
  const [showAllProblems, setShowAllProblems] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);

  const headerRef = useRef(null);
  const toastRef = useRef(null);
  const paramTweenRef = useRef({ a: 1.5, b: 1.2, c: 0 });
  const activeTweenRef = useRef(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message, kind = "ok") => {
    clearTimeout(toastTimerRef.current);
    setToast({ message, kind, id: Date.now() });
    toastTimerRef.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const refreshAll = useCallback(async () => {
    const [topicsData, presetsData, problemsData, workspacesData] = await Promise.all([
      api.getTopics(),
      api.getPresets(),
      api.getProblems(),
      api.getWorkspaces(),
    ]);
    setTopics(topicsData);
    setPresets(presetsData);
    setAllProblems(problemsData);
    setWorkspaces(workspacesData);
    setError("");
    return presetsData;
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [topicsData, presetsData, problemsData, workspacesData] = await Promise.all([
          api.getTopics(),
          api.getPresets(),
          api.getProblems(),
          api.getWorkspaces(),
        ]);
        if (cancelled) return;
        setTopics(topicsData);
        setPresets(presetsData);
        setAllProblems(problemsData);
        setWorkspaces(workspacesData);
        setError("");
        if (presetsData.length) {
          setSelectedId((prev) =>
            prev !== null && presetsData.some((p) => p.id === prev) ? prev : presetsData[0].id
          );
        }
      } catch (err) {
        if (!cancelled) setError(err.message || "Failed to connect to Math3D API");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
      clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Persist and apply light/dark color mode
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("math3d-theme", theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem("math3d-sidebar", sidebarOpen ? "open" : "closed");
    } catch {
      // ignore storage errors
    }
  }, [sidebarOpen]);

  // Animate toast banner when triggered
  useEffect(() => {
    if (!toast || !toastRef.current) return;
    const tween = gsap.fromTo(
      toastRef.current,
      { opacity: 0, y: -12, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: "power2.out" }
    );
    return () => {
      tween.kill();
    };
  }, [toast]);

  const filteredPresets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return presets.filter((p) => {
      if (topicFilter !== "all" && String(p.topic_id) !== String(topicFilter)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.formula.toLowerCase().includes(q) ||
        (p.topic_title || "").toLowerCase().includes(q)
      );
    });
  }, [presets, topicFilter, searchQuery]);

  const activePreset = useMemo(
    () => presets.find((p) => p.id === selectedId) || null,
    [presets, selectedId]
  );

  const activePresetId = activePreset?.id ?? null;
  const targetA = Number(activePreset?.params?.a ?? 1.5);
  const targetB = Number(activePreset?.params?.b ?? 1.2);
  const targetC = Number(activePreset?.params?.c ?? 0);

  // Smooth GSAP tween of parameters when switching presets
  useEffect(() => {
    if (activePresetId === null) return;
    activeTweenRef.current?.kill();
    const tween = gsap.to(paramTweenRef.current, {
      a: Number.isFinite(targetA) ? targetA : 1.5,
      b: Number.isFinite(targetB) ? targetB : 1.2,
      c: Number.isFinite(targetC) ? targetC : 0,
      duration: 0.5,
      ease: "power2.out",
      onUpdate: () => setParams({ ...paramTweenRef.current }),
    });
    activeTweenRef.current = tween;

    let headerTween;
    if (headerRef.current) {
      headerTween = gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", clearProps: "transform" }
      );
    }

    return () => {
      tween.kill();
      headerTween?.kill();
    };
  }, [activePresetId, targetA, targetB, targetC]);

  const tweenToParams = (nextParams) => {
    activeTweenRef.current?.kill();
    const safe = {
      a: Number.isFinite(Number(nextParams?.a)) ? Number(nextParams.a) : 1.5,
      b: Number.isFinite(Number(nextParams?.b)) ? Number(nextParams.b) : 1.2,
      c: Number.isFinite(Number(nextParams?.c)) ? Number(nextParams.c) : 0,
    };
    activeTweenRef.current = gsap.to(paramTweenRef.current, {
      ...safe,
      duration: 0.5,
      ease: "power2.out",
      onUpdate: () => setParams({ ...paramTweenRef.current }),
    });
  };

  const handleSelectPreset = (id) => {
    setSelectedId(id);
    setLiveExprOverride(null);
  };

  const handleParamChange = (key, rawValue) => {
    const num = Number(rawValue);
    if (!Number.isFinite(num)) return;
    activeTweenRef.current?.kill();
    paramTweenRef.current[key] = num;
    setParams((prev) => ({ ...prev, [key]: num }));
  };

  const handleSavePreset = async (payload) => {
    try {
      const created = await api.createPreset(payload);
      await refreshAll();
      setSelectedId(created.id);
      setLiveExprOverride(null);
      setActiveTab("steps");
      showToast(`Saved custom preset "${created.title}"`);
    } catch (err) {
      showToast(err.message || "Failed to save preset", "err");
      throw err;
    }
  };

  const handleDeletePreset = async (preset) => {
    try {
      await api.deletePreset(preset.id);
      const nextPresets = await refreshAll();
      if (selectedId === preset.id) {
        setSelectedId(nextPresets[0]?.id ?? null);
        setLiveExprOverride(null);
      }
      showToast(`Deleted "${preset.title}"`);
    } catch (err) {
      showToast(err.message || "Failed to delete preset", "err");
    }
  };

  const handleSaveWorkspace = async (payload) => {
    try {
      const saved = await api.createWorkspace(payload);
      await refreshAll();
      showToast(`Saved scene "${saved.name}"`);
    } catch (err) {
      showToast(err.message || "Failed to save scene", "err");
      throw err;
    }
  };

  const handleLoadWorkspace = (ws) => {
    setSelectedId(ws.preset_id);
    setLiveExprOverride(null);
    tweenToParams(ws.params);
    showToast(`Loaded "${ws.name}"`);
  };

  const handleDeleteWorkspace = async (ws) => {
    try {
      await api.deleteWorkspace(ws.id);
      await refreshAll();
      showToast(`Removed scene "${ws.name}"`);
    } catch (err) {
      showToast(err.message || "Failed to delete scene", "err");
    }
  };

  const handleCheckAnswer = async (problemId, answer) => {
    const result = await api.checkProblem(problemId, answer);
    await refreshAll();
    if (result.correct) {
      showToast("Correct answer — marked solved!");
    }
    return result;
  };

  const handleToggleProblem = async (problemId) => {
    try {
      await api.toggleProblem(problemId);
      await refreshAll();
    } catch (err) {
      showToast(err.message || "Failed to toggle problem", "err");
    }
  };

  const solvedCount = allProblems.filter((p) => p.solved).length;
  const effectiveExpr =
    activePreset?.mode === "surface" && liveExprOverride !== null
      ? liveExprOverride
      : activePreset?.expr || "";
  const paramLabels = getParamLabels(activePreset);
  const displayedProblems = showAllProblems
    ? allProblems
    : allProblems.filter((p) => p.preset_id === activePreset?.id);

  const transformMatrix =
    activePreset?.mode === "vector"
      ? buildTransformMatrix(activePreset.expr, params.a, params.b, params.c)
      : null;

  return (
    <>
      <Background3D theme={theme} />
      <div className="app-shell">
        {/* Top Bar */}
      <header className="topbar">
        <div className="brand">
          {viewMode !== "welcome" && (
            <button
              type="button"
              className="btn btn-ghost btn-sm sidebar-toggle-btn"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-expanded={sidebarOpen}
              title={sidebarOpen ? "Close sidebar" : "Open sidebar"}
            >
              {sidebarOpen ? "◧ Hide Panel" : "☰ Open Panel"}
            </button>
          )}
          <div className="brand-mark">M3</div>
          <div>
            <h1 className="brand-title">Math3D</h1>
            <span className="brand-sub">Interactive 3D Mathematics Playground</span>
          </div>
        </div>

        <div className="view-switcher" role="tablist" aria-label="Workspace mode">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "welcome"}
            className={`view-switch-btn ${viewMode === "welcome" ? "view-switch-active" : ""}`}
            onClick={() => setViewMode("welcome")}
          >
            Welcome
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "atlas"}
            className={`view-switch-btn ${viewMode === "atlas" ? "view-switch-active" : ""}`}
            onClick={() => setViewMode("atlas")}
          >
            Function Atlas ({FUNCTIONS_CATALOG.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "lab3d"}
            className={`view-switch-btn ${viewMode === "lab3d" ? "view-switch-active" : ""}`}
            onClick={() => setViewMode("lab3d")}
          >
            3D Surface Lab
          </button>
        </div>

        <div className="topbar-search">
          <input
            type="search"
            className="input topbar-search-input"
            placeholder={
              viewMode === "atlas"
                ? "Search functions, rules, derivatives, integrals..."
                : "Search 3D presets..."
            }
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search"
          />
        </div>

        <div className="topbar-stats">
          <span className="pill pill-accent">
            {solvedCount} / {allProblems.length} Solved
          </span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? "☀ Light Mode" : "☾ Dark Mode"}
          </button>
          {viewMode === "lab3d" && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setActiveTab("save")}
            >
              + Save Scene
            </button>
          )}
        </div>
      </header>

      {toast && (
        <div
          ref={toastRef}
          className={`toast ${toast.kind === "err" ? "toast-err" : "toast-ok"}`}
        >
          {toast.message}
        </div>
      )}

      {viewMode === "welcome" ? (
        <WelcomePage
          onNavigate={(target, fnId) => {
            if (fnId) setAtlasFocusFnId(fnId);
            setViewMode(target);
          }}
          presetsCount={presets.length}
          solvedCount={solvedCount}
          totalProblems={allProblems.length}
        />
      ) : viewMode === "atlas" ? (
        <FunctionAtlas
          palette={palette}
          onChangePalette={setPalette}
          theme={theme}
          sidebarOpen={sidebarOpen}
          search={searchQuery}
          initialFnId={atlasFocusFnId}
        />
      ) : (
      <div className={`workspace-grid${sidebarOpen ? "" : " sidebar-collapsed"}`}>
        {/* Sidebar */}
        <aside className="sidebar" aria-hidden={!sidebarOpen}>
          <section className="sidebar-section">
            <h2 className="sidebar-heading">Topics</h2>
            <div className="topic-chips">
              <button
                type="button"
                className={`chip ${topicFilter === "all" ? "chip-active" : ""}`}
                onClick={() => setTopicFilter("all")}
              >
                All ({presets.length})
              </button>
              {topics.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`chip ${String(topicFilter) === String(t.id) ? "chip-active" : ""}`}
                  onClick={() => setTopicFilter(String(t.id))}
                  title={t.description}
                >
                  {t.name} ({t.preset_count ?? 0})
                </button>
              ))}
            </div>
          </section>

          <section className="sidebar-section">
            <h2 className="sidebar-heading">Presets</h2>
            {error && <p className="error-text">API error: {error}</p>}
            <ul className="preset-list">
              {filteredPresets.map((preset) => (
                <li key={preset.id} className="preset-item">
                  <button
                    type="button"
                    className={`preset-btn ${preset.id === selectedId ? "preset-btn-active" : ""}`}
                    onClick={() => handleSelectPreset(preset.id)}
                  >
                    <div className="preset-btn-top">
                      <span className="preset-title">{preset.title}</span>
                      <span
                        className={`mode-badge ${
                          preset.mode === "vector" ? "badge-vector" : "badge-surface"
                        }`}
                      >
                        {preset.mode === "vector" ? "VEC" : "3D"}
                      </span>
                    </div>
                    <div className="preset-meta">
                      <span>{preset.topic_title || "Math"}</span>
                      {preset.is_custom && <span className="custom-tag">Custom</span>}
                    </div>
                  </button>
                  {preset.is_custom && (
                    <button
                      type="button"
                      className="icon-del-btn"
                      title={`Delete ${preset.title}`}
                      onClick={() => handleDeletePreset(preset)}
                    >
                      ×
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className="sidebar-section">
            <h2 className="sidebar-heading">Saved Scenes &amp; Notes</h2>
            {!workspaces.length ? (
              <p className="muted-text small-text">
                No saved scenes yet. Tweak sliders and click &ldquo;+ Save Scene&rdquo;.
              </p>
            ) : (
              <ul className="workspace-list">
                {workspaces.map((ws) => (
                  <li key={ws.id} className="workspace-item">
                    <button
                      type="button"
                      className="workspace-load-btn"
                      onClick={() => handleLoadWorkspace(ws)}
                    >
                      <div className="ws-name">{ws.name}</div>
                      <div className="ws-meta">
                        {ws.preset_title} · a={fmtNum(ws.params?.a, 1)}, b={fmtNum(ws.params?.b, 1)}, c={fmtNum(ws.params?.c, 1)}
                      </div>
                      {ws.notes && <div className="ws-notes">{ws.notes}</div>}
                    </button>
                    <button
                      type="button"
                      className="icon-del-btn"
                      title={`Delete ${ws.name}`}
                      onClick={() => handleDeleteWorkspace(ws)}
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </aside>

        {/* Main Playground */}
        <main className="main-panel">
          {activePreset ? (
            <>
              <div ref={headerRef} className="preset-header">
                <div>
                  <div className="header-badges">
                    <span className="pill">{activePreset.topic_title}</span>
                    <span
                      className={`pill ${
                        activePreset.mode === "vector" ? "pill-vector" : "pill-surface"
                      }`}
                    >
                      {activePreset.mode === "vector"
                        ? "3D Vectors & Linear Transform"
                        : "3D Surface Plot"}
                    </span>
                  </div>
                  <h2 className="main-title">{activePreset.title}</h2>
                </div>
                <div className="formula-card">
                  <code>{activePreset.formula}</code>
                </div>
              </div>

              {/* Viewport toolbar */}
              <div className="viewport-toolbar">
                <div className="btn-row">
                  <button
                    type="button"
                    className={`btn btn-sm ${showAxes ? "btn-active" : "btn-ghost"}`}
                    onClick={() => setShowAxes((v) => !v)}
                  >
                    Axes
                  </button>
                  {activePreset.mode === "surface" && (
                    <button
                      type="button"
                      className={`btn btn-sm ${showWireframe ? "btn-active" : "btn-ghost"}`}
                      onClick={() => setShowWireframe((v) => !v)}
                    >
                      Wireframe
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setResetSignal((n) => n + 1)}
                  >
                    Reset Camera
                  </button>
                </div>

                <div className="btn-row">
                  {activePreset.mode === "surface" &&
                    Object.entries(COLOR_PALETTES).map(([key, cfg]) => (
                      <button
                        key={key}
                        type="button"
                        className={`palette-btn ${palette === key ? "palette-btn-active" : ""}`}
                        onClick={() => setPalette(key)}
                        title={`Switch surface palette to ${cfg.label}`}
                      >
                        <span className="palette-swatch" style={{ background: cfg.swatch }} />
                        <span>{cfg.label}</span>
                      </button>
                    ))}
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      setLiveExprOverride(null);
                      tweenToParams(activePreset.params);
                    }}
                  >
                    Reset Parameters
                  </button>
                </div>
              </div>

              {/* Three.js Viewport */}
              <MathViewport
                mode={activePreset.mode}
                expr={effectiveExpr}
                params={params}
                palette={palette}
                theme={theme}
                showWireframe={showWireframe}
                showAxes={showAxes}
                resetSignal={resetSignal}
              />

              {/* Controls Row */}
              <div className="controls-card">
                <div className="sliders-grid">
                  {["a", "b", "c"].map((key) => (
                    <label key={key} className="slider-control">
                      <div className="slider-label-row">
                        <span>{paramLabels[key]}</span>
                        <input
                          type="number"
                          step="0.05"
                          min="-3"
                          max="3"
                          className="num-input"
                          value={Number(params[key].toFixed(2))}
                          onChange={(e) => handleParamChange(key, e.target.value)}
                        />
                      </div>
                      <input
                        type="range"
                        min="-3"
                        max="3"
                        step="0.05"
                        value={params[key]}
                        onChange={(e) => handleParamChange(key, e.target.value)}
                      />
                    </label>
                  ))}
                </div>

                {activePreset.mode === "surface" ? (
                  <label className="expr-control">
                    <span className="muted-text small-text">
                      Live JS expression <code>f(x, y, a, b, c)</code>
                    </span>
                    <input
                      type="text"
                      className="input mono-input"
                      value={effectiveExpr}
                      onChange={(e) => setLiveExprOverride(e.target.value)}
                    />
                  </label>
                ) : (
                  transformMatrix && (
                    <div className="matrix-readout">
                      <span className="muted-text small-text">
                        Live 3×3 Matrix · det(M) = <strong>{fmtNum(determinant3x3(transformMatrix))}</strong>
                      </span>
                      <div className="matrix-grid">
                        {transformMatrix.flat().map((v, idx) => (
                          <span key={idx} className="matrix-cell">
                            {fmtNum(v)}
                          </span>
                        ))}
                      </div>
                    </div>
                  )
                )}
              </div>

              {/* Lower Tabs */}
              <div className="tabs-bar">
                <button
                  type="button"
                  className={`tab-btn ${activeTab === "steps" ? "tab-active" : ""}`}
                  onClick={() => setActiveTab("steps")}
                >
                  Step-by-Step Guide ({activePreset.steps?.length || 0})
                </button>
                <button
                  type="button"
                  className={`tab-btn ${activeTab === "problems" ? "tab-active" : ""}`}
                  onClick={() => setActiveTab("problems")}
                >
                  Practice Problems ({activePreset.problems?.length || 0} / {allProblems.length})
                </button>
                <button
                  type="button"
                  className={`tab-btn ${activeTab === "save" ? "tab-active" : ""}`}
                  onClick={() => setActiveTab("save")}
                >
                  Save Preset &amp; Notes
                </button>
              </div>

              <div className="tab-content">
                {activeTab === "steps" && (
                  <StepDerivation
                    key={activePreset.id}
                    presetKey={activePreset.id}
                    steps={activePreset.steps || []}
                  />
                )}
                {activeTab === "problems" && (
                  <ProblemsPanel
                    problems={displayedProblems}
                    showAllMode={showAllProblems}
                    onToggleScope={setShowAllProblems}
                    onCheckAnswer={handleCheckAnswer}
                    onToggleSolved={handleToggleProblem}
                    onSelectPreset={(id) => {
                      handleSelectPreset(id);
                      setShowAllProblems(false);
                    }}
                  />
                )}
                {activeTab === "save" && (
                  <SaveForms
                    key={`${activePreset.id}-${effectiveExpr}`}
                    topics={topics}
                    activePreset={activePreset}
                    params={params}
                    liveExpr={effectiveExpr}
                    onSavePreset={handleSavePreset}
                    onSaveWorkspace={handleSaveWorkspace}
                  />
                )}
              </div>
            </>
          ) : loading ? (
            <div className="empty-state">Loading Math3D presets...</div>
          ) : error ? (
            <div className="empty-state error-text">Unable to load presets: {error}</div>
          ) : (
            <div className="empty-state">No presets found. Run the seed script to populate data.</div>
          )}
        </main>
      </div>
      )}
    </div>
    </>
  );
}
