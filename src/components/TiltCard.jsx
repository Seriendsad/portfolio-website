import { useRef, useState, useCallback } from 'react';

const TiltCard = ({ children, style = {}, className = '' }) => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const rafRef = useRef(null);
  const targetRef = useRef({ rx: 0, ry: 0 });

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    targetRef.current.rx = y * -20; // tilt up/down (negative so tilt toward mouse)
    targetRef.current.ry = x * 20;  // tilt left/right
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (rafRef.current) return;
    const lerp = () => {
      setTilt((prev) => ({
        rx: prev.rx + (targetRef.current.rx - prev.rx) * 0.08,
        ry: prev.ry + (targetRef.current.ry - prev.ry) * 0.08,
      }));
      rafRef.current = requestAnimationFrame(lerp);
    };
    rafRef.current = requestAnimationFrame(lerp);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    targetRef.current.rx = 0;
    targetRef.current.ry = 0;
    setTilt({ rx: 0, ry: 0 });
  }, []);

  return (
    <div
      ref={cardRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '800px',
        ...style,
      }}
    >
      <div
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 0.1s ease-out',
          width: '100%',
          height: '100%',
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default TiltCard;
