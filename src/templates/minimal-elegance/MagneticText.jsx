import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Subtle desktop magnetic typography wrapper.
 * Pulls display headings gently toward the pointer on fine-pointer devices.
 */
export default function MagneticText({ children, className = '', strength = 0.22, style = {} }) {
  const elRef = useRef(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el || typeof window === 'undefined') return undefined;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      const clampedX = Math.max(-18, Math.min(18, relX * strength));
      const clampedY = Math.max(-12, Math.min(12, relY * strength));

      gsap.to(el, {
        x: clampedX,
        y: clampedY,
        duration: 0.45,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    const handleLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: 'elastic.out(1, 0.5)',
        overwrite: 'auto',
      });
    };

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, [strength]);

  return (
    <div
      ref={elRef}
      data-me-interactive="true"
      className={className}
      style={{ display: 'inline-block', willChange: 'transform', ...style }}
    >
      {children}
    </div>
  );
}
