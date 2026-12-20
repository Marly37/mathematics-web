export function compileSurfaceFn(expr) {
  if (typeof expr !== "string" || !expr.trim()) return null;
  try {
    const fn = new Function("x", "y", "a", "b", "c", `"use strict"; return (${expr});`);
    const sample = fn(0.5, 0.5, 1, 1, 0);
    if (typeof sample !== "number") return null;
    return fn;
  } catch {
    return null;
  }
}

export function buildTransformMatrix(kind, a, b, c) {
  if (kind === "shear") {
    const cosC = Math.cos(c);
    const sinC = Math.sin(c);
    // Shear matrix [[1, a, b], [0, 1, 0], [0, 0, 1]] left-multiplied by Y-axis rotation R_y(c)
    return [
      [cosC, cosC * a, cosC * b + sinC],
      [0, 1, 0],
      [-sinC, -sinC * a, -sinC * b + cosC],
    ];
  }
  // Default: diagonal scale & stretch
  return [
    [a, 0, 0],
    [0, b, 0],
    [0, 0, 1 + 0.5 * c],
  ];
}

export function determinant3x3(m) {
  const [[a, b, c], [d, e, f], [g, h, i]] = m;
  return a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
}

export function applyMatrix3x3(m, x, y, z) {
  return [
    m[0][0] * x + m[0][1] * y + m[0][2] * z,
    m[1][0] * x + m[1][1] * y + m[1][2] * z,
    m[2][0] * x + m[2][1] * y + m[2][2] * z,
  ];
}

export const COLOR_PALETTES = {
  redblue: {
    label: "Red & Blue",
    stops: ["#7f1d1d", "#ef4444", "#7c3aed", "#2563eb", "#93c5fd"],
    swatch: "linear-gradient(90deg, #7f1d1d, #ef4444, #7c3aed, #2563eb, #93c5fd)",
  },
  nebula: {
    label: "Nebula",
    stops: ["#0c1445", "#4338ca", "#7c3aed", "#06b6d4", "#a5f3fc"],
    swatch: "linear-gradient(90deg, #0c1445, #4338ca, #7c3aed, #06b6d4, #a5f3fc)",
  },
  solaris: {
    label: "Solaris",
    stops: ["#200b3b", "#7e22ce", "#e11d48", "#f97316", "#fef08a"],
    swatch: "linear-gradient(90deg, #200b3b, #7e22ce, #e11d48, #f97316, #fef08a)",
  },
  emerald: {
    label: "Teal Jade",
    stops: ["#042f2e", "#0f766e", "#14b8a6", "#38bdf8", "#e0f2fe"],
    swatch: "linear-gradient(90deg, #042f2e, #0f766e, #14b8a6, #38bdf8, #e0f2fe)",
  },
};

export function fmtNum(val, digits = 2) {
  if (!Number.isFinite(val)) return "0.00";
  const rounded = Math.abs(val) < 0.005 ? 0 : val;
  return rounded.toFixed(digits);
}
