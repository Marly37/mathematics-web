export const LAPLACE_PARTS = [
  {
    id: "laplace_def",
    title: "Definition & Region of Convergence",
    formula: "ℒ{f(t)} = F(s) = ∫₀^∞ f(t) · e^(−st) dt",
    summary:
      "Converts a time-domain function f(t) (for t ≥ 0) into a complex frequency-domain function F(s), where s = σ + iω.",
    explanation:
      "Multiplying f(t) by the decaying exponential e^(−st) damps even growing functions (like polynomials or e^(at)) so the improper integral converges for Re(s) > α (the abscissa of convergence). This turns calculus operations—derivatives and integrals—into simple algebra in s.",
    groups: [
      {
        group: "Core Integral & Inverse",
        items: [
          "Forward Transform:  ℒ{f(t)} = F(s) = ∫₀^∞ f(t) e^(−st) dt",
          "Inverse (Bromwich Integral):  f(t) = (1 / 2πi) ∫_{γ−i∞}^{γ+i∞} F(s) e^(st) ds",
          "Exponential Order:  |f(t)| ≤ M·e^(αt) guarantees F(s) exists for Re(s) > α",
        ],
      },
    ],
  },
  {
    id: "laplace_props",
    title: "Operational Properties",
    formula: "ℒ{f′(t)} = s·F(s) − f(0)",
    summary:
      "Differentiation in time becomes multiplication by s; integration becomes division by s; exponential damping shifts s.",
    explanation:
      "These properties make the Laplace transform ideal for linear time-invariant (LTI) systems and differential equations with initial conditions. Notice how initial values f(0), f′(0) are automatically built into the transformed equation.",
    groups: [
      {
        group: "Linearity & Shifting",
        items: [
          "Linearity:  ℒ{a·f(t) + b·g(t)} = a·F(s) + b·G(s)",
          "First Shifting (s-Shift):  ℒ{e^(at) f(t)} = F(s − a)",
          "Second Shifting (Time Delay):  ℒ{f(t − a)·u(t − a)} = e^(−as) F(s)   (a ≥ 0)",
          "Time Scaling:  ℒ{f(at)} = (1 / a) · F(s / a)   (a > 0)",
        ],
      },
      {
        group: "Calculus, Convolution & Limits",
        items: [
          "1st Derivative:  ℒ{f′(t)} = s·F(s) − f(0)",
          "2nd Derivative:  ℒ{f″(t)} = s²·F(s) − s·f(0) − f′(0)",
          "nth Derivative:  ℒ{f⁽ⁿ⁾(t)} = sⁿF(s) − Σ_{k=0}^{n−1} sⁿ⁻¹⁻ᵏ f⁽ᵏ⁾(0)",
          "Integral:  ℒ{∫₀^t f(τ) dτ} = F(s) / s",
          "Multiply by tⁿ:  ℒ{tⁿ f(t)} = (−1)ⁿ · dⁿF(s) / dsⁿ",
          "Convolution:  ℒ{(f * g)(t)} = F(s) · G(s)",
          "Initial Value Theorem:  lim_{t→0⁺} f(t) = lim_{s→∞} s·F(s)",
          "Final Value Theorem:  lim_{t→∞} f(t) = lim_{s→0} s·F(s)   (poles in LHP)",
        ],
      },
    ],
  },
  {
    id: "laplace_table",
    title: "Standard Transform Table",
    formula: "ℒ{e^(at)} = 1 / (s − a),   ℒ{sin(ωt)} = ω / (s² + ω²)",
    summary:
      "Reference table of common time-domain signals and their closed-form rational s-domain transforms.",
    explanation:
      "Most engineering and physics problems reduce to partial-fraction expansions of rational functions P(s)/Q(s), which are then inverted term-by-term using this table.",
    groups: [
      {
        group: "Elementary & Exponential Pairs",
        items: [
          "ℒ{δ(t)} = 1   (Dirac delta impulse)",
          "ℒ{1} = 1 / s   (s > 0)",
          "ℒ{tⁿ} = n! / sⁿ⁺¹   (n = 0, 1, 2, …)",
          "ℒ{e^(at)} = 1 / (s − a)   (s > a)",
          "ℒ{tⁿ e^(at)} = n! / (s − a)ⁿ⁺¹   (s > a)",
        ],
      },
      {
        group: "Trigonometric & Hyperbolic Pairs",
        items: [
          "ℒ{sin(ωt)} = ω / (s² + ω²)   (s > 0)",
          "ℒ{cos(ωt)} = s / (s² + ω²)   (s > 0)",
          "ℒ{e^(at) sin(ωt)} = ω / ((s − a)² + ω²)",
          "ℒ{e^(at) cos(ωt)} = (s − a) / ((s − a)² + ω²)",
          "ℒ{sinh(at)} = a / (s² − a²)   (s > |a|)",
          "ℒ{cosh(at)} = s / (s² − a²)   (s > |a|)",
        ],
      },
    ],
  },
  {
    id: "laplace_odes",
    title: "Solving ODEs with Laplace",
    formula: "y″ + a·y′ + b·y = g(t)  ⟹  Y(s) = [G(s) + (s + a)y(0) + y′(0)] / (s² + as + b)",
    summary:
      "Step-by-step algebraic method to solve linear constant-coefficient ODEs including step/impulse inputs.",
    explanation:
      "Instead of finding homogeneous + particular solutions separately and solving for constants at the end, Laplace transforms inject initial conditions at step 1 and handle discontinuous forcing functions (Heaviside step u(t−a) and Dirac delta δ(t−a)) effortlessly.",
    groups: [
      {
        group: "4-Step ODE Workflow",
        items: [
          "Step 1: Take ℒ{·} of both sides using ℒ{y′} = sY − y(0) and ℒ{y″} = s²Y − sy(0) − y′(0).",
          "Step 2: Solve algebraically for Y(s) as a rational function of s.",
          "Step 3: Decompose Y(s) via partial fractions (or complete the square).",
          "Step 4: Invert each term using the Laplace table to obtain y(t) for t ≥ 0.",
        ],
      },
    ],
  },
];

export const FOURIER_PARTS = [
  {
    id: "fourier_series",
    title: "Fourier Series (Periodic Signals)",
    formula: "f(t) = a₀/2 + Σ_{n=1}^∞ [aₙ cos(nω₀t) + bₙ sin(nω₀t)]",
    summary:
      "Decomposes any periodic function of period T (ω₀ = 2π / T) into a DC offset plus harmonic sines and cosines.",
    explanation:
      "Because {1, cos(nω₀t), sin(nω₀t)} are mutually orthogonal over [−T/2, T/2], each coefficient measures how much of that harmonic frequency lives in f(t). Even functions only have cosine terms (bₙ = 0); odd functions only have sine terms (aₙ = 0).",
    groups: [
      {
        group: "Trigonometric & Complex Coefficients",
        items: [
          "a₀ = (2 / T) ∫_{−T/2}^{T/2} f(t) dt",
          "aₙ = (2 / T) ∫_{−T/2}^{T/2} f(t) cos(nω₀t) dt",
          "bₙ = (2 / T) ∫_{−T/2}^{T/2} f(t) sin(nω₀t) dt",
          "Complex Form:  f(t) = Σ_{n=−∞}^{∞} cₙ e^(inω₀t),   cₙ = (1 / T) ∫_{−T/2}^{T/2} f(t) e^(−inω₀t) dt",
          "Parseval’s Power Identity:  (1 / T) ∫_{−T/2}^{T/2} |f(t)|² dt = |a₀/2|² + ½ Σ (aₙ² + bₙ²) = Σ |cₙ|²",
        ],
      },
    ],
  },
  {
    id: "fourier_transform",
    title: "Continuous Fourier Transform",
    formula: "ℱ{f(t)} = F(ω) = ∫_{−∞}^{∞} f(t) · e^(−iωt) dt",
    summary:
      "Extends Fourier series to non-periodic signals (T → ∞), revealing the continuous frequency spectrum F(ω).",
    explanation:
      "F(ω) is generally complex: |F(ω)| is the amplitude spectrum (how strong each frequency ω is) and arg(F(ω)) is the phase spectrum. Notice that the Fourier transform equals the two-sided Laplace transform evaluated along the imaginary axis s = iω.",
    groups: [
      {
        group: "Forward, Inverse & Energy",
        items: [
          "Forward (Angular ω):  F(ω) = ∫_{−∞}^{∞} f(t) e^(−iωt) dt",
          "Inverse (Angular ω):  f(t) = (1 / 2π) ∫_{−∞}^{∞} F(ω) e^(iωt) dω",
          "Symmetric Hz Form (f):  F(f) = ∫_{−∞}^{∞} f(t) e^(−i2πft) dt,   f(t) = ∫_{−∞}^{∞} F(f) e^(i2πft) df",
          "Plancherel / Parseval Energy:  ∫_{−∞}^{∞} |f(t)|² dt = (1 / 2π) ∫_{−∞}^{∞} |F(ω)|² dω",
        ],
      },
    ],
  },
  {
    id: "fourier_props",
    title: "Fourier Properties & Theorems",
    formula: "ℱ{(f * g)(t)} = F(ω) · G(ω),   ℱ{f′(t)} = iω · F(ω)",
    summary:
      "Time-frequency duality: shifting in time adds phase; narrowing in time widens frequency; convolution becomes multiplication.",
    explanation:
      "These properties power modern signal processing, MRI imaging, audio compression, and PDEs (heat/wave equations). The scaling property ℱ{f(at)} = (1/|a|)F(ω/a) expresses the uncertainty principle: a shorter pulse in time requires a wider bandwidth in frequency.",
    groups: [
      {
        group: "Time–Frequency Properties",
        items: [
          "Linearity:  ℱ{a·f(t) + b·g(t)} = a·F(ω) + b·G(ω)",
          "Time Shift:  ℱ{f(t − t₀)} = e^(−iωt₀) F(ω)",
          "Frequency Shift (Modulation):  ℱ{e^(iω₀t) f(t)} = F(ω − ω₀)",
          "Time Scaling:  ℱ{f(at)} = (1 / |a|) · F(ω / a)",
          "Duality:  ℱ{F(t)} = 2π · f(−ω)",
          "Differentiation:  ℱ{f⁽ⁿ⁾(t)} = (iω)ⁿ · F(ω)",
          "Convolution:  ℱ{(f * g)(t)} = F(ω) · G(ω),   ℱ{f(t)·g(t)} = (1 / 2π)(F * G)(ω)",
        ],
      },
    ],
  },
  {
    id: "fourier_table",
    title: "Standard Fourier Transform Pairs",
    formula: "ℱ{e^(−a|t|)} = 2a / (a² + ω²),   ℱ{e^(−at²)} = √(π/a) e^(−ω²/(4a))",
    summary:
      "Essential transform pairs including impulses, rectangular pulses (sinc), exponentials, and Gaussians.",
    explanation:
      "Notice two remarkable dualities: a sharp box pulse rect(t) transforms into a sinc function sin(ω/2)/(ω/2), while a Gaussian bell e^(−at²) transforms into another Gaussian bell!",
    groups: [
      {
        group: "Common Signal Pairs",
        items: [
          "ℱ{δ(t)} = 1,   ℱ{1} = 2π · δ(ω)",
          "ℱ{δ(t − t₀)} = e^(−iωt₀)",
          "ℱ{rect(t / τ)} = τ · sinc(ωτ / 2) = 2 sin(ωτ/2) / ω",
          "ℱ{e^(−at) u(t)} = 1 / (a + iω)   (a > 0)",
          "ℱ{e^(−a|t|)} = 2a / (a² + ω²)   (a > 0)",
          "ℱ{e^(−at²)} = √(π / a) · e^(−ω² / (4a))   (a > 0)",
          "ℱ{cos(ω₀t)} = π [δ(ω − ω₀) + δ(ω + ω₀)]",
          "ℱ{sin(ω₀t)} = (π / i) [δ(ω − ω₀) − δ(ω + ω₀)]",
        ],
      },
    ],
  },
];
