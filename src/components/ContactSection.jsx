import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const styles = {
  wrapper: {
    position: 'relative', width: '100%', minHeight: '100vh',
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    justifyContent: 'center', padding: '120px 80px', overflow: 'hidden',
  },
  videoBg: {
    position: 'absolute', inset: 0, width: '100%', height: '100%',
    objectFit: 'cover', pointerEvents: 'none', zIndex: 0,
  },
  videoOverlay: {
    position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
    background: `
      radial-gradient(ellipse 60% 50% at 50% 50%, rgba(191, 174, 143, 0.04) 0%, transparent 60%),
      linear-gradient(180deg, rgba(6,6,9,0.65) 0%, rgba(10,10,20,0.45) 50%, rgba(6,6,9,0.78) 100%)
    `,
  },
  noise: {
    position: 'absolute', inset: 0, opacity: 0.15,
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E")`,
    backgroundRepeat: 'repeat', backgroundSize: '256px 256px', pointerEvents: 'none',
  },
  topLine: { position: 'absolute', top: 0, left: 80, right: 80, height: 1, background: 'var(--border-subtle)' },
  content: { position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: 640 },
  tag: {
    fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 500,
    letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--accent)',
    opacity: 0.7, marginBottom: 40, visibility: 'hidden',
  },
  heading: {
    fontFamily: 'var(--font-display)', fontSize: 'clamp(40px, 5.5vw, 72px)',
    fontWeight: 300, letterSpacing: '-0.02em', lineHeight: 1.12,
    color: 'var(--text-primary)', marginBottom: 28, visibility: 'hidden',
  },
  subtext: {
    fontSize: 18, fontWeight: 300, lineHeight: 1.7, color: 'var(--text-secondary)',
    marginBottom: 56, visibility: 'hidden',
  },
  contactInfo: { display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 48 },
  contactRow: {
    fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 400,
    color: 'var(--text-primary)', letterSpacing: '0.04em', visibility: 'hidden',
  },
  contactLabel: {
    color: 'var(--text-tertiary)', fontSize: 10, letterSpacing: '0.15em',
    textTransform: 'uppercase', marginRight: 6,
  },
  ctaWrap: { display: 'inline-block', visibility: 'hidden' },
  cta: {
    fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 500,
    letterSpacing: '0.08em', color: '#0a0a10', background: 'var(--accent)',
    padding: '16px 40px', borderRadius: 24, cursor: 'pointer',
    transition: 'transform 0.3s ease', boxShadow: '0 4px 24px rgba(191, 174, 143, 0.12)',
  },
  footer: {
    position: 'absolute', bottom: 40, left: 80, right: 80, zIndex: 2,
    display: 'flex', justifyContent: 'space-between',
    fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.08em', color: 'var(--text-tertiary)',
  },
}

export default function ContactSection() {
  const sectionRef = useRef(null)
  const tagRef = useRef(null)
  const headingRef = useRef(null)
  const subtextRef = useRef(null)
  const contactRowsRef = useRef([])
  const ctaRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      })

      // Tag — clip reveal
      tl.to(tagRef.current, { visibility: 'visible', duration: 0 })
        .fromTo(tagRef.current,
          { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
          { clipPath: 'inset(0 0% 0 0)', opacity: 0.7, duration: 0.7, ease: 'power3.out' }
        )

      // Heading — scale compress then settle
      tl.to(headingRef.current, { visibility: 'visible', duration: 0 })
        .fromTo(headingRef.current,
          { scale: 1.15, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.9, ease: 'power3.out' },
          '-=0.3'
        )

      // Subtext — slide up
      tl.to(subtextRef.current, { visibility: 'visible', duration: 0 })
        .fromTo(subtextRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' },
          '-=0.4'
        )

      // Contact rows — slide in from left, staggered
      const rows = contactRowsRef.current.filter(Boolean)
      rows.forEach((row) => tl.to(row, { visibility: 'visible', duration: 0 }, '-=0.4'))
      tl.fromTo(
        rows,
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: 'power3.out' },
        '-=0.2'
      )

      // CTA — scale from 0
      tl.to(ctaRef.current, { visibility: 'visible', duration: 0 })
        .fromTo(ctaRef.current,
          { scale: 0.6, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.7, ease: 'power4.out' },
          '-=0.2'
        )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="contact" ref={sectionRef} style={styles.wrapper}>
      <video autoPlay loop muted playsInline src="/传送门.mp4" style={styles.videoBg} />
      <div style={styles.videoOverlay} />
      <div style={styles.noise} />
      <div style={styles.topLine} />

      <div style={styles.content}>
        <p ref={tagRef} style={styles.tag}>Let&apos;s Collaborate</p>
        <h2 ref={headingRef} style={styles.heading}>
          Start a<br />conversation.
        </h2>
        <p ref={subtextRef} style={styles.subtext}>如果你有一个想法，</p>
        <div style={styles.contactInfo}>
          {[
            { label: 'Email', value: '18344485835@163.com' },
            { label: 'Phone', value: '183 4448 5835' },
            { label: 'Location', value: '中山·广州·深圳·佛山' },
          ].map((item, i) => (
            <div
              key={item.label}
              ref={(el) => (contactRowsRef.current[i] = el)}
              style={styles.contactRow}
            >
              <span style={styles.contactLabel}>{item.label}</span>
              {item.value}
            </div>
          ))}
        </div>
        <div ref={ctaRef} style={styles.ctaWrap}>
          <button
            style={styles.cta}
            onClick={() => (window.location.href = 'mailto:18344485835@163.com')}
          >
            发送邮件联系
          </button>
        </div>
      </div>

      <div style={styles.footer}>
        <span>&copy; 2026 植瑞锋</span>
        <span>Design &amp; Code with care</span>
      </div>
    </section>
  );
}
