import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Background3D({ theme = "dark" }) {
  const mountRef = useRef(null);
  const refs = useRef({});

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const width = window.innerWidth || 1280;
    const height = window.innerHeight || 720;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 2.5, 13);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Sharp polyhedral wireframes (red & blue)
    const icoGeo = new THREE.IcosahedronGeometry(4.2, 1);
    const icoWire = new THREE.WireframeGeometry(icoGeo);
    const icoMat = new THREE.LineBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.16,
    });
    const icoMesh = new THREE.LineSegments(icoWire, icoMat);
    icoMesh.position.set(4.5, 1.2, -3);
    scene.add(icoMesh);

    const octGeo = new THREE.OctahedronGeometry(3.1, 1);
    const octWire = new THREE.WireframeGeometry(octGeo);
    const octMat = new THREE.LineBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: 0.16,
    });
    const octMesh = new THREE.LineSegments(octWire, octMat);
    octMesh.position.set(-5.2, -1.4, -2);
    scene.add(octMesh);

    // Red & Blue 3D vertex particle field
    const count = 140;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const red = new THREE.Color("#ef4444");
    const blue = new THREE.Color("#3b82f6");

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 3;
      const c = i % 2 === 0 ? red : blue;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    ptsGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const ptsMat = new THREE.PointsMaterial({
      size: 0.11,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
    });
    const points = new THREE.Points(ptsGeo, ptsMat);
    scene.add(points);

    // Perspective floor grid
    const grid = new THREE.GridHelper(32, 24, 0xef4444, 0x2563eb);
    grid.position.y = -5.5;
    if (Array.isArray(grid.material)) {
      grid.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.14;
      });
    } else {
      grid.material.transparent = true;
      grid.material.opacity = 0.14;
    }
    scene.add(grid);

    refs.current = { scene, icoMat, octMat, ptsMat, grid };

    let frameId;
    let t = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      t += 0.003;
      icoMesh.rotation.x = t * 0.6;
      icoMesh.rotation.y = t * 0.9;
      octMesh.rotation.x = -t * 0.7;
      octMesh.rotation.y = t * 0.5;
      points.rotation.y = t * 0.18;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const w = window.innerWidth || width;
      const h = window.innerHeight || height;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      icoGeo.dispose();
      icoWire.dispose();
      icoMat.dispose();
      octGeo.dispose();
      octWire.dispose();
      octMat.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      grid.geometry.dispose();
      if (Array.isArray(grid.material)) {
        grid.material.forEach((m) => m.dispose());
      } else {
        grid.material.dispose();
      }
      renderer.dispose();
      refs.current = {};
    };
  }, []);

  // Sync 3D background intensity with Dark / Light mode
  useEffect(() => {
    const r = refs.current;
    if (!r.icoMat) return;
    const isLight = theme === "light";
    r.icoMat.opacity = isLight ? 0.2 : 0.18;
    r.octMat.opacity = isLight ? 0.2 : 0.18;
    r.ptsMat.opacity = isLight ? 0.5 : 0.6;
    const gridOpacity = isLight ? 0.14 : 0.16;
    if (Array.isArray(r.grid.material)) {
      r.grid.material.forEach((m) => {
        m.opacity = gridOpacity;
      });
    } else {
      r.grid.material.opacity = gridOpacity;
    }
  }, [theme]);

  return <div ref={mountRef} className="bg-3d-canvas" aria-hidden="true" />;
}
