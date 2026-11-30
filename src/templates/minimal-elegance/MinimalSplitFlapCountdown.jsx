import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TARGET_UTC_MS = new Date('2027-03-22T10:30:00Z').getTime();

function computeTimeLeft() {
  const diff = Math.max(0, TARGET_UTC_MS - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/**
 * Section 4: Mechanical Split-Flap Oversized Countdown
 * Replaces traditional cards with monumental typography divided only by thin 1px hairlines
 * and split-flap horizontal creases that mechanically roll when numbers update.
 */
export default function MinimalSplitFlapCountdown({ scroller }) {
  const sectionRef = useRef(null);
  const colsRef = useRef([]);
  const [timeLeft, setTimeLeft] = useState(computeTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        colsRef.current.filter(Boolean),
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            scroller: scroller || undefined,
            start: 'top 78%',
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
        background: 'var(--me-stone)',
        padding: 'clamp(72px, 10vw, 128px) clamp(20px, 5vw, 64px)',
        borderBottom: '1px solid rgba(22, 21, 19, 0.12)',
      }}
    >
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: 16,
            marginBottom: 'clamp(36px, 5vw, 56px)',
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 10,
              letterSpacing: '0.36em',
              textTransform: 'uppercase',
              color: 'var(--me-gold)',
            }}
          >
            04 · Time Remaining
          </p>
          <span
            style={{
              fontSize: 11,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: 'var(--me-muted)',
            }}
          >
            Until 16:00 IST · Lavelle Road Courtyard
          </span>
        </div>

        {/* Pure Typographic Split-Flap Columns Separated by 1px Hairline Rules */}
        <div
          className="me-countdown-grid"
          style={{
            borderTop: '1px solid rgba(22, 21, 19, 0.18)',
            borderBottom: '1px solid rgba(22, 21, 19, 0.18)',
          }}
        >
          {units.map((unit, idx) => (
            <div
              key={unit.label}
              ref={(el) => {
                colsRef.current[idx] = el;
              }}
              className="me-countdown-cell"
              style={{
                padding: 'clamp(24px, 4vw, 48px) clamp(12px, 2vw, 24px)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
              }}
            >
              {/* Split-Flap Display Window */}
              <div
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '6px 0',
                  marginBottom: 14,
                  perspective: 600,
                }}
              >
                <span
                  key={`${unit.label}-${unit.value}`}
                  className="me-serif me-flap-roll"
                  style={{
                    fontSize: 'clamp(3.3rem, 7.6vw, 6.4rem)',
                    lineHeight: 0.92,
                    fontWeight: 400,
                    letterSpacing: '-0.03em',
                    color: idx === 3 ? 'var(--me-gold)' : 'var(--me-ink)',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {unit.value}
                </span>
                {/* Mechanical split-flap horizontal seam */}
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: '50%',
                    height: 1,
                    background: 'rgba(239, 234, 225, 0.72)',
                    pointerEvents: 'none',
                  }}
                />
              </div>

              <span
                style={{
                  fontSize: 10,
                  letterSpacing: '0.32em',
                  textTransform: 'uppercase',
                  color: 'var(--me-muted)',
                }}
              >
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
