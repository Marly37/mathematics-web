import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  COLOR_PALETTES,
  applyMatrix3x3,
  buildTransformMatrix,
  compileSurfaceFn,
  determinant3x3,
  fmtNum,
} from "../mathUtils";

function createAxisLabel(text, color) {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  ctx.font = "bold 36px system-ui, sans-serif";
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 32, 32);

  const texture = new THREE.CanvasTexture(canvas);
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(0.75, 0.75, 1);
  return sprite;
}

function buildCubeLinePositions(matrix) {
  const corners = [
    [0, 0, 0],
    [1, 0, 0],
    [1, 1, 0],
    [0, 1, 0],
    [0, 0, 1],
    [1, 0, 1],
    [1, 1, 1],
    [0, 1, 1],
  ].map(([x, y, z]) =>
    matrix ? applyMatrix3x3(matrix, x * 2, y * 2, z * 2) : [x * 2, y * 2, z * 2]
  );

  const edges = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];

  const out = [];
  for (const [i, j] of edges) {
    out.push(...corners[i], ...corners[j]);
  }
  return new Float32Array(out);
}

function buildTransformedGridPositions(matrix) {
  const pts = [];
  const range = 3;
  for (let i = -range; i <= range; i++) {
    const a1 = applyMatrix3x3(matrix, i, 0, -range);
    const a2 = applyMatrix3x3(matrix, i, 0, range);
    pts.push(...a1, ...a2);

    const b1 = applyMatrix3x3(matrix, -range, 0, i);
    const b2 = applyMatrix3x3(matrix, range, 0, i);
    pts.push(...b1, ...b2);
  }
  return new Float32Array(pts);
}

export default function MathViewport({
  mode = "surface",
  expr = "",
  params,
  palette = "redblue",
  theme = "dark",
  showWireframe = false,
  showAxes = true,
  resetSignal = 0,
}) {
  const mountRef = useRef(null);
  const refs = useRef({});
  const statsRef = useRef(null);
  const errorRef = useRef(null);
  const [webglError, setWebglError] = useState("");

  const surfaceFn = useMemo(
    () => (mode === "surface" ? compileSurfaceFn(expr) : null),
    [mode, expr]
  );

  // Initialize Three.js scene once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 440;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch (err) {
      queueMicrotask(() => {
        setWebglError(err?.message || "WebGL could not be initialized.");
      });
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#070b18");

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(7, 5.6, 7);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;

    scene.add(new THREE.AmbientLight(0xffffff, 0.52));
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x1e1b4b, 0.55);
    scene.add(hemiLight);
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.25);
    dirLight.position.set(8, 12, 7);
    scene.add(dirLight);
    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.55);
    rimLight.position.set(-8, -3, -7);
    scene.add(rimLight);
    const warmFill = new THREE.DirectionalLight(0xfda4af, 0.28);
    warmFill.position.set(-6, 5, 8);
    scene.add(warmFill);

    const gridHelper = new THREE.GridHelper(10, 10, 0x334155, 0x1e293b);
    gridHelper.position.y = -2.5;
    scene.add(gridHelper);

    // Axes group with labels
    const axesGroup = new THREE.Group();
    const axes = new THREE.AxesHelper(4.8);
    axesGroup.add(axes);
    const xLabel = createAxisLabel("X", "#fb7185");
    xLabel.position.set(5.2, 0, 0);
    const yLabel = createAxisLabel("Y/Z", "#a78bfa");
    yLabel.position.set(0, 5.2, 0);
    const zLabel = createAxisLabel("Y", "#38bdf8");
    zLabel.position.set(0, 0, 5.2);
    axesGroup.add(xLabel, yLabel, zLabel);
    scene.add(axesGroup);

    // Surface group
    const surfaceGroup = new THREE.Group();
    const segments = 90;
    const size = 8;
    const surfaceGeometry = new THREE.PlaneGeometry(size, size, segments, segments);
    surfaceGeometry.rotateX(-Math.PI / 2);
    const vertexCount = surfaceGeometry.attributes.position.count;
    surfaceGeometry.setAttribute(
      "color",
      new THREE.BufferAttribute(new Float32Array(vertexCount * 3), 3)
    );
    const surfaceMaterial = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      side: THREE.DoubleSide,
      roughness: 0.24,
      metalness: 0.16,
      clearcoat: 0.38,
      clearcoatRoughness: 0.28,
    });
    const surfaceMesh = new THREE.Mesh(surfaceGeometry, surfaceMaterial);
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0xe2e8f0,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const wireMesh = new THREE.Mesh(surfaceGeometry, wireMaterial);
    surfaceGroup.add(surfaceMesh, wireMesh);
    scene.add(surfaceGroup);

    // Vector / Linear Transformation group
    const vectorGroup = new THREE.Group();
    const ghostCubeGeo = new THREE.BufferGeometry();
    ghostCubeGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(buildCubeLinePositions(null), 3)
    );
    const ghostCube = new THREE.LineSegments(
      ghostCubeGeo,
      new THREE.LineBasicMaterial({ color: 0x475569, transparent: true, opacity: 0.65 })
    );
    vectorGroup.add(ghostCube);

    const transCubeGeo = new THREE.BufferGeometry();
    transCubeGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(buildCubeLinePositions([[1, 0, 0], [0, 1, 0], [0, 0, 1]]), 3)
    );
    const transCube = new THREE.LineSegments(
      transCubeGeo,
      new THREE.LineBasicMaterial({ color: 0x38bdf8 })
    );
    vectorGroup.add(transCube);

    const transGridGeo = new THREE.BufferGeometry();
    transGridGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(
        buildTransformedGridPositions([[1, 0, 0], [0, 1, 0], [0, 0, 1]]),
        3
      )
    );
    const transGrid = new THREE.LineSegments(
      transGridGeo,
      new THREE.LineBasicMaterial({ color: 0x818cf8, transparent: true, opacity: 0.5 })
    );
    vectorGroup.add(transGrid);

    const origin = new THREE.Vector3(0, 0, 0);
    const arrowI = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), origin, 2, 0xfb7185, 0.35, 0.2);
    const arrowJ = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), origin, 2, 0xa78bfa, 0.35, 0.2);
    const arrowK = new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), origin, 2, 0x38bdf8, 0.35, 0.2);
    const arrowSum = new THREE.ArrowHelper(
      new THREE.Vector3(1, 1, 1).normalize(),
      origin,
      Math.sqrt(3) * 2,
      0xf1f5f9,
      0.38,
      0.22
    );
    vectorGroup.add(arrowI, arrowJ, arrowK, arrowSum);
    scene.add(vectorGroup);

    refs.current = {
      scene,
      camera,
      controls,
      renderer,
      gridHelper,
      axesGroup,
      surfaceGroup,
      surfaceGeometry,
      wireMesh,
      wireMaterial,
      vectorGroup,
      transCubeGeo,
      transGridGeo,
      arrowI,
      arrowJ,
      arrowK,
      arrowSum,
    };

    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || width;
      const h = container.clientHeight || height;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(container);
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", handleResize);
      controls.dispose();
      surfaceGeometry.dispose();
      surfaceMaterial.dispose();
      wireMaterial.dispose();
      ghostCubeGeo.dispose();
      transCubeGeo.dispose();
      transGridGeo.dispose();
      [xLabel, yLabel, zLabel].forEach((s) => {
        s.material.map?.dispose();
        s.material.dispose();
      });
      renderer.dispose();
      refs.current = {};
    };
  }, []);

  // Reset camera when requested
  useEffect(() => {
    if (!resetSignal || !refs.current.camera || !refs.current.controls) return;
    refs.current.camera.position.set(7, 5.6, 7);
    refs.current.controls.target.set(0, 0, 0);
    refs.current.controls.update();
  }, [resetSignal]);

  // Sync 3D scene colors with light / dark color mode
  useEffect(() => {
    const r = refs.current;
    if (!r.scene) return;
    const isLight = theme === "light";
    r.scene.background = new THREE.Color(isLight ? "#f8fafc" : "#070b18");
    r.wireMaterial.color.set(isLight ? 0x0f172a : 0xe2e8f0);
    r.wireMaterial.opacity = isLight ? 0.12 : 0.12;
    r.arrowSum.setColor(isLight ? 0x0f172a : 0xf1f5f9);

    const prevGrid = r.gridHelper;
    const wasVisible = prevGrid.visible;
    r.scene.remove(prevGrid);
    prevGrid.geometry.dispose();
    prevGrid.material.dispose();

    const nextGrid = new THREE.GridHelper(
      10,
      10,
      isLight ? 0x94a3b8 : 0x334155,
      isLight ? 0xe2e8f0 : 0x1e293b
    );
    nextGrid.position.y = -2.5;
    nextGrid.visible = wasVisible;
    r.scene.add(nextGrid);
    r.gridHelper = nextGrid;
  }, [theme]);

  // Toggle visibility flags
  useEffect(() => {
    const r = refs.current;
    if (!r.surfaceGroup) return;
    r.surfaceGroup.visible = mode === "surface";
    r.vectorGroup.visible = mode === "vector";
    r.gridHelper.visible = mode === "surface";
    r.axesGroup.visible = showAxes;
    r.wireMesh.visible = showWireframe;
  }, [mode, showAxes, showWireframe]);

  const a = Number.isFinite(params?.a) ? params.a : 1.5;
  const b = Number.isFinite(params?.b) ? params.b : 1.2;
  const c = Number.isFinite(params?.c) ? params.c : 0;

  // Update geometry / arrows in-place
  useEffect(() => {
    const r = refs.current;
    if (!r.surfaceGeometry) return;

    let errMsg = "";
    let statsText = "";

    if (mode === "surface") {
      const geometry = r.surfaceGeometry;
      const pos = geometry.attributes.position;
      const colors = geometry.attributes.color;
      const color = new THREE.Color();
      const stopHexes = (COLOR_PALETTES[palette] || COLOR_PALETTES.redblue).stops;
      const stopColors = stopHexes.map((hex) => new THREE.Color(hex));
      const segmentsCount = stopColors.length - 1;

      let minY = Infinity;
      let maxY = -Infinity;

      try {
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const zCoord = pos.getZ(i);
          let y = 0;
          if (surfaceFn) {
            const val = surfaceFn(x, zCoord, a, b, c);
            y = Number.isFinite(val) ? Math.max(-4, Math.min(4, val)) : 0;
          }
          pos.setY(i, y);
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;

          const t = THREE.MathUtils.clamp((y + 3) / 6, 0, 1);
          const scaled = t * segmentsCount;
          const idx = Math.min(segmentsCount - 1, Math.floor(scaled));
          const localT = scaled - idx;
          color.lerpColors(stopColors[idx], stopColors[idx + 1], localT);
          colors.setXYZ(i, color.r, color.g, color.b);
        }
        const centerVal = surfaceFn ? surfaceFn(0, 0, a, b, c) : 0;
        statsText = `min z: ${fmtNum(minY)}  ·  max z: ${fmtNum(maxY)}  ·  f(0,0): ${fmtNum(centerVal)}`;
      } catch (err) {
        errMsg = err?.message || "Failed to evaluate surface expression.";
        color.set("#334155");
        for (let i = 0; i < pos.count; i++) {
          pos.setY(i, 0);
          colors.setXYZ(i, color.r, color.g, color.b);
        }
      }

      if (!surfaceFn && expr?.trim()) {
        errMsg = "Invalid expression syntax — check Math.* functions and variables (x, y, a, b, c).";
      }

      pos.needsUpdate = true;
      colors.needsUpdate = true;
      geometry.computeVertexNormals();
    } else {
      const m = buildTransformMatrix(expr, a, b, c);
      const det = determinant3x3(m);

      const cubePosAttr = r.transCubeGeo.attributes.position;
      cubePosAttr.array.set(buildCubeLinePositions(m));
      cubePosAttr.needsUpdate = true;

      const gridPosAttr = r.transGridGeo.attributes.position;
      gridPosAttr.array.set(buildTransformedGridPositions(m));
      gridPosAttr.needsUpdate = true;

      const updateArrow = (arrow, vec) => {
        const v = new THREE.Vector3(vec[0] * 2, vec[1] * 2, vec[2] * 2);
        const len = v.length();
        if (len < 0.001) {
          arrow.visible = false;
          return;
        }
        arrow.visible = true;
        arrow.setDirection(v.clone().normalize());
        arrow.setLength(len, Math.min(0.38, len * 0.28), Math.min(0.22, len * 0.16));
      };

      const vI = applyMatrix3x3(m, 1, 0, 0);
      const vJ = applyMatrix3x3(m, 0, 1, 0);
      const vK = applyMatrix3x3(m, 0, 0, 1);
      const vSum = [vI[0] + vJ[0] + vK[0], vI[1] + vJ[1] + vK[1], vI[2] + vJ[2] + vK[2]];

      updateArrow(r.arrowI, vI);
      updateArrow(r.arrowJ, vJ);
      updateArrow(r.arrowK, vK);
      updateArrow(r.arrowSum, vSum);

      statsText = `det(M): ${fmtNum(det)}  ·  î(${fmtNum(vI[0], 1)}, ${fmtNum(vI[1], 1)}, ${fmtNum(vI[2], 1)})  ·  ĵ(${fmtNum(vJ[0], 1)}, ${fmtNum(vJ[1], 1)}, ${fmtNum(vJ[2], 1)})`;
    }

    if (statsRef.current) {
      statsRef.current.textContent = statsText;
    }
    if (errorRef.current) {
      errorRef.current.textContent = errMsg;
      errorRef.current.style.display = errMsg ? "block" : "none";
    }
  }, [mode, expr, surfaceFn, palette, a, b, c]);

  const activePalette = COLOR_PALETTES[palette] || COLOR_PALETTES.redblue;

  return (
    <div className="viewport-shell">
      <div ref={mountRef} className="viewport-canvas" />
      <div ref={statsRef} className="viewport-stats" />
      {mode === "surface" && (
        <div className="viewport-legend">
          <span>low</span>
          <span className="legend-bar" style={{ background: activePalette.swatch }} />
          <span>high</span>
        </div>
      )}
      <div className="viewport-hint">Drag to orbit · Scroll to zoom</div>
      <div
        ref={errorRef}
        className="viewport-error"
        style={{ display: webglError ? "block" : "none" }}
      >
        {webglError}
      </div>
    </div>
  );
}
