import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const orbs = [
  { top: '-15%', left: '-10%', w: 600, h: 600, color: 'rgba(59, 80, 160, 0.12)', dur: 8 },
  { bottom: '-20%', right: '-10%', w: 700, h: 700, color: 'rgba(80, 40, 100, 0.10)', dur: 10 },
  { top: '40%', left: '60%', w: 500, h: 500, color: 'rgba(30, 60, 120, 0.08)', dur: 12 },
];

export default function BackgroundGlow() {
  const orbsRef = useRef([]);

  useEffect(() => {
    orbsRef.current.forEach((el, i) => {
      if (!el) return;
      gsap.to(el, {
        scale: 1.8,
        opacity: 0.06,
        duration: orbs[i].dur,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {orbs.map((o, i) => (
        <div
          key={i}
          ref={(el) => (orbsRef.current[i] = el)}
          style={{
            position: 'absolute',
            top: o.top,
            left: o.left,
            right: o.right,
            bottom: o.bottom,
            width: o.w,
            height: o.h,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${o.color} 0%, transparent 70%)`,
            filter: 'blur(120px)',
            opacity: 0.15,
            transform: 'scale(1)',
          }}
        />
      ))}
    </div>
  );
}
