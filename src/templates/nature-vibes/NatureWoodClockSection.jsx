import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Saturday, 18 September 2027 • 03:30 PM IST (10:00:00Z)
const TARGET_UTC_MS = new Date('2027-09-18T10:00:00Z').getTime();

function computeTimeRemaining() {
  const diff = Math.max(0, TARGET_UTC_MS - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/**
 * Section 4: Animated Nature Wood Clock Countdown
 * Rotating concentric oak/timber grain rings, gentle breathing olive leaves,
 * and soft filtered sunlight surrounding live countdown numbers inside the dial.
 */
export default function NatureWoodClockSection({ scroller }) {
  const sectionRef = useRef(null);
  const outerWoodRef = useRef(null);
  const innerWoodRef = useRef(null);
  const sunBeamRef = useRef(null);
  const leafCrownRef = useRef(null);
  const [timeLeft, setTimeLeft] = useState(computeTimeRemaining);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(computeTimeRemaining());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (outerWoodRef.current) {
        gsap.to(outerWoodRef.current, {
          rotation: 360,
          duration: 72,
          repeat: -1,
          ease: 'none',
          transformOrigin: '215px 215px',
        });
      }
      if (innerWoodRef.current) {
        gsap.to(innerWoodRef.current, {
          rotation: -360,
          duration: 48,
          repeat: -1,
          ease: 'none',
          transformOrigin: '215px 215px',
        });
      }
      if (sunBeamRef.current) {
        gsap.to(sunBeamRef.current, {
          rotation: 12,
          opacity: 0.72,
          duration: 4.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '215px 215px',
        });
      }
      if (leafCrownRef.current) {
        gsap.to(leafCrownRef.current.querySelectorAll('.nv-clock-leaf'), {
          scale: 1.09,
          stagger: 0.35,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      gsap.fromTo(
        sectionRef.current?.querySelector('.nv-wood-clock-wrap'),
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.95,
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
        borderBottom: '1px solid rgba(66, 84, 61, 0.14)',
        textAlign: 'center',
      }}
    >
      <div className="nv-wood-clock-wrap" style={{ maxWidth: 860, margin: '0 auto' }}>
        <p
          className="nv-sans"
          style={{
            margin: '0 0 10px',
            fontSize: 10,
            letterSpacing: '0.34em',
            textTransform: 'uppercase',
            color: 'var(--nv-terracotta)',
          }}
        >
          Sundial &amp; Growth Rings
        </p>
        <h2
          className="nv-serif"
          style={{
            margin: '0 0 38px',
            fontSize: 'clamp(1.9rem, 4.2vw, 2.9rem)',
            fontWeight: 500,
            color: 'var(--nv-ink)',
          }}
        >
          Counting Moments Until Sunset Vows
        </h2>

        {/* Rotating Wooden Ring Dial */}
        <div
          style={{
            position: 'relative',
            width: 'min(92vw, 490px)',
            aspectRatio: '1 / 1',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            viewBox="0 0 430 430"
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
              <linearGradient id="nvSunBeam" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(255, 240, 194, 0.48)" />
                <stop offset="100%" stopColor="rgba(255, 240, 194, 0)" />
              </linearGradient>
            </defs>

            {/* Warm Orchard Sunbeam Cone */}
            <polygon ref={sunBeamRef} points="40,40 310,125 180,350" fill="url(#nvSunBeam)" opacity="0.52" />

            {/* Outer Bark & Aged Timber Ring */}
            <g ref={outerWoodRef}>
              <circle
                cx="215"
                cy="215"
                r="200"
                fill="none"
                stroke="#6C4E34"
                strokeWidth="12"
              />
              <circle
                cx="215"
                cy="215"
                r="186"
                fill="none"
                stroke="#9C7A59"
                strokeWidth="1.5"
                strokeDasharray="18 8 6 8"
              />
              {Array.from({ length: 24 }, (_, i) => (
                <line
                  key={i}
                  x1="215"
                  y1="20"
                  x2="215"
                  y2="30"
                  stroke="#EFE8DA"
                  strokeWidth={i % 6 === 0 ? '2' : '1'}
                  transform={`rotate(${i * 15} 215 215)`}
                />
              ))}
            </g>

            {/* Inner Olive Wood Grain & Leaf Accents */}
            <g ref={innerWoodRef}>
              <circle
                cx="215"
                cy="215"
                r="164"
                fill="none"
                stroke="#4A5D46"
                strokeWidth="2.5"
              />
              <circle
                cx="215"
                cy="215"
                r="152"
                fill="none"
                stroke="#B67457"
                strokeWidth="1"
                strokeDasharray="3 7"
              />
            </g>

            {/* Botanical Leaves Around Perimeter */}
            <g ref={leafCrownRef}>
              {[0, 90, 180, 270].map((deg) => (
                <g key={deg} transform={`rotate(${deg} 215 215)`}>
                  <ellipse
                    className="nv-clock-leaf"
                    cx="205"
                    cy="48"
                    rx="11"
                    ry="4.5"
                    transform="rotate(-24 205 48)"
                    fill="#6E8568"
                  />
                  <ellipse
                    className="nv-clock-leaf"
                    cx="225"
                    cy="48"
                    rx="11"
                    ry="4.5"
                    transform="rotate(24 225 48)"
                    fill="#8CA282"
                  />
                </g>
              ))}
            </g>

            {/* Ivory Natural Wood Center Face */}
            <circle
              cx="215"
              cy="215"
              r="142"
              fill="#FAF7F0"
              stroke="rgba(94, 67, 44, 0.28)"
              strokeWidth="1"
            />
          </svg>

          {/* Countdown Numbers Resting Inside the Wooden Rings */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(74px, 126px))',
              gap: 'clamp(10px, 3vw, 20px) clamp(12px, 3.2vw, 22px)',
            }}
          >
            {units.map((u) => (
              <div key={u.label}>
                <div
                  className="nv-serif"
                  style={{
                    fontSize: 'clamp(1.85rem, 5.5vw, 3.3rem)',
                    lineHeight: 0.96,
                    color: '#42543D',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {u.value}
                </div>
                <div
                  className="nv-sans"
                  style={{
                    marginTop: 5,
                    fontSize: 9.5,
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                    color: 'var(--nv-terracotta)',
                    fontWeight: 600,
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
