import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import {
  FUNCTION_CATEGORIES,
  FUNCTIONS_CATALOG,
  enrichFunctionRules,
} from "../data/functionsCatalog";
import {
  DERIVATIVE_RULES,
  FUNCTION_INTEGRALS,
  INTEGRATION_RULES,
} from "../data/calculusRules";
import { FOURIER_PARTS, LAPLACE_PARTS } from "../data/transformsData";
import {
  EXTREME_VALUES_PARTS,
  LAGRANGE_PARTS,
  MATRIX_DET_PARTS,
  PARTIAL_FRACTIONS_PARTS,
} from "../data/advancedMathData";
import { COLOR_PALETTES } from "../mathUtils";
import FunctionGraph2D from "./FunctionGraph2D";
import MatrixCalculator from "./MatrixCalculator";
import StepDerivation from "./StepDerivation";
import { UnitCircleDiagram, UnitHyperbolaDiagram } from "./TrigHyperbolicDiagrams";

const RULE_CHOICES = [
  { id: "trig", label: "Trigonometric Rules", fnId: "sin" },
  { id: "inv-trig", label: "Inverse Trig Rules", fnId: "arcsin" },
  { id: "hyperbolic", label: "Hyperbolic Rules", fnId: "sinh" },
  { id: "inv-hyperbolic", label: "Inverse Hyperbolic Rules", fnId: "arsinh" },
  { id: "unit-circle", label: "Unit Circle Diagram", fnId: "cos" },
  { id: "unit-hyperbola", label: "Unit Hyperbola Diagram", fnId: "cosh" },
];

export default function FunctionAtlas({
  palette,
  onChangePalette,
  theme,
  sidebarOpen = true,
  search = "",
  initialFnId = null,
}) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedId, setSelectedId] = useState(initialFnId || "constant");
  const [params, setParams] = useState({ ...FUNCTIONS_CATALOG[0].defaultParams });
  const [showGrid, setShowGrid] = useState(true);
  const [showAsymptotes, setShowAsymptotes] = useState(true);
  const [showInverseMirror, setShowInverseMirror] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [activeTab, setActiveTab] = useState("definition");
  const [openSidebarSections, setOpenSidebarSections] = useState({
    rules: true,
    derivatives: false,
    integrations: false,
    functions: true,
    laplace: false,
    fourier: false,
    matrix: false,
    partial: false,
    extremes: false,
    lagrange: false,
  });
  const [selectedRulePart, setSelectedRulePart] = useState("trig");
  const [selectedDerivGroup, setSelectedDerivGroup] = useState("all");
  const [selectedIntegGroup, setSelectedIntegGroup] = useState("all");
  const [selectedLaplacePart, setSelectedLaplacePart] = useState("all");
  const [selectedFourierPart, setSelectedFourierPart] = useState("all");
  const [selectedMatrixPart, setSelectedMatrixPart] = useState("all");
  const [selectedPfPart, setSelectedPfPart] = useState("all");
  const [selectedEvPart, setSelectedEvPart] = useState("all");
  const [selectedLagrangePart, setSelectedLagrangePart] = useState("all");
  const [copiedRule, setCopiedRule] = useState("");
  const [identityAnswer, setIdentityAnswer] = useState("");
  const [identityFeedback, setIdentityFeedback] = useState(null);

  const headerRef = useRef(null);
  const paramTweenRef = useRef({ ...FUNCTIONS_CATALOG[0].defaultParams });
  const activeTweenRef = useRef(null);

  const activeFn = useMemo(
    () => FUNCTIONS_CATALOG.find((f) => f.id === selectedId) || FUNCTIONS_CATALOG[0],
    [selectedId]
  );

  const enrichedFn = useMemo(() => enrichFunctionRules(activeFn), [activeFn]);

  const inverseFn = useMemo(
    () => (activeFn.inverseId ? FUNCTIONS_CATALOG.find((f) => f.id === activeFn.inverseId) || null : null),
    [activeFn]
  );

  const activeCategoryMeta = useMemo(
    () => FUNCTION_CATEGORIES.find((c) => c.id === activeFn.category),
    [activeFn.category]
  );

  const groupedFunctions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FUNCTION_CATEGORIES.filter(
      (cat) => selectedCategory === "all" || cat.id === selectedCategory
    )
      .map((cat) => ({
        category: cat,
        items: FUNCTIONS_CATALOG.filter((fn) => {
          if (fn.category !== cat.id) return false;
          if (!q) return true;
          return (
            fn.name.toLowerCase().includes(q) ||
            fn.shortName.toLowerCase().includes(q) ||
            fn.formula.toLowerCase().includes(q) ||
            fn.definition.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((group) => group.items.length > 0);
  }, [selectedCategory, search]);

  // Smooth GSAP tween to default parameters and header entrance on function switch
  const fnId = activeFn.id;
  const defA = activeFn.defaultParams.a;
  const defB = activeFn.defaultParams.b;
  const defC = activeFn.defaultParams.c;

  useEffect(() => {
    activeTweenRef.current?.kill();
    const tween = gsap.to(paramTweenRef.current, {
      a: defA,
      b: defB,
      c: defC,
      duration: 0.42,
      ease: "power2.out",
      onUpdate: () => setParams({ ...paramTweenRef.current }),
    });
    activeTweenRef.current = tween;

    let hTween;
    if (headerRef.current) {
      hTween = gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.34, ease: "power2.out", clearProps: "transform" }
      );
    }

    return () => {
      tween.kill();
      hTween?.kill();
    };
  }, [fnId, defA, defB, defC]);

  const handleParamChange = (key, rawValue) => {
    const num = Number(rawValue);
    if (!Number.isFinite(num)) return;
    activeTweenRef.current?.kill();
    paramTweenRef.current[key] = num;
    setParams((prev) => ({ ...prev, [key]: num }));
  };

  const handleResetParams = () => {
    activeTweenRef.current?.kill();
    activeTweenRef.current = gsap.to(paramTweenRef.current, {
      ...activeFn.defaultParams,
      duration: 0.38,
      ease: "power2.out",
      onUpdate: () => setParams({ ...paramTweenRef.current }),
    });
  };

  const handleSelectFunction = (id) => {
    setSelectedId(id);
    setResetSignal((n) => n + 1);
    setIdentityAnswer("");
    setIdentityFeedback(null);
    setCopiedRule("");
  };

  const handleCopyRule = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedRule(text);
      window.setTimeout(() => {
        setCopiedRule((prev) => (prev === text ? "" : prev));
      }, 1600);
    } catch {
      setCopiedRule("");
    }
  };

  const identityCheck = useMemo(() => {
    if (enrichedFn.diagramType === "unit-circle") {
      return {
        prompt: "Quick check: What is sin²(x) + cos²(x) for any real x?",
        expected: 1,
        hint: "Pythagorean identity on the unit circle",
      };
    }
    if (enrichedFn.diagramType === "unit-hyperbola") {
      return {
        prompt: "Quick check: What is cosh²(x) − sinh²(x) for any real x?",
        expected: 1,
        hint: "Hyperbolic Pythagorean identity on x² − y² = 1",
      };
    }
    return null;
  }, [enrichedFn.diagramType]);

  const handleCheckIdentity = (e) => {
    e.preventDefault();
    if (!identityCheck) return;
    const parsed = Number(identityAnswer.trim());
    if (!Number.isFinite(parsed)) {
      setIdentityFeedback({ ok: false, message: "Enter a numeric value (e.g. 1)." });
      return;
    }
    if (Math.abs(parsed - identityCheck.expected) < 1e-6) {
      setIdentityFeedback({ ok: true, message: "Correct — identity verified." });
    } else {
      setIdentityFeedback({
        ok: false,
        message: `Not quite (${identityCheck.hint}).`,
      });
    }
  };

  const toggleSidebarSection = (key) => {
    setOpenSidebarSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const currentIdx = FUNCTIONS_CATALOG.findIndex((f) => f.id === activeFn.id);
  const prevFn = currentIdx > 0 ? FUNCTIONS_CATALOG[currentIdx - 1] : null;
  const nextFn = currentIdx < FUNCTIONS_CATALOG.length - 1 ? FUNCTIONS_CATALOG[currentIdx + 1] : null;
  const hasRulesOrDiagram = Boolean(enrichedFn.diagramType) || (enrichedFn.rules?.length ?? 0) > 0;

  const qLower = search.trim().toLowerCase();
  const visibleDerivRules = useMemo(() => {
    return DERIVATIVE_RULES.filter(
      (s) => selectedDerivGroup === "all" || s.group === selectedDerivGroup
    )
      .map((s) => ({
        ...s,
        items: qLower
          ? s.items.filter(
              (item) =>
                item.toLowerCase().includes(qLower) || s.group.toLowerCase().includes(qLower)
            )
          : s.items,
      }))
      .filter((s) => s.items.length > 0);
  }, [selectedDerivGroup, qLower]);

  const visibleIntegRules = useMemo(() => {
    return INTEGRATION_RULES.filter(
      (s) => selectedIntegGroup === "all" || s.group === selectedIntegGroup
    )
      .map((s) => ({
        ...s,
        items: qLower
          ? s.items.filter(
              (item) =>
                item.toLowerCase().includes(qLower) || s.group.toLowerCase().includes(qLower)
            )
          : s.items,
      }))
      .filter((s) => s.items.length > 0);
  }, [selectedIntegGroup, qLower]);

  return (
    <div className={`workspace-grid${sidebarOpen ? "" : " sidebar-collapsed"}`}>
      {/* Arranged Sidebar: 1. Rules -> 2. Derivatives -> 3. Integrations -> 4. Functions */}
      <aside className="sidebar atlas-sidebar" aria-hidden={!sidebarOpen}>
        {/* 1. Rules */}
        <div className="sidebar-acc-group">
          <button
            type="button"
            className={`sidebar-acc-trigger ${activeTab === "rules" ? "sidebar-acc-trigger-active" : ""}`}
            onClick={() => toggleSidebarSection("rules")}
            aria-expanded={openSidebarSections.rules}
          >
            <span>1. Rules</span>
            <span className="cat-count">{openSidebarSections.rules ? "−" : "+"}</span>
          </button>
          {openSidebarSections.rules && (
            <div className="sidebar-parts-list">
              {RULE_CHOICES.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  className={`sidebar-part-btn ${
                    activeTab === "rules" && selectedRulePart === choice.id
                      ? "sidebar-part-active"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedRulePart(choice.id);
                    handleSelectFunction(choice.fnId);
                    setActiveTab("rules");
                  }}
                >
                  <span>{choice.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 2. Derivatives */}
        <div className="sidebar-acc-group">
          <button
            type="button"
            className={`sidebar-acc-trigger ${activeTab === "derivatives" ? "sidebar-acc-trigger-active" : ""}`}
            onClick={() => toggleSidebarSection("derivatives")}
            aria-expanded={openSidebarSections.derivatives}
          >
            <span>2. Derivatives</span>
            <span className="cat-count">{openSidebarSections.derivatives ? "−" : "+"}</span>
          </button>
          {openSidebarSections.derivatives && (
            <div className="sidebar-parts-list">
              <button
                type="button"
                className={`sidebar-part-btn ${
                  activeTab === "derivatives" && selectedDerivGroup === "all"
                    ? "sidebar-part-active"
                    : ""
                }`}
                onClick={() => {
                  setSelectedDerivGroup("all");
                  setActiveTab("derivatives");
                }}
              >
                <span>All Derivative Rules</span>
                <span className="cat-count">{DERIVATIVE_RULES.length}</span>
              </button>
              {DERIVATIVE_RULES.map((sec) => (
                <button
                  key={sec.group}
                  type="button"
                  className={`sidebar-part-btn ${
                    activeTab === "derivatives" && selectedDerivGroup === sec.group
                      ? "sidebar-part-active"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedDerivGroup(sec.group);
                    setActiveTab("derivatives");
                  }}
                >
                  <span>{sec.group}</span>
                  <span className="cat-count">{sec.items.length}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 3. Integrations */}
        <div className="sidebar-acc-group">
          <button
            type="button"
            className={`sidebar-acc-trigger ${activeTab === "integration" ? "sidebar-acc-trigger-active" : ""}`}
            onClick={() => toggleSidebarSection("integrations")}
            aria-expanded={openSidebarSections.integrations}
          >
            <span>3. Integrations</span>
            <span className="cat-count">{openSidebarSections.integrations ? "−" : "+"}</span>
          </button>
          {openSidebarSections.integrations && (
            <div className="sidebar-parts-list">
              <button
                type="button"
                className={`sidebar-part-btn ${
                  activeTab === "integration" && selectedIntegGroup === "all"
                    ? "sidebar-part-active"
                    : ""
                }`}
                onClick={() => {
                  setSelectedIntegGroup("all");
                  setActiveTab("integration");
                }}
              >
                <span>All Integration Rules</span>
                <span className="cat-count">{INTEGRATION_RULES.length}</span>
              </button>
              {INTEGRATION_RULES.map((sec) => (
                <button
                  key={sec.group}
                  type="button"
                  className={`sidebar-part-btn ${
                    activeTab === "integration" && selectedIntegGroup === sec.group
                      ? "sidebar-part-active"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedIntegGroup(sec.group);
                    setActiveTab("integration");
                  }}
                >
                  <span>{sec.group}</span>
                  <span className="cat-count">{sec.items.length}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 4. Functions */}
        <div className="sidebar-acc-group">
          <button
            type="button"
            className={`sidebar-acc-trigger ${activeTab === "definition" || activeTab === "steps" ? "sidebar-acc-trigger-active" : ""}`}
            onClick={() => toggleSidebarSection("functions")}
            aria-expanded={openSidebarSections.functions}
          >
            <span>4. Functions ({FUNCTIONS_CATALOG.length})</span>
            <span className="cat-count">{openSidebarSections.functions ? "−" : "+"}</span>
          </button>
          {openSidebarSections.functions && (
            <div className="sidebar-parts-list" style={{ gap: 10 }}>
              <div className="topic-chips">
                <button
                  type="button"
                  className={`chip ${selectedCategory === "all" ? "chip-active" : ""}`}
                  onClick={() => setSelectedCategory("all")}
                >
                  All
                </button>
                {FUNCTION_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    className={`chip ${selectedCategory === cat.id ? "chip-active" : ""}`}
                    onClick={() => setSelectedCategory(cat.id)}
                    title={cat.description}
                  >
                    {cat.short}
                  </button>
                ))}
              </div>

              {groupedFunctions.length === 0 ? (
                <p className="muted-text small-text">No functions match &ldquo;{search}&rdquo;.</p>
              ) : (
                groupedFunctions.map(({ category, items }) => (
                  <div key={category.id} className="sidebar-section">
                    <div className="cat-header">
                      <h3 className="sidebar-heading">{category.name}</h3>
                      <span className="cat-count">{items.length}</span>
                    </div>
                    <div className="atlas-fn-grid">
                      {items.map((fn) => (
                        <button
                          key={fn.id}
                          type="button"
                          className={`atlas-fn-btn ${fn.id === activeFn.id ? "atlas-fn-active" : ""}`}
                          onClick={() => handleSelectFunction(fn.id)}
                        >
                          <span className="atlas-fn-short">{fn.shortName}</span>
                          <span className="atlas-fn-name">{fn.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* 5. Laplace Transform */}
        <div className="sidebar-acc-group">
          <button
            type="button"
            className={`sidebar-acc-trigger ${activeTab === "laplace" ? "sidebar-acc-trigger-active" : ""}`}
            onClick={() => toggleSidebarSection("laplace")}
            aria-expanded={openSidebarSections.laplace}
          >
            <span>5. Laplace Transform</span>
            <span className="cat-count">{openSidebarSections.laplace ? "−" : "+"}</span>
          </button>
          {openSidebarSections.laplace && (
            <div className="sidebar-parts-list">
              <button
                type="button"
                className={`sidebar-part-btn ${
                  activeTab === "laplace" && selectedLaplacePart === "all"
                    ? "sidebar-part-active"
                    : ""
                }`}
                onClick={() => {
                  setSelectedLaplacePart("all");
                  setActiveTab("laplace");
                }}
              >
                <span>All Laplace Sections</span>
                <span className="cat-count">{LAPLACE_PARTS.length}</span>
              </button>
              {LAPLACE_PARTS.map((part) => (
                <button
                  key={part.id}
                  type="button"
                  className={`sidebar-part-btn ${
                    activeTab === "laplace" && selectedLaplacePart === part.id
                      ? "sidebar-part-active"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedLaplacePart(part.id);
                    setActiveTab("laplace");
                  }}
                >
                  <span>{part.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 6. Fourier Transform */}
        <div className="sidebar-acc-group">
          <button
            type="button"
            className={`sidebar-acc-trigger ${activeTab === "fourier" ? "sidebar-acc-trigger-active" : ""}`}
            onClick={() => toggleSidebarSection("fourier")}
            aria-expanded={openSidebarSections.fourier}
          >
            <span>6. Fourier Transform</span>
            <span className="cat-count">{openSidebarSections.fourier ? "−" : "+"}</span>
          </button>
          {openSidebarSections.fourier && (
            <div className="sidebar-parts-list">
              <button
                type="button"
                className={`sidebar-part-btn ${
                  activeTab === "fourier" && selectedFourierPart === "all"
                    ? "sidebar-part-active"
                    : ""
                }`}
                onClick={() => {
                  setSelectedFourierPart("all");
                  setActiveTab("fourier");
                }}
              >
                <span>All Fourier Sections</span>
                <span className="cat-count">{FOURIER_PARTS.length}</span>
              </button>
              {FOURIER_PARTS.map((part) => (
                <button
                  key={part.id}
                  type="button"
                  className={`sidebar-part-btn ${
                    activeTab === "fourier" && selectedFourierPart === part.id
                      ? "sidebar-part-active"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedFourierPart(part.id);
                    setActiveTab("fourier");
                  }}
                >
                  <span>{part.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 7. Matrix & Determinant */}
        <div className="sidebar-acc-group">
          <button
            type="button"
            className={`sidebar-acc-trigger ${activeTab === "matrix" ? "sidebar-acc-trigger-active" : ""}`}
            onClick={() => toggleSidebarSection("matrix")}
            aria-expanded={openSidebarSections.matrix}
          >
            <span>7. Matrix &amp; Determinant</span>
            <span className="cat-count">{openSidebarSections.matrix ? "−" : "+"}</span>
          </button>
          {openSidebarSections.matrix && (
            <div className="sidebar-parts-list">
              <button
                type="button"
                className={`sidebar-part-btn ${
                  activeTab === "matrix" && selectedMatrixPart === "all"
                    ? "sidebar-part-active"
                    : ""
                }`}
                onClick={() => {
                  setSelectedMatrixPart("all");
                  setActiveTab("matrix");
                }}
              >
                <span>Calculator &amp; All Rules</span>
                <span className="cat-count">{MATRIX_DET_PARTS.length}</span>
              </button>
              {MATRIX_DET_PARTS.map((part) => (
                <button
                  key={part.id}
                  type="button"
                  className={`sidebar-part-btn ${
                    activeTab === "matrix" && selectedMatrixPart === part.id
                      ? "sidebar-part-active"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedMatrixPart(part.id);
                    setActiveTab("matrix");
                  }}
                >
                  <span>{part.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 8. Partial Fractions */}
        <div className="sidebar-acc-group">
          <button
            type="button"
            className={`sidebar-acc-trigger ${activeTab === "partial" ? "sidebar-acc-trigger-active" : ""}`}
            onClick={() => toggleSidebarSection("partial")}
            aria-expanded={openSidebarSections.partial}
          >
            <span>8. Partial Fractions</span>
            <span className="cat-count">{openSidebarSections.partial ? "−" : "+"}</span>
          </button>
          {openSidebarSections.partial && (
            <div className="sidebar-parts-list">
              <button
                type="button"
                className={`sidebar-part-btn ${
                  activeTab === "partial" && selectedPfPart === "all"
                    ? "sidebar-part-active"
                    : ""
                }`}
                onClick={() => {
                  setSelectedPfPart("all");
                  setActiveTab("partial");
                }}
              >
                <span>All Partial Fraction Cases</span>
                <span className="cat-count">{PARTIAL_FRACTIONS_PARTS.length}</span>
              </button>
              {PARTIAL_FRACTIONS_PARTS.map((part) => (
                <button
                  key={part.id}
                  type="button"
                  className={`sidebar-part-btn ${
                    activeTab === "partial" && selectedPfPart === part.id
                      ? "sidebar-part-active"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedPfPart(part.id);
                    setActiveTab("partial");
                  }}
                >
                  <span>{part.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 9. Absolute & Local Extreme Values */}
        <div className="sidebar-acc-group">
          <button
            type="button"
            className={`sidebar-acc-trigger ${activeTab === "extremes" ? "sidebar-acc-trigger-active" : ""}`}
            onClick={() => toggleSidebarSection("extremes")}
            aria-expanded={openSidebarSections.extremes}
          >
            <span>9. Extreme Values</span>
            <span className="cat-count">{openSidebarSections.extremes ? "−" : "+"}</span>
          </button>
          {openSidebarSections.extremes && (
            <div className="sidebar-parts-list">
              <button
                type="button"
                className={`sidebar-part-btn ${
                  activeTab === "extremes" && selectedEvPart === "all"
                    ? "sidebar-part-active"
                    : ""
                }`}
                onClick={() => {
                  setSelectedEvPart("all");
                  setActiveTab("extremes");
                }}
              >
                <span>All Extreme Value Rules</span>
                <span className="cat-count">{EXTREME_VALUES_PARTS.length}</span>
              </button>
              {EXTREME_VALUES_PARTS.map((part) => (
                <button
                  key={part.id}
                  type="button"
                  className={`sidebar-part-btn ${
                    activeTab === "extremes" && selectedEvPart === part.id
                      ? "sidebar-part-active"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedEvPart(part.id);
                    setActiveTab("extremes");
                  }}
                >
                  <span>{part.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 10. Lagrange Multipliers */}
        <div className="sidebar-acc-group">
          <button
            type="button"
            className={`sidebar-acc-trigger ${activeTab === "lagrange" ? "sidebar-acc-trigger-active" : ""}`}
            onClick={() => toggleSidebarSection("lagrange")}
            aria-expanded={openSidebarSections.lagrange}
          >
            <span>10. Lagrange Multipliers</span>
            <span className="cat-count">{openSidebarSections.lagrange ? "−" : "+"}</span>
          </button>
          {openSidebarSections.lagrange && (
            <div className="sidebar-parts-list">
              <button
                type="button"
                className={`sidebar-part-btn ${
                  activeTab === "lagrange" && selectedLagrangePart === "all"
                    ? "sidebar-part-active"
                    : ""
                }`}
                onClick={() => {
                  setSelectedLagrangePart("all");
                  setActiveTab("lagrange");
                }}
              >
                <span>All Lagrange Sections</span>
                <span className="cat-count">{LAGRANGE_PARTS.length}</span>
              </button>
              {LAGRANGE_PARTS.map((part) => (
                <button
                  key={part.id}
                  type="button"
                  className={`sidebar-part-btn ${
                    activeTab === "lagrange" && selectedLagrangePart === part.id
                      ? "sidebar-part-active"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedLagrangePart(part.id);
                    setActiveTab("lagrange");
                  }}
                >
                  <span>{part.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </aside>

      {/* Main Graph & Definition Workspace */}
      <main className="main-panel">
        <div ref={headerRef} className="preset-header">
          <div>
            <div className="header-badges">
              <span className="pill pill-surface">{activeCategoryMeta?.name}</span>
              <span className="pill">
                {currentIdx + 1} / {FUNCTIONS_CATALOG.length}
              </span>
              {inverseFn && inverseFn.id !== activeFn.id && (
                <button
                  type="button"
                  className="pill pill-link"
                  onClick={() => handleSelectFunction(inverseFn.id)}
                >
                  ⇄ Inverse: {inverseFn.shortName}
                </button>
              )}
            </div>
            <h2 className="main-title">{activeFn.name}</h2>
          </div>

          <div className="formula-card">
            <code>{activeFn.formula}</code>
          </div>
        </div>

        {/* Graph Toolbar */}
        <div className="viewport-toolbar">
          <div className="btn-row">
            <button
              type="button"
              className={`btn btn-sm ${showGrid ? "btn-active" : "btn-ghost"}`}
              onClick={() => setShowGrid((v) => !v)}
            >
              Grid
            </button>
            <button
              type="button"
              className={`btn btn-sm ${showAsymptotes ? "btn-active" : "btn-ghost"}`}
              onClick={() => setShowAsymptotes((v) => !v)}
            >
              Asymptotes
            </button>
            <button
              type="button"
              className={`btn btn-sm ${showInverseMirror ? "btn-active" : "btn-ghost"}`}
              onClick={() => setShowInverseMirror((v) => !v)}
              title="Overlay y = x mirror line and inverse curve if paired"
            >
              {inverseFn ? `Compare ${inverseFn.shortName}` : "y = x Mirror"}
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setResetSignal((n) => n + 1)}
            >
              Reset View
            </button>
          </div>

          <div className="btn-row">
            {Object.entries(COLOR_PALETTES).map(([key, cfg]) => (
              <button
                key={key}
                type="button"
                className={`palette-btn ${palette === key ? "palette-btn-active" : ""}`}
                onClick={() => onChangePalette(key)}
              >
                <span className="palette-swatch" style={{ background: cfg.swatch }} />
                <span>{cfg.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Interactive 2D Graph */}
        <FunctionGraph2D
          fnDef={activeFn}
          inverseDef={inverseFn}
          params={params}
          palette={palette}
          theme={theme}
          showGrid={showGrid}
          showAsymptotes={showAsymptotes}
          showInverseMirror={showInverseMirror}
          resetSignal={resetSignal}
        />

        {/* Sliders + Prev/Next */}
        <div className="controls-card">
          <div className="sliders-grid">
            {["a", "b", "c"].map((key) => (
              <label key={key} className="slider-control">
                <div className="slider-label-row">
                  <span>{activeFn.paramLabels[key]}</span>
                  <input
                    type="number"
                    step="0.1"
                    min="-5"
                    max="5"
                    className="num-input"
                    value={Number(params[key].toFixed(2))}
                    onChange={(e) => handleParamChange(key, e.target.value)}
                  />
                </div>
                <input
                  type="range"
                  min="-4"
                  max="4"
                  step="0.05"
                  value={params[key]}
                  onChange={(e) => handleParamChange(key, e.target.value)}
                />
              </label>
            ))}
          </div>

          <div className="atlas-nav-row">
            <div className="btn-row">
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                disabled={!prevFn}
                onClick={() => prevFn && handleSelectFunction(prevFn.id)}
              >
                ← {prevFn ? prevFn.shortName : "Start"}
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                disabled={!nextFn}
                onClick={() => nextFn && handleSelectFunction(nextFn.id)}
              >
                {nextFn ? nextFn.shortName : "End"} →
              </button>
            </div>
            <button type="button" className="btn btn-ghost btn-sm" onClick={handleResetParams}>
              Reset Parameters
            </button>
          </div>
        </div>

        {/* Definition / Rules & Diagram / Steps Tabs */}
        <div className="tabs-bar">
          <button
            type="button"
            className={`tab-btn ${activeTab === "definition" ? "tab-active" : ""}`}
            onClick={() => setActiveTab("definition")}
          >
            Definition &amp; Properties
          </button>
          {hasRulesOrDiagram && (
            <button
              type="button"
              className={`tab-btn ${activeTab === "rules" ? "tab-active" : ""}`}
              onClick={() => setActiveTab("rules")}
            >
              Trig Rules &amp; Diagram
            </button>
          )}
          <button
            type="button"
            className={`tab-btn ${activeTab === "derivatives" ? "tab-active" : ""}`}
            onClick={() => setActiveTab("derivatives")}
          >
            Derivatives
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "integration" ? "tab-active" : ""}`}
            onClick={() => setActiveTab("integration")}
          >
            Integration
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "laplace" ? "tab-active" : ""}`}
            onClick={() => setActiveTab("laplace")}
          >
            Laplace
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "fourier" ? "tab-active" : ""}`}
            onClick={() => setActiveTab("fourier")}
          >
            Fourier
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "matrix" ? "tab-active" : ""}`}
            onClick={() => setActiveTab("matrix")}
          >
            Matrix &amp; Det
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "partial" ? "tab-active" : ""}`}
            onClick={() => setActiveTab("partial")}
          >
            Partial Fractions
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "extremes" ? "tab-active" : ""}`}
            onClick={() => setActiveTab("extremes")}
          >
            Extreme Values
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "lagrange" ? "tab-active" : ""}`}
            onClick={() => setActiveTab("lagrange")}
          >
            Lagrange
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "steps" ? "tab-active" : ""}`}
            onClick={() => setActiveTab("steps")}
          >
            Step-by-Step Explanation ({activeFn.steps.length})
          </button>
        </div>

        {activeTab === "definition" && (
          <div className="definition-layout">
            <div className="def-card">
              <h3 className="form-title">Formal Definition</h3>
              <p className="def-body">{activeFn.definition}</p>
              <h3 className="form-title" style={{ marginTop: 14 }}>
                Graph Behavior &amp; Explanation
              </h3>
              <p className="def-body">{activeFn.explanation}</p>
            </div>

            <div className="props-grid">
              <div className="prop-card">
                <span className="prop-label">Domain</span>
                <span className="prop-value">{activeFn.domain}</span>
              </div>
              <div className="prop-card">
                <span className="prop-label">Range</span>
                <span className="prop-value">{activeFn.range}</span>
              </div>
              <div className="prop-card">
                <span className="prop-label">Symmetry / Parity</span>
                <span className="prop-value">{activeFn.symmetry}</span>
              </div>
              <div className="prop-card">
                <span className="prop-label">Asymptotes</span>
                <span className="prop-value">{activeFn.asymptotes}</span>
              </div>
              <div className="prop-card prop-card-wide">
                <span className="prop-label">Derivative</span>
                <code className="prop-code">{activeFn.derivative}</code>
              </div>
            </div>
          </div>
        )}

        {activeTab === "rules" && (
          <div className="rules-diagram-grid">
            <div className="diagram-column">
              {enrichedFn.diagramType === "unit-circle" && (
                <UnitCircleDiagram activeFn={activeFn.id} />
              )}
              {enrichedFn.diagramType === "unit-hyperbola" && <UnitHyperbolaDiagram />}

              {identityCheck && (
                <form className="def-card" style={{ marginTop: 12 }} onSubmit={handleCheckIdentity}>
                  <h3 className="form-title">Identity Check</h3>
                  <p className="def-body">{identityCheck.prompt}</p>
                  <div className="btn-row" style={{ marginTop: 8 }}>
                    <input
                      type="text"
                      className="input"
                      placeholder="Answer"
                      value={identityAnswer}
                      onChange={(e) => setIdentityAnswer(e.target.value)}
                      style={{ maxWidth: 140 }}
                    />
                    <button type="submit" className="btn btn-sm btn-active">
                      Check
                    </button>
                  </div>
                  {identityFeedback && (
                    <p
                      className="small-text"
                      style={{
                        marginTop: 8,
                        color: identityFeedback.ok ? "#34d399" : "#f87171",
                      }}
                    >
                      {identityFeedback.message}
                    </p>
                  )}
                </form>
              )}
            </div>

            <div className="rules-list">
              {enrichedFn.rules.map((section) => (
                <div key={section.group} className="rule-group">
                  <h4 className="form-title">{section.group}</h4>
                  <ul className="rule-items">
                    {section.items.map((item) => (
                      <li key={item} className="rule-item-row">
                        <code>{item}</code>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => handleCopyRule(item)}
                        >
                          {copiedRule === item ? "Copied" : "Copy"}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "derivatives" && (
          <div className="calculus-panel">
            <div className="def-card calculus-highlight">
              <span className="prop-label">Derivative of {activeFn.name}</span>
              <div className="rule-item-row" style={{ marginTop: 8 }}>
                <code>{activeFn.derivative}</code>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => handleCopyRule(activeFn.derivative)}
                >
                  {copiedRule === activeFn.derivative ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            <div className="calculus-grid">
              {visibleDerivRules.map((section) => (
                <div key={section.group} className="rule-group">
                  <h4 className="form-title">{section.group}</h4>
                  <ul className="rule-items">
                    {section.items.map((item) => (
                      <li key={item} className="rule-item-row">
                        <code>{item}</code>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => handleCopyRule(item)}
                        >
                          {copiedRule === item ? "Copied" : "Copy"}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "integration" && (
          <div className="calculus-panel">
            <div className="def-card calculus-highlight">
              <span className="prop-label">Integral of {activeFn.name}</span>
              <div className="rule-item-row" style={{ marginTop: 8 }}>
                <code>{FUNCTION_INTEGRALS[activeFn.id] || `∫ ${activeFn.shortName} dx`}</code>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() =>
                    handleCopyRule(FUNCTION_INTEGRALS[activeFn.id] || `∫ ${activeFn.shortName} dx`)
                  }
                >
                  {copiedRule === (FUNCTION_INTEGRALS[activeFn.id] || `∫ ${activeFn.shortName} dx`)
                    ? "Copied"
                    : "Copy"}
                </button>
              </div>
            </div>

            <div className="calculus-grid">
              {visibleIntegRules.map((section) => (
                <div key={section.group} className="rule-group">
                  <h4 className="form-title">{section.group}</h4>
                  <ul className="rule-items">
                    {section.items.map((item) => (
                      <li key={item} className="rule-item-row">
                        <code>{item}</code>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => handleCopyRule(item)}
                        >
                          {copiedRule === item ? "Copied" : "Copy"}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {(activeTab === "laplace" ||
          activeTab === "fourier" ||
          activeTab === "matrix" ||
          activeTab === "partial" ||
          activeTab === "extremes" ||
          activeTab === "lagrange") && (
          <div className="calculus-panel">
            {activeTab === "matrix" && <MatrixCalculator />}

            {(() => {
              const configMap = {
                laplace: {
                  parts: LAPLACE_PARTS,
                  sel: selectedLaplacePart,
                  badge: "Laplace Transform",
                },
                fourier: {
                  parts: FOURIER_PARTS,
                  sel: selectedFourierPart,
                  badge: "Fourier Transform & Series",
                },
                matrix: {
                  parts: MATRIX_DET_PARTS,
                  sel: selectedMatrixPart,
                  badge: "Matrix & Determinant Rules",
                },
                partial: {
                  parts: PARTIAL_FRACTIONS_PARTS,
                  sel: selectedPfPart,
                  badge: "Partial Fractions",
                },
                extremes: {
                  parts: EXTREME_VALUES_PARTS,
                  sel: selectedEvPart,
                  badge: "Absolute & Local Extreme Values",
                },
                lagrange: {
                  parts: LAGRANGE_PARTS,
                  sel: selectedLagrangePart,
                  badge: "Lagrange Multipliers",
                },
              };
              const cfg = configMap[activeTab];
              return cfg.parts
                .filter((part) => {
                  if (cfg.sel !== "all" && part.id !== cfg.sel) return false;
                  if (!qLower) return true;
                  return (
                    part.title.toLowerCase().includes(qLower) ||
                    part.formula.toLowerCase().includes(qLower) ||
                    part.summary.toLowerCase().includes(qLower) ||
                    part.explanation.toLowerCase().includes(qLower) ||
                    part.groups.some((g) =>
                      g.items.some((it) => it.toLowerCase().includes(qLower))
                    )
                  );
                })
                .map((part) => (
                  <div key={part.id} className="def-card calculus-highlight">
                    <div className="preset-btn-top">
                      <span className="prop-label">{cfg.badge}</span>
                    </div>
                    <h3 className="form-title" style={{ marginTop: 6 }}>
                      {part.title}
                    </h3>
                    <div className="welcome-eq-box" style={{ marginTop: 8 }}>
                      <code>{part.formula}</code>
                    </div>
                    <p className="def-body">
                      <strong>Overview:</strong> {part.summary}
                    </p>
                    <p className="def-body">{part.explanation}</p>

                    <div className="calculus-grid" style={{ marginTop: 14 }}>
                      {part.groups.map((sec) => (
                        <div key={sec.group} className="rule-group">
                          <h4 className="form-title">{sec.group}</h4>
                          <ul className="rule-items">
                            {sec.items.map((item) => (
                              <li key={item} className="rule-item-row">
                                <code>{item}</code>
                                <button
                                  type="button"
                                  className="btn btn-ghost btn-sm"
                                  onClick={() => handleCopyRule(item)}
                                >
                                  {copiedRule === item ? "Copied" : "Copy"}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                ));
            })()}
          </div>
        )}

        {activeTab === "steps" && (
          <StepDerivation
            key={activeFn.id}
            presetKey={activeFn.id}
            steps={activeFn.steps}
          />
        )}
      </main>
    </div>
  );
}