export const FUNCTION_CATEGORIES = [
  {
    id: "algebraic",
    name: "Algebraic & Basic",
    short: "Basic",
    description: "Polynomial, constant, and piecewise-linear foundation graphs.",
  },
  {
    id: "exp-log",
    name: "Exponential & Logarithmic",
    short: "Exp / Log",
    description: "Growth, decay, natural log (ln), and base-10 logarithm.",
  },
  {
    id: "trig",
    name: "Trigonometric",
    short: "Trig",
    description: "Periodic circular functions and their reciprocals.",
  },
  {
    id: "inv-trig",
    name: "Inverse Trigonometric",
    short: "Inverse Trig",
    description: "Principal-branch inverses of the six trigonometric functions.",
  },
  {
    id: "hyperbolic",
    name: "Hyperbolic",
    short: "Hyperbolic",
    description: "Exponential analogues of trig functions defined on the unit hyperbola.",
  },
  {
    id: "inv-hyperbolic",
    name: "Inverse Hyperbolic",
    short: "Inv Hyp",
    description: "Logarithmic inverses of the six hyperbolic functions.",
  },
  {
    id: "conics",
    name: "Conic Sections",
    short: "Conics",
    description: "Parabolas, circles, ellipses, hyperbolas, and shifted conics.",
  },
];

// Each function accepts parameters (x, a, b, c) where typically:
// a = vertical scale / amplitude, b = horizontal frequency / rate, c = vertical shift.
export const FUNCTIONS_CATALOG = [
  // ── 1. Algebraic & Basic ────────────────────────────────────────────────────
  {
    id: "constant",
    category: "algebraic",
    name: "Constant Function",
    shortName: "f(x) = c",
    formula: "f(x) = c",
    defaultParams: { a: 1, b: 1, c: 2 },
    paramLabels: { a: "a (unused)", b: "b (unused)", c: "c (value)" },
    eval: (_x, _a, _b, c) => c,
    domain: "(−∞, +∞)",
    range: "{ c }",
    symmetry: "Even (f(−x) = f(x))",
    derivative: "f′(x) = 0",
    asymptotes: "None",
    window: { xMin: -6, xMax: 6, yMin: -5, yMax: 5 },
    definition:
      "A function whose output remains the exact same real number c for every input x ∈ ℝ.",
    explanation:
      "Its graph is a perfectly horizontal straight line crossing the y-axis at (0, c). Because the output never changes as x moves left or right, its slope and rate of change are always zero.",
    steps: [
      "Step 1: Choose a fixed constant value c.",
      "Step 2: For any input x, ignore x and output c.",
      "Step 3: Plot points (x, c) — all share the exact same vertical height.",
      "Step 4: Connect them into a horizontal line with slope m = 0.",
    ],
  },
  {
    id: "linear",
    category: "algebraic",
    name: "Linear Function",
    shortName: "a·x + c",
    formula: "f(x) = a·x + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (slope)", b: "b (unused)", c: "c (y-intercept)" },
    eval: (x, a, _b, c) => a * x + c,
    domain: "(−∞, +∞)",
    range: "ℝ (when a ≠ 0)",
    symmetry: "Odd if c = 0; neither if c ≠ 0",
    derivative: "f′(x) = a",
    asymptotes: "None",
    window: { xMin: -6, xMax: 6, yMin: -6, yMax: 6 },
    definition:
      "A first-degree polynomial function of the form f(x) = a·x + c where a is the constant slope and c is the y-intercept.",
    explanation:
      "Every unit step right moves the line vertically by a units. Positive a rises upward left-to-right, negative a descends, and a = 0 reduces to a constant horizontal line.",
    steps: [
      "Step 1: Plot the y-intercept at (0, c).",
      "Step 2: Use slope a = rise / run to step 1 unit right and a units up.",
      "Step 3: Repeat in both directions to keep a constant rate of change.",
      "Step 4: Draw the straight line through all plotted points.",
    ],
  },
  {
    id: "quadratic",
    category: "algebraic",
    name: "Quadratic Function",
    shortName: "x²",
    formula: "f(x) = a·(b·x)² + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (opening)", b: "b (width)", c: "c (shift)" },
    eval: (x, a, b, c) => a * (b * x) * (b * x) + c,
    domain: "(−∞, +∞)",
    range: "[c, +∞) if a > 0; (−∞, c] if a < 0",
    symmetry: "Even (symmetric about y-axis)",
    derivative: "f′(x) = 2ab²x",
    asymptotes: "None",
    window: { xMin: -5, xMax: 5, yMin: -3, yMax: 8 },
    definition:
      "A second-degree polynomial mapping each real number x to a scalar multiple of its square, producing a symmetric parabola.",
    explanation:
      "Because squaring eliminates signs ((−x)² = x²), the graph mirrors across the y-axis with vertex at (0, c). Positive a opens upward (minimum at vertex); negative a opens downward (maximum at vertex).",
    steps: [
      "Step 1: Start at the vertex (0, c).",
      "Step 2: Note even symmetry: f(−x) = f(x).",
      "Step 3: Larger |a| or |b| makes the parabola narrower and steeper.",
      "Step 4: Flipping the sign of a reflects the parabola across y = c.",
    ],
  },
  {
    id: "cubic",
    category: "algebraic",
    name: "Cubic Function",
    shortName: "x³",
    formula: "f(x) = a·(b·x)³ + c",
    defaultParams: { a: 1, b: 0.7, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (x-scale)", c: "c (shift)" },
    eval: (x, a, b, c) => a * Math.pow(b * x, 3) + c,
    domain: "(−∞, +∞)",
    range: "(−∞, +∞)",
    symmetry: "Odd if c = 0 (rotational symmetry)",
    derivative: "f′(x) = 3ab³x²",
    asymptotes: "None",
    window: { xMin: -4.5, xMax: 4.5, yMin: -8, yMax: 8 },
    definition:
      "A third-degree polynomial function f(x) = a·(b·x)³ + c that preserves the sign of x and features an inflection point at (0, c).",
    explanation:
      "Unlike x², cubing preserves sign: negative inputs give negative outputs. The graph flattens horizontally at (0, c) where curvature flips from concave down to concave up, then climbs steeply to ±∞.",
    steps: [
      "Step 1: Mark the inflection point at (0, c).",
      "Step 2: Notice odd symmetry (when c = 0): f(−x) = −f(x).",
      "Step 3: Near x = 0, small inputs cubed become very small, creating a flat shelf.",
      "Step 4: Far from 0, the curve dominates quickly toward −∞ and +∞.",
    ],
  },
  {
    id: "abs",
    category: "algebraic",
    name: "Absolute Value",
    shortName: "|x|",
    formula: "f(x) = a·|b·x| + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (slope)", b: "b (x-scale)", c: "c (shift)" },
    eval: (x, a, b, c) => a * Math.abs(b * x) + c,
    domain: "(−∞, +∞)",
    range: "[c, +∞) if a > 0; (−∞, c] if a < 0",
    symmetry: "Even (symmetric about y-axis)",
    derivative: "f′(x) = a|b|·sgn(x)  (undefined at x = 0)",
    asymptotes: "None",
    window: { xMin: -6, xMax: 6, yMin: -3, yMax: 7 },
    definition:
      "The distance of x from zero on the number line: |x| = x for x ≥ 0, and |x| = −x for x < 0.",
    explanation:
      "It forms a sharp V-shape with corner vertex at (0, c). The graph is continuous everywhere, yet not differentiable at x = 0 because the left and right slopes jump abruptly from −a|b| to +a|b|.",
    steps: [
      "Step 1: Place the vertex corner at (0, c).",
      "Step 2: For x > 0, draw the ray with slope +a·|b|.",
      "Step 3: For x < 0, mirror it across the y-axis with slope −a·|b|.",
      "Step 4: Note the sharp corner at x = 0 — no unique tangent line exists there.",
    ],
  },
  {
    id: "reciprocal",
    category: "algebraic",
    name: "Reciprocal Function",
    shortName: "1/x",
    formula: "f(x) = a / (b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (x-scale)", c: "c (asymptote)" },
    eval: (x, a, b, c) => (Math.abs(b * x) < 1e-4 ? NaN : a / (b * x) + c),
    inverseId: "reciprocal",
    vAsymptotes: () => [0],
    domain: "ℝ \\ { 0 }",
    range: "ℝ \\ { c }",
    symmetry: "Odd if c = 0 (self-inverse when a=1, b=1, c=0)",
    derivative: "f′(x) = −a / (b·x²)",
    asymptotes: "Vertical: x = 0 · Horizontal: y = c",
    window: { xMin: -6, xMax: 6, yMin: -6, yMax: 6 },
    definition:
      "The simplest rational function mapping every nonzero real number x to a scaled multiple of its multiplicative inverse 1/x, forming a rectangular hyperbola.",
    explanation:
      "Its graph splits into two symmetric branches in opposite quadrants (I & III when a·b > 0). Values explode toward ±∞ near x = 0 and decay gently toward y = c as |x| grows.",
    steps: [
      "Step 1: Draw the vertical asymptote at x = 0 and horizontal asymptote at y = c.",
      "Step 2: Plot anchor points at (1/b, a + c) and (−1/b, −a + c).",
      "Step 3: As x approaches 0⁺, output shoots to +∞ (for a·b > 0); as x → 0⁻, it drops to −∞.",
      "Step 4: Note it is its own inverse when a = b = 1, c = 0 (symmetric across y = x).",
    ],
  },
  {
    id: "inv_square",
    category: "algebraic",
    name: "Inverse Square Function",
    shortName: "1/x²",
    formula: "f(x) = a / (b·x)² + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (x-scale)", c: "c (asymptote)" },
    eval: (x, a, b, c) => {
      const arg = b * x;
      return Math.abs(arg) < 1e-4 ? NaN : a / (arg * arg) + c;
    },
    vAsymptotes: () => [0],
    domain: "ℝ \\ { 0 }",
    range: "(c, +∞) if a > 0; (−∞, c) if a < 0",
    symmetry: "Even (symmetric about y-axis)",
    derivative: "f′(x) = −2a / (b²·x³)",
    asymptotes: "Vertical: x = 0 · Horizontal: y = c",
    window: { xMin: -5, xMax: 5, yMin: -1.5, yMax: 8 },
    definition:
      "A rational function proportional to 1/x², modeling fundamental inverse-square laws such as gravity, electrostatics, and light intensity.",
    explanation:
      "Squaring the denominator makes both branches stay on the same side of y = c (both positive for a > 0). It shoots to +∞ faster than 1/x near x = 0 and decays faster toward y = c as |x| grows.",
    steps: [
      "Step 1: Draw the vertical asymptote x = 0 and horizontal asymptote y = c.",
      "Step 2: Plot symmetric anchors (±1/b, a + c).",
      "Step 3: Doubling distance x divides the excess height above c by 4.",
      "Step 4: Because (−x)² = x², the left branch mirrors the right branch across the y-axis.",
    ],
  },

  // ── 2. Exponential & Logarithmic ────────────────────────────────────────────
  {
    id: "exp_pos",
    category: "exp-log",
    name: "Exponential (Positive Power)",
    shortName: "e^(+bx)",
    formula: "f(x) = a·e^(|b|·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (growth rate)", c: "c (asymptote)" },
    eval: (x, a, b, c) => a * Math.exp(Math.abs(b) * x) + c,
    inverseId: "ln",
    domain: "(−∞, +∞)",
    range: "(c, +∞) if a > 0; (−∞, c) if a < 0",
    symmetry: "Neither",
    derivative: "f′(x) = a|b|·e^(|b|·x) = |b|(f(x) − c)",
    asymptotes: "Horizontal: y = c (as x → −∞)",
    window: { xMin: -4, xMax: 4, yMin: -1, yMax: 10 },
    definition:
      "Natural exponential growth f(x) = a·e^(k·x) + c with positive rate k = |b| > 0, where Euler's number e ≈ 2.71828 is the base.",
    explanation:
      "Its rate of growth is proportional to its current height. Moving left, the curve hugs y = c asymptotically; moving right, it accelerates faster than any polynomial function.",
    steps: [
      "Step 1: Identify the horizontal asymptote at y = c.",
      "Step 2: Plot the y-intercept at (0, a + c) since e⁰ = 1.",
      "Step 3: As x → −∞, e^(|b|x) → 0, so the curve settles toward y = c.",
      "Step 4: As x grows positive, values multiply by e^|b| for every +1 step in x.",
    ],
  },
  {
    id: "exp_neg",
    category: "exp-log",
    name: "Exponential (Negative Power)",
    shortName: "e^(−bx)",
    formula: "f(x) = a·e^(−|b|·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (decay rate)", c: "c (asymptote)" },
    eval: (x, a, b, c) => a * Math.exp(-Math.abs(b) * x) + c,
    domain: "(−∞, +∞)",
    range: "(c, +∞) if a > 0; (−∞, c) if a < 0",
    symmetry: "Reflection of e^(+bx) across y-axis",
    derivative: "f′(x) = −a|b|·e^(−|b|·x)",
    asymptotes: "Horizontal: y = c (as x → +∞)",
    window: { xMin: -4, xMax: 4, yMin: -1, yMax: 10 },
    definition:
      "Natural exponential decay f(x) = a·e^(−k·x) + c with k = |b| > 0, describing quantities that shrink by a constant percentage per unit time.",
    explanation:
      "It is the exact horizontal mirror of e^(+|b|x). Very high for negative x, passing through (0, a + c), and smoothly decaying toward y = c without ever touching it as x → +∞.",
    steps: [
      "Step 1: Set the horizontal decay floor (asymptote) at y = c.",
      "Step 2: Plot (0, a + c) since e⁰ = 1.",
      "Step 3: Each +1 step in x divides the excess height above c by e^|b|.",
      "Step 4: Models half-life, radioactive decay, cooling, and damping.",
    ],
  },
  {
    id: "ln",
    category: "exp-log",
    name: "Natural Logarithm (ln)",
    shortName: "ln(x)",
    formula: "f(x) = a·ln(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (x-scale)", c: "c (shift)" },
    eval: (x, a, b, c) => {
      const arg = b * x;
      return arg > 0 ? a * Math.log(arg) + c : NaN;
    },
    inverseId: "exp_pos",
    vAsymptotes: () => [0],
    domain: "(0, +∞) when b > 0; (−∞, 0) when b < 0",
    range: "(−∞, +∞)",
    symmetry: "Inverse of eˣ (reflection across y = x)",
    derivative: "f′(x) = a / x",
    asymptotes: "Vertical: x = 0",
    window: { xMin: -1.5, xMax: 10, yMin: -4, yMax: 4 },
    definition:
      "The natural logarithm ln(x) = logₑ(x) is the inverse of the exponential function eˣ: y = ln(x) if and only if eʸ = x.",
    explanation:
      "Defined strictly for positive arguments. It plunges toward −∞ near the vertical asymptote x = 0, crosses (1/b, c), and grows forever—but slower and slower as x becomes large.",
    steps: [
      "Step 1: Enforce the domain rule b·x > 0 (vertical asymptote at x = 0).",
      "Step 2: Plot the anchor point (1/b, c) because ln(1) = 0.",
      "Step 3: At b·x = e ≈ 2.718, height equals a + c.",
      "Step 4: Compare with eˣ by toggling the y = x mirror line.",
    ],
  },
  {
    id: "log10",
    category: "exp-log",
    name: "Common Logarithm (log₁₀)",
    shortName: "log₁₀(x)",
    formula: "f(x) = a·log₁₀(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (x-scale)", c: "c (shift)" },
    eval: (x, a, b, c) => {
      const arg = b * x;
      return arg > 0 ? a * Math.log10(arg) + c : NaN;
    },
    vAsymptotes: () => [0],
    domain: "(0, +∞) when b > 0",
    range: "(−∞, +∞)",
    symmetry: "Inverse of 10ˣ (reflection across y = x)",
    derivative: "f′(x) = a / (x · ln(10))",
    asymptotes: "Vertical: x = 0",
    window: { xMin: -1.5, xMax: 12, yMin: -3, yMax: 3 },
    definition:
      "The base-10 logarithm log₁₀(x) gives the exponent to which 10 must be raised to obtain x: log₁₀(x) = ln(x) / ln(10).",
    explanation:
      "Has the exact same shape as ln(x), scaled vertically by 1/ln(10) ≈ 0.434. Every 10× increase in x adds only +a to the output — ideal for decibels, pH, and Richter scales.",
    steps: [
      "Step 1: Domain requires b·x > 0, with vertical asymptote x = 0.",
      "Step 2: Plot (1/b, c) since log₁₀(1) = 0.",
      "Step 3: Plot (10/b, a + c) since log₁₀(10) = 1.",
      "Step 4: Notice it grows more gently than ln(x) because 10 > e.",
    ],
  },

  // ── 3. Trigonometric ────────────────────────────────────────────────────────
  {
    id: "sin",
    category: "trig",
    name: "Sine Function",
    shortName: "sin(x)",
    formula: "f(x) = a·sin(b·x) + c",
    defaultParams: { a: 1.5, b: 1, c: 0 },
    paramLabels: { a: "a (amplitude)", b: "b (frequency)", c: "c (midline)" },
    eval: (x, a, b, c) => a * Math.sin(b * x) + c,
    inverseId: "arcsin",
    domain: "(−∞, +∞)",
    range: "[c − |a|, c + |a|]",
    symmetry: "Odd if c = 0 (period T = 2π / |b|)",
    derivative: "f′(x) = ab·cos(b·x)",
    asymptotes: "None",
    window: { xMin: -7, xMax: 7, yMin: -3, yMax: 3 },
    definition:
      "The y-coordinate of a point moving counterclockwise around the unit circle at angle θ = b·x radians, scaled by a and shifted by c.",
    explanation:
      "A smooth periodic wave oscillating between c − |a| and c + |a|. It starts at the midline (0, c) heading upward (for a, b > 0) and repeats every 2π / |b| units.",
    steps: [
      "Step 1: Draw the horizontal midline y = c.",
      "Step 2: Mark upper/lower bounds at c + |a| and c − |a|.",
      "Step 3: Compute period T = 2π / |b| and divide into four quarters.",
      "Step 4: Cycle smoothly: midline → peak → midline → trough → midline.",
    ],
  },
  {
    id: "cos",
    category: "trig",
    name: "Cosine Function",
    shortName: "cos(x)",
    formula: "f(x) = a·cos(b·x) + c",
    defaultParams: { a: 1.5, b: 1, c: 0 },
    paramLabels: { a: "a (amplitude)", b: "b (frequency)", c: "c (midline)" },
    eval: (x, a, b, c) => a * Math.cos(b * x) + c,
    inverseId: "arccos",
    domain: "(−∞, +∞)",
    range: "[c − |a|, c + |a|]",
    symmetry: "Even (symmetric about y-axis, T = 2π / |b|)",
    derivative: "f′(x) = −ab·sin(b·x)",
    asymptotes: "None",
    window: { xMin: -7, xMax: 7, yMin: -3, yMax: 3 },
    definition:
      "The x-coordinate of a point on the unit circle at angle θ = b·x radians; equivalently a sine wave shifted left by π/2.",
    explanation:
      "Cosine has the exact same smooth wave shape as sine, except it begins at its peak (0, a + c) rather than the midline, making it perfectly symmetric across the y-axis.",
    steps: [
      "Step 1: Set midline y = c and amplitude |a|.",
      "Step 2: Start at the peak (0, a + c) because cos(0) = 1.",
      "Step 3: Every quarter period T/4 = π/(2|b|), move to midline, trough, midline, peak.",
      "Step 4: Verify even symmetry: cos(−x) = cos(x).",
    ],
  },
  {
    id: "tan",
    category: "trig",
    name: "Tangent Function",
    shortName: "tan(x)",
    formula: "f(x) = a·tan(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (frequency)", c: "c (shift)" },
    eval: (x, a, b, c) => {
      const cos = Math.cos(b * x);
      return Math.abs(cos) < 1e-4 ? NaN : a * (Math.sin(b * x) / cos) + c;
    },
    inverseId: "arctan",
    vAsymptotes: ({ b }, { xMin, xMax }) => {
      if (!b) return [];
      const step = Math.PI / Math.abs(b);
      const start = Math.floor((xMin * Math.abs(b) - Math.PI / 2) / Math.PI);
      const end = Math.ceil((xMax * Math.abs(b) - Math.PI / 2) / Math.PI);
      const out = [];
      for (let k = start; k <= end; k++) out.push(((k + 0.5) * Math.PI) / Math.abs(b));
      return out.filter((v) => v >= xMin && v <= xMax && Math.abs(step) > 0);
    },
    domain: "ℝ \\ { (2k + 1)π / (2b) }",
    range: "(−∞, +∞)",
    symmetry: "Odd if c = 0 (period T = π / |b|)",
    derivative: "f′(x) = ab·sec²(b·x)",
    asymptotes: "Vertical at b·x = π/2 + kπ",
    window: { xMin: -6, xMax: 6, yMin: -5, yMax: 5 },
    definition:
      "The ratio tan(x) = sin(x) / cos(x), representing the slope of the terminal ray from the origin at angle x.",
    explanation:
      "Because it divides by cos(x), tangent shoots to ±∞ wherever cos(b·x) = 0, splitting the graph into identical strictly increasing S-shaped branches that repeat every π / |b| units.",
    steps: [
      "Step 1: Place vertical asymptotes wherever cos(b·x) = 0.",
      "Step 2: Mark zeros along y = c at b·x = kπ.",
      "Step 3: At quarter points (b·x = π/4 + kπ), height reaches c ± a.",
      "Step 4: Connect each branch smoothly from −∞ to +∞ between asymptotes.",
    ],
  },
  {
    id: "sec",
    category: "trig",
    name: "Secant Function",
    shortName: "sec(x)",
    formula: "f(x) = a·sec(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (frequency)", c: "c (shift)" },
    eval: (x, a, b, c) => {
      const cos = Math.cos(b * x);
      return Math.abs(cos) < 1e-4 ? NaN : a / cos + c;
    },
    inverseId: "arcsec",
    vAsymptotes: ({ b }, { xMin, xMax }) => {
      if (!b) return [];
      const start = Math.floor((xMin * Math.abs(b) - Math.PI / 2) / Math.PI);
      const end = Math.ceil((xMax * Math.abs(b) - Math.PI / 2) / Math.PI);
      const out = [];
      for (let k = start; k <= end; k++) out.push(((k + 0.5) * Math.PI) / Math.abs(b));
      return out.filter((v) => v >= xMin && v <= xMax);
    },
    domain: "ℝ \\ { (2k + 1)π / (2b) }",
    range: "(−∞, c − |a|] ∪ [c + |a|, +∞)",
    symmetry: "Even (period T = 2π / |b|)",
    derivative: "f′(x) = ab·sec(b·x)tan(b·x)",
    asymptotes: "Vertical at b·x = π/2 + kπ",
    window: { xMin: -6.5, xMax: 6.5, yMin: -5, yMax: 5 },
    definition:
      "The reciprocal of cosine: sec(x) = 1 / cos(x), undefined wherever cos(x) = 0.",
    explanation:
      "Where cosine peaks at ±1, secant touches those exact points and bends away into alternating U-shaped arches opening upward and downward—never entering the middle band (c − |a|, c + |a|).",
    steps: [
      "Step 1: Imagine y = a·cos(b·x) + c as a guide curve.",
      "Step 2: Draw vertical asymptotes at every midline crossing of cosine.",
      "Step 3: At cosine peaks, draw upward arches; at cosine troughs, downward arches.",
      "Step 4: Notice the forbidden gap between c − |a| and c + |a|.",
    ],
  },
  {
    id: "csc",
    category: "trig",
    name: "Cosecant Function",
    shortName: "csc(x)",
    formula: "f(x) = a·csc(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (frequency)", c: "c (shift)" },
    eval: (x, a, b, c) => {
      const sin = Math.sin(b * x);
      return Math.abs(sin) < 1e-4 ? NaN : a / sin + c;
    },
    inverseId: "arccsc",
    vAsymptotes: ({ b }, { xMin, xMax }) => {
      if (!b) return [];
      const start = Math.floor((xMin * Math.abs(b)) / Math.PI);
      const end = Math.ceil((xMax * Math.abs(b)) / Math.PI);
      const out = [];
      for (let k = start; k <= end; k++) out.push((k * Math.PI) / Math.abs(b));
      return out.filter((v) => v >= xMin && v <= xMax);
    },
    domain: "ℝ \\ { kπ / b }",
    range: "(−∞, c − |a|] ∪ [c + |a|, +∞)",
    symmetry: "Odd if c = 0 (period T = 2π / |b|)",
    derivative: "f′(x) = −ab·csc(b·x)cot(b·x)",
    asymptotes: "Vertical at b·x = kπ",
    window: { xMin: -6.5, xMax: 6.5, yMin: -5, yMax: 5 },
    definition:
      "The reciprocal of sine: csc(x) = 1 / sin(x), undefined wherever sin(x) = 0.",
    explanation:
      "Identical in shape to secant but shifted right by π/(2|b|). Its vertical asymptotes sit at multiples of π / |b|, including the y-axis x = 0.",
    steps: [
      "Step 1: Visualize the guide wave y = a·sin(b·x) + c.",
      "Step 2: Draw vertical asymptotes at b·x = kπ where sin(b·x) = 0.",
      "Step 3: Flip each lobe outward into upward and downward U-branches.",
      "Step 4: Confirm odd symmetry (when c = 0): csc(−x) = −csc(x).",
    ],
  },
  {
    id: "cot",
    category: "trig",
    name: "Cotangent Function",
    shortName: "cot(x)",
    formula: "f(x) = a·cot(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (frequency)", c: "c (shift)" },
    eval: (x, a, b, c) => {
      const sin = Math.sin(b * x);
      return Math.abs(sin) < 1e-4 ? NaN : a * (Math.cos(b * x) / sin) + c;
    },
    inverseId: "arccot",
    vAsymptotes: ({ b }, { xMin, xMax }) => {
      if (!b) return [];
      const start = Math.floor((xMin * Math.abs(b)) / Math.PI);
      const end = Math.ceil((xMax * Math.abs(b)) / Math.PI);
      const out = [];
      for (let k = start; k <= end; k++) out.push((k * Math.PI) / Math.abs(b));
      return out.filter((v) => v >= xMin && v <= xMax);
    },
    domain: "ℝ \\ { kπ / b }",
    range: "(−∞, +∞)",
    symmetry: "Odd if c = 0 (period T = π / |b|)",
    derivative: "f′(x) = −ab·csc²(b·x)",
    asymptotes: "Vertical at b·x = kπ",
    window: { xMin: -6, xMax: 6, yMin: -5, yMax: 5 },
    definition:
      "The ratio cot(x) = cos(x) / sin(x) = 1 / tan(x), undefined at integer multiples of π.",
    explanation:
      "Each branch descends strictly from +∞ down to −∞ between consecutive asymptotes at b·x = kπ—the mirror opposite in slope of tangent.",
    steps: [
      "Step 1: Draw vertical asymptotes at b·x = kπ (including x = 0).",
      "Step 2: Plot midline points (y = c) at odd multiples of π/(2|b|).",
      "Step 3: For positive a, each branch falls from +∞ (left) to −∞ (right).",
      "Step 4: Repeats cleanly every period T = π / |b|.",
    ],
  },

  // ── 4. Inverse Trigonometric ────────────────────────────────────────────────
  {
    id: "arcsin",
    category: "inv-trig",
    name: "Inverse Sine (arcsin)",
    shortName: "sin⁻¹(x)",
    formula: "f(x) = a·arcsin(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (x-scale)", c: "c (shift)" },
    eval: (x, a, b, c) => {
      const arg = b * x;
      return Math.abs(arg) <= 1 ? a * Math.asin(arg) + c : NaN;
    },
    inverseId: "sin",
    domain: "[−1/|b|, 1/|b|]",
    range: "[c − |a|·π/2, c + |a|·π/2]",
    symmetry: "Odd if c = 0",
    derivative: "f′(x) = ab / √(1 − b²x²)",
    asymptotes: "None (vertical tangents at endpoints)",
    window: { xMin: -2.2, xMax: 2.2, yMin: -2.4, yMax: 2.4 },
    definition:
      "Returns the unique angle y ∈ [−π/2, π/2] whose sine equals b·x, obtained by restricting sin(x) to be one-to-one.",
    explanation:
      "Because sine only takes values in [−1, 1], arcsin ends sharply at x = ±1/|b| with vertical tangent slopes. It rises monotonically from −π/2 to +π/2.",
    steps: [
      "Step 1: Restrict sine to [−π/2, π/2] so it passes the horizontal line test.",
      "Step 2: Swap x and y axes (reflect across y = x).",
      "Step 3: Anchor endpoints at (−1/b, −aπ/2 + c) and (1/b, aπ/2 + c).",
      "Step 4: Note the curve passes through (0, c) with slope a·b.",
    ],
  },
  {
    id: "arccos",
    category: "inv-trig",
    name: "Inverse Cosine (arccos)",
    shortName: "cos⁻¹(x)",
    formula: "f(x) = a·arccos(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (x-scale)", c: "c (shift)" },
    eval: (x, a, b, c) => {
      const arg = b * x;
      return Math.abs(arg) <= 1 ? a * Math.acos(arg) + c : NaN;
    },
    inverseId: "cos",
    domain: "[−1/|b|, 1/|b|]",
    range: "[c, c + a·π] (for a > 0)",
    symmetry: "Point-symmetric about (0, c + aπ/2)",
    derivative: "f′(x) = −ab / √(1 − b²x²)",
    asymptotes: "None (vertical tangents at endpoints)",
    window: { xMin: -2.2, xMax: 2.2, yMin: -0.8, yMax: 3.8 },
    definition:
      "Returns the unique angle y ∈ [0, π] such that cos(y) = b·x.",
    explanation:
      "Related directly to arcsin by arccos(x) = π/2 − arcsin(x). It is strictly decreasing across [−1/|b|, 1/|b|], descending from π down to 0.",
    steps: [
      "Step 1: Restrict cosine to [0, π] so it is strictly decreasing.",
      "Step 2: Reflect across y = x to swap domain and range.",
      "Step 3: Start at (−1/b, aπ + c), cross (0, aπ/2 + c), end at (1/b, c).",
      "Step 4: Check identity: arcsin(x) + arccos(x) = π/2.",
    ],
  },
  {
    id: "arctan",
    category: "inv-trig",
    name: "Inverse Tangent (arctan)",
    shortName: "tan⁻¹(x)",
    formula: "f(x) = a·arctan(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (steepness)", c: "c (shift)" },
    eval: (x, a, b, c) => a * Math.atan(b * x) + c,
    inverseId: "tan",
    domain: "(−∞, +∞)",
    range: "(c − |a|·π/2, c + |a|·π/2)",
    symmetry: "Odd if c = 0",
    derivative: "f′(x) = ab / (1 + b²x²)",
    asymptotes: "Horizontal: y = c ± |a|·π/2",
    window: { xMin: -8, xMax: 8, yMin: -2.6, yMax: 2.6 },
    definition:
      "Returns the unique angle y ∈ (−π/2, π/2) whose tangent equals b·x.",
    explanation:
      "Defined for all real numbers, arctan smoothly compresses (−∞, +∞) into a bounded S-curve trapped between two horizontal asymptotes at y = c ± π/2.",
    steps: [
      "Step 1: Restrict one branch of tan(x) to (−π/2, π/2).",
      "Step 2: Vertical asymptotes of tan(x) become horizontal asymptotes y = ±π/2.",
      "Step 3: Curve passes through (0, c) with slope a·b.",
      "Step 4: Often used in math/ML as a smooth bounded activation function.",
    ],
  },
  {
    id: "arcsec",
    category: "inv-trig",
    name: "Inverse Secant (arcsec)",
    shortName: "sec⁻¹(x)",
    formula: "f(x) = a·arcsec(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (x-scale)", c: "c (shift)" },
    eval: (x, a, b, c) => {
      const arg = b * x;
      return Math.abs(arg) >= 1 ? a * Math.acos(1 / arg) + c : NaN;
    },
    inverseId: "sec",
    domain: "(−∞, −1/|b|] ∪ [1/|b|, +∞)",
    range: "[c, c + a·π] \\ { c + a·π/2 }",
    symmetry: "Point-symmetric about (0, c + aπ/2)",
    derivative: "f′(x) = ab / (|bx|·√(b²x² − 1))",
    asymptotes: "Horizontal: y = c + a·π/2",
    window: { xMin: -6, xMax: 6, yMin: -0.6, yMax: 3.8 },
    definition:
      "Principal inverse of secant: arcsec(x) = arccos(1/x), taking values in [0, π] \\ {π/2}.",
    explanation:
      "There is an empty gap for |b·x| < 1 because |sec(y)| is always ≥ 1. Both outer branches climb gently and level off toward the horizontal asymptote y = c + a·π/2.",
    steps: [
      "Step 1: Exclude the middle gap (−1/|b|, 1/|b|).",
      "Step 2: Draw the horizontal asymptote y = c + a·π/2.",
      "Step 3: Plot endpoints (−1/b, aπ + c) and (1/b, c).",
      "Step 4: Both outer branches approach y = c + a·π/2 as x → ±∞.",
    ],
  },
  {
    id: "arccsc",
    category: "inv-trig",
    name: "Inverse Cosecant (arccsc)",
    shortName: "csc⁻¹(x)",
    formula: "f(x) = a·arccsc(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (x-scale)", c: "c (shift)" },
    eval: (x, a, b, c) => {
      const arg = b * x;
      return Math.abs(arg) >= 1 ? a * Math.asin(1 / arg) + c : NaN;
    },
    inverseId: "csc",
    domain: "(−∞, −1/|b|] ∪ [1/|b|, +∞)",
    range: "[c − |a|·π/2, c + |a|·π/2] \\ { c }",
    symmetry: "Odd if c = 0",
    derivative: "f′(x) = −ab / (|bx|·√(b²x² − 1))",
    asymptotes: "Horizontal: y = c",
    window: { xMin: -6, xMax: 6, yMin: -2.2, yMax: 2.2 },
    definition:
      "Principal inverse of cosecant: arccsc(x) = arcsin(1/x), taking values in [−π/2, π/2] \\ {0}.",
    explanation:
      "Mirror-linked to arcsec via arccsc(x) = π/2 − arcsec(x). Undefined for |b·x| < 1; both branches decay monotonically toward the horizontal asymptote y = c as |x| grows.",
    steps: [
      "Step 1: Exclude the undefined center band |b·x| < 1.",
      "Step 2: Draw horizontal asymptote at y = c.",
      "Step 3: Mark endpoints (−1/b, −aπ/2 + c) and (1/b, aπ/2 + c).",
      "Step 4: Approach y = c from below on the left and above on the right.",
    ],
  },
  {
    id: "arccot",
    category: "inv-trig",
    name: "Inverse Cotangent (arccot)",
    shortName: "cot⁻¹(x)",
    formula: "f(x) = a·arccot(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (steepness)", c: "c (shift)" },
    eval: (x, a, b, c) => a * (Math.PI / 2 - Math.atan(b * x)) + c,
    inverseId: "cot",
    domain: "(−∞, +∞)",
    range: "(c, c + a·π) (for a > 0)",
    symmetry: "Point-symmetric about (0, c + aπ/2)",
    derivative: "f′(x) = −ab / (1 + b²x²)",
    asymptotes: "Horizontal: y = c (x → +∞), y = c + aπ (x → −∞)",
    window: { xMin: -8, xMax: 8, yMin: -0.6, yMax: 3.8 },
    definition:
      "Continuous principal inverse of cotangent defined as arccot(x) = π/2 − arctan(x) with range (0, π).",
    explanation:
      "Smoothly decreasing across the entire real line. As x → −∞ it approaches π, crosses (0, π/2), and settles toward 0 as x → +∞.",
    steps: [
      "Step 1: Reflect arctan(x) vertically and shift up by π/2.",
      "Step 2: Draw horizontal asymptotes y = c and y = c + a·π.",
      "Step 3: Plot the midpoint (0, c + a·π/2).",
      "Step 4: Connect smoothly as a strictly decreasing S-curve.",
    ],
  },

  // ── 5. Hyperbolic ───────────────────────────────────────────────────────────
  {
    id: "sinh",
    category: "hyperbolic",
    name: "Hyperbolic Sine (sinh)",
    shortName: "sinh(x)",
    formula: "f(x) = a·sinh(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (x-scale)", c: "c (shift)" },
    eval: (x, a, b, c) => a * Math.sinh(b * x) + c,
    inverseId: "arsinh",
    domain: "(−∞, +∞)",
    range: "(−∞, +∞)",
    symmetry: "Odd if c = 0",
    derivative: "f′(x) = ab·cosh(b·x)",
    asymptotes: "None",
    window: { xMin: -3.5, xMax: 3.5, yMin: -10, yMax: 10 },
    definition:
      "The odd combination of exponentials: sinh(x) = (eˣ − e⁻ˣ) / 2.",
    explanation:
      "Near x = 0 it looks like the line y = a·b·x. For large positive x it behaves like (a/2)e^(bx), and for large negative x it behaves like −(a/2)e^(−bx).",
    steps: [
      "Step 1: Average eˣ and −e⁻ˣ to guarantee odd symmetry.",
      "Step 2: Crosses (0, c) with slope a·b because sinh(0) = 0.",
      "Step 3: Unlike sin(x), sinh(x) is NOT periodic and grows unbounded.",
      "Step 4: Satisfies the hyperbola identity cosh²(x) − sinh²(x) = 1.",
    ],
  },
  {
    id: "cosh",
    category: "hyperbolic",
    name: "Hyperbolic Cosine (cosh)",
    shortName: "cosh(x)",
    formula: "f(x) = a·cosh(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (x-scale)", c: "c (shift)" },
    eval: (x, a, b, c) => a * Math.cosh(b * x) + c,
    inverseId: "arcosh",
    domain: "(−∞, +∞)",
    range: "[a + c, +∞) if a > 0",
    symmetry: "Even (symmetric about y-axis)",
    derivative: "f′(x) = ab·sinh(b·x)",
    asymptotes: "None",
    window: { xMin: -3.5, xMax: 3.5, yMin: -1, yMax: 12 },
    definition:
      "The even combination of exponentials: cosh(x) = (eˣ + e⁻ˣ) / 2, tracing the classic hanging chain (catenary).",
    explanation:
      "A hanging cable under uniform gravity forms a cosh curve — NOT a parabola! It has minimum (0, a + c) and climbs exponentially upward on both sides.",
    steps: [
      "Step 1: Average eˣ and e⁻ˣ for perfect y-axis symmetry.",
      "Step 2: Minimum sits at (0, a + c) since cosh(0) = 1.",
      "Step 3: Grows much faster than x² far away from the origin.",
      "Step 4: Real-world arches (like the Gateway Arch) use inverted cosh curves.",
    ],
  },
  {
    id: "tanh",
    category: "hyperbolic",
    name: "Hyperbolic Tangent (tanh)",
    shortName: "tanh(x)",
    formula: "f(x) = a·tanh(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (steepness)", c: "c (shift)" },
    eval: (x, a, b, c) => a * Math.tanh(b * x) + c,
    inverseId: "artanh",
    domain: "(−∞, +∞)",
    range: "(c − |a|, c + |a|)",
    symmetry: "Odd if c = 0",
    derivative: "f′(x) = ab·sech²(b·x) = ab(1 − tanh²(bx))",
    asymptotes: "Horizontal: y = c ± |a|",
    window: { xMin: -5, xMax: 5, yMin: -2.2, yMax: 2.2 },
    definition:
      "The ratio tanh(x) = sinh(x) / cosh(x) = (eˣ − e⁻ˣ) / (eˣ + e⁻ˣ).",
    explanation:
      "A smooth S-curve bounded tightly between c − |a| and c + |a|. Widely used in neural networks, special relativity (velocity addition), and physics transitions.",
    steps: [
      "Step 1: Draw horizontal asymptotes at y = c − |a| and y = c + |a|.",
      "Step 2: Pass through (0, c) with slope a·b.",
      "Step 3: As x → ±∞, the ratio approaches ±1 exponentially quickly.",
      "Step 4: Notice it looks like arctan(x) but flattens much faster.",
    ],
  },
  {
    id: "sech",
    category: "hyperbolic",
    name: "Hyperbolic Secant (sech)",
    shortName: "sech(x)",
    formula: "f(x) = a·sech(b·x) + c",
    defaultParams: { a: 2, b: 1, c: 0 },
    paramLabels: { a: "a (peak)", b: "b (width)", c: "c (shift)" },
    eval: (x, a, b, c) => a / Math.cosh(b * x) + c,
    inverseId: "arsech",
    domain: "(−∞, +∞)",
    range: "(c, a + c] (for a > 0)",
    symmetry: "Even (bell-shaped)",
    derivative: "f′(x) = −ab·sech(b·x)tanh(b·x)",
    asymptotes: "Horizontal: y = c (as x → ±∞)",
    window: { xMin: -5, xMax: 5, yMin: -1, yMax: 3 },
    definition:
      "The reciprocal of hyperbolic cosine: sech(x) = 1 / cosh(x) = 2 / (eˣ + e⁻ˣ).",
    explanation:
      "Because cosh(x) ≥ 1 everywhere, sech(x) stays smoothly positive with a single symmetric bell peak at (0, a + c) and exponential tails approaching y = c.",
    steps: [
      "Step 1: Set horizontal asymptote y = c.",
      "Step 2: Plot peak at (0, a + c) since cosh(0) = 1.",
      "Step 3: Symmetric decay on both sides resembles a Gaussian bell.",
      "Step 4: Appears in soliton waves (sech²) and probability distributions.",
    ],
  },
  {
    id: "csch",
    category: "hyperbolic",
    name: "Hyperbolic Cosecant (csch)",
    shortName: "csch(x)",
    formula: "f(x) = a·csch(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (x-scale)", c: "c (shift)" },
    eval: (x, a, b, c) => (Math.abs(b * x) < 1e-4 ? NaN : a / Math.sinh(b * x) + c),
    inverseId: "arcsch",
    vAsymptotes: () => [0],
    domain: "ℝ \\ { 0 }",
    range: "ℝ \\ { c }",
    symmetry: "Odd if c = 0",
    derivative: "f′(x) = −ab·csch(b·x)coth(b·x)",
    asymptotes: "Vertical: x = 0 · Horizontal: y = c",
    window: { xMin: -5, xMax: 5, yMin: -5, yMax: 5 },
    definition:
      "The reciprocal of hyperbolic sine: csch(x) = 1 / sinh(x) = 2 / (eˣ − e⁻ˣ), defined for all x ≠ 0.",
    explanation:
      "Looks superficially like 1/x near the origin (both diverge at x = 0), but decays exponentially fast toward y = c as |x| grows.",
    steps: [
      "Step 1: Draw cross-asymptotes at x = 0 (vertical) and y = c (horizontal).",
      "Step 2: For x > 0 (and a, b > 0), dive from +∞ down toward y = c.",
      "Step 3: For x < 0, mirror oddly from y = c down toward −∞.",
      "Step 4: Approaches 0 much faster than the rational function 1/x.",
    ],
  },
  {
    id: "coth",
    category: "hyperbolic",
    name: "Hyperbolic Cotangent (coth)",
    shortName: "coth(x)",
    formula: "f(x) = a·coth(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (x-scale)", c: "c (shift)" },
    eval: (x, a, b, c) => {
      const s = Math.sinh(b * x);
      return Math.abs(s) < 1e-4 ? NaN : a * (Math.cosh(b * x) / s) + c;
    },
    inverseId: "arcoth",
    vAsymptotes: () => [0],
    domain: "ℝ \\ { 0 }",
    range: "(−∞, c − |a|) ∪ (c + |a|, +∞)",
    symmetry: "Odd if c = 0",
    derivative: "f′(x) = −ab·csch²(b·x)",
    asymptotes: "Vertical: x = 0 · Horizontal: y = c ± |a|",
    window: { xMin: -5, xMax: 5, yMin: -5, yMax: 5 },
    definition:
      "The reciprocal of hyperbolic tangent: coth(x) = cosh(x) / sinh(x) = (eˣ + e⁻ˣ) / (eˣ − e⁻ˣ).",
    explanation:
      "Always stays strictly outside the band [c − |a|, c + |a|]. It explodes at x = 0 and levels off to y = c + |a| on the right and y = c − |a| on the left.",
    steps: [
      "Step 1: Draw vertical asymptote at x = 0.",
      "Step 2: Draw horizontal asymptotes at y = c + |a| and y = c − |a|.",
      "Step 3: Both branches are strictly decreasing (for a·b > 0).",
      "Step 4: Reciprocal of tanh(x) — flips small values large and leaves ±1 fixed.",
    ],
  },

  // ── 6. Inverse Hyperbolic ───────────────────────────────────────────────────
  {
    id: "arsinh",
    category: "inv-hyperbolic",
    name: "Inverse Hyperbolic Sine (arsinh)",
    shortName: "sinh⁻¹(x)",
    formula: "f(x) = a·arsinh(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (x-scale)", c: "c (shift)" },
    eval: (x, a, b, c) => a * Math.asinh(b * x) + c,
    inverseId: "sinh",
    domain: "(−∞, +∞)",
    range: "(−∞, +∞)",
    symmetry: "Odd if c = 0",
    derivative: "f′(x) = ab / √(b²x² + 1)",
    asymptotes: "None",
    window: { xMin: -8, xMax: 8, yMin: -4, yMax: 4 },
    definition:
      "The logarithmic inverse of sinh: arsinh(x) = ln(x + √(x² + 1)), defined smoothly for every real number x.",
    explanation:
      "Linear near x = 0, then flattens out like ±ln(2|x|) far from the origin. Useful as a symmetric log-like transform that handles negative numbers gracefully.",
    steps: [
      "Step 1: Solve y = (eᵘ − e⁻ᵘ)/2 for u using the quadratic formula.",
      "Step 2: Obtain the closed-form formula ln(x + √(x² + 1)).",
      "Step 3: Verify odd symmetry and crossing at (0, c).",
      "Step 4: Grows slowly like ln(2x) for large positive x.",
    ],
  },
  {
    id: "arcosh",
    category: "inv-hyperbolic",
    name: "Inverse Hyperbolic Cosine (arcosh)",
    shortName: "cosh⁻¹(x)",
    formula: "f(x) = a·arcosh(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (x-scale)", c: "c (shift)" },
    eval: (x, a, b, c) => {
      const arg = b * x;
      return arg >= 1 ? a * Math.acosh(arg) + c : NaN;
    },
    inverseId: "cosh",
    domain: "[1/|b|, +∞) when b > 0",
    range: "[c, +∞) when a > 0",
    symmetry: "Upper branch of reflection of cosh(x)",
    derivative: "f′(x) = ab / √(b²x² − 1)",
    asymptotes: "None (vertical tangent at x = 1/b)",
    window: { xMin: -1, xMax: 10, yMin: -0.6, yMax: 3.6 },
    definition:
      "Principal inverse of cosh(x) (restricted to x ≥ 0): arcosh(x) = ln(x + √(x² − 1)).",
    explanation:
      "Starts abruptly at (1/b, c) with a vertical tangent and rises smoothly forever like ln(2x), mirroring the right half of the catenary cosh curve.",
    steps: [
      "Step 1: Restrict cosh(x) to x ≥ 0 so it is one-to-one.",
      "Step 2: Domain begins at x = 1/b because cosh(y) ≥ 1.",
      "Step 3: Plot starting point (1/b, c) with vertical tangent.",
      "Step 4: Curve grows slowly and concavely downward toward +∞.",
    ],
  },
  {
    id: "artanh",
    category: "inv-hyperbolic",
    name: "Inverse Hyperbolic Tangent (artanh)",
    shortName: "tanh⁻¹(x)",
    formula: "f(x) = a·artanh(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (x-scale)", c: "c (shift)" },
    eval: (x, a, b, c) => {
      const arg = b * x;
      return Math.abs(arg) < 1 ? a * Math.atanh(arg) + c : NaN;
    },
    inverseId: "tanh",
    vAsymptotes: ({ b }) => (b ? [-1 / Math.abs(b), 1 / Math.abs(b)] : []),
    domain: "(−1/|b|, 1/|b|)",
    range: "(−∞, +∞)",
    symmetry: "Odd if c = 0",
    derivative: "f′(x) = ab / (1 − b²x²)",
    asymptotes: "Vertical: x = ±1/|b|",
    window: { xMin: -2.2, xMax: 2.2, yMin: -4, yMax: 4 },
    definition:
      "The inverse of tanh(x): artanh(x) = ½ · ln((1 + x) / (1 − x)), defined strictly on (−1, 1).",
    explanation:
      "Horizontal asymptotes of tanh(x) at y = ±1 turn into vertical asymptotes at x = ±1/|b|. Crosses (0, c) with slope a·b and shoots to ±∞ near the boundaries.",
    steps: [
      "Step 1: Draw vertical asymptotes at x = −1/|b| and x = +1/|b|.",
      "Step 2: Plot the origin anchor (0, c).",
      "Step 3: Notice artanh(x) is the exact Fisher z-transform in statistics.",
      "Step 4: Rises steeply toward +∞ near 1 and plunges to −∞ near −1.",
    ],
  },
  {
    id: "arsech",
    category: "inv-hyperbolic",
    name: "Inverse Hyperbolic Secant (arsech)",
    shortName: "sech⁻¹(x)",
    formula: "f(x) = a·arsech(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (x-scale)", c: "c (shift)" },
    eval: (x, a, b, c) => {
      const arg = b * x;
      return arg > 0 && arg <= 1 ? a * Math.acosh(1 / arg) + c : NaN;
    },
    inverseId: "sech",
    vAsymptotes: () => [0],
    domain: "(0, 1/|b|] when b > 0",
    range: "[c, +∞) when a > 0",
    symmetry: "Reflects right half of sech(x) across y = x",
    derivative: "f′(x) = −ab / (bx·√(1 − b²x²))",
    asymptotes: "Vertical: x = 0",
    window: { xMin: -0.5, xMax: 1.6, yMin: -0.5, yMax: 4.5 },
    definition:
      "Principal inverse of sech(x): arsech(x) = ln((1 + √(1 − x²)) / x) = arcosh(1/x).",
    explanation:
      "Lives exclusively in the narrow strip (0, 1/|b|]. It shoots up to +∞ at the vertical asymptote x = 0 and drops sharply down to end at (1/b, c) with a vertical tangent.",
    steps: [
      "Step 1: Restrict sech(x) to x ≥ 0 so it is strictly decreasing.",
      "Step 2: Draw vertical asymptote at x = 0.",
      "Step 3: Plot right endpoint at (1/b, c).",
      "Step 4: Connect smoothly climbing to +∞ as x → 0⁺.",
    ],
  },
  {
    id: "arcsch",
    category: "inv-hyperbolic",
    name: "Inverse Hyperbolic Cosecant (arcsch)",
    shortName: "csch⁻¹(x)",
    formula: "f(x) = a·arcsch(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (x-scale)", c: "c (shift)" },
    eval: (x, a, b, c) => {
      const arg = b * x;
      return Math.abs(arg) < 1e-4 ? NaN : a * Math.asinh(1 / arg) + c;
    },
    inverseId: "csch",
    vAsymptotes: () => [0],
    domain: "ℝ \\ { 0 }",
    range: "ℝ \\ { c }",
    symmetry: "Odd if c = 0",
    derivative: "f′(x) = −ab / (|bx|·√(1 + b²x²))",
    asymptotes: "Vertical: x = 0 · Horizontal: y = c",
    window: { xMin: -5, xMax: 5, yMin: -4, yMax: 4 },
    definition:
      "Inverse of csch(x): arcsch(x) = ln(1/x + √(1/x² + 1)) = arsinh(1/x).",
    explanation:
      "Defined everywhere except x = 0. It explodes logarithmically to ±∞ near x = 0 and decays smoothly toward y = c as x moves far left or right.",
    steps: [
      "Step 1: Draw asymptotes x = 0 (vertical) and y = c (horizontal).",
      "Step 2: Note odd symmetry: arcsch(−x) = −arcsch(x).",
      "Step 3: Near 0, behaves like −ln(|x|/2)·sgn(x).",
      "Step 4: Far from 0, behaves like 1/(b·x).",
    ],
  },
  {
    id: "arcoth",
    category: "inv-hyperbolic",
    name: "Inverse Hyperbolic Cotangent (arcoth)",
    shortName: "coth⁻¹(x)",
    formula: "f(x) = a·arcoth(b·x) + c",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (scale)", b: "b (x-scale)", c: "c (shift)" },
    eval: (x, a, b, c) => {
      const arg = b * x;
      return Math.abs(arg) > 1 ? a * (0.5 * Math.log((arg + 1) / (arg - 1))) + c : NaN;
    },
    inverseId: "coth",
    vAsymptotes: ({ b }) => (b ? [-1 / Math.abs(b), 1 / Math.abs(b)] : []),
    domain: "(−∞, −1/|b|) ∪ (1/|b|, +∞)",
    range: "ℝ \\ { c }",
    symmetry: "Odd if c = 0",
    derivative: "f′(x) = ab / (1 − b²x²)",
    asymptotes: "Vertical: x = ±1/|b| · Horizontal: y = c",
    window: { xMin: -5, xMax: 5, yMin: -3, yMax: 3 },
    definition:
      "Inverse of coth(x): arcoth(x) = ½ · ln((x + 1) / (x − 1)), defined strictly for |x| > 1.",
    explanation:
      "Leaves the entire middle strip [−1/|b|, 1/|b|] empty. Both outer branches decrease monotonically—plunging toward −∞ just left of −1 and falling from +∞ toward y = c to the right of +1.",
    steps: [
      "Step 1: Exclude the undefined center band [−1/|b|, 1/|b|].",
      "Step 2: Draw vertical asymptotes at x = ±1/|b| and horizontal at y = c.",
      "Step 3: Notice it shares the same derivative formula as artanh(x) on |x| > 1.",
      "Step 4: Confirm odd symmetry and decay toward y = c as |x| → ∞.",
    ],
  },

  // ── 7. Conic Sections ───────────────────────────────────────────────────────
  {
    id: "conic_sections",
    category: "conics",
    name: "Conic Sections (General)",
    shortName: "Ax²+Cy²=R",
    formula: "a·x² + b·y² = 4 + c   (eccentricity family)",
    defaultParams: { a: 1, b: 1, c: 0 },
    paramLabels: { a: "a (x² coeff)", b: "b (y² coeff)", c: "c (radius² − 4)" },
    eval: (x, a, b, c) => {
      const rhs = 4 + c - a * x * x;
      if (Math.abs(b) < 1e-4) return NaN;
      const y2 = rhs / b;
      return y2 >= 0 ? Math.sqrt(y2) : NaN;
    },
    evalLower: (x, a, b, c) => {
      const rhs = 4 + c - a * x * x;
      if (Math.abs(b) < 1e-4) return NaN;
      const y2 = rhs / b;
      return y2 >= 0 ? -Math.sqrt(y2) : NaN;
    },
    domain: "Depends on signs of a, b (circle/ellipse if a·b > 0; hyperbola if a·b < 0)",
    range: "Symmetric about x-axis and y-axis",
    symmetry: "Even in x and y",
    derivative: "dy/dx = −(a·x) / (b·y)",
    asymptotes: "y = ±√(−a/b)·x when a·b < 0",
    window: { xMin: -5, xMax: 5, yMin: -5, yMax: 5 },
    definition:
      "Curves formed by intersecting a plane with a double-napped cone: circles (e = 0), ellipses (0 < e < 1), parabolas (e = 1), and hyperbolas (e > 1).",
    explanation:
      "Adjust a and b to morph seamlessly between conic families: equal positive a = b gives a Circle, unequal positive a ≠ b gives an Ellipse, and opposite signs (a·b < 0) split the curve into a Hyperbola.",
    steps: [
      "Step 1: Write the centered conic equation a·x² + b·y² = 4 + c.",
      "Step 2: If a = b > 0, the curve is a Circle; if a ≠ b (same sign), an Ellipse.",
      "Step 3: If a and b have opposite signs, it opens into a Hyperbola.",
      "Step 4: If either a = 0 or b = 0, the conic degenerates into a Parabola or parallel lines.",
    ],
  },
  {
    id: "parabola",
    category: "conics",
    name: "Parabola",
    shortName: "a(x−b)²+c",
    formula: "y = a·(x − b)² + c   [(x − h)² = 4p(y − k)]",
    defaultParams: { a: 0.5, b: 0, c: -1 },
    paramLabels: { a: "a (1 / 4p)", b: "b (vertex h)", c: "c (vertex k)" },
    eval: (x, a, b, c) => a * (x - b) * (x - b) + c,
    domain: "(−∞, +∞)",
    range: "[c, +∞) if a > 0; (−∞, c] if a < 0",
    symmetry: "Symmetric about vertical axis x = b",
    derivative: "dy/dx = 2a(x − b)",
    asymptotes: "None (eccentricity e = 1)",
    window: { xMin: -6, xMax: 6, yMin: -4, yMax: 7 },
    definition:
      "The set of all points equidistant from a fixed focus (h, k + p) and a fixed directrix line y = k − p, where a = 1 / (4p).",
    explanation:
      "Vertex sits at (b, c). Changing b slides the parabola horizontally, c shifts it vertically, and a controls how wide or narrow it opens (and flips it upside down when negative).",
    steps: [
      "Step 1: Identify vertex (h, k) = (b, c) and focal length p = 1 / (4a).",
      "Step 2: Place the focus at (b, c + p) and directrix at y = c − p.",
      "Step 3: Draw axis of symmetry x = b.",
      "Step 4: Every ray parallel to the axis reflects directly through the focus.",
    ],
  },
  {
    id: "circle",
    category: "conics",
    name: "Circle",
    shortName: "x²+y²=r²",
    formula: "(x − b)² + (y − c)² = a²   (r = |a|)",
    defaultParams: { a: 2.5, b: 0, c: 0 },
    paramLabels: { a: "a (radius r)", b: "b (center h)", c: "c (center k)" },
    eval: (x, a, b, c) => {
      const r2 = a * a - (x - b) * (x - b);
      return r2 >= 0 ? c + Math.sqrt(r2) : NaN;
    },
    evalLower: (x, a, b, c) => {
      const r2 = a * a - (x - b) * (x - b);
      return r2 >= 0 ? c - Math.sqrt(r2) : NaN;
    },
    domain: "[b − |a|, b + |a|]",
    range: "[c − |a|, c + |a|]",
    symmetry: "Radially symmetric about center (b, c)",
    derivative: "dy/dx = −(x − b) / (y − c)",
    asymptotes: "None (eccentricity e = 0)",
    window: { xMin: -5, xMax: 5, yMin: -5, yMax: 5 },
    definition:
      "The set of all points (x, y) at a constant distance r = |a| from a fixed center (h, k) = (b, c).",
    explanation:
      "A special case of an ellipse where both semi-axes are equal (e = 0). Parameter a sets the radius, while b and c translate the center horizontally and vertically.",
    steps: [
      "Step 1: Plot the center at (b, c).",
      "Step 2: Mark the four cardinal points at ±|a| horizontally and vertically from center.",
      "Step 3: Upper semicircle is y = c + √(a² − (x − b)²); lower is c − √(a² − (x − b)²).",
      "Step 4: Connect smoothly with constant curvature 1 / |a|.",
    ],
  },
  {
    id: "ellipse",
    category: "conics",
    name: "Ellipse",
    shortName: "x²/a²+y²/b²=1",
    formula: "x² / a² + (y − c)² / b² = 1",
    defaultParams: { a: 3, b: 1.8, c: 0 },
    paramLabels: { a: "a (semi-axis x)", b: "b (semi-axis y)", c: "c (y-shift)" },
    eval: (x, a, b, c) => {
      if (Math.abs(a) < 1e-4) return NaN;
      const inside = 1 - (x * x) / (a * a);
      return inside >= 0 ? c + Math.abs(b) * Math.sqrt(inside) : NaN;
    },
    evalLower: (x, a, b, c) => {
      if (Math.abs(a) < 1e-4) return NaN;
      const inside = 1 - (x * x) / (a * a);
      return inside >= 0 ? c - Math.abs(b) * Math.sqrt(inside) : NaN;
    },
    domain: "[−|a|, |a|]",
    range: "[c − |b|, c + |b|]",
    symmetry: "Symmetric about both axes (0, c)",
    derivative: "dy/dx = −(b²·x) / (a²·(y − c))",
    asymptotes: "None (eccentricity 0 ≤ e < 1)",
    window: { xMin: -5, xMax: 5, yMin: -4, yMax: 4 },
    definition:
      "The set of all points where the sum of distances to two foci F₁, F₂ is constant (2·max(|a|, |b|)).",
    explanation:
      "Stretches horizontally by |a| and vertically by |b|. When |a| > |b|, the major axis is horizontal and foci sit at (±√(a² − b²), c); when |a| = |b|, it becomes a circle.",
    steps: [
      "Step 1: Mark horizontal vertices (±|a|, c) and vertical co-vertices (0, c ± |b|).",
      "Step 2: Compute focal distance f = √|a² − b²| and eccentricity e = f / max(|a|, |b|).",
      "Step 3: Plot upper and lower branches y = c ± |b|√(1 − x²/a²).",
      "Step 4: Verify that planetary orbits follow elliptical paths with the sun at one focus.",
    ],
  },
  {
    id: "hyperbola",
    category: "conics",
    name: "Hyperbola",
    shortName: "x²/a²−y²/b²=1",
    formula: "x² / a² − (y − c)² / b² = 1",
    defaultParams: { a: 1.8, b: 1.4, c: 0 },
    paramLabels: { a: "a (vertex x)", b: "b (slope b/a)", c: "c (y-shift)" },
    eval: (x, a, b, c) => {
      if (Math.abs(a) < 1e-4) return NaN;
      const val = (x * x) / (a * a) - 1;
      return val >= 0 ? c + Math.abs(b) * Math.sqrt(val) : NaN;
    },
    evalLower: (x, a, b, c) => {
      if (Math.abs(a) < 1e-4) return NaN;
      const val = (x * x) / (a * a) - 1;
      return val >= 0 ? c - Math.abs(b) * Math.sqrt(val) : NaN;
    },
    domain: "(−∞, −|a|] ∪ [|a|, +∞)",
    range: "(−∞, +∞)",
    symmetry: "Symmetric about (0, c)",
    derivative: "dy/dx = (b²·x) / (a²·(y − c))",
    asymptotes: "Slant: y = c ± (b / a)·x",
    window: { xMin: -6, xMax: 6, yMin: -5, yMax: 5 },
    definition:
      "The set of all points where the absolute difference of distances to two foci F₁, F₂ is constant (2|a|).",
    explanation:
      "Splits into two open branches starting at vertices (±|a|, c) with vertical tangents, and approaches the diagonal asymptotes y = c ± (b/a)x as |x| → ∞.",
    steps: [
      "Step 1: Draw the central rectangle of width 2|a| and height 2|b| centered at (0, c).",
      "Step 2: Extend the rectangle’s diagonals to form asymptotes y = c ± (b/a)x.",
      "Step 3: Mark vertices at (−|a|, c) and (+|a|, c); the middle gap (−|a|, |a|) is empty.",
      "Step 4: Draw upper and lower half-branches hugging the asymptotes outward.",
    ],
  },
  {
    id: "shifted_conic",
    category: "conics",
    name: "Shifted Conic",
    shortName: "(x−h)²/a²+(y−k)²/b²=1",
    formula: "(x − c)² / a² + (y − 1)² / b² = 1",
    defaultParams: { a: 2.4, b: 1.5, c: 1.2 },
    paramLabels: { a: "a (semi-axis x)", b: "b (semi-axis y)", c: "c (center shift h)" },
    eval: (x, a, b, c) => {
      if (Math.abs(a) < 1e-4) return NaN;
      const inside = 1 - ((x - c) * (x - c)) / (a * a);
      return inside >= 0 ? 1 + Math.abs(b) * Math.sqrt(inside) : NaN;
    },
    evalLower: (x, a, b, c) => {
      if (Math.abs(a) < 1e-4) return NaN;
      const inside = 1 - ((x - c) * (x - c)) / (a * a);
      return inside >= 0 ? 1 - Math.abs(b) * Math.sqrt(inside) : NaN;
    },
    domain: "[c − |a|, c + |a|]",
    range: "[1 − |b|, 1 + |b|]",
    symmetry: "Symmetric about shifted center (c, 1)",
    derivative: "dy/dx = −b²(x − c) / (a²(y − 1))",
    asymptotes: "None (translated conic)",
    window: { xMin: -5, xMax: 6, yMin: -3, yMax: 5 },
    definition:
      "Any conic section translated from the origin to a new center or vertex (h, k) by replacing x → (x − h) and y → (y − k).",
    explanation:
      "Completing the square on Ax² + Cy² + Dx + Ey + F = 0 reveals the center (h, k). Here c shifts the ellipse center horizontally along y = 1 while keeping semi-axes |a| and |b| intact.",
    steps: [
      "Step 1: Group x-terms and y-terms in Ax² + Cy² + Dx + Ey + F = 0.",
      "Step 2: Complete the square to rewrite in standard shifted form.",
      "Step 3: Read off the new center (h, k) = (c, 1).",
      "Step 4: Apply the exact same semi-axes |a|, |b| around (h, k).",
    ],
  },
];
const TRIG_COMMON_RULES = [
  { group: "Pythagorean Identities", items: ["sin²x + cos²x = 1", "1 + tan²x = sec²x", "1 + cot²x = csc²x"] },
  { group: "Quotient & Reciprocal", items: ["tan x = sin x / cos x", "cot x = cos x / sin x", "sec x = 1 / cos x,  csc x = 1 / sin x"] },
  { group: "Sum & Difference", items: ["sin(u ± v) = sin u cos v ± cos u sin v", "cos(u ± v) = cos u cos v ∓ sin u sin v", "tan(u ± v) = (tan u ± tan v) / (1 ∓ tan u tan v)"] },
  { group: "Double & Half Angle", items: ["sin(2x) = 2 sin x cos x", "cos(2x) = cos²x − sin²x = 1 − 2sin²x = 2cos²x − 1", "sin²(x/2) = (1 − cos x) / 2,  cos²(x/2) = (1 + cos x) / 2"] },
];

const HYP_COMMON_RULES = [
  { group: "Hyperbolic Pythagorean", items: ["cosh²x − sinh²x = 1", "1 − tanh²x = sech²x", "coth²x − 1 = csch²x"] },
  { group: "Sum & Difference", items: ["sinh(u ± v) = sinh u cosh v ± cosh u sinh v", "cosh(u ± v) = cosh u cosh v ± sinh u sinh v", "tanh(u ± v) = (tanh u ± tanh v) / (1 ± tanh u tanh v)"] },
  { group: "Osborne’s Rule", items: ["Replace sin → sinh, cos → cosh; flip sign of any product involving two sines/sinhs."] },
];

const SPECIFIC_RULES = {
  sin: [
    { group: "Parity, Period & Cofunction", items: ["sin(−x) = −sin x  (odd)", "sin(x + 2π) = sin x", "sin(π/2 − x) = cos x,  sin(π − x) = sin x"] },
    { group: "Product-to-Sum & Power", items: ["sin u cos v = ½[sin(u + v) + sin(u − v)]", "sin u sin v = ½[cos(u − v) − cos(u + v)]", "sin²x = (1 − cos 2x) / 2"] },
    { group: "Calculus", items: ["d/dx [sin x] = cos x", "∫ sin x dx = −cos x + C"] },
  ],
  cos: [
    { group: "Parity, Period & Cofunction", items: ["cos(−x) = cos x  (even)", "cos(x + 2π) = cos x", "cos(π/2 − x) = sin x,  cos(π − x) = −cos x"] },
    { group: "Product-to-Sum & Power", items: ["cos u cos v = ½[cos(u − v) + cos(u + v)]", "cos²x = (1 + cos 2x) / 2", "cos(3x) = 4cos³x − 3cos x"] },
    { group: "Calculus", items: ["d/dx [cos x] = −sin x", "∫ cos x dx = sin x + C"] },
  ],
  tan: [
    { group: "Parity, Period & Cofunction", items: ["tan(−x) = −tan x  (odd)", "tan(x + π) = tan x", "tan(π/2 − x) = cot x"] },
    { group: "Double & Half Angle", items: ["tan(2x) = 2 tan x / (1 − tan²x)", "tan(x/2) = (1 − cos x) / sin x = sin x / (1 + cos x)"] },
    { group: "Calculus", items: ["d/dx [tan x] = sec²x", "∫ tan x dx = −ln|cos x| + C = ln|sec x| + C"] },
  ],
  sec: [
    { group: "Parity, Period & Cofunction", items: ["sec(−x) = sec x  (even)", "sec(x + 2π) = sec x", "sec(π/2 − x) = csc x"] },
    { group: "Pythagorean & Identities", items: ["sec²x = 1 + tan²x", "sec x = 1 / cos x", "sec(2x) = sec²x / (2 − sec²x)"] },
    { group: "Calculus", items: ["d/dx [sec x] = sec x tan x", "∫ sec x dx = ln|sec x + tan x| + C"] },
  ],
  csc: [
    { group: "Parity, Period & Cofunction", items: ["csc(−x) = −csc x  (odd)", "csc(x + 2π) = csc x", "csc(π/2 − x) = sec x"] },
    { group: "Pythagorean & Identities", items: ["csc²x = 1 + cot²x", "csc x = 1 / sin x", "csc(2x) = ½ sec x csc x"] },
    { group: "Calculus", items: ["d/dx [csc x] = −csc x cot x", "∫ csc x dx = −ln|csc x + cot x| + C"] },
  ],
  cot: [
    { group: "Parity, Period & Cofunction", items: ["cot(−x) = −cot x  (odd)", "cot(x + π) = cot x", "cot(π/2 − x) = tan x"] },
    { group: "Double & Sum Angles", items: ["cot(2x) = (cot²x − 1) / (2 cot x)", "cot(u ± v) = (cot u cot v ∓ 1) / (cot v ± cot u)"] },
    { group: "Calculus", items: ["d/dx [cot x] = −csc²x", "∫ cot x dx = ln|sin x| + C"] },
  ],
  arcsin: [
    { group: "Composition & Domain", items: ["sin(arcsin x) = x  for x ∈ [−1, 1]", "arcsin(sin x) = x  for x ∈ [−π/2, π/2]", "cos(arcsin x) = √(1 − x²)"] },
    { group: "Symmetry & Complementary", items: ["arcsin(−x) = −arcsin x  (odd)", "arcsin x + arccos x = π/2", "arcsin(1/x) = arccsc x  (|x| ≥ 1)"] },
    { group: "Calculus", items: ["d/dx [arcsin x] = 1 / √(1 − x²)", "∫ arcsin x dx = x arcsin x + √(1 − x²) + C"] },
  ],
  arccos: [
    { group: "Composition & Domain", items: ["cos(arccos x) = x  for x ∈ [−1, 1]", "arccos(cos x) = x  for x ∈ [0, π]", "sin(arccos x) = √(1 − x²)"] },
    { group: "Symmetry & Complementary", items: ["arccos(−x) = π − arccos x", "arccos x + arcsin x = π/2", "arccos(1/x) = arcsec x  (|x| ≥ 1)"] },
    { group: "Calculus", items: ["d/dx [arccos x] = −1 / √(1 − x²)", "∫ arccos x dx = x arccos x − √(1 − x²) + C"] },
  ],
  arctan: [
    { group: "Composition & Domain", items: ["tan(arctan x) = x  for all x ∈ ℝ", "arctan(tan x) = x  for x ∈ (−π/2, π/2)", "sin(arctan x) = x / √(1 + x²),  cos(arctan x) = 1 / √(1 + x²)"] },
    { group: "Symmetry & Addition", items: ["arctan(−x) = −arctan x  (odd)", "arctan x + arccot x = π/2", "arctan x + arctan(1/x) = ±π/2  (sign of x)"] },
    { group: "Calculus", items: ["d/dx [arctan x] = 1 / (1 + x²)", "∫ arctan x dx = x arctan x − ½ ln(1 + x²) + C"] },
  ],
  arcsec: [
    { group: "Composition & Domain", items: ["sec(arcsec x) = x  for |x| ≥ 1", "arcsec x = arccos(1/x)", "tan(arcsec x) = √(x² − 1) for x ≥ 1"] },
    { group: "Symmetry & Complementary", items: ["arcsec(−x) = π − arcsec x", "arcsec x + arccsc x = π/2"] },
    { group: "Calculus", items: ["d/dx [arcsec x] = 1 / (|x|√(x² − 1))"] },
  ],
  arccsc: [
    { group: "Composition & Domain", items: ["csc(arccsc x) = x  for |x| ≥ 1", "arccsc x = arcsin(1/x)", "cot(arccsc x) = √(x² − 1) for x ≥ 1"] },
    { group: "Symmetry & Complementary", items: ["arccsc(−x) = −arccsc x  (odd)", "arccsc x + arcsec x = π/2"] },
    { group: "Calculus", items: ["d/dx [arccsc x] = −1 / (|x|√(x² − 1))"] },
  ],
  arccot: [
    { group: "Composition & Domain", items: ["cot(arccot x) = x  for all x ∈ ℝ", "arccot x = π/2 − arctan x", "arccot(−x) = π − arccot x"] },
    { group: "Complementary", items: ["arctan x + arccot x = π/2", "sin(arccot x) = 1 / √(1 + x²)"] },
    { group: "Calculus", items: ["d/dx [arccot x] = −1 / (1 + x²)"] },
  ],
  sinh: [
    { group: "Exponential & Parity", items: ["sinh x = (eˣ − e⁻ˣ) / 2", "sinh(−x) = −sinh x  (odd)", "cosh x + sinh x = eˣ"] },
    { group: "Double & Half Argument", items: ["sinh(2x) = 2 sinh x cosh x", "sinh²(x/2) = (cosh x − 1) / 2"] },
    { group: "Calculus", items: ["d/dx [sinh x] = cosh x", "∫ sinh x dx = cosh x + C"] },
  ],
  cosh: [
    { group: "Exponential & Parity", items: ["cosh x = (eˣ + e⁻ˣ) / 2", "cosh(−x) = cosh x  (even)", "cosh x − sinh x = e⁻ˣ"] },
    { group: "Double & Half Argument", items: ["cosh(2x) = cosh²x + sinh²x = 2cosh²x − 1 = 1 + 2sinh²x", "cosh²(x/2) = (cosh x + 1) / 2"] },
    { group: "Calculus", items: ["d/dx [cosh x] = sinh x", "∫ cosh x dx = sinh x + C"] },
  ],
  tanh: [
    { group: "Exponential & Parity", items: ["tanh x = sinh x / cosh x = (eˣ − e⁻ˣ) / (eˣ + e⁻ˣ)", "tanh(−x) = −tanh x  (odd)", "1 − tanh²x = sech²x"] },
    { group: "Double Argument", items: ["tanh(2x) = 2 tanh x / (1 + tanh²x)", "tanh(x/2) = (cosh x − 1) / sinh x = sinh x / (cosh x + 1)"] },
    { group: "Calculus", items: ["d/dx [tanh x] = sech²x", "∫ tanh x dx = ln(cosh x) + C"] },
  ],
  sech: [
    { group: "Exponential & Parity", items: ["sech x = 1 / cosh x = 2 / (eˣ + e⁻ˣ)", "sech(−x) = sech x  (even)", "sech²x = 1 − tanh²x"] },
    { group: "Calculus", items: ["d/dx [sech x] = −sech x tanh x", "∫ sech x dx = arctan(sinh x) + C = 2 arctan(eˣ) + C"] },
  ],
  csch: [
    { group: "Exponential & Parity", items: ["csch x = 1 / sinh x = 2 / (eˣ − e⁻ˣ)", "csch(−x) = −csch x  (odd)", "csch²x = coth²x − 1"] },
    { group: "Calculus", items: ["d/dx [csch x] = −csch x coth x", "∫ csch x dx = ln|tanh(x/2)| + C"] },
  ],
  coth: [
    { group: "Exponential & Parity", items: ["coth x = cosh x / sinh x = (eˣ + e⁻ˣ) / (eˣ − e⁻ˣ)", "coth(−x) = −coth x  (odd)", "coth²x − 1 = csch²x"] },
    { group: "Calculus", items: ["d/dx [coth x] = −csch²x", "∫ coth x dx = ln|sinh x| + C"] },
  ],
  arsinh: [
    { group: "Logarithmic & Parity", items: ["arsinh x = ln(x + √(x² + 1))  for x ∈ ℝ", "arsinh(−x) = −arsinh x  (odd)", "cosh(arsinh x) = √(x² + 1)"] },
    { group: "Calculus", items: ["d/dx [arsinh x] = 1 / √(x² + 1)", "∫ arsinh x dx = x arsinh x − √(x² + 1) + C"] },
  ],
  arcosh: [
    { group: "Logarithmic & Domain", items: ["arcosh x = ln(x + √(x² − 1))  for x ≥ 1", "sinh(arcosh x) = √(x² − 1)  (x ≥ 1)", "arcosh x = arsech(1/x)"] },
    { group: "Calculus", items: ["d/dx [arcosh x] = 1 / √(x² − 1)", "∫ arcosh x dx = x arcosh x − √(x² − 1) + C"] },
  ],
  artanh: [
    { group: "Logarithmic & Parity", items: ["artanh x = ½ ln((1 + x) / (1 − x))  for |x| < 1", "artanh(−x) = −artanh x  (odd)", "artanh x = arcoth(1/x)  (for 0 < |x| < 1)"] },
    { group: "Calculus", items: ["d/dx [artanh x] = 1 / (1 − x²)", "∫ artanh x dx = x artanh x + ½ ln(1 − x²) + C"] },
  ],
  arsech: [
    { group: "Logarithmic & Domain", items: ["arsech x = ln((1 + √(1 − x²)) / x) = arcosh(1/x)  for 0 < x ≤ 1", "tanh(arsech x) = √(1 − x²)"] },
    { group: "Calculus", items: ["d/dx [arsech x] = −1 / (x√(1 − x²))"] },
  ],
  arcsch: [
    { group: "Logarithmic & Parity", items: ["arcsch x = ln(1/x + √(1/x² + 1)) = arsinh(1/x)  for x ≠ 0", "arcsch(−x) = −arcsch x  (odd)"] },
    { group: "Calculus", items: ["d/dx [arcsch x] = −1 / (|x|√(1 + x²))"] },
  ],
  arcoth: [
    { group: "Logarithmic & Parity", items: ["arcoth x = ½ ln((x + 1) / (x − 1)) = artanh(1/x)  for |x| > 1", "arcoth(−x) = −arcoth x  (odd)"] },
    { group: "Calculus", items: ["d/dx [arcoth x] = 1 / (1 − x²)  for |x| > 1"] },
  ],
};

export function enrichFunctionRules(fn) {
  if (fn.rules?.length) return fn;

  const specific = SPECIFIC_RULES[fn.id] || [];

  if (fn.category === "trig") {
    return {
      ...fn,
      diagramType: "unit-circle",
      rules: [...specific, ...TRIG_COMMON_RULES],
    };
  }

  if (fn.category === "inv-trig") {
    return {
      ...fn,
      diagramType: "unit-circle",
      rules: [...specific, TRIG_COMMON_RULES[0]],
    };
  }

  if (fn.category === "hyperbolic") {
    return {
      ...fn,
      diagramType: "unit-hyperbola",
      rules: [...specific, ...HYP_COMMON_RULES],
    };
  }

  if (fn.category === "inv-hyperbolic") {
    return {
      ...fn,
      diagramType: "unit-hyperbola",
      rules: [...specific, HYP_COMMON_RULES[0]],
    };
  }

  return { ...fn, diagramType: null, rules: [] };
}
