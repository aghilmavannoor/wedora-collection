import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RsvpWidget from '../../components/shared/RsvpWidget';

gsap.registerPlugin(ScrollTrigger);

// Scattered initial coordinates gradually gather into an intertwined twin-star crown constellation
const GATHER_STARS = [
  { sx: 70, sy: 44, ex: 184, ey: 112 },
  { sx: 145, sy: 175, ex: 212, ey: 76 },
  { sx: 210, sy: 28, ex: 256, ey: 64 },
  { sx: 285, sy: 188, ex: 300, ey: 96 },
  { sx: 365, sy: 34, ex: 344, ey: 64 },
  { sx: 452, sy: 170, ex: 388, ey: 76 },
  { sx: 530, sy: 52, ex: 416, ey: 112 },
  { sx: 486, sy: 122, ex: 382, ey: 152 },
  { sx: 392, sy: 202, ex: 332, ey: 164 },
  { sx: 300, sy: 18, ex: 300, ey: 142 },
  { sx: 208, sy: 196, ex: 268, ey: 164 },
  { sx: 118, sy: 124, ex: 218, ey: 152 },
];

const CONSTELLATION_EDGES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [8, 9],
  [9, 10],
  [10, 11],
  [11, 0],
  [3, 9],
];

/**
 * Section 7: Final Blessing & Gathering Constellation
 * Scattered stars slowly gather and connect into an illuminated celestial signet,
 * revealing the final blessing, couple names, and glassmorphic midnight RSVP.
 */
export default function NightFinalConstellation({ scroller }) {
  const sectionRef = useRef(null);
  const starRefs = useRef([]);
  const edgeRefs = useRef([]);
  const blessingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pre-measure edges
      edgeRefs.current.filter(Boolean).forEach((line) => {
        const x1 = Number(line.getAttribute('x1'));
        const y1 = Number(line.getAttribute('y1'));
        const x2 = Number(line.getAttribute('x2'));
        const y2 = Number(line.getAttribute('y2'));
        const len = Math.hypot(x2 - x1, y2 - y1);
        line.style.strokeDasharray = `${len}`;
        line.style.strokeDashoffset = `${len}`;
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          scroller: scroller || undefined,
          start: 'top 74%',
          once: true,
          onEnter: () => window.dispatchEvent(new CustomEvent('dn:shooting-star')),
        },
      });

      // Step 1: Gather scattered star coordinates inward into constellation positions
      GATHER_STARS.forEach((pt, idx) => {
        const starEl = starRefs.current[idx];
        if (!starEl) return;
        tl.fromTo(
          starEl,
          { attr: { cx: pt.sx, cy: pt.sy }, opacity: 0.45 },
          {
            attr: { cx: pt.ex, cy: pt.ey },
            opacity: 1,
            duration: 1.45,
            ease: 'power2.inOut',
          },
          0.08 + idx * 0.03
        );
      });

      // Step 2: Connect gathered stars with golden constellation filaments
      edgeRefs.current.filter(Boolean).forEach((edge, idx) => {
        tl.to(
          edge,
          { strokeDashoffset: 0, opacity: 0.72, duration: 0.65, ease: 'power2.out' },
          1.25 + idx * 0.06
        );
      });

      // Step 3: Reveal blessing, Rohan & Tara names, and RSVP smoothly beneath
      if (blessingRef.current) {
        tl.fromTo(
          blessingRef.current.querySelectorAll('.dn-final-reveal'),
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.16, duration: 0.85, ease: 'power3.out' },
          1.55
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [scroller]);

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 2,
        padding: 'clamp(72px, 10vw, 128px) clamp(18px, 4vw, 48px) clamp(64px, 8vw, 96px)',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: 880, margin: '0 auto' }}>
        <p
          className="dn-sans"
          style={{
            margin: '0 0 14px',
            fontSize: 10,
            letterSpacing: '0.36em',
            textTransform: 'uppercase',
            color: 'var(--dn-gold)',
          }}
        >
          Written Across The Heavens
        </p>

        {/* Assembling Constellation SVG */}
        <svg
          viewBox="0 0 600 220"
          width="100%"
          style={{ maxWidth: 560, height: 'auto', margin: '0 auto 22px', display: 'block' }}
          role="img"
          aria-label="Stars gathering into an illuminated celestial constellation"
        >
          <defs>
            <filter id="dnFinalGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {CONSTELLATION_EDGES.map(([aIdx, bIdx], idx) => {
            const a = GATHER_STARS[aIdx];
            const b = GATHER_STARS[bIdx];
            return (
              <line
                key={`${aIdx}-${bIdx}`}
                ref={(el) => {
                  edgeRefs.current[idx] = el;
                }}
                x1={a.ex}
                y1={a.ey}
                x2={b.ex}
                y2={b.ey}
                stroke="#E5CE9A"
                strokeWidth="1.05"
                opacity="0"
                filter="url(#dnFinalGlow)"
              />
            );
          })}

          {GATHER_STARS.map((pt, idx) => (
            <circle
              key={idx}
              ref={(el) => {
                starRefs.current[idx] = el;
              }}
              cx={pt.sx}
              cy={pt.sy}
              r={idx === 3 || idx === 9 ? 3.5 : 2.5}
              fill="#FFF7E2"
              filter="url(#dnFinalGlow)"
            />
          ))}
        </svg>

        {/* Final Blessing & Couple Lockup */}
        <div ref={blessingRef}>
          <blockquote
            className="dn-serif dn-final-reveal"
            style={{
              margin: '0 auto 26px',
              maxWidth: 680,
              fontSize: 'clamp(1.4rem, 3vw, 2.05rem)',
              fontWeight: 400,
              fontStyle: 'italic',
              lineHeight: 1.55,
              color: '#F3EAD8',
            }}
          >
            “Beneath quiet constellations and lantern-lit waters, our families thank you for
            illuminating our wedding night with your love and blessings.”
          </blockquote>

          <div
            className="dn-final-reveal"
            style={{
              width: 112,
              height: 1,
              background:
                'linear-gradient(90deg, transparent, rgba(229, 206, 154, 0.85), transparent)',
              margin: '0 auto 22px',
            }}
          />

          <h2
            className="dn-script dn-final-reveal"
            style={{
              margin: '0 0 8px',
              fontSize: 'clamp(2.9rem, 7vw, 4.4rem)',
              fontWeight: 400,
              color: '#FFF7E2',
              textShadow: '0 0 28px rgba(229, 206, 154, 0.25)',
            }}
          >
            Rohan &amp; Tara
          </h2>
          <p
            className="dn-sans dn-final-reveal"
            style={{
              margin: '0 0 42px',
              fontSize: 10.5,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--dn-mist)',
            }}
          >
            August 21, 2027 · Powai Lakeside Promenade, Mumbai
          </p>

          {/* Midnight Glassmorphic RSVP */}
          <div className="dn-final-reveal" style={{ maxWidth: 510, margin: '0 auto', textAlign: 'left' }}>
            <RsvpWidget
              coupleNames="Rohan & Tara"
              accentColor="#E5CE9A"
              textColor="#FFF7E2"
              mutedColor="#BEC7E2"
              cardStyle={{
                background: 'rgba(13, 20, 48, 0.78)',
                border: '1px solid rgba(229, 206, 154, 0.34)',
                backdropFilter: 'blur(12px)',
                fontFamily: 'var(--font-sans)',
              }}
              inputStyle={{
                border: '1px solid rgba(229, 206, 154, 0.32)',
                background: '#080D24',
                color: '#F3EAD8',
              }}
              buttonStyle={{
                background: 'linear-gradient(135deg, #F2DFAF 0%, #B89852 100%)',
                color: '#070B1E',
                fontWeight: 700,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
