import { useMemo, useState } from "react";
import { fmtNum } from "../mathUtils";

const DEFAULT_2_A = [
  [2, 1],
  [1, 3],
];
const DEFAULT_2_B = [
  [1, -2],
  [4, 0],
];
const DEFAULT_3_A = [
  [2, 1, 0],
  [1, 3, -1],
  [0, 2, 1],
];
const DEFAULT_3_B = [
  [1, 0, 2],
  [-1, 3, 1],
  [2, 1, 0],
];

function det2(m) {
  return m[0][0] * m[1][1] - m[0][1] * m[1][0];
}

function det3(m) {
  const [[a, b, c], [d, e, f], [g, h, i]] = m;
  return a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
}

function traceMatrix(m) {
  return m.reduce((sum, row, idx) => sum + row[idx], 0);
}

function transposeMatrix(m) {
  return m[0].map((_, col) => m.map((row) => row[col]));
}

function addMatrices(a, b, sign = 1) {
  return a.map((row, r) => row.map((v, c) => v + sign * b[r][c]));
}

function multiplyMatrices(a, b) {
  const n = a.length;
  return Array.from({ length: n }, (_, r) =>
    Array.from({ length: n }, (_, c) => {
      let s = 0;
      for (let k = 0; k < n; k++) s += a[r][k] * b[k][c];
      return s;
    })
  );
}

function inverseMatrix(m) {
  const n = m.length;
  if (n === 2) {
    const d = det2(m);
    if (Math.abs(d) < 1e-9) return null;
    return [
      [m[1][1] / d, -m[0][1] / d],
      [-m[1][0] / d, m[0][0] / d],
    ];
  }
  const d = det3(m);
  if (Math.abs(d) < 1e-9) return null;
  const cofactors = Array.from({ length: 3 }, (_, r) =>
    Array.from({ length: 3 }, (_, c) => {
      const minor = m
        .filter((_, mr) => mr !== r)
        .map((row) => row.filter((_, mc) => mc !== c));
      const sign = (r + c) % 2 === 0 ? 1 : -1;
      return sign * det2(minor);
    })
  );
  const adj = transposeMatrix(cofactors);
  return adj.map((row) => row.map((v) => v / d));
}

function MatrixBox({ title, matrix, editable = false, onChangeCell }) {
  const n = matrix.length;
  return (
    <div className="calc-matrix-box">
      <div className="prop-label">{title}</div>
      <div
        className="calc-grid"
        style={{ gridTemplateColumns: `repeat(${n}, minmax(54px, 1fr))` }}
      >
        {matrix.map((row, r) =>
          row.map((val, c) =>
            editable ? (
              <input
                key={`${r}-${c}`}
                type="number"
                step="0.5"
                className="input calc-cell-input"
                value={val}
                onChange={(e) => {
                  const num = Number(e.target.value);
                  onChangeCell(r, c, Number.isFinite(num) ? num : 0);
                }}
                aria-label={`${title} row ${r + 1} col ${c + 1}`}
              />
            ) : (
              <div key={`${r}-${c}`} className="matrix-cell">
                {fmtNum(val)}
              </div>
            )
          )
        )}
      </div>
    </div>
  );
}

export default function MatrixCalculator() {
  const [size, setSize] = useState(2);
  const [matA, setMatA] = useState(DEFAULT_2_A);
  const [matB, setMatB] = useState(DEFAULT_2_B);
  const [op, setOp] = useState("det_inv");

  const switchSize = (nextSize) => {
    setSize(nextSize);
    if (nextSize === 2) {
      setMatA(DEFAULT_2_A.map((r) => [...r]));
      setMatB(DEFAULT_2_B.map((r) => [...r]));
    } else {
      setMatA(DEFAULT_3_A.map((r) => [...r]));
      setMatB(DEFAULT_3_B.map((r) => [...r]));
    }
  };

  const updateCell = (setter) => (r, c, val) => {
    setter((prev) =>
      prev.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? val : v)) : row))
    );
  };

  const detA = useMemo(() => (size === 2 ? det2(matA) : det3(matA)), [size, matA]);
  const detB = useMemo(() => (size === 2 ? det2(matB) : det3(matB)), [size, matB]);
  const traceA = useMemo(() => traceMatrix(matA), [matA]);
  const transA = useMemo(() => transposeMatrix(matA), [matA]);
  const invA = useMemo(() => inverseMatrix(matA), [matA]);
  const sumAB = useMemo(() => addMatrices(matA, matB, 1), [matA, matB]);
  const diffAB = useMemo(() => addMatrices(matA, matB, -1), [matA, matB]);
  const prodAB = useMemo(() => multiplyMatrices(matA, matB), [matA, matB]);

  const detBreakdown = useMemo(() => {
    if (size === 2) {
      const [[a, b], [c, d]] = matA;
      return `det(A) = (${a})·(${d}) − (${b})·(${c}) = ${fmtNum(a * d)} − ${fmtNum(b * c)} = ${fmtNum(detA)}`;
    }
    const [[a, b, c], [d, e, f], [g, h, i]] = matA;
    const m1 = e * i - f * h;
    const m2 = d * i - f * g;
    const m3 = d * h - e * g;
    return `det(A) = (${a})·(${fmtNum(m1)}) − (${b})·(${fmtNum(m2)}) + (${c})·(${fmtNum(m3)}) = ${fmtNum(detA)}`;
  }, [size, matA, detA]);

  return (
    <div className="def-card calculus-highlight">
      <div className="panel-toolbar" style={{ marginBottom: 14 }}>
        <div>
          <span className="prop-label">Interactive Matrix &amp; Determinant Calculator</span>
          <h3 className="form-title" style={{ marginTop: 4 }}>
            {size}×{size} Live Matrix Workbench
          </h3>
        </div>

        <div className="btn-row">
          <button
            type="button"
            className={`btn btn-sm ${size === 2 ? "btn-primary" : "btn-ghost"}`}
            onClick={() => switchSize(2)}
          >
            2×2
          </button>
          <button
            type="button"
            className={`btn btn-sm ${size === 3 ? "btn-primary" : "btn-ghost"}`}
            onClick={() => switchSize(3)}
          >
            3×3
          </button>
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={() => switchSize(size)}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="calc-inputs-row">
        <MatrixBox title="Matrix A" matrix={matA} editable onChangeCell={updateCell(setMatA)} />
        <MatrixBox title="Matrix B" matrix={matB} editable onChangeCell={updateCell(setMatB)} />
      </div>

      <div className="btn-row" style={{ marginTop: 14, marginBottom: 14 }}>
        {[
          { id: "det_inv", label: "det(A), Aᵀ & A⁻¹" },
          { id: "add", label: "A + B" },
          { id: "sub", label: "A − B" },
          { id: "mul", label: "A × B" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            className={`btn btn-sm ${op === item.id ? "btn-active" : "btn-ghost"}`}
            onClick={() => setOp(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Determinant Breakdown */}
      <div className="welcome-eq-box" style={{ marginBottom: 14 }}>
        <code>{detBreakdown}</code>
      </div>

      <div className="props-grid" style={{ marginBottom: 14 }}>
        <div className="prop-card">
          <span className="prop-label">det(A)</span>
          <span className="prop-value">{fmtNum(detA)}</span>
        </div>
        <div className="prop-card">
          <span className="prop-label">det(B)</span>
          <span className="prop-value">{fmtNum(detB)}</span>
        </div>
        <div className="prop-card">
          <span className="prop-label">det(A · B)</span>
          <span className="prop-value">{fmtNum(detA * detB)}</span>
        </div>
        <div className="prop-card">
          <span className="prop-label">Trace tr(A)</span>
          <span className="prop-value">{fmtNum(traceA)}</span>
        </div>
      </div>

      {op === "det_inv" && (
        <div className="calc-inputs-row">
          <MatrixBox title="Transpose Aᵀ" matrix={transA} />
          {invA ? (
            <MatrixBox title="Inverse A⁻¹" matrix={invA} />
          ) : (
            <div className="calc-matrix-box">
              <div className="prop-label">Inverse A⁻¹</div>
              <p className="error-text small-text" style={{ marginTop: 8 }}>
                Singular matrix (det(A) = 0) — A⁻¹ does not exist.
              </p>
            </div>
          )}
        </div>
      )}

      {op === "add" && <MatrixBox title="Result: A + B" matrix={sumAB} />}
      {op === "sub" && <MatrixBox title="Result: A − B" matrix={diffAB} />}
      {op === "mul" && <MatrixBox title="Result: A × B" matrix={prodAB} />}
    </div>
  );
}
