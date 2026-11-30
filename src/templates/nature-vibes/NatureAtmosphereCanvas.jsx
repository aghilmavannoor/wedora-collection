import React, { useEffect, useRef } from 'react';

/**
 * Sticky Atmospheric Canvas for Nature Vibes:
 * - Warm canopy sunlight beam whose position & golden warmth evolves smoothly with scroll
 * - Natural drifting olive & sage leaves gently fluttering down
 * - Soft high-altitude clouds + occasional distant birds gliding across
 * - Translucent water ripple rings dispatched via `nv:ripple` events on section transitions/clicks
 */
export default function NatureAtmosphereCanvas({ scroller }) {
  const canvasRef = useRef(null);
  const scrollRatioRef = useRef(0);
  const ripplesRef = useRef([]);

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

    // Deterministic gentle falling leaves
    const leaves = Array.from({ length: 18 }, (_, i) => ({
      x: ((i * 173) % 100) / 100,
      y: ((i * 97) % 100) / 100,
      size: 6 + (i % 4) * 2.2,
      speedY: 0.00055 + (i % 3) * 0.00022,
      phase: i * 1.1,
      rot: i * 0.6,
      rotSpeed: (i % 2 === 0 ? 1 : -1) * 0.012,
      tone: i % 3 === 0 ? '#8CA282' : i % 3 === 1 ? '#6A8062' : '#B79C79',
    }));

    // Soft clouds & birds
    const birds = [
      { x: -0.1, y: 0.14, speed: 0.0007, scale: 1 },
      { x: -0.15, y: 0.17, speed: 0.00068, scale: 0.8 },
    ];

    const onRipple = (e) => {
      const cx = e?.detail?.x ?? width * 0.5;
      const cy = e?.detail?.y ?? height * 0.52;
      ripplesRef.current.push({ x: cx, y: cy, r: 8, alpha: 0.36 });
      if (ripplesRef.current.length > 4) ripplesRef.current.shift();
    };

    window.addEventListener('nv:ripple', onRipple);

    let tick = 0;
    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      const sr = scrollRatioRef.current;

      // Dynamic Sunlight Warmth Shifting Along Scroll Trajectory
      const sunX = width * (0.18 + sr * 0.64);
      const sunY = height * (0.14 + Math.sin(sr * Math.PI) * 0.12);
      const sunGrad = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, width * 0.56);
      sunGrad.addColorStop(0, `rgba(255, 236, 186, ${(0.28 + sr * 0.1).toFixed(2)})`);
      sunGrad.addColorStop(0.45, 'rgba(245, 224, 175, 0.11)');
      sunGrad.addColorStop(1, 'rgba(250, 247, 240, 0)');
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, width, height);

      // Gentle occasional silhouette birds flying overhead
      birds.forEach((b, idx) => {
        b.x += b.speed;
        if (b.x > 1.15) b.x = -0.12;
        const bx = b.x * width;
        const by = b.y * height + Math.sin(tick * 0.03 + idx) * 6;
        const wing = Math.sin(tick * 0.11 + idx * 1.4) * 3.5;

        ctx.strokeStyle = 'rgba(66, 84, 61, 0.32)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(bx - 9 * b.scale, by - wing);
        ctx.quadraticCurveTo(bx - 4 * b.scale, by - 5 * b.scale, bx, by);
        ctx.quadraticCurveTo(bx + 4 * b.scale, by - 5 * b.scale, bx + 9 * b.scale, by - wing);
        ctx.stroke();
      });

      // Natural Falling Olive Leaves
      leaves.forEach((lf) => {
        lf.y += lf.speedY;
        lf.rot += lf.rotSpeed;
        if (lf.y > 1.08) {
          lf.y = -0.06;
        }
        const px = lf.x * width + Math.sin(tick * 0.018 + lf.phase) * 26;
        const py = ((lf.y * height - sr * 48) % (height + 40) + height + 40) % (height + 40) - 20;

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(lf.rot);
        ctx.globalAlpha = 0.56;
        ctx.fillStyle = lf.tone;
        ctx.beginPath();
        ctx.moveTo(0, -lf.size);
        ctx.quadraticCurveTo(lf.size * 0.65, 0, 0, lf.size);
        ctx.quadraticCurveTo(-lf.size * 0.65, 0, 0, -lf.size);
        ctx.fill();
        ctx.restore();
      });

      // Expanding Water Ripple Rings on Section Transitions
      for (let i = ripplesRef.current.length - 1; i >= 0; i -= 1) {
        const rp = ripplesRef.current[i];
        rp.r += 2.2;
        rp.alpha *= 0.965;
        ctx.strokeStyle = `rgba(115, 136, 109, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();

        if (rp.alpha < 0.015) {
          ripplesRef.current.splice(i, 1);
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
      window.removeEventListener('resize', resize);
      window.removeEventListener('nv:ripple', onRipple);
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
