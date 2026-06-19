import { useEffect, useRef, useCallback } from 'react';

const dist = (a, b) => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return Math.sqrt(dx * dx + dy * dy);
};

const lerp = (a, b, t) => a + (b - a) * t;

const TextPressure = ({
  text = 'HELLO',
  textColor = '#ffffff',
  minFontSize = 36,
  className = '',
}) => {
  const containerRef = useRef(null);
  const spansRef = useRef([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const cursorRef = useRef({ x: -1000, y: -1000 });

  const chars = text.split('');

  const updateSizes = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const { width } = container.getBoundingClientRect();
    const fontSize = Math.max(width / (chars.length * 0.55), minFontSize);
    container.style.fontSize = `${fontSize}px`;
  }, [chars.length, minFontSize]);

  useEffect(() => {
    updateSizes();
    window.addEventListener('resize', updateSizes);
    return () => window.removeEventListener('resize', updateSizes);
  }, [updateSizes]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      cursorRef.current.x = e.clientX;
      cursorRef.current.y = e.clientY;
    };
    const handleTouchMove = (e) => {
      const t = e.touches[0];
      cursorRef.current.x = t.clientX;
      cursorRef.current.y = t.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  useEffect(() => {
    let rafId;
    const animate = () => {
      mouseRef.current.x = lerp(mouseRef.current.x, cursorRef.current.x, 0.08);
      mouseRef.current.y = lerp(mouseRef.current.y, cursorRef.current.y, 0.08);

      spansRef.current.forEach((span) => {
        if (!span) return;

        const rect = span.getBoundingClientRect();
        const charCenter = {
          x: rect.x + rect.width / 2,
          y: rect.y + rect.height / 2,
        };

        const d = dist(mouseRef.current, charCenter);
        const containerW = containerRef.current?.getBoundingClientRect().width || 800;
        const maxDist = containerW / 2.5;

        // Normalized proximity: 0 = far away, 1 = cursor right on the character
        const proximity = Math.max(0, 1 - d / maxDist);

        const scale = 1 + proximity * 0.25;
        const opacity = 0.35 + proximity * 0.65;
        const y = -proximity * 12;
        const weight = 300 + proximity * 400;

        const transform = `translateY(${y}px) scale(${scale})`;

        if (span.style.transform !== transform) {
          span.style.transform = transform;
        }
        if (span.style.opacity !== String(opacity)) {
          span.style.opacity = String(opacity);
        }
        if (span.style.fontWeight !== String(weight)) {
          span.style.fontWeight = String(weight);
        }
      });

      rafId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        fontFamily: "'Playfair Display', 'Noto Serif SC', Georgia, serif",
        fontWeight: 300,
        color: textColor,
        textTransform: 'uppercase',
        textAlign: 'center',
        whiteSpace: 'nowrap',
        userSelect: 'none',
        lineHeight: 1.1,
      }}
    >
      {chars.map((char, i) => (
        <span
          key={i}
          ref={(el) => (spansRef.current[i] = el)}
          style={{
            display: 'inline-block',
            transition: 'none',
            willChange: 'transform, opacity',
          }}
        >
          {char}
        </span>
      ))}
    </div>
  );
};

export default TextPressure;
