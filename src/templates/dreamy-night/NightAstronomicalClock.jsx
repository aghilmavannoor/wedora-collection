import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Saturday, 21 August 2027 • 06:45 PM IST (13:15:00Z)
const TARGET_UTC_MS = new Date('2027-08-21T13:15:00Z').getTime();

function getTimeRemaining() {
  const diff = Math.max(0, TARGET_UTC_MS - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/**
 * Section 4: Astronomical Clock Countdown
 * Counter-rotating golden astrolabe rings & animated moon phase crest surrounding
 * smoothly updating illuminated countdown digits (no bulky card rectangles).
 */
export default function NightAstronomicalClock({ scroller }) {
  const sectionRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);
  const phaseSweepRef = useRef(null);
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (ringARef.current) {
        gsap.to(ringARef.current, {
          rotation: 360,
          duration: 54,
          repeat: -1,
          ease: 'none',
          transformOrigin: '210px 210px',
        });
      }
      if (ringBRef.current) {
        gsap.to(ringBRef.current, {
          rotation: -360,
          duration: 38,
          repeat: -1,
          ease: 'none',
          transformOrigin: '210px 210px',
        });
      }
      if (phaseSweepRef.current) {
        gsap.fromTo(
          phaseSweepRef.current,
          { x: -18 },
          { x: 18, duration: 7.5, repeat: -1, yoyo: true, ease: 'sine.inOut' }
        );
      }

      gsap.fromTo(
        sectionRef.current?.querySelector('.dn-clock-stage'),
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            scroller: scroller || undefined,
            start: 'top 74%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [scroller]);

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(3, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 2,
        padding: 'clamp(72px, 10vw, 128px) clamp(18px, 4vw, 48px)',
        borderBottom: '1px solid rgba(229, 206, 154, 0.12)',
        textAlign: 'center',
      }}
    >
      <div className="dn-clock-stage" style={{ maxWidth: 880, margin: '0 auto', position: 'relative' }}>
        <p
          className="dn-sans"
          style={{
            margin: '0 0 10px',
            fontSize: 10,
            letterSpacing: '0.36em',
            textTransform: 'uppercase',
            color: 'var(--dn-gold)',
          }}
        >
          Celestial Horology
        </p>
        <h2
          className="dn-serif"
          style={{
            margin: '0 0 36px',
            fontSize: 'clamp(1.9rem, 4.2vw, 2.9rem)',
            fontWeight: 400,
            color: 'var(--dn-moon)',
          }}
        >
          Counting Hours Until Moonrise
        </h2>

        {/* Astronomical Dial Wrapper */}
        <div
          style={{
            position: 'relative',
            width: 'min(92vw, 520px)',
            aspectRatio: '1 / 1',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Rotating Golden Astrolabe SVG */}
          <svg
            viewBox="0 0 420 420"
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
            }}
          >
            <defs>
              <clipPath id="dnPhaseOrbClip">
                <circle cx="210" cy="68" r="18" />
              </clipPath>
            </defs>

            {/* Outer Astrolabe Dial */}
            <g ref={ringARef}>
              <circle
                cx="210"
                cy="210"
                r="198"
                fill="none"
                stroke="rgba(229, 206, 154, 0.34)"
                strokeWidth="1.2"
              />
              {Array.from({ length: 48 }, (_, i) => (
                <line
                  key={i}
                  x1="210"
                  y1={i % 4 === 0 ? 12 : 16}
                  x2="210"
                  y2="24"
                  stroke={i % 4 === 0 ? '#E5CE9A' : 'rgba(229, 206, 154, 0.35)'}
                  strokeWidth={i % 4 === 0 ? '1.6' : '0.8'}
                  transform={`rotate(${i * 7.5} 210 210)`}
                />
              ))}
            </g>

            {/* Inner Elliptical Ecliptic Gold Ring */}
            <g ref={ringBRef}>
              <circle
                cx="210"
                cy="210"
                r="164"
                fill="none"
                stroke="rgba(229, 206, 154, 0.25)"
                strokeWidth="0.9"
                strokeDasharray="6 8"
              />
              <ellipse
                cx="210"
                cy="210"
                rx="178"
                ry="146"
                fill="none"
                stroke="rgba(229, 206, 154, 0.22)"
                strokeWidth="0.9"
              />
              <circle cx="210" cy="46" r="3" fill="#FFF7E2" />
              <circle cx="210" cy="374" r="3" fill="#E5CE9A" />
            </g>

            {/* Static Central Dial Backing */}
            <circle
              cx="210"
              cy="210"
              r="142"
              fill="rgba(9, 14, 38, 0.72)"
              stroke="rgba(229, 206, 154, 0.28)"
              strokeWidth="1"
            />

            {/* Animated Moon Phase Disc at North Zenith */}
            <circle cx="210" cy="68" r="18" fill="#E5CE9A" />
            <g clipPath="url(#dnPhaseOrbClip)">
              <circle ref={phaseSweepRef} cx="210" cy="68" r="18" fill="#0A102B" />
            </g>
            <circle
              cx="210"
              cy="68"
              r="18"
              fill="none"
              stroke="rgba(255, 247, 226, 0.7)"
              strokeWidth="1"
            />
          </svg>

          {/* Centered Glowing Countdown Numerals Inside the Dial */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(76px, 130px))',
              gap: 'clamp(10px, 3vw, 22px) clamp(12px, 3.2vw, 24px)',
              paddingTop: 'clamp(10px, 3vw, 20px)',
            }}
          >
            {units.map((u) => (
              <div key={u.label}>
                <div
                  key={`${u.label}-${u.value}`}
                  className="dn-serif dn-digit-tick"
                  style={{
                    fontSize: 'clamp(1.85rem, 5.6vw, 3.45rem)',
                    lineHeight: 0.96,
                    color: '#FFF7E2',
                    textShadow: '0 0 24px rgba(229, 206, 154, 0.35)',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {u.value}
                </div>
                <div
                  className="dn-sans"
                  style={{
                    marginTop: 6,
                    fontSize: 9.5,
                    letterSpacing: '0.26em',
                    textTransform: 'uppercase',
                    color: 'var(--dn-gold)',
                  }}
                >
                  {u.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
