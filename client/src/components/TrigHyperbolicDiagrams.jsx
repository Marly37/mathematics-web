import { useMemo, useState } from "react";

function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
}

export function UnitCircleDiagram({ activeFn = "sin" }) {
    const [deg, setDeg] = useState(35);
    const rad = (deg * Math.PI) / 180;

    const cosV = Math.cos(rad);
    const sinV = Math.sin(rad);
    const tanV = Math.abs(cosV) > 1e-3 ? sinV / cosV : null;
    const cotV = Math.abs(sinV) > 1e-3 ? cosV / sinV : null;
    const secV = Math.abs(cosV) > 1e-3 ? 1 / cosV : null;
    const cscV = Math.abs(sinV) > 1e-3 ? 1 / sinV : null;

    const R = 110;
    const cx = 175;
    const cy = 155;
    const px = cx + R * cosV;
    const py = cy - R * sinV;

    const showTan = activeFn === "tan" || activeFn === "arctan" || activeFn === "sec" || activeFn === "arcsec";
    const showCot = activeFn === "cot" || activeFn === "arccot" || activeFn === "csc" || activeFn === "arccsc";

    const tanClamped = tanV === null ? null : clamp(tanV, -2.2, 2.2);
    const cotClamped = cotV === null ? null : clamp(cotV, -2.2, 2.2);

    return (
        <div className="diagram-card">
            <div className="diagram-header">
                <strong>Unit Circle (x² + y² = 1)</strong>
                <label className="diagram-slider">
                    <span>θ = {deg}°</span>
                    <input
                        type="range"
                        min={-180}
                        max={180}
                        step={5}
                        value={deg}
                        onChange={(e) => setDeg(Number(e.target.value))}
                    />
                </label>
            </div>

            <svg viewBox="0 0 350 310" className="diagram-svg" role="img" aria-label="Interactive Unit Circle">
                <line x1={20} y1={cy} x2={330} y2={cy} stroke="currentColor" strokeOpacity="0.25" />
                <line x1={cx} y1={15} x2={cx} y2={295} stroke="currentColor" strokeOpacity="0.25" />
                <circle cx={cx} cy={cy} r={R} fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.75" />

                {/* cos(theta) segment */}
                <line x1={cx} y1={cy} x2={px} y2={cy} stroke="#38bdf8" strokeWidth="3.5" />
                {/* sin(theta) segment */}
                <line x1={px} y1={cy} x2={px} y2={py} stroke="#f472b6" strokeWidth="3.5" />

                {/* tan(theta) tangent line at x = 1 */}
                {showTan && tanClamped !== null && (
                    <>
                        <line x1={cx + R} y1={20} x2={cx + R} y2={290} stroke="currentColor" strokeOpacity="0.2" strokeDasharray="4 4" />
                        <line
                            x1={cx + R}
                            y1={cy}
                            x2={cx + R}
                            y2={cy - R * tanClamped}
                            stroke="#fbbf24"
                            strokeWidth="3"
                        />
                        <line x1={cx} y1={cy} x2={cx + R} y2={cy - R * tanClamped} stroke="#fbbf24" strokeOpacity="0.45" strokeDasharray="3 3" />
                    </>
                )}

                {/* cot(theta) tangent line at y = 1 */}
                {showCot && cotClamped !== null && (
                    <>
                        <line x1={30} y1={cy - R} x2={320} y2={cy - R} stroke="currentColor" strokeOpacity="0.2" strokeDasharray="4 4" />
                        <line
                            x1={cx}
                            y1={cy - R}
                            x2={cx + R * cotClamped}
                            y2={cy - R}
                            stroke="#34d399"
                            strokeWidth="3"
                        />
                    </>
                )}

                {/* Radius */}
                <line x1={cx} y1={cy} x2={px} y2={py} stroke="#a78bfa" strokeWidth="2.5" />
                <circle cx={px} cy={py} r={5} fill="#f8fafc" stroke="#0f172a" strokeWidth="1.5" />
            </svg>

            <div className="diagram-readouts">
                <span>cos θ = {cosV.toFixed(3)}</span>
                <span>sin θ = {sinV.toFixed(3)}</span>
                <span>tan θ = {tanV === null ? "undef" : tanV.toFixed(3)}</span>
                <span>sec θ = {secV === null ? "undef" : secV.toFixed(3)}</span>
                <span>csc θ = {cscV === null ? "undef" : cscV.toFixed(3)}</span>
                <span>cot θ = {cotV === null ? "undef" : cotV.toFixed(3)}</span>
            </div>
        </div>
    );
}

export function UnitHyperbolaDiagram() {
    const [t, setT] = useState(0.85);
    const coshV = Math.cosh(t);
    const sinhV = Math.sinh(t);
    const tanhV = Math.tanh(t);

    const scale = 42;
    const cx = 175;
    const cy = 155;

    const { rightBranch, leftBranch } = useMemo(() => {
        const right = [];
        const left = [];
        for (let u = -1.6; u <= 1.6; u += 0.08) {
            const ch = Math.cosh(u);
            const sh = Math.sinh(u);
            const rx = cx + ch * scale;
            const ry = cy - sh * scale;
            const lx = cx - ch * scale;
            if (rx >= 15 && rx <= 335 && ry >= 15 && ry <= 295) {
                right.push(`${right.length ? "L" : "M"} ${rx.toFixed(1)} ${ry.toFixed(1)}`);
            }
            if (lx >= 15 && lx <= 335 && ry >= 15 && ry <= 295) {
                left.push(`${left.length ? "L" : "M"} ${lx.toFixed(1)} ${ry.toFixed(1)}`);
            }
        }
        return { rightBranch: right.join(" "), leftBranch: left.join(" ") };
    }, []);

    const px = cx + coshV * scale;
    const py = cy - sinhV * scale;

    return (
        <div className="diagram-card">
            <div className="diagram-header">
                <strong>Unit Hyperbola (x² − y² = 1)</strong>
                <label className="diagram-slider">
                    <span>t = {t.toFixed(2)}</span>
                    <input
                        type="range"
                        min={-1.5}
                        max={1.5}
                        step={0.05}
                        value={t}
                        onChange={(e) => setT(Number(e.target.value))}
                    />
                </label>
            </div>

            <svg viewBox="0 0 350 310" className="diagram-svg" role="img" aria-label="Interactive Unit Hyperbola">
                <line x1={20} y1={cy} x2={330} y2={cy} stroke="currentColor" strokeOpacity="0.25" />
                <line x1={cx} y1={15} x2={cx} y2={295} stroke="currentColor" strokeOpacity="0.25" />
                {/* Asymptotes y = ±x */}
                <line x1={35} y1={295} x2={315} y2={15} stroke="currentColor" strokeOpacity="0.2" strokeDasharray="5 5" />
                <line x1={35} y1={15} x2={315} y2={295} stroke="currentColor" strokeOpacity="0.2" strokeDasharray="5 5" />

                <path d={rightBranch} fill="none" stroke="#38bdf8" strokeWidth="2.5" />
                <path d={leftBranch} fill="none" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="2" />

                {/* cosh(t) and sinh(t) legs */}
                <line x1={cx} y1={cy} x2={px} y2={cy} stroke="#34d399" strokeWidth="3" />
                <line x1={px} y1={cy} x2={px} y2={py} stroke="#f472b6" strokeWidth="3" />
                <line x1={cx} y1={cy} x2={px} y2={py} stroke="#fbbf24" strokeWidth="2" />
                <circle cx={px} cy={py} r={5} fill="#f8fafc" stroke="#0f172a" strokeWidth="1.5" />
            </svg>

            <div className="diagram-readouts">
                <span>cosh t = {coshV.toFixed(3)}</span>
                <span>sinh t = {sinhV.toFixed(3)}</span>
                <span>tanh t = {tanhV.toFixed(3)}</span>
                <span>cosh²t − sinh²t = {(coshV * coshV - sinhV * sinhV).toFixed(3)}</span>
            </div>
        </div>
    );
}