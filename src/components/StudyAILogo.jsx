import { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import * as THREE from 'three';

const StudyAILogo = forwardRef(({ color = '#8090b0', style = {} }, ref) => {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);

  // Expose explode to parent
  useImperativeHandle(ref, () => ({
    triggerExplode() {
      const sr = sceneRef.current;
      if (!sr || sr.exploded) return;
      sr.exploded = true;

      const startTime = performance.now();
      const duration = 1200;

      function animateExplosion(t) {
        const elapsed = t - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);

        if (!sr || !sr.bookGroup) return;

        sr.bookGroup.scale.setScalar(1 + eased * 0.5);
        sr.bookGroup.rotation.y += 0.05;
        sr.bookGroup.rotation.x += 0.03;
        sr.pages.material.opacity = 1 - eased;
        sr.spine.material.opacity = 1 - eased;
        sr.bookGroup.position.z = eased * -4;

        if (progress < 1) {
          requestAnimationFrame(animateExplosion);
        }
      }
      requestAnimationFrame(animateExplosion);
    },
    resetBook() {
      const sr = sceneRef.current;
      if (!sr) return;
      sr.exploded = false;

      // Animate back to normal
      const startTime = performance.now();
      const duration = 800;

      function animateReset(t) {
        const elapsed = t - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        if (!sr || !sr.bookGroup) return;

        sr.bookGroup.scale.setScalar(1.5 - eased * 0.5);
        sr.bookGroup.position.z = (1 - eased) * -4;
        sr.pages.material.opacity = eased * 0.9;
        sr.spine.material.opacity = eased * 0.95;

        if (progress < 1) {
          requestAnimationFrame(animateReset);
        } else {
          sr.bookGroup.scale.setScalar(1);
          sr.bookGroup.position.z = 0;
          sr.pages.material.opacity = 0.9;
          sr.spine.material.opacity = 0.95;
        }
      }
      requestAnimationFrame(animateReset);
    },
  }));

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Book particle group
    const bookGroup = new THREE.Group();
    scene.add(bookGroup);

    // Particle material
    const particleCount = 800;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const baseColor = new THREE.Color(color);

    // Generate book shape particles
    // Spine: vertical line in center
    // Left page: plane tilted left
    // Right page: plane tilted right

    for (let i = 0; i < particleCount; i++) {
      const side = Math.random() > 0.5 ? 1 : -1; // left or right page
      const pageAngle = (Math.random() - 0.3) * 0.8; // angle of the page

      // Position on page
      const x = side * (0.3 + Math.random() * 1.8); // width of page
      const y = (Math.random() - 0.5) * 2.8; // height of page
      const z = Math.random() * 0.3 - 0.15; // slight thickness

      // Tilt the page
      const rotZ = side * 0.3 + (Math.random() - 0.5) * 0.4;
      const rotatedX = x * Math.cos(rotZ) - z * Math.sin(rotZ);
      const rotatedZ = x * Math.sin(rotZ) + z * Math.cos(rotZ);

      positions[i * 3] = rotatedX;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = rotatedZ;

      // Color variation
      const variation = 0.6 + Math.random() * 0.4;
      colors[i * 3] = baseColor.r * variation;
      colors[i * 3 + 1] = baseColor.g * variation;
      colors[i * 3 + 2] = baseColor.b * variation;
    }

    // Add spine particles (denser vertical line)
    const spineCount = 200;
    const spinePositions = new Float32Array(spineCount * 3);
    const spineColors = new Float32Array(spineCount * 3);

    for (let i = 0; i < spineCount; i++) {
      spinePositions[i * 3] = (Math.random() - 0.5) * 0.15;
      spinePositions[i * 3 + 1] = (Math.random() - 0.5) * 2.8;
      spinePositions[i * 3 + 2] = (Math.random() - 0.5) * 0.15;

      spineColors[i * 3] = 1;
      spineColors[i * 3 + 1] = 1;
      spineColors[i * 3 + 2] = 1;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
      opacity: 0.9,
    });

    const pages = new THREE.Points(geo, mat);
    bookGroup.add(pages);

    // Spine
    const spineGeo = new THREE.BufferGeometry();
    spineGeo.setAttribute('position', new THREE.BufferAttribute(spinePositions, 3));
    spineGeo.setAttribute('color', new THREE.BufferAttribute(spineColors, 3));

    const spineMat = new THREE.PointsMaterial({
      size: 0.055,
      color: 0xffffff,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
      opacity: 0.95,
    });

    const spine = new THREE.Points(spineGeo, spineMat);
    bookGroup.add(spine);

    // Store refs for animation/explosion
    sceneRef.current = {
      scene,
      camera,
      renderer,
      bookGroup,
      pages,
      spine,
      container,
      exploded: false,
    };

    // Auto-rotation and render loop
    let animId;
    const clock = new THREE.Clock();

    function animate() {
      animId = requestAnimationFrame(animate);
      const dt = clock.getDelta();

      if (sceneRef.current && !sceneRef.current.exploded) {
        sceneRef.current.bookGroup.rotation.y += 0.4 * dt;
        sceneRef.current.bookGroup.rotation.x += 0.15 * dt;
      }

      renderer.render(scene, camera);
    }
    animate();

    // Resize handler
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
      geo.dispose();
      mat.dispose();
      spineGeo.dispose();
      spineMat.dispose();
      sceneRef.current = null;
    };
  }, [color]);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        cursor: 'pointer',
        overflow: 'hidden',
        borderRadius: 8,
        ...style,
      }}
    />
  );
});

export default StudyAILogo;
