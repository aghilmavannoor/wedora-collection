import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HEART_CONSTELLATION_STARS = [
  { x: 210, y: 122 },
  { x: 176, y: 84 },
  { x: 136, y: 74 },
  { x: 102, y: 98 },
  { x: 106, y: 142 },
  { x: 146, y: 184 },
  { x: 210, y: 224 },
  { x: 274, y: 184 },
  { x: 314, y: 142 },
  { x: 318, y: 98 },
  { x: 284, y: 74 },
  { x: 244, y: 84 },
  { x: 210, y: 122 },
];

/**
 * Section 1: Couple Introduction
 * Two glowing circular portrait frames appear separated with stars travelling
 * along luminous arcs between them, gradually moving inward together into one
 * celestial composition encircled by a subtle glowing heart-shaped constellation.
 */
export default function NightCoupleIntro({ scroller, onReplayOpening, onOpenPhoto }) {
  const sectionRef = useRef(null);
  const leftOrbRef = useRef(null);
  const rightOrbRef = useRef(null);
  const heartPathRef = useRef(null);
  const heartStarsRef = useRef([]);
  const transitStarsRef = useRef([]);
  const titleBlockRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stars continuously travel back and forth along luminous bridge between frames
      transitStarsRef.current.filter(Boolean).forEach((star, idx) => {
        gsap.fromTo(
          star,
          { x: idx % 2 === 0 ? -95 : 95, y: idx % 2 === 0 ? 12 : -12, opacity: 0 },
          {
            x: idx % 2 === 0 ? 95 : -95,
            y: idx % 2 === 0 ? -12 : 12,
            keyframes: [
              { opacity: 0.9, duration: 1.1 },
              { opacity: 0, duration: 1.1 },
            ],
            duration: 2.2,
            delay: idx * 0.55,
            repeat: -1,
            ease: 'sine.inOut',
          }
        );
      });

      const heartPath = heartPathRef.current;
      const heartLen = heartPath ? heartPath.getTotalLength() : 500;
      if (heartPath) {
        heartPath.style.strokeDasharray = `${heartLen}`;
        heartPath.style.strokeDashoffset = `${heartLen}`;
      }

      // Main choreography: orbs enter separated, then glide gradually together & unite under heart constellation
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        leftOrbRef.current,
        { x: -82, scale: 0.86, opacity: 0 },
        { x: -34, scale: 1, opacity: 1, duration: 1.05 },
        0.1
      )
        .fromTo(
          rightOrbRef.current,
          { x: 82, scale: 0.86, opacity: 0 },
          { x: 34, scale: 1, opacity: 1, duration: 1.05 },
          0.1
        )
        // Gradual mutual convergence toward a single unified centerpiece
        .to(leftOrbRef.current, { x: 8, duration: 1.25, ease: 'power2.inOut' }, 1.05)
        .to(rightOrbRef.current, { x: -8, duration: 1.25, ease: 'power2.inOut' }, 1.05)
        // Trace subtle glowing heart-shaped constellation connecting them
        .to(
          heartPath,
          { strokeDashoffset: 0, duration: 1.35, ease: 'power2.inOut' },
          1.35
        )
        .fromTo(
          heartStarsRef.current.filter(Boolean),
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, stagger: 0.06, duration: 0.35, ease: 'back.out(2)' },
          1.3
        )
        .fromTo(
          titleBlockRef.current?.querySelectorAll('.dn-hero-reveal'),
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.14, duration: 0.85 },
          1.2
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [scroller]);

  const heartPolyline = HEART_CONSTELLATION_STARS.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 2,
        padding: 'clamp(34px, 5vw, 56px) clamp(18px, 4vw, 48px) clamp(64px, 8vw, 100px)',
        borderBottom: '1px solid rgba(229, 206, 154, 0.14)',
      }}
    >
      {/* Top Minimal Celestial Header Bar */}
      <div
        style={{
          maxWidth: 1080,
          margin: '0 auto 38px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
          paddingBottom: 14,
          borderBottom: '1px solid rgba(229, 206, 154, 0.16)',
        }}
      >
        <div
          className="dn-sans"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontSize: 10,
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: 'var(--dn-gold)',
          }}
        >
          <span>Nocturne N° 05</span>
          <span style={{ opacity: 0.45 }}>•</span>
          <span>Powai Lakeside</span>
        </div>

        <button
          type="button"
          onClick={onReplayOpening}
          className="dn-sans"
          style={{
            background: 'rgba(12, 18, 46, 0.72)',
            border: '1px solid rgba(229, 206, 154, 0.36)',
            color: 'var(--dn-gold)',
            padding: '7px 16px',
            borderRadius: 999,
            fontSize: 10,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            cursor: 'pointer',
          }}
        >
          Replay Midnight Seal
        </button>
      </div>

      {/* Twin Glowing Circular Portrait Stage + Heart Constellation */}
      <div style={{ maxWidth: 980, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
        <div
          style={{
            position: 'relative',
            minHeight: 330,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 28,
          }}
        >
          {/* Subtle Glowing Heart-Shaped Constellation & Travelling Star Bridge */}
          <svg
            viewBox="0 0 420 260"
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -52%)',
              width: 'min(92vw, 440px)',
              height: 'auto',
              pointerEvents: 'none',
              zIndex: 4,
            }}
          >
            <defs>
              <filter id="dnSoftGoldGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Heart-shaped constellation connecting filaments */}
            <path
              ref={heartPathRef}
              d={`M ${heartPolyline.replaceAll(' ', ' L ')}`}
              fill="none"
              stroke="rgba(229, 206, 154, 0.65)"
              strokeWidth="1"
              strokeDasharray="2 3"
              filter="url(#dnSoftGoldGlow)"
            />

            {/* Heart constellation pinpoint stars */}
            {HEART_CONSTELLATION_STARS.slice(0, -1).map((pt, idx) => (
              <circle
                key={`${pt.x}-${pt.y}`}
                ref={(el) => {
                  heartStarsRef.current[idx] = el;
                }}
                cx={pt.x}
                cy={pt.y}
                r={idx === 0 || idx === 6 ? 2.8 : 2}
                fill="#FFF7E2"
                filter="url(#dnSoftGoldGlow)"
              />
            ))}

            {/* Stars travelling gracefully between the two orbs */}
            {[0, 1, 2, 3].map((idx) => (
              <circle
                key={idx}
                ref={(el) => {
                  transitStarsRef.current[idx] = el;
                }}
                cx="210"
                cy="145"
                r="2.2"
                fill="#E5CE9A"
                filter="url(#dnSoftGoldGlow)"
              />
            ))}
          </svg>

          {/* Left Glowing Circular Orb — Tara */}
          <button
            ref={leftOrbRef}
            type="button"
            onClick={() => onOpenPhoto && onOpenPhoto(0)}
            aria-label="Inspect Tara and Rohan portrait"
            style={{
              position: 'relative',
              zIndex: 2,
              width: 'clamp(158px, 34vw, 232px)',
              height: 'clamp(158px, 34vw, 232px)',
              borderRadius: '50%',
              padding: 5,
              border: '1px solid rgba(229, 206, 154, 0.65)',
              background:
                'radial-gradient(circle, rgba(229,206,154,0.22) 0%, rgba(12,18,46,0.9) 76%)',
              boxShadow:
                '0 0 42px rgba(229, 206, 154, 0.22), inset 0 0 22px rgba(255, 247, 226, 0.16)',
              cursor: 'pointer',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                overflow: 'hidden',
              }}
            >
              <img
                src="/images/gallery/t06-couple.jpg"
                alt="Tara beneath warm starlight"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: '36% 48%',
                  transform: 'scale(1.55)',
                  transformOrigin: '38% 48%',
                  display: 'block',
                }}
              />
            </div>
          </button>

          {/* Right Glowing Circular Orb — Rohan */}
          <button
            ref={rightOrbRef}
            type="button"
            onClick={() => onOpenPhoto && onOpenPhoto(0)}
            aria-label="Inspect Rohan and Tara portrait"
            style={{
              position: 'relative',
              zIndex: 3,
              width: 'clamp(158px, 34vw, 232px)',
              height: 'clamp(158px, 34vw, 232px)',
              borderRadius: '50%',
              padding: 5,
              border: '1px solid rgba(229, 206, 154, 0.65)',
              background:
                'radial-gradient(circle, rgba(229,206,154,0.22) 0%, rgba(12,18,46,0.9) 76%)',
              boxShadow:
                '0 0 42px rgba(229, 206, 154, 0.22), inset 0 0 22px rgba(255, 247, 226, 0.16)',
              cursor: 'pointer',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                overflow: 'hidden',
              }}
            >
              <img
                src="/images/gallery/t06-couple.jpg"
                alt="Rohan beneath warm starlight"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: '64% 46%',
                  transform: 'scale(1.55)',
                  transformOrigin: '62% 46%',
                  display: 'block',
                }}
              />
            </div>
          </button>
        </div>

        {/* Celestial Couple Title Lockup */}
        <div ref={titleBlockRef} style={{ maxWidth: 680, margin: '0 auto' }}>
          <p
            className="dn-sans dn-hero-reveal"
            style={{
              margin: '0 0 10px',
              fontSize: 10,
              letterSpacing: '0.36em',
              textTransform: 'uppercase',
              color: 'var(--dn-gold)',
            }}
          >
            A Celestial Night Celebration
          </p>
          <h1
            className="dn-script dn-hero-reveal"
            style={{
              margin: '0 0 12px',
              fontSize: 'clamp(3.2rem, 8.5vw, 5.4rem)',
              fontWeight: 400,
              color: 'var(--dn-moon)',
              lineHeight: 1.04,
              textShadow: '0 0 32px rgba(229, 206, 154, 0.25)',
            }}
          >
            Rohan &amp; Tara
          </h1>
          <p
            className="dn-serif dn-hero-reveal"
            style={{
              margin: '0 0 8px',
              fontSize: 'clamp(1.08rem, 2.2vw, 1.32rem)',
              fontStyle: 'italic',
              color: 'var(--dn-mist)',
            }}
          >
            “Written in the stars, illuminated on the water.”
          </p>
          <p
            className="dn-sans dn-hero-reveal"
            style={{
              margin: 0,
              fontSize: 11,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: 'rgba(229, 206, 154, 0.82)',
            }}
          >
            Saturday, 21 August 2027 • 06:45 PM · Moonlight Pier, Mumbai
          </p>
        </div>
      </div>
    </section>
  );
}
