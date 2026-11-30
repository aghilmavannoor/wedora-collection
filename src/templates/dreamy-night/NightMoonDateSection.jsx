import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { playSoftChime } from '../../utils/audio';

gsap.registerPlugin(ScrollTrigger);

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

// Star vertices tracing the celestial date triad below the moon
const DATE_CONSTELLATION_PTS = [
  { x: 56, y: 42 },
  { x: 112, y: 24 },
  { x: 170, y: 44 },
  { x: 230, y: 24 },
  { x: 288, y: 42 },
  { x: 344, y: 28 },
];

/**
 * Section 3: Wedding Date & Celestial Calendar
 * Large illuminated moon orb surrounded by a rotating 12-month celestial ring,
 * connected date stars (21 · 08 · 2027), interactive Moon Phases story explorer,
 * and .ICS calendar export.
 */
export default function NightMoonDateSection({ scroller, moonPhases, photos, onOpenPhoto }) {
  const sectionRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const moonGlowRef = useRef(null);
  const dateLineRef = useRef(null);
  const dateStarsRef = useRef([]);

  const [phaseIdx, setPhaseIdx] = useState(3); // Default to Full Moon — August 21, 2027
  const [downloaded, setDownloaded] = useState(false);

  const currentPhase = moonPhases[phaseIdx] || moonPhases[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Continuous slow celestial calendar rotation
      if (outerRingRef.current) {
        gsap.to(outerRingRef.current, {
          rotation: 360,
          duration: 68,
          repeat: -1,
          ease: 'none',
          transformOrigin: '190px 190px',
        });
      }
      if (innerRingRef.current) {
        gsap.to(innerRingRef.current, {
          rotation: -360,
          duration: 92,
          repeat: -1,
          ease: 'none',
          transformOrigin: '190px 190px',
        });
      }
      if (moonGlowRef.current) {
        gsap.to(moonGlowRef.current, {
          scale: 1.07,
          opacity: 0.92,
          duration: 3.4,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut',
          transformOrigin: '190px 190px',
        });
      }

      const lineEl = dateLineRef.current;
      const lineLen = lineEl ? lineEl.getTotalLength() : 320;
      if (lineEl) {
        lineEl.style.strokeDasharray = `${lineLen}`;
        lineEl.style.strokeDashoffset = `${lineLen}`;
      }

      const dateTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          scroller: scroller || undefined,
          start: 'top 72%',
          once: true,
          onEnter: () => window.dispatchEvent(new CustomEvent('dn:shooting-star')),
        },
      });

      dateTl
        .fromTo(
          dateStarsRef.current.filter(Boolean),
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, stagger: 0.1, duration: 0.45, ease: 'back.out(2)' },
          0
        )
        .to(lineEl, { strokeDashoffset: 0, duration: 1.15, ease: 'power2.inOut' }, 0.25);
    }, sectionRef);

    return () => ctx.revert();
  }, [scroller]);

  const handleSaveCalendar = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//WEDORA//Dreamy Night//EN',
      'BEGIN:VEVENT',
      'DTSTART:20270821T131500Z',
      'DTEND:20270821T183000Z',
      'SUMMARY:Rohan & Tara Starlit Wedding',
      'DESCRIPTION:Lantern Walk, Starlit Lakeside Vows & Midnight Dinner beneath the stars.',
      'LOCATION:Moonlight Pier & Lake Gardens, Powai Lakeside Promenade, Mumbai',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.setAttribute('download', 'rohan-tara-starlit-wedding.ics');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  const constellationD = `M ${DATE_CONSTELLATION_PTS.map((p) => `${p.x} ${p.y}`).join(' L ')}`;

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 2,
        padding: 'clamp(72px, 10vw, 128px) clamp(18px, 4vw, 48px)',
        borderBottom: '1px solid rgba(229, 206, 154, 0.12)',
      }}
    >
      <div
        style={{
          maxWidth: 1080,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
          gap: 'clamp(36px, 5vw, 64px)',
          alignItems: 'center',
        }}
      >
        {/* Left: Large Animated Moon + Rotating Celestial Calendar Ring */}
        <div style={{ textAlign: 'center' }}>
          <svg
            viewBox="0 0 380 380"
            width="100%"
            style={{ maxWidth: 370, height: 'auto', margin: '0 auto', display: 'block' }}
            role="img"
            aria-label="Illuminated wedding moon encircled by rotating celestial calendar"
          >
            <defs>
              <radialGradient id="dnFullMoonGrad" cx="38%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FFFDF5" />
                <stop offset="48%" stopColor="#F5E6C0" />
                <stop offset="88%" stopColor="#C9AF76" />
                <stop offset="100%" stopColor="#947B49" />
              </radialGradient>
              <radialGradient id="dnMoonAura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(255, 247, 226, 0.34)" />
                <stop offset="65%" stopColor="rgba(229, 206, 154, 0.1)" />
                <stop offset="100%" stopColor="rgba(7, 11, 30, 0)" />
              </radialGradient>
            </defs>

            {/* Ambient Moonlight Corona */}
            <circle ref={moonGlowRef} cx="190" cy="190" r="158" fill="url(#dnMoonAura)" />

            {/* Outer Rotating Celestial Month Dial */}
            <g ref={outerRingRef}>
              <circle
                cx="190"
                cy="190"
                r="164"
                fill="none"
                stroke="rgba(229, 206, 154, 0.32)"
                strokeWidth="1"
              />
              <circle
                cx="190"
                cy="190"
                r="138"
                fill="none"
                stroke="rgba(229, 206, 154, 0.22)"
                strokeWidth="0.8"
                strokeDasharray="3 5"
              />
              {MONTHS.map((m, idx) => {
                const angle = (idx * 30 - 90) * (Math.PI / 180);
                const rx = 190 + Math.cos(angle) * 151;
                const ry = 190 + Math.sin(angle) * 151;
                const isAugust = m === 'AUG';
                return (
                  <g key={m} transform={`translate(${rx}, ${ry}) rotate(${idx * 30})`}>
                    <text
                      x="0"
                      y="3"
                      textAnchor="middle"
                      fontSize={isAugust ? '10.5' : '8.5'}
                      letterSpacing="1.6"
                      fontWeight={isAugust ? '700' : '400'}
                      fill={isAugust ? '#FFF7E2' : 'rgba(190, 199, 226, 0.65)'}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {m}
                    </text>
                    {isAugust && (
                      <circle cx="0" cy="11" r="2.6" fill="#E5CE9A" />
                    )}
                  </g>
                );
              })}
            </g>

            {/* Counter-Rotating Inner Day Ticks Ring */}
            <g ref={innerRingRef}>
              {Array.from({ length: 31 }, (_, i) => {
                const deg = (i * 360) / 31;
                const isDay21 = i + 1 === 21;
                return (
                  <line
                    key={i}
                    x1="190"
                    y1={isDay21 ? 66 : 70}
                    x2="190"
                    y2="78"
                    stroke={isDay21 ? '#FFF7E2' : 'rgba(229, 206, 154, 0.35)'}
                    strokeWidth={isDay21 ? '2' : '1'}
                    transform={`rotate(${deg} 190 190)`}
                  />
                );
              })}
            </g>

            {/* Full Moon Orb Centerpiece */}
            <circle cx="190" cy="190" r="88" fill="url(#dnFullMoonGrad)" />
            {/* Subtle Painterly Lunar Maria Shading */}
            <ellipse
              cx="166"
              cy="172"
              rx="26"
              ry="19"
              transform="rotate(-22 166 172)"
              fill="rgba(130, 108, 66, 0.16)"
            />
            <ellipse
              cx="218"
              cy="210"
              rx="20"
              ry="15"
              transform="rotate(14 218 210)"
              fill="rgba(130, 108, 66, 0.14)"
            />
            <circle cx="206" cy="158" r="10" fill="rgba(255, 253, 245, 0.25)" />
            <text
              x="190"
              y="186"
              textAnchor="middle"
              fontSize="36"
              fontFamily="Cormorant Garamond, Georgia, serif"
              fill="#0A102A"
              fontWeight="600"
            >
              21
            </text>
            <text
              x="190"
              y="207"
              textAnchor="middle"
              fontSize="10"
              letterSpacing="3"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fill="#2B2110"
              fontWeight="600"
            >
              AUGUST 2027
            </text>
          </svg>

          {/* Connecting Star Constellation Forming the Wedding Date */}
          <svg
            viewBox="0 0 400 68"
            width="100%"
            style={{ maxWidth: 360, height: 'auto', margin: '10px auto 0', display: 'block' }}
            aria-hidden="true"
          >
            <path
              ref={dateLineRef}
              d={constellationD}
              fill="none"
              stroke="rgba(229, 206, 154, 0.65)"
              strokeWidth="1"
            />
            {DATE_CONSTELLATION_PTS.map((p, idx) => (
              <circle
                key={`${p.x}-${p.y}`}
                ref={(el) => {
                  dateStarsRef.current[idx] = el;
                }}
                cx={p.x}
                cy={p.y}
                r={idx === 2 || idx === 3 ? 3 : 2.3}
                fill="#FFF7E2"
              />
            ))}
          </svg>
          <p
            className="dn-serif"
            style={{
              margin: '4px 0 22px',
              fontSize: 'clamp(1.65rem, 3.6vw, 2.35rem)',
              letterSpacing: '0.16em',
              color: 'var(--dn-gold)',
            }}
          >
            21 · 08 · 2027
          </p>

          <button
            type="button"
            onClick={handleSaveCalendar}
            className="dn-sans"
            style={{
              background: 'linear-gradient(135deg, #F2DFAF 0%, #B89852 100%)',
              color: '#070B1E',
              border: 'none',
              borderRadius: 999,
              padding: '12px 26px',
              fontSize: 10.5,
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              boxShadow: '0 8px 28px rgba(229, 206, 154, 0.28)',
            }}
          >
            {downloaded ? 'Saved (.ICS)' : 'Add Date to Calendar'}
          </button>
        </div>

        {/* Right: Interactive Moon Phases Story Selector */}
        <div>
          <p
            className="dn-sans"
            style={{
              margin: '0 0 10px',
              fontSize: 10,
              letterSpacing: '0.34em',
              textTransform: 'uppercase',
              color: 'var(--dn-gold)',
            }}
          >
            Moon Phases of Our Story
          </p>
          <h2
            className="dn-serif"
            style={{
              margin: '0 0 22px',
              fontSize: 'clamp(1.9rem, 3.8vw, 2.75rem)',
              fontWeight: 400,
              color: 'var(--dn-moon)',
            }}
          >
            From First Glance to Full Moonlit Vows
          </h2>

          {/* Phase Selector Tabs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 24 }}>
            {moonPhases.map((m, idx) => {
              const active = idx === phaseIdx;
              return (
                <button
                  key={m.phase}
                  type="button"
                  onClick={() => {
                    playSoftChime(523.25 + idx * 55, 0.35);
                    setPhaseIdx(idx);
                  }}
                  className="dn-sans"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 7,
                    padding: '9px 15px',
                    borderRadius: 999,
                    border: active
                      ? '1px solid #FFF7E2'
                      : '1px solid rgba(229, 206, 154, 0.28)',
                    background: active
                      ? 'rgba(229, 206, 154, 0.2)'
                      : 'rgba(12, 18, 46, 0.65)',
                    color: active ? '#FFF7E2' : 'var(--dn-mist)',
                    fontSize: 11,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <span>{m.icon}</span>
                  <span>{m.phase}</span>
                </button>
              );
            })}
          </div>

          {/* Active Lunar Chapter Preview */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPhase.phase}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.26, ease: 'easeOut' }}
              className="dn-glass-panel"
              style={{
                borderRadius: 16,
                padding: 20,
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 155px), 1fr))',
                gap: 18,
                alignItems: 'center',
              }}
            >
              <img
                src={photos[currentPhase.photoIdx].src}
                alt={currentPhase.title}
                onClick={() => onOpenPhoto && onOpenPhoto(currentPhase.photoIdx)}
                style={{
                  width: '100%',
                  height: 148,
                  objectFit: 'cover',
                  borderRadius: 12,
                  border: '1px solid rgba(229, 206, 154, 0.35)',
                  cursor: 'pointer',
                }}
              />
              <div>
                <p
                  className="dn-sans"
                  style={{
                    margin: '0 0 6px',
                    fontSize: 10,
                    letterSpacing: '0.22em',
                    color: 'var(--dn-gold)',
                  }}
                >
                  {currentPhase.icon} {currentPhase.date}
                </p>
                <h3
                  className="dn-serif"
                  style={{
                    margin: '0 0 8px',
                    fontSize: 23,
                    fontWeight: 500,
                    color: 'var(--dn-moon)',
                  }}
                >
                  {currentPhase.title}
                </h3>
                <p
                  className="dn-serif"
                  style={{
                    margin: 0,
                    fontSize: 16,
                    lineHeight: 1.6,
                    color: 'var(--dn-mist)',
                  }}
                >
                  {currentPhase.story}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
