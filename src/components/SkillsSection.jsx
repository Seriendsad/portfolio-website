import { useEffect, useRef, useState, useCallback } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const skills = [
  { title: "创意前端", description: "Vue3 组件化开发与沉浸式交互体验", keywords: ["Vue3", "GSAP", "Three.js", "Element Plus", "响应式设计"] },
  { title: "后端架构", description: "Spring Boot 全栈服务设计与工程化落地", keywords: ["Spring Boot", "SSM", "MyBatis Plus", "JWT", "REST API"] },
  { title: "AI数据工程", description: "Python 机器学习与自然语言处理实战", keywords: ["Python", "scikit-learn", "NLP", "TF-IDF", "数据可视化"] },
  { title: "数据库优化", description: "MySQL 索引调优与 Redis 缓存策略", keywords: ["MySQL", "Redis", "SQL优化", "缓存策略"] },
  { title: "测试质量", description: "接口自动化测试与并发性能压测", keywords: ["Postman", "Jmeter", "接口测试", "性能测试"] },
  { title: "软实力", description: "团队协作沟通与项目管理推进", keywords: ["团队管理", "项目推进", "英文能力"] },
];

// ── Styles ──
const S = {
  section: { padding: "140px 80px", maxWidth: "var(--max-width)", margin: "0 auto" },
  header: { marginBottom: 16, visibility: 'hidden' },
  heading: {
    fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 300,
    letterSpacing: "-0.015em", lineHeight: 1.35, color: "var(--text-primary)",
    maxWidth: 560, marginBottom: 80, visibility: 'hidden',
  },
  sphereWrap: {
    position: 'relative', width: '100%', height: 560,
    overflow: 'hidden', cursor: 'grab',
    background: 'transparent',
  },
  detailPanel: {
    position: 'absolute', right: 48, top: '50%', transform: 'translateY(-50%)',
    zIndex: 10, maxWidth: 340,
    padding: '32px 36px',
    background: 'rgba(6, 6, 9, 0.82)',
    border: '1px solid var(--border-default)',
    borderRadius: 10,
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    pointerEvents: 'auto',
  },
  detailLabel: {
    fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 500,
    letterSpacing: "0.2em", color: "var(--accent)", marginBottom: 8,
  },
  detailTitle: {
    fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 400,
    letterSpacing: "-0.01em", color: "var(--text-primary)", marginBottom: 12,
  },
  detailDesc: {
    fontSize: 13, fontWeight: 300, lineHeight: 1.75, color: "var(--text-secondary)", marginBottom: 20,
  },
  tags: { display: "flex", flexWrap: "wrap", gap: 6 },
  tag: {
    fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.04em",
    color: "var(--text-tertiary)", padding: "3px 10px", borderRadius: 4,
    background: "rgba(255,255,255,0.03)", border: "1px solid var(--border-subtle)",
  },
  hint: {
    position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)',
    zIndex: 10, pointerEvents: 'none',
    fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.15em",
    color: "var(--text-tertiary)",
  },
};

export default function SkillsSection() {
  const sectionRef = useRef(null)
  const labelRef = useRef(null)
  const headingRef = useRef(null)
  const sphereRef = useRef(null)

  const [activeSkill, setActiveSkill] = useState(skills[0])
  const mounted = useRef(false)

  // ── Scroll-triggered label & heading reveals ──
  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: labelRef.current,
        start: 'top 85%',
        onEnter: () => {
          gsap.to(labelRef.current, { visibility: 'visible', duration: 0 })
          gsap.fromTo(labelRef.current,
            { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
            { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.8, ease: 'power3.out' }
          )
        },
        once: true,
      })

      ScrollTrigger.create({
        trigger: headingRef.current,
        start: 'top 82%',
        onEnter: () => {
          gsap.to(headingRef.current, { visibility: 'visible', duration: 0 })
          gsap.fromTo(headingRef.current,
            { y: 36, scale: 1.08, opacity: 0 },
            { y: 0, scale: 1, opacity: 1, duration: 0.9, ease: 'power3.out' }
          )
        },
        once: true,
      })

      ScrollTrigger.create({
        trigger: sphereRef.current,
        start: 'top 75%',
        onEnter: () => {
          gsap.fromTo(sphereRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 1.2, ease: 'power3.out' }
          )
        },
        once: true,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // ── Detail panel GSAP enter animation (ref callback, fires on mount after key change) ──
  const animateDetailIn = useCallback((el) => {
    if (!el) return
    if (!mounted.current) { mounted.current = true; return }
    gsap.fromTo(el,
      { opacity: 0, x: 30, scale: 0.95 },
      { opacity: 1, x: 0, scale: 1, duration: 0.5, ease: 'power3.out' }
    )
  }, [])

  // ── Three.js: particle sphere + skill nodes + interaction ──
  useEffect(() => {
    const container = sphereRef.current
    if (!container) return

    const width = container.clientWidth
    const height = container.clientHeight

    // Scene
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000)
    camera.position.z = 6

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;'
    container.appendChild(renderer.domElement)

    const accentColor = new THREE.Color('#bfae8f')

    // ── Particle sphere (300 particles, uniform sphere surface) ──
    const particleCount = 300
    const particleGeo = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount; i++) {
      const u = Math.random()
      const v = Math.random()
      const theta = u * 2 * Math.PI
      const phi = Math.acos(2 * v - 1)
      const r = 2.2 + (Math.random() - 0.5) * 0.15

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const particleMat = new THREE.PointsMaterial({
      color: accentColor,
      size: 0.04,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const particleSphere = new THREE.Points(particleGeo, particleMat)
    scene.add(particleSphere)

    // ── 6 skill nodes (wireframe spheres on sphere surface) ──
    const labelGroup = new THREE.Group()
    scene.add(labelGroup)

    skills.forEach((_, index) => {
      const phi = Math.acos(-1 + (2 * index) / skills.length)
      const theta = Math.sqrt(skills.length * Math.PI) * phi
      const r = 2.2

      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.sin(phi) * Math.sin(theta)
      const z = r * Math.cos(phi)

      const nodeGeo = new THREE.SphereGeometry(0.2, 16, 16)
      const nodeMat = new THREE.MeshBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.4,
        wireframe: true,
      })
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat)
      nodeMesh.position.set(x, y, z)
      nodeMesh.userData = { skillIndex: index }
      labelGroup.add(nodeMesh)
    })

    // ── Mouse / touch interaction ──
    let isDragging = false
    let prevMouse = { x: 0, y: 0 }
    const targetRot = { x: 0, y: 0 }
    const raycaster = new THREE.Raycaster()
    const mouse = new THREE.Vector2()

    const onPointerDown = (e) => {
      isDragging = true
      prevMouse = { x: e.clientX, y: e.clientY }
      container.style.cursor = 'grabbing'
    }

    const onPointerMove = (e) => {
      if (!isDragging) return
      const deltaX = e.clientX - prevMouse.x
      const deltaY = e.clientY - prevMouse.y
      targetRot.y += deltaX * 0.005
      targetRot.x += deltaY * 0.005
      prevMouse = { x: e.clientX, y: e.clientY }
    }

    const onPointerUp = (e) => {
      container.style.cursor = 'grab'
      const dragDist = Math.abs(e.clientX - prevMouse.x) + Math.abs(e.clientY - prevMouse.y)
      isDragging = false
      if (dragDist > 5) return

      const rect = renderer.domElement.getBoundingClientRect()
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1

      raycaster.setFromCamera(mouse, camera)
      const intersects = raycaster.intersectObjects(labelGroup.children)

      if (intersects.length > 0) {
        const node = intersects[0].object
        const idx = node.userData.skillIndex

        // Node pulse
        gsap.fromTo(node.scale,
          { x: 1, y: 1, z: 1 },
          { x: 2.2, y: 2.2, z: 2.2, duration: 0.4, yoyo: true, repeat: 1, ease: 'power2.out' }
        )

        // Sphere shockwave
        gsap.fromTo(particleSphere.scale,
          { x: 1, y: 1, z: 1 },
          { x: 1.15, y: 1.15, z: 1.15, duration: 0.35, yoyo: true, repeat: 1, ease: 'expo.out' }
        )

        setActiveSkill(skills[idx])
      }
    }

    renderer.domElement.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)

    // ── Animation loop ──
    let animId
    let prevTime = performance.now()
    function animate() {
      animId = requestAnimationFrame(animate)
      const now = performance.now()
      const dt = Math.min((now - prevTime) / 1000, 0.1)
      prevTime = now

      if (!isDragging) {
        const speed = 0.4 * dt
        particleSphere.rotation.y += speed
        labelGroup.rotation.y += speed
      } else {
        const damp = 1 - Math.exp(-8 * dt)
        particleSphere.rotation.x += (targetRot.x - particleSphere.rotation.x) * damp
        particleSphere.rotation.y += (targetRot.y - particleSphere.rotation.y) * damp
        labelGroup.rotation.x = particleSphere.rotation.x
        labelGroup.rotation.y = particleSphere.rotation.y
      }

      renderer.render(scene, camera)
    }
    animate()

    // ── Resize ──
    const handleResize = () => {
      const w = container.clientWidth
      const h = container.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('resize', handleResize)
      if (renderer.domElement.parentNode) {
        container.removeChild(renderer.domElement)
      }
      renderer.dispose()
      particleGeo.dispose()
      particleMat.dispose()
      labelGroup.children.forEach(c => { c.geometry.dispose(); c.material.dispose() })
    }
  }, [])

  return (
    <section id="skills" ref={sectionRef} style={S.section}>
      <div ref={labelRef} style={S.header}>
        <p className="section-label" style={{ visibility: 'hidden' }}>Expertise</p>
      </div>

      <h2 ref={headingRef} style={S.heading}>
        跨越创意与工程的<br />全栈技术能力。
      </h2>

      <div ref={sphereRef} style={S.sphereWrap}>

        <div key={activeSkill.title} ref={animateDetailIn} style={S.detailPanel}>
          <div style={S.detailLabel}>CORE EXPERTISE</div>
          <h3 style={S.detailTitle}>{activeSkill.title}</h3>
          <p style={S.detailDesc}>{activeSkill.description}</p>
          <div style={S.tags}>
            {activeSkill.keywords.map(kw => (
              <span key={kw} style={S.tag}>{kw}</span>
            ))}
          </div>
        </div>

        <div style={S.hint}>拖拽旋转 · 点击探索</div>
      </div>
    </section>
  );
}
