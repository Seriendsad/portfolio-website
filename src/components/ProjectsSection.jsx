import { useRef, useState, useEffect, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TiltCard from './TiltCard'
import ParticleLogo from './ParticleLogo'
import LightRays from './LightRays'
import BorderGlow from './BorderGlow'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    id: 1,
    title: '智能学习辅助系统 — Study AI',
    category: 'Full-Stack',
    year: '2026',
    description: '全栈在线学习平台。前端 Vue 3 + GSAP + Three.js 实现沉浸式自习室与粒子交互，后端 Spring Boot 3 + JWT 鉴权，集成 Agnes AI 大模型实现多轮智能问答与个性化学习建议。',
    tags: ['Vue 3', 'Spring Boot', 'GSAP', 'Three.js', 'AI 集成'],
    color: '#8090b0',
    image: '/study-ai-preview.jpg',
    particleShape: 'book',
    features: [
      '3D 环形画廊场景选择 + 沉浸式自习室',
      'Web Audio API 多音轨交叉淡入淡出',
      '番茄钟计时 + GSAP 环形进度动画',
      'Agnes AI 多轮智能对话问答',
      'JWT 鉴权 + 角色权限 + 全局拦截器',
    ],
  },
  {
    id: 2,
    title: '微博评论情感洞察与解析系统',
    category: 'Data Engineering',
    year: '2025',
    description: '处理 10 万条微博评论数据，通过 jieba 分词 + TF-IDF 特征提取，训练 SVM 等 4 种 ML 模型，最优准确率 90.15%，单文本预测响应 ≤ 0.1 秒。',
    tags: ['Python', 'scikit-learn', 'NLP', 'SVM', 'matplotlib'],
    color: '#bfae8f',
    image: '/Data Engineering.jpg',
    particleShape: 'sphere',
    features: [
      '10 万条微博评论数据采集与预处理',
      'jieba 分词 + TF-IDF 特征提取流水线',
      'SVM / LR / RF / XGBoost 四模型对比',
      '最优准确率 90.15%，单条预测 ≤ 0.1s',
      'matplotlib 可视化报告与结论输出',
    ],
  },
  {
    id: 3,
    title: '学生管理系统 — 前端开发',
    category: 'Frontend',
    year: '2025',
    description: '作为前端负责人，基于 Bootstrap + jQuery 开发响应式界面，实现 6 个核心模块 UI，设计表单验证逻辑与 SweetAlert 交互反馈，主导前后端接口联调与跨域问题解决。',
    tags: ['Bootstrap', 'jQuery', 'JSP', 'REST API'],
    color: '#8faebf',
    image: '/student-manner.jpg',
    particleShape: 'pencil',
    features: [
      'Bootstrap 响应式 6 模块界面开发',
      'jQuery 表单验证与交互逻辑',
      'SweetAlert 弹窗反馈体系',
      '前后端接口联调与跨域解决',
      'JSP 模板渲染与 REST API 对接',
    ],
  },
  {
    id: 4,
    title: '智联数据服务 — 后端开发实习',
    category: 'Backend Internship',
    year: '2025',
    description: '基于 SSM 框架开发核心接口 5+，通过 Redis 二级缓存将高频查询响应降低 65%，优化 MyBatis 批量插入使数据导入速度提升 77%，编写 56 个接口边界值测试用例。',
    tags: ['SSM', 'Redis', 'MySQL', 'Postman', 'Jmeter'],
    color: '#ae8fbf',
    image: '/后端.jpg',
    particleShape: 'cylinder',
    features: [
      'SSM 框架 5+ 核心接口开发',
      'Redis 二级缓存 → 响应降低 65%',
      'MyBatis 批量插入优化 → 提升 77%',
      '56 个接口边界值测试用例',
      'Postman + Jmeter 接口压测',
    ],
  },
];

const styles = {
  section: {
    padding: '140px 80px',
    maxWidth: 'var(--max-width)',
    margin: '0 auto',
  },
  header: {
    marginBottom: 72,
    visibility: 'hidden',
  },
  heroHeading: {
    position: 'relative',
    width: '100%',
    height: '360px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 24,
  },
  heroTitle: {
    position: 'relative',
    zIndex: 10,
    fontFamily: "'SF Mono', 'JetBrains Mono', monospace",
    fontSize: 'clamp(72px, 13vw, 200px)',
    fontWeight: 900,
    letterSpacing: '0.2em',
    color: 'transparent',
    WebkitTextStroke: '1px rgba(255, 255, 255, 0.2)',
    textTransform: 'uppercase',
    userSelect: 'none',
    opacity: 0.05,
    lineHeight: 1,
  },
  heroSub: {
    position: 'relative',
    zIndex: 10,
    fontFamily: 'var(--font-mono)',
    fontSize: 'clamp(12px, 1.2vw, 15px)',
    letterSpacing: '0.5em',
    color: 'rgba(0, 229, 255, 0.45)',
    textTransform: 'uppercase',
    marginTop: 4,
  },
  grid: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  card: {
    position: 'relative',
    display: 'grid',
    gridTemplateColumns: '1fr 420px 1fr',
    padding: '48px 0',
    borderTop: '1px solid var(--border-subtle)',
    cursor: 'pointer',
    alignItems: 'center',
    gap: 64,
    transition: 'background 0.4s ease, padding-left 0.4s ease',
    visibility: 'hidden',
  },
  cardIndex: {
    fontFamily: "'SF Mono', 'JetBrains Mono', monospace",
    fontSize: 'clamp(72px, 8vw, 140px)',
    fontWeight: 700,
    color: 'rgba(255, 255, 255, 0.025)',
    letterSpacing: '-0.03em',
    lineHeight: 1,
    pointerEvents: 'none',
    userSelect: 'none',
    position: 'absolute',
    left: -12,
    top: -20,
    zIndex: 0,
  },
  cardInfo: {},
  cardCategory: {
    fontFamily: 'var(--font-mono)',
    fontSize: 10,
    fontWeight: 500,
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: 'var(--text-tertiary)',
    marginBottom: 12,
  },
  cardTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 28,
    fontWeight: 400,
    letterSpacing: '-0.01em',
    color: 'var(--text-primary)',
    marginBottom: 12,
    transition: 'color 0.3s ease',
  },
  cardDesc: {
    fontSize: 14,
    fontWeight: 300,
    lineHeight: 1.7,
    color: 'var(--text-secondary)',
  },
  cardPreview: {
    width: '100%',
    aspectRatio: '16/10',
    background: 'var(--bg-card)',
    borderRadius: 8,
    border: '1px solid var(--border-subtle)',
    overflow: 'hidden',
    position: 'relative',
    transition: 'transform 0.5s ease, border-color 0.3s ease',
  },
  previewPlaceholder: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    letterSpacing: '0.08em',
    color: 'var(--text-tertiary)',
    opacity: 0.5,
  },
  colorBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: 3,
    opacity: 0,
    transition: 'opacity 0.4s ease',
  },
  tags: {
    display: 'flex',
    gap: 8,
    flexWrap: 'wrap',
    marginTop: 16,
  },
  tag: {
    fontFamily: 'var(--font-mono)',
    fontSize: 10,
    letterSpacing: '0.04em',
    color: 'var(--text-tertiary)',
    padding: '4px 10px',
    borderRadius: 4,
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid var(--border-subtle)',
  },
  detailWrap: {
    overflow: 'hidden',
    maxHeight: 0,
    opacity: 0,
    transition: 'none',
  },
  detailInner: {
    padding: '0 0 48px',
    borderBottom: '1px solid var(--border-subtle)',
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 16,
    marginBottom: 32,
  },
  featureCard: {
    padding: '20px 24px',
    background: 'rgba(255,255,255,0.02)',
    borderRadius: 8,
    border: '1px solid var(--border-subtle)',
  },
  featureIndex: {
    fontFamily: 'var(--font-mono)',
    fontSize: 10,
    color: 'var(--accent)',
    opacity: 0.6,
    marginBottom: 8,
    letterSpacing: '0.1em',
  },
  featureText: {
    fontSize: 13,
    fontWeight: 300,
    lineHeight: 1.6,
    color: 'var(--text-secondary)',
  },
  actionRow: {
    display: 'flex',
    gap: 12,
  },
  actionBtn: {
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    fontWeight: 400,
    letterSpacing: '0.08em',
    padding: '8px 20px',
    borderRadius: 20,
    cursor: 'pointer',
    border: '1px solid var(--border-subtle)',
    background: 'transparent',
    color: 'var(--text-primary)',
    transition: 'background 0.3s ease, border-color 0.3s ease',
  },
};

function ProjectDetail({ project }) {
  const wrapRef = useRef(null)
  const innerRef = useRef(null)

  useEffect(() => {
    if (!wrapRef.current || !innerRef.current) return
    const tl = gsap.timeline()
    const inner = innerRef.current
    const contentHeight = inner.scrollHeight

    tl.to(wrapRef.current, {
      maxHeight: contentHeight + 48,
      opacity: 1,
      duration: 0.6,
      ease: 'power3.out',
    })

    const cards = inner.querySelectorAll('.feature-card')
    tl.fromTo(
      cards,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, stagger: 0.08, ease: 'power2.out' },
      '-=0.3'
    )

    const btns = inner.querySelectorAll('.action-btn')
    tl.fromTo(
      btns,
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' },
      '-=0.2'
    )
  }, [])

  return (
    <div ref={wrapRef} style={styles.detailWrap}>
      <div ref={innerRef} style={styles.detailInner}>
        <div style={styles.featureGrid}>
          {(project.features || []).map((feat, i) => (
            <div key={i} className="feature-card" style={styles.featureCard}>
              <div style={styles.featureIndex}>0{i + 1}</div>
              <div style={styles.featureText}>{feat}</div>
            </div>
          ))}
        </div>
        <div style={styles.actionRow}>
          <button
            className="action-btn"
            style={{
              ...styles.actionBtn,
              background: project.color,
              borderColor: project.color,
              color: '#fff',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.85' }}
            onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
          >
            View Case Study ↗
          </button>
          <button
            className="action-btn"
            style={styles.actionBtn}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.borderColor = 'var(--border-subtle)'
            }}
          >
            GitHub ↗
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const sectionRef = useRef(null)
  const labelRef = useRef(null)
  const cardRefs = useRef([])
  const [expanded, setExpanded] = useState(null)
  const logoRefs = useRef({})

  // ScrollTrigger animations for cards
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

      const cards = cardRefs.current.filter(Boolean)
      if (cards.length) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 72%',
          onEnter: () => {
            cards.forEach((card) => {
              gsap.to(card, { visibility: 'visible', duration: 0 })
            })
            gsap.fromTo(
              cards,
              { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
              {
                clipPath: 'inset(0% 0 0 0)',
                opacity: 1,
                duration: 1.0,
                stagger: 0.18,
                ease: 'power3.out',
              }
            )
          },
          once: true,
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleCardClick = useCallback((projectId) => {
    const logoRef = logoRefs.current[projectId];

    if (expanded === projectId) {
      // Collapse: reset particles
      if (logoRef?.resetBook) {
        logoRef.resetBook()
      }
      setExpanded(null)
    } else {
      // Expand: explode particles then show detail
      if (logoRef?.triggerExplode) {
        logoRef.triggerExplode()
        setTimeout(() => setExpanded(projectId), 600)
      } else {
        setExpanded(projectId)
      }
    }
  }, [expanded])

  return (
    <section id="projects" ref={sectionRef} style={styles.section}>
      {/* ── LightRays Heading ── */}
      <div style={styles.heroHeading}>
        <LightRays
          raysOrigin="top-center"
          raysColor="#00e5ff"
          raysSpeed={0.4}
          lightSpread={2.0}
          rayLength={0.8}
          fadeDistance={0.5}
          saturation={0.4}
          pulsating={true}
          followMouse={true}
          mouseInfluence={0.03}
          noiseAmount={0}
          distortion={0}
          style={{ opacity: 0.18 }}
        />
        <h1 style={styles.heroTitle}>Portfolio</h1>
        <p style={styles.heroSub}>Selected Works / 精选作品</p>
      </div>

      <div ref={labelRef} style={styles.header}>
        <p className="section-label" style={{ visibility: 'hidden' }}>Selected Work</p>
      </div>
      <div style={styles.grid}>
        {projects.map((project, i) => {
          const isExpanded = expanded === project.id;

          // Generate HSL glow color from project hex
          const hexToRgb = (hex) => {
            const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
            if (!m) return [128, 128, 128];
            return [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)];
          };
          const rgbToHsl = (r, g, b) => {
            r /= 255; g /= 255; b /= 255;
            const max = Math.max(r, g, b), min = Math.min(r, g, b);
            let h, s, l = (max + min) / 2;
            if (max === min) { h = s = 0; }
            else {
              const d = max - min;
              s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
              switch (max) {
                case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
                case g: h = ((b - r) / d + 2) / 6; break;
                case b: h = ((r - g) / d + 4) / 6; break;
              }
            }
            return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
          };
          const lightenHex = (hex, amt) => {
            let [r, g, b] = hexToRgb(hex);
            r = Math.min(255, r + amt); g = Math.min(255, g + amt); b = Math.min(255, b + amt);
            return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
          };
          const [h, s, l] = rgbToHsl(...hexToRgb(project.color));
          const glowHSL = `${h} ${s} ${Math.min(l + 15, 80)}`;
          const glowColors = [
            lightenHex(project.color, 80),
            lightenHex(project.color, 40),
            project.color,
          ];

          return (
            <BorderGlow
              key={project.id}
              glowColor={glowHSL}
              backgroundColor="transparent"
              borderRadius={0}
              glowRadius={30}
              glowIntensity={0.4}
              edgeSensitivity={20}
              coneSpread={15}
              colors={glowColors}
              fillOpacity={0.25}
            >
              <div
                ref={(el) => (cardRefs.current[i] = el)}
                style={{
                  ...styles.card,
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.015)'
                  e.currentTarget.style.paddingLeft = '16px'
                  const bar = e.currentTarget.querySelector('.color-bar')
                  if (bar) bar.style.opacity = '1'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.paddingLeft = '0'
                  const bar = e.currentTarget.querySelector('.color-bar')
                  if (bar) bar.style.opacity = '0'
                }}
              >
                <div style={styles.cardIndex}>0{i + 1}</div>
                <div style={styles.cardInfo}>
                  <div style={styles.cardCategory}>
                    {project.category} &mdash; {project.year}
                  </div>
                  <h3 style={styles.cardTitle}>{project.title}</h3>
                  <p style={styles.cardDesc}>{project.description}</p>
                  <div style={styles.tags}>
                    {project.tags.map((t) => (
                      <span key={t} style={styles.tag}>{t}</span>
                    ))}
                  </div>
                </div>

                {/* Preview area — all cards get TiltCard + image */}
                <TiltCard style={{ width: '100%', aspectRatio: '16/10' }}>
                  <div
                    style={{
                      ...styles.cardPreview,
                      borderColor: isExpanded
                        ? 'rgba(191, 174, 143, 0.3)'
                        : 'var(--border-subtle)',
                      background: isExpanded ? 'rgba(191,174,143,0.03)' : 'var(--bg-card)',
                    }}
                    onClick={() => handleCardClick(project.id)}
                  >
                    {/* Background screenshot */}
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          opacity: isExpanded ? 1 : 0,
                          transition: 'opacity 0.8s ease 0.4s',
                          zIndex: 1,
                        }}
                      />
                    ) : (
                      <div style={styles.previewPlaceholder}>
                        Project {project.id} Preview
                      </div>
                    )}

                    {/* 3D particle logo overlay */}
                    {project.particleShape && (
                      <ParticleLogo
                        ref={(el) => (logoRefs.current[project.id] = el)}
                        shape={project.particleShape}
                        color={project.color}
                      />
                    )}

                    {/* Color accent bar */}
                    <div
                      className="color-bar"
                      style={{
                        ...styles.colorBar,
                        background: project.color,
                        opacity: 1,
                      }}
                    />
                  </div>
                </TiltCard>
              </div>

              {/* Expanded detail panel */}
              {isExpanded && <ProjectDetail project={project} />}
            </BorderGlow>
          );
        })}
      </div>
    </section>
  );
}
