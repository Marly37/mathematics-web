export const MATRIX_DET_PARTS = [
  {
    id: "mat_ops",
    title: "Matrix Operations & Inverse",
    formula: "A · A⁻¹ = I,   A⁻¹ = (1 / det(A)) · adj(A)   (det(A) ≠ 0)",
    summary:
      "Matrices represent linear transformations, systems of equations, and data tables. Multiplication composes transformations.",
    explanation:
      "Matrix addition/subtraction works entry-by-entry on same-sized matrices. Matrix multiplication (A·B) takes dot products of rows of A with columns of B—so order matters (A·B ≠ B·A in general). A square matrix A has an inverse A⁻¹ if and only if det(A) ≠ 0.",
    groups: [
      {
        group: "Core Matrix Rules",
        items: [
          "Addition:  (A + B)ᵢⱼ = Aᵢⱼ + Bᵢⱼ   (commutative & associative)",
          "Multiplication:  (A · B)ᵢⱼ = Σₖ Aᵢₖ · Bₖⱼ   (associative, NOT commutative)",
          "Transpose:  (Aᵀ)ᵢⱼ = Aⱼᵢ,   (A · B)ᵀ = Bᵀ · Aᵀ",
          "2×2 Inverse:  [[a, b], [c, d]]⁻¹ = (1 / (ad − bc)) · [[d, −b], [−c, a]]",
          "Inverse Product:  (A · B)⁻¹ = B⁻¹ · A⁻¹,   (Aᵀ)⁻¹ = (A⁻¹)ᵀ",
        ],
      },
    ],
  },
  {
    id: "det_rules",
    title: "Determinant Rules & Formulas",
    formula: "det(2×2) = a·d − b·c,   det(3×3) = a(ei−fh) − b(di−fg) + c(dh−eg)",
    summary:
      "The determinant det(A) is a single scalar measuring how a linear map scales area/volume and whether it flips orientation.",
    explanation:
      "If det(A) = 0, the transformation squashes space into a lower dimension (singular / non-invertible). Row operations predictably scale or preserve det(A), making Gaussian elimination the fastest way to compute large determinants.",
    groups: [
      {
        group: "Determinant Properties",
        items: [
          "Product Rule:  det(A · B) = det(A) · det(B)",
          "Transpose & Inverse:  det(Aᵀ) = det(A),   det(A⁻¹) = 1 / det(A)",
          "Scalar Multiple (n×n):  det(k · A) = kⁿ · det(A)",
          "Row Swap:  Swapping two rows multiplies det(A) by −1",
          "Row Scaling:  Multiplying one row by k multiplies det(A) by k",
          "Row Addition:  Adding k·(row i) to row j leaves det(A) unchanged",
          "Triangular Matrix:  det(A) = product of main diagonal entries",
        ],
      },
    ],
  },
  {
    id: "cramer_eigen",
    title: "Cramer’s Rule, Trace & Eigenvalues",
    formula: "xᵢ = det(Aᵢ) / det(A),   det(A − λI) = 0",
    summary:
      "Determinants solve linear systems directly via Cramer’s Rule and reveal invariant eigenvalues via the characteristic polynomial.",
    explanation:
      "For A·x = b with det(A) ≠ 0, replacing column i of A with b gives Aᵢ, and xᵢ = det(Aᵢ)/det(A). The trace tr(A) (sum of diagonal entries) equals the sum of eigenvalues, while det(A) equals their product.",
    groups: [
      {
        group: "Systems & Spectral Links",
        items: [
          "Cramer’s Rule:  A·x = b  ⟹  xᵢ = det(Aᵢ) / det(A)",
          "Characteristic Equation:  det(A − λI) = 0   (finds eigenvalues λ)",
          "Trace & Determinant:  tr(A) = Σ Aᵢᵢ = Σ λᵢ,   det(A) = Π λᵢ",
          "2×2 Characteristic Eq:  λ² − tr(A)·λ + det(A) = 0",
        ],
      },
    ],
  },
];

export const PARTIAL_FRACTIONS_PARTS = [
  {
    id: "pf_overview",
    title: "Overview & Proper Rational Functions",
    formula: "P(x) / Q(x) = Quotient(x) + R(x) / Q(x)   (deg R < deg Q)",
    summary:
      "Partial fraction decomposition splits a complicated rational function into simple fractions that are easy to integrate or invert (e.g. in Laplace).",
    explanation:
      "Always check degrees first: if deg(P) ≥ deg(Q), perform polynomial long division so the remainder R(x)/Q(x) is strictly proper (deg R < deg Q). Then factor Q(x) completely into linear and irreducible quadratic factors over ℝ.",
    groups: [
      {
        group: "4-Step Method",
        items: [
          "Step 1 (Divide if improper):  If deg(P) ≥ deg(Q), divide P(x) by Q(x) first.",
          "Step 2 (Factor denominator):  Factor Q(x) into (x − r)ᵐ and (x² + px + q)ᵏ.",
          "Step 3 (Set up template):  Write one term per factor power with unknown constants A, B, C…",
          "Step 4 (Solve constants):  Clear denominators and plug roots (Heaviside cover-up) or match coefficients.",
        ],
      },
    ],
  },
  {
    id: "pf_linear",
    title: "Case 1 & 2: Distinct & Repeated Linear Factors",
    formula: "P(x) / [(x − a)(x − b)ⁿ] = A/(x − a) + B₁/(x − b) + … + Bₙ/(x − b)ⁿ",
    summary:
      "Each distinct linear factor (x − a) gets one constant A/(x − a); a repeated factor (x − b)ⁿ needs n terms up to power n.",
    explanation:
      "For distinct linear factors, the Heaviside cover-up shortcut finds each constant instantly: cover (x − a) in Q(x) and evaluate at x = a. For repeated factors, include every power 1, 2, …, n so all degrees of freedom are represented.",
    groups: [
      {
        group: "Templates & Worked Example",
        items: [
          "Distinct Linear:  1 / [(x − 1)(x + 2)] = A/(x − 1) + B/(x + 2)  ⟹  A = 1/3, B = −1/3",
          "Repeated Linear:  (3x + 5) / (x + 1)² = A/(x + 1) + B/(x + 1)²  ⟹  A = 3, B = 2",
          "Integral Result:  ∫ [A/(x − a) + B/(x − a)²] dx = A·ln|x − a| − B/(x − a) + C",
        ],
      },
    ],
  },
  {
    id: "pf_quad",
    title: "Case 3: Irreducible Quadratic Factors",
    formula: "P(x) / [(x − a)(x² + px + q)] = A/(x − a) + (Bx + C)/(x² + px + q)",
    summary:
      "When a quadratic factor has discriminant p² − 4q < 0, its numerator in the partial fraction must be linear (Bx + C).",
    explanation:
      "To integrate (Bx + C)/(x² + px + q), complete the square in the denominator as (x + p/2)² + k². Split the numerator into a derivative part (gives ln|x² + px + q|) and a constant part (gives arctan).",
    groups: [
      {
        group: "Quadratic Rules & Example",
        items: [
          "Irreducible Test:  p² − 4q < 0  ⟹  cannot factor over ℝ",
          "Repeated Quadratic (k powers):  Σ_{j=1}^k (Bⱼx + Cⱼ) / (x² + px + q)ʲ",
          "Example:  1 / [x(x² + 1)] = 1/x − x/(x² + 1)",
          "Integral:  ∫ [1/x − x/(x² + 1)] dx = ln|x| − ½ ln(x² + 1) + C",
        ],
      },
    ],
  },
];

export const EXTREME_VALUES_PARTS = [
  {
    id: "ev_defs",
    title: "Absolute vs. Local Extreme Values",
    formula: "f(c) ≥ f(x) ∀ x ∈ D  (Absolute Max)   vs.   f(c) ≥ f(x) near c  (Local Max)",
    summary:
      "Absolute (global) extrema are the highest/lowest values over the entire domain; local (relative) extrema are peaks/valleys in a small neighborhood.",
    explanation:
      "By Fermat’s Theorem, every local extremum at an interior point c must be a critical point—meaning either f′(c) = 0 (horizontal tangent) or f′(c) does not exist (sharp corner like |x|, or vertical tangent). However, not every critical point is an extremum (e.g. x³ at x = 0 is an inflection point).",
    groups: [
      {
        group: "Definitions & Fermat’s Theorem",
        items: [
          "Absolute Max:  f(c) ≥ f(x) for ALL x in the domain",
          "Absolute Min:  f(c) ≤ f(x) for ALL x in the domain",
          "Local Max / Min:  Holds for all x in some open interval (c − δ, c + δ)",
          "Critical Point:  c in domain where f′(c) = 0  OR  f′(c) is undefined",
        ],
      },
    ],
  },
  {
    id: "ev_closed",
    title: "Extreme Value Theorem & Closed Interval Method",
    formula: "Continuous f on [a, b]  ⟹  Absolute Max & Min occur at critical points or endpoints",
    summary:
      "If f is continuous on a closed, bounded interval [a, b], both an absolute maximum and an absolute minimum are guaranteed to exist.",
    explanation:
      "To find the exact absolute extrema on [a, b], you never need a sign chart—simply collect all critical numbers inside (a, b), evaluate f at those critical points AND at the endpoints a and b, then pick the largest and smallest values.",
    groups: [
      {
        group: "3-Step Closed Interval Algorithm",
        items: [
          "Step 1: Find all critical points c ∈ (a, b) where f′(c) = 0 or f′(c) DNE.",
          "Step 2: Evaluate f(c) at each critical point AND evaluate endpoints f(a), f(b).",
          "Step 3: Largest value = Absolute Maximum; smallest value = Absolute Minimum.",
        ],
      },
    ],
  },
  {
    id: "ev_tests",
    title: "1st & 2nd Derivative Tests (1D & 2D Hessian)",
    formula: "D(x, y) = fₓₓ·fᵧᵧ − (fₓᵧ)²   (Multivariable Second Derivative Test)",
    summary:
      "Classify local extrema using slope sign changes (1st derivative), concavity f″(c) (2nd derivative), or the Hessian determinant D in 3D surfaces.",
    explanation:
      "In 1D, f″(c) > 0 means concave up (local min) and f″(c) < 0 means concave down (local max). For a 3D surface z = f(x, y) at a critical point where ∇f = (0, 0), compute the Hessian determinant D = fₓₓfᵧᵧ − (fₓᵧ)²: D > 0 indicates a bowl (min if fₓₓ > 0, max if fₓₓ < 0), while D < 0 indicates a saddle point.",
    groups: [
      {
        group: "1D Derivative Tests",
        items: [
          "1st Deriv Test:  f′ changes + → − at c ⟹ Local Max;  − → + ⟹ Local Min",
          "2nd Deriv Test:  f′(c) = 0 and f″(c) > 0 ⟹ Local Min;  f″(c) < 0 ⟹ Local Max",
          "Inconclusive:  If f″(c) = 0, fall back to the 1st Derivative Test",
        ],
      },
      {
        group: "2D Surface Hessian Test (z = f(x, y))",
        items: [
          "Critical Point:  fₓ(a, b) = 0  and  fᵧ(a, b) = 0",
          "D > 0 and fₓₓ > 0  ⟹  Local Minimum (upward bowl)",
          "D > 0 and fₓₓ < 0  ⟹  Local Maximum (downward dome)",
          "D < 0  ⟹  Saddle Point (up in one direction, down in another)",
          "D = 0  ⟹  Test is inconclusive",
        ],
      },
    ],
  },
];

export const LAGRANGE_PARTS = [
  {
    id: "lag_method",
    title: "Lagrange Multipliers Method",
    formula: "∇f(x, y) = λ · ∇g(x, y)   subject to   g(x, y) = c",
    summary:
      "Finds the maximum and minimum values of an objective function f(x, y, …) restricted to a constraint surface g(x, y, …) = c.",
    explanation:
      "Geometrically, an extremum along the constraint curve g(x, y) = c occurs where the level curve of f is tangent to g—meaning their gradient vectors (which are perpendicular to the curves) point in the exact same or opposite direction: ∇f = λ∇g.",
    groups: [
      {
        group: "System of Equations & Steps",
        items: [
          "Lagrangian:  ℒ(x, y, λ) = f(x, y) − λ · (g(x, y) − c)",
          "Equation 1:  ∂f/∂x = λ · ∂g/∂x",
          "Equation 2:  ∂f/∂y = λ · ∂g/∂y   (and ∂f/∂z = λ · ∂g/∂z in 3D)",
          "Equation 3 (Constraint):  g(x, y) = c",
          "Compare f at all candidate solutions (x, y) to pick Absolute Max and Min.",
        ],
      },
    ],
  },
  {
    id: "lag_lambda",
    title: "Meaning of λ & Multiple Constraints",
    formula: "λ = d(f*) / dc   (Sensitivity / Shadow Price)",
    summary:
      "The multiplier λ measures how fast the optimal value f* changes if you relax the constraint constant c by 1 unit.",
    explanation:
      "In economics and engineering, λ is called the shadow price: if c is a budget or material limit, λ tells you the marginal gain per extra unit of budget. With two constraints g(x,y,z) = c₁ and h(x,y,z) = c₂, ∇f must lie in the plane spanned by ∇g and ∇h: ∇f = λ∇g + μ∇h.",
    groups: [
      {
        group: "Extensions & Interpretation",
        items: [
          "Sensitivity Rate:  λ ≈ Δf_max / Δc   (rate of change of optimal value w.r.t. constraint)",
          "Two Constraints:  ∇f = λ·∇g + μ·∇h   with  g = c₁  and  h = c₂",
          "Regularity Condition:  Requires ∇g ≠ 0 at the candidate point",
        ],
      },
    ],
  },
  {
    id: "lag_example",
    title: "Worked Example: Max Product on a Circle",
    formula: "Maximize f(x, y) = x · y   subject to   g(x, y) = x² + y² = 8",
    summary:
      "Classic optimization showing how ∇f = λ∇g solves constrained geometry problems without substituting square roots.",
    explanation:
      "Taking gradients gives (y, x) = λ(2x, 2y). Solving gives y = 2λx and x = 2λy, so y² = x². Substituting into x² + y² = 8 gives 2x² = 8 ⟹ x = ±2, y = ±2.",
    groups: [
      {
        group: "Step-by-Step Solution",
        items: [
          "1. Gradients:  ∇f = ⟨y, x⟩,   ∇g = ⟨2x, 2y⟩",
          "2. Set ∇f = λ∇g:  y = 2λx  and  x = 2λy  ⟹  x² = y²",
          "3. Plug into constraint x² + y² = 8:  2x² = 8  ⟹  x = ±2, y = ±2",
          "4. Evaluate f(x, y) = xy:  Max = +4 at (2, 2) & (−2, −2);  Min = −4 at (2, −2) & (−2, 2)",
        ],
      },
    ],
  },
];
