import { useState, useEffect } from 'react'

const styles = {
  nav: {
    position: 'fixed',
    top: 20,
    left: 0,
    right: 0,
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 80px',
    transition: 'top 0.4s ease',
  },
  pill: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 48,
    padding: '10px 16px 10px 24px',
    height: 48,
    background: 'rgba(255, 255, 255, 0.04)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    borderRadius: 24,
    transition: 'background 0.4s ease, border-color 0.4s ease',
    maxWidth: 'calc(100vw - 160px)',
  },
  pillScrolled: {
    background: 'rgba(255, 255, 255, 0.06)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  logoDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: 'var(--accent)',
    opacity: 0.7,
  },
  logoText: {
    fontFamily: 'var(--font-mono)',
    fontSize: 13,
    fontWeight: 500,
    letterSpacing: '0.12em',
    color: 'var(--text-primary)',
  },
  navLinksInner: {
    display: 'flex',
    alignItems: 'center',
    gap: 32,
    listStyle: 'none',
  },
  navLinkInner: {
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    fontWeight: 400,
    letterSpacing: '0.08em',
    color: 'var(--text-secondary)',
    transition: 'color 0.25s ease',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    padding: '6px 0',
  },
  navLinkActive: {
    color: 'var(--text-primary)',
  },
  contactBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: '0.08em',
    color: 'var(--accent)',
    padding: '6px 16px',
    border: '1px solid rgba(191, 174, 143, 0.15)',
    borderRadius: 20,
    transition: 'background 0.3s ease, border-color 0.3s ease, transform 0.2s ease',
    cursor: 'pointer',
    background: 'transparent',
  },
  arrowIcon: {
    transition: 'transform 0.25s ease',
    display: 'inline-block',
  },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = ['about', 'projects', 'skills', 'contact'];
    const handleScrollSpy = () => {
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  const scrollTo = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const pillStyle = {
    ...styles.pill,
    ...(scrolled ? styles.pillScrolled : {}),
  };

  return (
    <nav style={styles.nav}>
      <div style={pillStyle}>
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={styles.logoContainer}
        >
          <span style={styles.logoDot} />
          <span style={styles.logoText}>ZRF</span>
        </button>

        {/* Nav Links */}
        <ul style={styles.navLinksInner}>
          <li>
            <button
              style={{
                ...styles.navLinkInner,
                ...(activeSection === 'about' ? styles.navLinkActive : {}),
              }}
              onClick={() => scrollTo('about')}
            >
              关于
            </button>
          </li>

          <li>
            <button
              style={{
                ...styles.navLinkInner,
                ...(activeSection === 'projects' ? styles.navLinkActive : {}),
              }}
              onClick={() => scrollTo('projects')}
            >
              作品
            </button>
          </li>

          <li>
            <button
              style={{
                ...styles.navLinkInner,
                ...(activeSection === 'skills' ? styles.navLinkActive : {}),
              }}
              onClick={() => scrollTo('skills')}
            >
              技能
            </button>
          </li>
        </ul>

        {/* Contact CTA */}
        <button
          style={styles.contactBtn}
          onClick={() => scrollTo('contact')}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(191, 174, 143, 0.08)';
            e.currentTarget.style.borderColor = 'rgba(191, 174, 143, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.borderColor = 'rgba(191, 174, 143, 0.15)';
          }}
        >
          联系
          <span style={styles.arrowIcon}>↗</span>
        </button>
      </div>
    </nav>
  );
}
