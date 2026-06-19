import { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import * as THREE from 'three';

// ── Shape generators ──

function generateBook(particleCount, baseColor) {
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const side = Math.random() > 0.5 ? 1 : -1;
    const pageAngle = (Math.random() - 0.3) * 0.8;
    const x = side * (0.3 + Math.random() * 1.8);
    const y = (Math.random() - 0.5) * 2.8;
    const z = Math.random() * 0.3 - 0.15;
    const rotZ = side * 0.3 + (Math.random() - 0.5) * 0.4;
    positions[i * 3] = x * Math.cos(rotZ) - z * Math.sin(rotZ);
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = x * Math.sin(rotZ) + z * Math.cos(rotZ);
    const v = 0.6 + Math.random() * 0.4;
    colors[i * 3] = baseColor.r * v;
    colors[i * 3 + 1] = baseColor.g * v;
    colors[i * 3 + 2] = baseColor.b * v;
  }
  // Spine
  const spineCount = 200;
  const spinePos = new Float32Array(spineCount * 3);
  const spineCol = new Float32Array(spineCount * 3);
  for (let i = 0; i < spineCount; i++) {
    spinePos[i * 3] = (Math.random() - 0.5) * 0.15;
    spinePos[i * 3 + 1] = (Math.random() - 0.5) * 2.8;
    spinePos[i * 3 + 2] = (Math.random() - 0.5) * 0.15;
    spineCol[i * 3] = spineCol[i * 3 + 1] = spineCol[i * 3 + 2] = 1;
  }
  return { positions, colors, spinePos, spineCol };
}

function generateSphere(particleCount, baseColor) {
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = 1.2 + (Math.random() - 0.5) * 0.3;
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
    const v = 0.55 + Math.random() * 0.45;
    colors[i * 3] = baseColor.r * v;
    colors[i * 3 + 1] = baseColor.g * v;
    colors[i * 3 + 2] = baseColor.b * v;
  }
  return { positions, colors, spinePos: null, spineCol: null };
}

function generatePencil(particleCount, baseColor) {
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const ratio = 0.6; // body vs tip vs eraser
  for (let i = 0; i < particleCount; i++) {
    const r = Math.random();
    let y, radius, colorMult;
    if (r < ratio) {
      // Body: hexagonal-ish cylinder  (60% of particles)
      y = (Math.random() - 0.5) * 2.2;
      radius = 0.25 + Math.random() * 0.08;
      colorMult = 1;
    } else if (r < ratio + 0.25) {
      // Tip: cone (25%)
      y = 1.0 + Math.random() * 0.9;
      const tipProgress = (y - 1.0) / 0.9;
      radius = 0.28 * (1 - tipProgress) * (0.8 + Math.random() * 0.2);
      colorMult = 0.7;
    } else {
      // Eraser: slightly wider cylinder at bottom (15%)
      y = -1.1 - Math.random() * 0.3;
      radius = 0.28 + Math.random() * 0.06;
      colorMult = 1.1;
    }
    const angle = Math.random() * Math.PI * 2;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
    const v = (0.6 + Math.random() * 0.4) * colorMult;
    colors[i * 3] = baseColor.r * v;
    colors[i * 3 + 1] = baseColor.g * v;
    colors[i * 3 + 2] = baseColor.b * v;
  }
  return { positions, colors, spinePos: null, spineCol: null };
}

function generateCylinder(particleCount, baseColor) {
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const y = (Math.random() - 0.5) * 2.4;
    // Most particles on surface, some inside
    const onSurface = Math.random() > 0.15;
    const r = onSurface ? (0.8 + Math.random() * 0.1) : Math.random() * 0.8;
    positions[i * 3] = Math.cos(angle) * r;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(angle) * r;
    const v = 0.55 + Math.random() * 0.45;
    colors[i * 3] = baseColor.r * v;
    colors[i * 3 + 1] = baseColor.g * v;
    colors[i * 3 + 2] = baseColor.b * v;
  }
  return { positions, colors, spinePos: null, spineCol: null };
}

const generators = { book: generateBook, sphere: generateSphere, pencil: generatePencil, cylinder: generateCylinder };

// ══════════════════════════════════════════════

const ParticleLogo = forwardRef(({ shape = 'book', color = '#8090b0', style = {} }, ref) => {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);

  useImperativeHandle(ref, () => ({
    triggerExplode() {
      const sr = sceneRef.current;
      if (!sr || sr.exploded) return;
      sr.exploded = true;
      const startTime = performance.now();
      const duration = 1200;
      function anim(t) {
        const p = Math.min((t - startTime) / duration, 1);
        const e = 1 - Math.pow(1 - p, 4);
        if (!sceneRef.current?.bookGroup) return;
        const sr = sceneRef.current;
        sr.bookGroup.scale.setScalar(1 + e * 0.5);
        sr.bookGroup.rotation.y += 0.05;
        sr.bookGroup.rotation.x += 0.03;
        sr.materials.forEach((m) => { m.opacity = 1 - e; });
        sr.bookGroup.position.z = e * -4;
        if (p < 1) requestAnimationFrame(anim);
      }
      requestAnimationFrame(anim);
    },
    resetBook() {
      const sr = sceneRef.current;
      if (!sr) return;
      sr.exploded = false;
      const startTime = performance.now();
      const duration = 800;
      function anim(t) {
        const p = Math.min((t - startTime) / duration, 1);
        const e = 1 - Math.pow(1 - p, 3);
        const sr = sceneRef.current;
        if (!sr?.bookGroup) return;
        sr.bookGroup.scale.setScalar(1.5 - e * 0.5);
        sr.bookGroup.position.z = (1 - e) * -4;
        sr.materials.forEach((m) => { m.opacity = e * 0.9; });
        if (p < 1) {
          requestAnimationFrame(anim);
        } else {
          sr.bookGroup.scale.setScalar(1);
          sr.bookGroup.position.z = 0;
          sr.materials.forEach((m) => { m.opacity = 0.9; });
        }
      }
      requestAnimationFrame(anim);
    },
  }));

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camW = container.clientWidth || 400;
    const camH = container.clientHeight || 250;
    const camera = new THREE.PerspectiveCamera(45, camW / camH, 0.1, 100);
    camera.position.z = 5.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(camW, camH);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const bookGroup = new THREE.Group();
    scene.add(bookGroup);

    const baseColor = new THREE.Color(color);
    const generate = generators[shape] || generators.book;
    const totalCount = shape === 'book' ? 800 : 900;
    const { positions, colors, spinePos, spineCol } = generate(totalCount, baseColor);

    const materials = [];
    const geometries = [];

    // Main particles
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometries.push(geo);
    const mat = new THREE.PointsMaterial({
      size: shape === 'pencil' ? 0.045 : 0.04,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
      opacity: 0.9,
    });
    materials.push(mat);
    bookGroup.add(new THREE.Points(geo, mat));

    // Spine (book only)
    if (spinePos && spineCol) {
      const sGeo = new THREE.BufferGeometry();
      sGeo.setAttribute('position', new THREE.BufferAttribute(spinePos, 3));
      sGeo.setAttribute('color', new THREE.BufferAttribute(spineCol, 3));
      geometries.push(sGeo);
      const sMat = new THREE.PointsMaterial({
        size: 0.055,
        color: 0xffffff,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true,
        opacity: 0.95,
      });
      materials.push(sMat);
      bookGroup.add(new THREE.Points(sGeo, sMat));
    }

    sceneRef.current = { scene, camera, renderer, bookGroup, materials, exploded: false, container };

    // Render loop
    let animId;
    let prevTime = performance.now();
    function animate() {
      animId = requestAnimationFrame(animate);
      const now = performance.now();
      const dt = Math.min((now - prevTime) / 1000, 0.1);
      prevTime = now;
      if (sceneRef.current && !sceneRef.current.exploded) {
        const sr = sceneRef.current;
        sr.bookGroup.rotation.y += 0.4 * dt;
        if (shape === 'pencil') {
          sr.bookGroup.rotation.x += 0.1 * dt;
        } else if (shape === 'sphere') {
          sr.bookGroup.rotation.x += 0.2 * dt;
        } else {
          sr.bookGroup.rotation.x += 0.15 * dt;
        }
      }
      renderer.render(scene, camera);
    }
    animate();

    function handleResize() {
      if (!container || !sceneRef.current) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement.parentNode) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      sceneRef.current = null;
    };
  }, [color, shape]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 2,
        cursor: 'pointer',
        pointerEvents: 'none',
        ...style,
      }}
    />
  );
});

ParticleLogo.displayName = 'ParticleLogo';
export default ParticleLogo;
