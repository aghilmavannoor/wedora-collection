import React, { useEffect, useRef } from 'react';

/**
 * Ambient Interactive Starfield Canvas & Night Sky Parallax Engine:
 * - Multi-depth twinkling stars reacting gently to scroll position (parallax)
 * - Soft luminous moving moonlight orb drifting smoothly down/across with scroll
 * - Interactive champagne-gold constellation filaments near desktop pointer
 * - On-demand golden shooting stars fired via window event `dn:shooting-star`
 */
export default function CelestialSkyCanvas({ scroller }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -999, y: -999, active: false });
  const scrollRatioRef = useRef(0);
  const shootingStarsRef = useRef([]);

  useEffect(() => {
    const target = scroller || window;
    const onScroll = () => {
      if (scroller) {
        const max = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
        scrollRatioRef.current = scroller.scrollTop / max;
      } else {
        const max = Math.max(
          1,
          document.documentElement.scrollHeight - document.documentElement.clientHeight
        );
        scrollRatioRef.current = window.scrollY / max;
      }
    };
    onScroll();
    target.addEventListener('scroll', onScroll, { passive: true });
    return () => target.removeEventListener('scroll', onScroll);
  }, [scroller]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = Math.max(480, window.innerHeight);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Deterministic starfield layers for calm luxury atmosphere (no heavy neon spam)
    const stars = Array.from({ length: 110 }, (_, idx) => {
      const layer = idx % 3;
      return {
        xRatio: ((idx * 73) % 997) / 997,
        yRatio: ((idx * 239) % 991) / 991,
        radius: layer === 2 ? 1.55 : layer === 1 ? 1.05 : 0.65,
        depth: layer === 2 ? 95 : layer === 1 ? 52 : 24,
        phase: (idx * 0.7) % (Math.PI * 2),
        speed: 0.015 + (idx % 5) * 0.004,
        warm: idx % 4 === 0,
      };
    });

    const spawnShootingStar = () => {
      const startX = width * (0.15 + Math.random() * 0.65);
      const startY = height * (0.06 + Math.random() * 0.34);
      shootingStarsRef.current.push({
        x: startX,
        y: startY,
        vx: 9 + Math.random() * 4,
        vy: 3.4 + Math.random() * 1.8,
        life: 0,
        maxLife: 42,
      });
    };

    const onTriggerShoot = () => spawnShootingStar();
    window.addEventListener('dn:shooting-star', onTriggerShoot);

    // Occasional gentle ambient shooting star
    const periodicShoot = setInterval(() => {
      if (Math.random() > 0.45 && shootingStarsRef.current.length < 2) {
        spawnShootingStar();
      }
    }, 6800);

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('mouseleave', onPointerLeave);

    let tick = 0;

    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      const sr = scrollRatioRef.current;

      // Subtle slowly drifting celestial moon halo in viewport background
      const moonX = width * (0.84 - sr * 0.16);
      const moonY = height * (0.16 + sr * 0.18);
      const moonGlow = ctx.createRadialGradient(moonX, moonY, 6, moonX, moonY, 210);
      moonGlow.addColorStop(0, 'rgba(255, 247, 226, 0.13)');
      moonGlow.addColorStop(0.45, 'rgba(229, 206, 154, 0.05)');
      moonGlow.addColorStop(1, 'rgba(5, 8, 22, 0)');
      ctx.fillStyle = moonGlow;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 210, 0, Math.PI * 2);
      ctx.fill();

      // Twinkling parallax stars & interactive cursor constellations
      const resolvedStars = [];
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const sx = s.xRatio * width;
        const rawY = s.yRatio * height - sr * s.depth;
        const sy = ((rawY % height) + height) % height;
        const alpha = 0.28 + 0.56 * (0.5 + 0.5 * Math.sin(tick * s.speed + s.phase));

        ctx.fillStyle = s.warm
          ? `rgba(229, 206, 154, ${alpha.toFixed(3)})`
          : `rgba(232, 240, 255, ${(alpha * 0.86).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.radius, 0, Math.PI * 2);
        ctx.fill();

        if (pointerRef.current.active) {
          const dx = sx - pointerRef.current.x;
          const dy = sy - pointerRef.current.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 135 * 135) {
            resolvedStars.push({ sx, sy, dist: Math.sqrt(distSq) });
          }
        }
      }

      // Draw fine gold interactive constellation filaments near cursor
      if (resolvedStars.length > 0) {
        ctx.lineWidth = 0.65;
        for (let i = 0; i < resolvedStars.length; i += 1) {
          const a = resolvedStars[i];
          const opacity = Math.max(0, (1 - a.dist / 135) * 0.42);
          ctx.strokeStyle = `rgba(229, 206, 154, ${opacity.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(pointerRef.current.x, pointerRef.current.y);
          ctx.lineTo(a.sx, a.sy);
          ctx.stroke();

          if (i + 1 < resolvedStars.length) {
            const b = resolvedStars[i + 1];
            const pairDist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
            if (pairDist < 105) {
              ctx.strokeStyle = `rgba(229, 206, 154, ${(opacity * 0.65).toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(b.sx, b.sy);
              ctx.stroke();
            }
          }
        }
      }

      // Render active golden shooting stars
      for (let i = shootingStarsRef.current.length - 1; i >= 0; i -= 1) {
        const st = shootingStarsRef.current[i];
        st.x += st.vx;
        st.y += st.vy;
        st.life += 1;

        const progress = st.life / st.maxLife;
        const tailAlpha = progress < 0.3 ? progress / 0.3 : 1 - (progress - 0.3) / 0.7;

        const tailX = st.x - st.vx * 7.5;
        const tailY = st.y - st.vy * 7.5;
        const grad = ctx.createLinearGradient(tailX, tailY, st.x, st.y);
        grad.addColorStop(0, 'rgba(229, 206, 154, 0)');
        grad.addColorStop(1, `rgba(255, 245, 214, ${Math.max(0, tailAlpha * 0.92).toFixed(3)})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(st.x, st.y);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 247, 226, ${Math.max(0, tailAlpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, 1.8, 0, Math.PI * 2);
        ctx.fill();

        if (st.life >= st.maxLife) {
          shootingStarsRef.current.splice(i, 1);
        }
      }

      if (!reducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      render();
    } else {
      animId = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(periodicShoot);
      window.removeEventListener('resize', resize);
      window.removeEventListener('dn:shooting-star', onTriggerShoot);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'sticky',
        top: 0,
        display: 'block',
        width: '100%',
        height: '100vh',
        marginBottom: '-100vh',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}
