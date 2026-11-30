import React, { useEffect, useRef } from 'react';

/**
 * Distinct live HTML5 Canvas ambient particle engine per invitation theme:
 * - 'petals': drifting blush & cream rose petals
 * - 'goldDust': rising warm golden diya sparks
 * - 'starlight': twinkling night stars + drifting fireflies
 * - 'leaves': gently swaying sage olive leaves
 * - 'confetti': joyful marigold & coral celebration petals/ribbons
 */
export default function ParticleCanvas({ mode = 'petals', active = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const count = mode === 'starlight' ? 56 : 28;
    const items = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size:
        mode === 'starlight'
          ? 1 + Math.random() * 2.4
          : mode === 'goldDust'
            ? 1.5 + Math.random() * 3
            : 5 + Math.random() * 7,
      vx: (Math.random() - 0.5) * (mode === 'confetti' ? 1.4 : 0.65),
      vy:
        mode === 'goldDust'
          ? -(0.35 + Math.random() * 0.7)
          : mode === 'starlight'
            ? (Math.random() - 0.5) * 0.2
            : 0.45 + Math.random() * 0.9,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.03,
      alpha: 0.35 + Math.random() * 0.55,
      twinkle: idx * 0.4,
      colorIdx: idx % 4,
    }));

    const palettes = {
      petals: ['#E7AEB4', '#F4CFD2', '#D88D96', '#FFF2EE'],
      goldDust: ['#F7DE98', '#E2B44B', '#FFF5CE', '#D49A30'],
      starlight: ['#FFF7D6', '#E8D5A7', '#B8C9FF', '#FFE49E'],
      leaves: ['#7C9274', '#9CB08E', '#B87A5D', '#62785B'],
      confetti: ['#F5A623', '#EA6F66', '#3B8A66', '#FFD166'],
    };
    const colors = palettes[mode] || palettes.petals;

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of items) {
        p.x += p.vx + Math.sin(p.angle) * 0.25;
        p.y += p.vy;
        p.angle += p.spin;
        p.twinkle += 0.04;

        if (p.y > height + 20) {
          p.y = -15;
          p.x = Math.random() * width;
        }
        if (p.y < -20) {
          p.y = height + 15;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -15;
        if (p.x < -20) p.x = width + 15;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = colors[p.colorIdx];

        if (mode === 'starlight') {
          ctx.globalAlpha = 0.28 + Math.abs(Math.sin(p.twinkle)) * 0.72;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (mode === 'goldDust') {
          ctx.globalAlpha = 0.25 + Math.abs(Math.sin(p.twinkle)) * 0.6;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (mode === 'confetti') {
          ctx.globalAlpha = p.alpha;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.55);
        } else {
          // Organic rose petal or olive leaf shape
          ctx.globalAlpha = p.alpha;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [mode, active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}
