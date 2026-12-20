import { useEffect, useRef, useState } from "react";
import { COLOR_PALETTES, fmtNum } from "../mathUtils";

function niceStep(range) {
  const rough = range / 8;
  const pow = Math.pow(10, Math.floor(Math.log10(rough || 1)));
  const frac = rough / pow;
  if (frac < 1.5) return pow;
  if (frac < 3.5) return 2 * pow;
  if (frac < 7.5) return 5 * pow;
  return 10 * pow;
}

export default function FunctionGraph2D({
  fnDef,
  inverseDef = null,
  params,
  palette = "redblue",
  theme = "dark",
  showGrid = true,
  showAsymptotes = true,
  showInverseMirror = false,
  resetSignal = 0,
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const viewRef = useRef({ ...fnDef.window });
  const dragRef = useRef(null);
  const hoverRef = useRef(null);
  const [hoverText, setHoverText] = useState("");
  const [drawTick, setDrawTick] = useState(0);

  // Reset viewing window when switching functions or clicking Reset View
  useEffect(() => {
    viewRef.current = { ...fnDef.window };
    hoverRef.current = null;
    queueMicrotask(() => {
      setHoverText("");
      setDrawTick((n) => n + 1);
    });
  }, [fnDef, resetSignal]);

  // Draw crisp high-DPI graph
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || !fnDef) return;

    const draw = () => {
      const width = container.clientWidth || 720;
      const height = container.clientHeight || 430;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isLight = theme === "light";
      const bg = isLight ? "#f8fafc" : "#070b18";
      const gridColor = isLight ? "rgba(15, 23, 42, 0.08)" : "rgba(148, 163, 184, 0.1)";
      const axisColor = isLight ? "rgba(15, 23, 42, 0.45)" : "rgba(226, 232, 240, 0.42)";
      const tickText = isLight ? "#64748b" : "#94a3b8";
      const asymColor = isLight ? "rgba(225, 29, 72, 0.55)" : "rgba(251, 113, 133, 0.58)";
      const mirrorColor = isLight ? "rgba(100, 116, 139, 0.45)" : "rgba(148, 163, 184, 0.35)";
      const invCurveColor = isLight ? "rgba(100, 116, 139, 0.5)" : "rgba(148, 163, 184, 0.45)";

      const pal = COLOR_PALETTES[palette] || COLOR_PALETTES.redblue;
      const stops = pal.stops;
      const strokePrimary = isLight ? stops[1] : stops[3] || stops[stops.length - 1];
      const strokeStart = stops[1] || stops[0];
      const strokeEnd = isLight ? stops[2] : stops[stops.length - 1];

      const { xMin, xMax, yMin, yMax } = viewRef.current;
      const xSpan = xMax - xMin;
      const ySpan = yMax - yMin;

      const toPxX = (x) => ((x - xMin) / xSpan) * width;
      const toPxY = (y) => ((yMax - y) / ySpan) * height;

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Grid
      const xStep = niceStep(xSpan);
      const yStep = niceStep(ySpan);

      if (showGrid) {
        ctx.strokeStyle = gridColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax; x += xStep) {
          const px = toPxX(x);
          ctx.moveTo(px, 0);
          ctx.lineTo(px, height);
        }
        for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax; y += yStep) {
          const py = toPxY(y);
          ctx.moveTo(0, py);
          ctx.lineTo(width, py);
        }
        ctx.stroke();
      }

      // Main Axes
      ctx.strokeStyle = axisColor;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      if (yMin <= 0 && yMax >= 0) {
        const y0 = toPxY(0);
        ctx.moveTo(0, y0);
        ctx.lineTo(width, y0);
      }
      if (xMin <= 0 && xMax >= 0) {
        const x0 = toPxX(0);
        ctx.moveTo(x0, 0);
        ctx.lineTo(x0, height);
      }
      ctx.stroke();

      // Axis Tick Labels
      ctx.font = "500 11px 'JetBrains Mono', ui-monospace, monospace";
      ctx.fillStyle = tickText;
      const axisY = yMin <= 0 && yMax >= 0 ? Math.min(height - 14, Math.max(14, toPxY(0) + 14)) : height - 8;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax; x += xStep) {
        if (Math.abs(x) < xStep * 1e-4) continue;
        ctx.fillText(Math.abs(x) >= 10 ? x.toFixed(0) : Number(x.toFixed(2)).toString(), toPxX(x), axisY - 10);
      }

      const axisX = xMin <= 0 && xMax >= 0 ? Math.min(width - 28, Math.max(24, toPxX(0) - 6)) : 32;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax; y += yStep) {
        if (Math.abs(y) < yStep * 1e-4) continue;
        ctx.fillText(Math.abs(y) >= 10 ? y.toFixed(0) : Number(y.toFixed(2)).toString(), axisX, toPxY(y));
      }

      // Vertical Asymptotes
      if (showAsymptotes && typeof fnDef.vAsymptotes === "function") {
        const xs = fnDef.vAsymptotes(params, { xMin, xMax });
        ctx.save();
        ctx.strokeStyle = asymColor;
        ctx.lineWidth = 1.25;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        for (const ax of xs) {
          const px = toPxX(ax);
          if (px >= -2 && px <= width + 2) {
            ctx.moveTo(px, 0);
            ctx.lineTo(px, height);
          }
        }
        ctx.stroke();
        ctx.restore();
      }

      // Helper to plot any function cleanly breaking at discontinuities
      const plotCurve = (evaluator, strokeStyle, lineWidth, dashed = false, glow = false) => {
        const samples = Math.max(900, Math.round(width * 2));
        ctx.save();
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = lineWidth;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        if (dashed) ctx.setLineDash([6, 5]);
        if (glow) {
          ctx.shadowColor = strokePrimary;
          ctx.shadowBlur = isLight ? 4 : 12;
        }

        ctx.beginPath();
        let penDown = false;
        let prevY = null;
        let prevPy = null;

        for (let i = 0; i <= samples; i++) {
          const x = xMin + (i / samples) * xSpan;
          const y = evaluator(x);
          if (!Number.isFinite(y) || Math.abs(y) > Math.max(1e5, ySpan * 40)) {
            penDown = false;
            prevY = null;
            prevPy = null;
            continue;
          }

          const px = toPxX(x);
          const py = toPxY(y);

          // Break across steep vertical asymptote jumps
          const jumpedAcross =
            prevPy !== null &&
            Math.abs(py - prevPy) > height * 0.85 &&
            prevY !== null &&
            Math.sign(y) !== Math.sign(prevY);

          if (!penDown || jumpedAcross) {
            ctx.moveTo(px, py);
            penDown = true;
          } else {
            ctx.lineTo(px, py);
          }
          prevY = y;
          prevPy = py;
        }
        ctx.stroke();
        ctx.restore();
      };

      // Optional y = x mirror line & ghost inverse curve
      if (showInverseMirror) {
        plotCurve((x) => x, mirrorColor, 1.25, true, false);
        if (inverseDef) {
          plotCurve(
            (x) => inverseDef.eval(x, params.a, params.b, params.c),
            invCurveColor,
            1.75,
            true,
            false
          );
        }
      }

      // Main Function Curve with Palette Gradient
      const curveGrad = ctx.createLinearGradient(0, height, width, 0);
      curveGrad.addColorStop(0, strokeStart);
      curveGrad.addColorStop(0.55, strokePrimary);
      curveGrad.addColorStop(1, strokeEnd);
      plotCurve(
        (x) => fnDef.eval(x, params.a, params.b, params.c),
        curveGrad,
        2.8,
        false,
        true
      );
      if (typeof fnDef.evalLower === "function") {
        plotCurve(
          (x) => fnDef.evalLower(x, params.a, params.b, params.c),
          curveGrad,
          2.8,
          false,
          true
        );
      }

      // Hover Crosshair Probe
      if (hoverRef.current) {
        const { x, y } = hoverRef.current;
        const px = toPxX(x);
        ctx.save();
        ctx.strokeStyle = isLight ? "rgba(15, 23, 42, 0.22)" : "rgba(226, 232, 240, 0.22)";
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, height);
        ctx.stroke();

        if (Number.isFinite(y) && y >= yMin - ySpan * 0.1 && y <= yMax + ySpan * 0.1) {
          const py = toPxY(y);
          ctx.beginPath();
          ctx.moveTo(0, py);
          ctx.lineTo(width, py);
          ctx.stroke();

          ctx.setLineDash([]);
          ctx.fillStyle = strokePrimary;
          ctx.beginPath();
          ctx.arc(px, py, 5.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = isLight ? "#fff" : "#070b18";
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        ctx.restore();
      }
    };

    draw();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(draw) : null;
    ro?.observe(container);
    return () => ro?.disconnect();
  }, [fnDef, inverseDef, params, palette, theme, showGrid, showAsymptotes, showInverseMirror, drawTick]);

  const handlePointerDown = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    dragRef.current = {
      startX: e.clientX - rect.left,
      startY: e.clientY - rect.top,
      startView: { ...viewRef.current },
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    if (dragRef.current) {
      const { startX, startY, startView } = dragRef.current;
      const dx = ((px - startX) / rect.width) * (startView.xMax - startView.xMin);
      const dy = ((py - startY) / rect.height) * (startView.yMax - startView.yMin);
      viewRef.current = {
        xMin: startView.xMin - dx,
        xMax: startView.xMax - dx,
        yMin: startView.yMin + dy,
        yMax: startView.yMax + dy,
      };
      setDrawTick((n) => n + 1);
      return;
    }

    const v = viewRef.current;
    const x = v.xMin + (px / rect.width) * (v.xMax - v.xMin);
    const y = fnDef.eval(x, params.a, params.b, params.c);
    hoverRef.current = { x, y };
    setHoverText(
      Number.isFinite(y)
        ? `x = ${fmtNum(x)}  ·  f(x) = ${fmtNum(y)}`
        : `x = ${fmtNum(x)}  ·  undefined`
    );
    setDrawTick((n) => n + 1);
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const handlePointerLeave = () => {
    dragRef.current = null;
    hoverRef.current = null;
    setHoverText("");
    setDrawTick((n) => n + 1);
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const rect = canvasRef.current.getBoundingClientRect();
    const fx = (e.clientX - rect.left) / rect.width;
    const fy = (e.clientY - rect.top) / rect.height;
    const zoom = e.deltaY < 0 ? 0.86 : 1.16;

    const v = viewRef.current;
    const xAnchor = v.xMin + fx * (v.xMax - v.xMin);
    const yAnchor = v.yMax - fy * (v.yMax - v.yMin);
    const newXSpan = Math.min(200, Math.max(0.5, (v.xMax - v.xMin) * zoom));
    const newYSpan = Math.min(200, Math.max(0.5, (v.yMax - v.yMin) * zoom));

    viewRef.current = {
      xMin: xAnchor - fx * newXSpan,
      xMax: xAnchor + (1 - fx) * newXSpan,
      yMin: yAnchor - (1 - fy) * newYSpan,
      yMax: yAnchor + fy * newYSpan,
    };
    setDrawTick((n) => n + 1);
  };

  return (
    <div ref={containerRef} className="viewport-shell">
      <canvas
        ref={canvasRef}
        className="viewport-canvas graph-canvas"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        onWheel={handleWheel}
      />
      <div className="viewport-stats">
        {hoverText || `${fnDef.shortName}  ·  Hover to inspect coordinates`}
      </div>
      <div className="viewport-hint">Drag to pan · Scroll to zoom</div>
    </div>
  );
}
