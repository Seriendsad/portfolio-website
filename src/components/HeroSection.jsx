import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import TextPressure from './TextPressure'

const styles = {
  wrapper: {
    position: 'relative',
    width: '100%',
    height: '100vh',
    minHeight: 700,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  bgImage: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
    zIndex: 0,
    opacity: 0.35,
  },
  bgOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(135deg, rgba(8,8,12,0.6) 0%, rgba(12,12,20,0.4) 50%, rgba(8,8,12,0.7) 100%)',
    zIndex: 1,
  },
  noise: {
    position: 'absolute',
    inset: 0,
    opacity: 0.2,
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E")`,
    backgroundRepeat: 'repeat',
    backgroundSize: '256px 256px',
    pointerEvents: 'none',
    zIndex: 2,
  },
  svgAccents: {
    position: 'absolute',
    inset: 0,
    zIndex: 2,
    pointerEvents: 'none',
    overflow: 'hidden',
  },
  heroGrid: {
    position: 'relative',
    zIndex: 3,
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: 60,
    width: '100%',
    maxWidth: '1400px',
    padding: '0 clamp(60px, 8vw, 140px)',
    alignItems: 'center',
    minHeight: '100vh',
  },
  textBlock: {
    paddingRight: 20,
  },
  tag: {
    fontFamily: 'var(--font-mono)',
    fontSize: 10,
    fontWeight: 500,
    letterSpacing: '0.3em',
    textTransform: 'uppercase',
    color: 'rgba(232, 232, 240, 0.3)',
    marginBottom: 24,
    visibility: 'hidden',
  },
  titleWrap: {
    position: 'relative',
    height: 'clamp(120px, 18vw, 260px)',
    visibility: 'hidden',
    overflow: 'hidden',
  },
  subtitle: {
    fontFamily: 'var(--font-body)',
    fontSize: 'clamp(13px, 1.2vw, 16px)',
    fontWeight: 300,
    lineHeight: 1.7,
    color: 'var(--text-secondary)',
    maxWidth: 440,
    marginBottom: 36,
    opacity: 0,
    visibility: 'hidden',
  },
  ctaWrap: {
    // wrapper for scale-in animation
    display: 'inline-block',
    visibility: 'hidden',
  },
  ctaButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    fontWeight: 400,
    letterSpacing: '0.1em',
    color: 'var(--text-primary)',
    padding: '10px 28px',
    borderRadius: 24,
    border: '1px solid rgba(255, 255, 255, 0.12)',
    background: 'rgba(255, 255, 255, 0.03)',
    cursor: 'pointer',
    transition: 'background 0.3s ease, border-color 0.3s ease',
  },
  scrollHint: {
    position: 'absolute',
    bottom: 36,
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 5,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6,
    opacity: 0,
  },
  scrollHintLine: {
    width: 1,
    height: 28,
    background: 'linear-gradient(180deg, rgba(255,255,255,0.3), transparent)',
  },
  scrollHintText: {
    fontFamily: 'var(--font-mono)',
    fontSize: 9,
    letterSpacing: '0.2em',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
  },
}

export default function HeroSection() {
  const tagRef = useRef(null)
  const titleWrapRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctaRef = useRef(null)
  const scrollRef = useRef(null)
  const bgRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

    // 1. Background slow zoom in
    if (bgRef.current) {
      tl.fromTo(bgRef.current, { scale: 1.08 }, { scale: 1, duration: 2.0, ease: 'power2.out' }, 0)
    }

    // 2. Tag line — character stagger
    if (tagRef.current) {
      tl.to(tagRef.current, { visibility: 'visible', duration: 0 }, 0.3)
      const tagText = tagRef.current.textContent || ''
      const chars = tagText.split('').map((c, i) => {
        const span = document.createElement('span')
        span.className = 'anim-char'
        span.textContent = c
        span.style.display = 'inline-block'
        return span
      })
      tagRef.current.textContent = ''
      chars.forEach((span) => tagRef.current.appendChild(span))

      tl.fromTo(
        tagRef.current.querySelectorAll('.anim-char'),
        { y: 20, opacity: 0, rotationX: -35 },
        { y: 0, opacity: 1, rotationX: 0, duration: 0.5, stagger: 0.025, ease: 'power3.out' },
        0.35
      )
    }

    // 3. Name — mask reveal (clip-path from bottom) + compression snap
    if (titleWrapRef.current) {
      tl.to(titleWrapRef.current, { visibility: 'visible', duration: 0 }, 0.65)
      tl.fromTo(
        titleWrapRef.current,
        { clipPath: 'inset(100% 0 0 0)', y: 80 },
        { clipPath: 'inset(0% 0 0 0)', y: 0, duration: 1.0, ease: 'power4.out' },
        0.65
      )
      // Compression: overshoot down then settle
      tl.to(titleWrapRef.current, { scaleY: 0.93, duration: 0.18, ease: 'power3.in' }, 1.3)
      tl.to(titleWrapRef.current, { scaleY: 1.04, duration: 0.3, ease: 'power2.out' }, 1.48)
      tl.to(titleWrapRef.current, { scaleY: 1, duration: 0.25, ease: 'power2.out' }, 1.78)
    }

    // 4. Subtitle — fade slide up
    if (subtitleRef.current) {
      tl.to(subtitleRef.current, { visibility: 'visible', duration: 0 }, 1.5)
      tl.fromTo(
        subtitleRef.current,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 0.6, duration: 0.9, ease: 'power3.out' },
        1.5
      )
    }

    // 5. CTA button — scale from 0
    if (ctaRef.current) {
      tl.to(ctaRef.current, { visibility: 'visible', duration: 0 }, 1.8)
      tl.fromTo(
        ctaRef.current,
        { scale: 0.5, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.7, ease: 'power4.out' },
        1.8
      )
    }

    // 6. Scroll hint — fade in
    if (scrollRef.current) {
      tl.to(scrollRef.current, { opacity: 0.3, duration: 1.0, ease: 'power2.out' }, 2.2)
    }
  }, [])

  return (
    <section style={styles.wrapper}>
      <img
        ref={bgRef}
        src="/星云.png"
        alt="Background"
        style={styles.bgImage}
      />
      <div style={styles.bgOverlay} />
      <div style={styles.noise} />

      <svg
        style={styles.svgAccents}
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M200 700 Q400 500 600 650 T1000 550"
          stroke="rgba(191, 174, 143, 0.06)"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M100 800 Q350 600 550 750 T900 600 T1200 700"
          stroke="rgba(191, 174, 143, 0.04)"
          strokeWidth="0.5"
          fill="none"
        />
        <path
          d="M800 200 Q900 350 1050 300 T1300 400"
          stroke="rgba(255, 255, 255, 0.03)"
          strokeWidth="0.5"
          fill="none"
        />
        <path
          d="M750 150 Q850 280 1000 250 T1350 350"
          stroke="rgba(255, 255, 255, 0.02)"
          strokeWidth="0.5"
          fill="none"
        />
      </svg>

      <div style={styles.heroGrid}>
        <div style={styles.textBlock}>
          <p ref={tagRef} style={styles.tag}>Creative Developer — Design x Engineering</p>

          <div ref={titleWrapRef} style={styles.titleWrap}>
            <TextPressure
              text="ZHIRUIFENG"
              textColor="var(--text-primary)"
              minFontSize={36}
            />
          </div>

          <p ref={subtitleRef} style={styles.subtitle}>
            2027 届应届毕业生，专注于创意前端与全栈开发。擅长将视觉表达融入工程实现，用代码构建有温度的交互体验。
          </p>

          <div ref={ctaRef} style={styles.ctaWrap}>
            <button
              style={styles.ctaButton}
              onClick={() =>
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
              }}
            >
              View Work ↗
            </button>
          </div>
        </div>
      </div>

      <div ref={scrollRef} style={styles.scrollHint}>
        <span style={styles.scrollHintText}>Scroll</span>
        <div style={styles.scrollHintLine} />
      </div>
    </section>
  )
}
