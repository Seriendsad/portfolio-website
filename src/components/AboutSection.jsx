import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Galaxy from './Galaxy'

gsap.registerPlugin(ScrollTrigger)

const styles = {
  section: {
    position: 'relative',
    padding: '160px 80px 120px',
    margin: '0 auto',
    overflow: 'hidden',
  },
  sectionInner: {
    position: 'relative',
    zIndex: 2,
    maxWidth: 'var(--max-width)',
    margin: '0 auto',
  },
  inner: {
    display: 'grid',
    gridTemplateColumns: '340px 1fr',
    gap: 120,
    alignItems: 'start',
  },
  leftColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: 48,
  },
  avatarWrap: {
    width: 200,
    height: 200,
    borderRadius: '50%',
    overflow: 'hidden',
    background: 'var(--bg-card)',
    border: '1px solid var(--border-subtle)',
    position: 'relative',
    visibility: 'hidden',
  },
  name: {
    fontFamily: 'var(--font-display)',
    fontSize: 28,
    fontWeight: 400,
    letterSpacing: '-0.01em',
    color: 'var(--text-primary)',
    marginBottom: 4,
  },
  nameEn: {
    fontFamily: 'var(--font-mono)',
    fontSize: 12,
    fontWeight: 400,
    letterSpacing: '0.08em',
    color: 'var(--text-tertiary)',
    marginBottom: 12,
  },
  role: {
    fontFamily: 'var(--font-mono)',
    fontSize: 12,
    fontWeight: 500,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: 'var(--accent)',
    opacity: 0.7,
  },
  contactList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
    fontFamily: 'var(--font-mono)',
    fontSize: 12,
    color: 'var(--text-secondary)',
    letterSpacing: '0.04em',
  },
  contactLabel: {
    color: 'var(--text-tertiary)',
    fontSize: 10,
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  contactValue: {
    color: 'var(--text-primary)',
    fontSize: 13,
    fontWeight: 400,
  },
  rightColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: 64,
  },
  intro: {
    maxWidth: 600,
    visibility: 'hidden',
  },
  introTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 36,
    fontWeight: 300,
    letterSpacing: '-0.015em',
    lineHeight: 1.35,
    color: 'var(--text-primary)',
    marginBottom: 32,
  },
  introText: {
    fontSize: 16,
    fontWeight: 300,
    lineHeight: 1.8,
    color: 'var(--text-secondary)',
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 32,
  },
  statItem: {
    padding: '28px 0',
    borderTop: '1px solid var(--border-subtle)',
    visibility: 'hidden',
  },
  statNumber: {
    fontFamily: 'var(--font-display)',
    fontSize: 48,
    fontWeight: 300,
    letterSpacing: '-0.02em',
    color: 'var(--text-primary)',
    lineHeight: 1,
    marginBottom: 10,
  },
  statLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: '0.08em',
    color: 'var(--text-tertiary)',
    textTransform: 'uppercase',
  },
  statAccent: { color: 'var(--accent)' },
}

export default function AboutSection() {
  const sectionRef = useRef(null)
  const labelRef = useRef(null)
  const avatarRef = useRef(null)
  const infoRef = useRef(null)
  const introRef = useRef(null)
  const statsRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section label — clip reveal
      ScrollTrigger.create({
        trigger: labelRef.current,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(labelRef.current,
            { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
            { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.8, ease: 'power3.out' }
          )
        },
        once: true,
      })

      // Avatar — rotate + scale reveal
      ScrollTrigger.create({
        trigger: avatarRef.current,
        start: 'top 82%',
        onEnter: () => {
          gsap.to(avatarRef.current, { visibility: 'visible', duration: 0 })
          gsap.fromTo(avatarRef.current,
            { scale: 0.6, rotate: -15, opacity: 0 },
            { scale: 1, rotate: 0, opacity: 1, duration: 0.9, ease: 'power4.out' }
          )
        },
        once: true,
      })

      // Info text — slide up
      if (infoRef.current) {
        ScrollTrigger.create({
          trigger: infoRef.current,
          start: 'top 84%',
          onEnter: () => {
            gsap.fromTo(infoRef.current,
              { y: 24, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
            )
          },
          once: true,
        })
      }

      // Intro heading + text
      ScrollTrigger.create({
        trigger: introRef.current,
        start: 'top 82%',
        onEnter: () => {
          gsap.to(introRef.current, { visibility: 'visible', duration: 0 })
          const heading = introRef.current.querySelector('h2')
          const text = introRef.current.querySelector('p')
          const tl = gsap.timeline()
          if (heading) {
            tl.fromTo(heading,
              { y: 36, scale: 1.08, opacity: 0 },
              { y: 0, scale: 1, opacity: 1, duration: 0.9, ease: 'power3.out' }
            )
          }
          if (text) {
            tl.fromTo(text,
              { y: 20, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' },
              '-=0.3'
            )
          }
        },
        once: true,
      })

      // Stats — stagger with count-up
      const statItems = statsRef.current?.querySelectorAll('.stat-item')
      if (statItems?.length) {
        ScrollTrigger.create({
          trigger: statsRef.current,
          start: 'top 85%',
          onEnter: () => {
            statItems.forEach((item) => {
              gsap.to(item, { visibility: 'visible', duration: 0 })
            })
            gsap.fromTo(statItems,
              { y: 36, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.7,
                stagger: 0.1,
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

  return (
    <section id="about" ref={sectionRef} style={styles.section}>
      <Galaxy
        density={1}
        glowIntensity={0.3}
        saturation={0}
        hueShift={140}
        mouseRepulsion={true}
        repulsionStrength={2}
        rotationSpeed={0.1}
        twinkleIntensity={0.3}
        starSpeed={0.5}
      />
      <div style={styles.sectionInner}>
        <p ref={labelRef} className="section-label" style={{ visibility: 'hidden' }}>About</p>
        <div style={styles.inner}>
          <div style={styles.leftColumn}>
            <div ref={avatarRef} style={styles.avatarWrap}>
              <img src="/vatar.jpg" alt="头像" style={{width:'100%',height:'100%',objectFit:'cover'}} />
            </div>
            <div ref={infoRef} style={{ opacity: 0 }}>
              <h3 style={styles.name}>植瑞锋</h3>
              <p style={styles.nameEn}>Zhi Ruifeng</p>
              <p style={styles.role}>Creative Developer</p>
            </div>
            <ul style={styles.contactList}>
              <li>
                <div style={styles.contactLabel}>Email</div>
                <div style={styles.contactValue}>18344485835@163.com</div>
              </li>
              <li>
                <div style={styles.contactLabel}>Phone</div>
                <div style={styles.contactValue}>183 4448 5835</div>
              </li>
              <li>
                <div style={styles.contactLabel}>Location</div>
                <div style={styles.contactValue}>中山 · 广州 · 深圳 · 佛山</div>
              </li>
            </ul>
          </div>

          <div style={styles.rightColumn}>
            <div ref={introRef} style={styles.intro}>
              <h2 style={styles.introTitle}>
                计算机科学背景的
                <br />
                创意开发者。
              </h2>
              <p style={styles.introText}>
                就读于广州应用科技学院计算机科学与技术专业，GPA 3.56（专业前 10%）。
                具备从需求分析到项目落地的全流程能力，熟练掌握 Vue 3、Spring Boot、GSAP
                与 Three.js 等技术栈。在多个实战项目中同时承担前端界面设计与后端架构开发，
                追求功能性与视觉表现力的统一。拥有优秀的逻辑思维与团队协作能力，
                曾获计算机学院辩论赛亚军、4C 大赛三等奖、创新创业大赛二等奖。
              </p>
            </div>
            <div ref={statsRef} style={styles.stats}>
              <div className="stat-item" style={styles.statItem}>
                <div style={{ ...styles.statNumber, ...styles.statAccent }}>3.56</div>
                <div style={styles.statLabel}>GPA / 专业前 10%</div>
              </div>
              <div className="stat-item" style={styles.statItem}>
                <div style={styles.statNumber}>3+</div>
                <div style={styles.statLabel}>核心项目</div>
              </div>
              <div className="stat-item" style={styles.statItem}>
                <div style={styles.statNumber}>56</div>
                <div style={styles.statLabel}>接口测试用例</div>
              </div>
              <div className="stat-item" style={styles.statItem}>
                <div style={styles.statNumber}>3</div>
                <div style={styles.statLabel}>竞赛获奖</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
