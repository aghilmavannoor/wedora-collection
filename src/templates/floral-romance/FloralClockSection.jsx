import React, { useEffect, useState } from 'react';
import { WEDDING_SUITES } from '../../data/weddingSuites';

const TARGET_ISO = WEDDING_SUITES['floral-romance'].targetIso;

function getRemaining() {
  const diff = Math.max(0, new Date(TARGET_ISO).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/**
 * Section 4 — Countdown:
 * Large botanical floral clock surrounded by 12 slowly rotating petals,
 * with countdown digits displayed inside circular floral wreath frames.
 */
export default function FloralClockSection() {
  const [time, setTime] = useState(getRemaining);

  useEffect(() => {
    const id = setInterval(() => setTime(getRemaining()), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: 'Days', value: String(time.days).padStart(2, '0'), color: '#E99CA4' },
    { label: 'Hours', value: String(time.hours).padStart(2, '0'), color: '#C89D54' },
    { label: 'Minutes', value: String(time.minutes).padStart(2, '0'), color: '#8EA48B' },
    { label: 'Seconds', value: String(time.seconds).padStart(2, '0'), color: '#D7848E' },
  ];

  const secondAngle = time.seconds * 6;
  const minuteAngle = time.minutes * 6 + time.seconds * 0.1;

  return (
    <section
      style={{
        position: 'relative',
        maxWidth: '880px',
        margin: '0 auto',
        padding: '38px 20px 44px',
        textAlign: 'center',
      }}
    >
      <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.24em', color: '#C87B84' }}>
        04 • EVERY SECOND IN BLOOM
      </span>
      <h2 style={{ fontFamily: 'var(--font-editorial)', fontSize: 'clamp(1.75rem, 4vw, 2.3rem)', color: '#5A2932', margin: '8px 0 26px' }}>
        Counting Down to Forever
      </h2>

      {/* Large Center Floral Clock with Slowly Rotating Outer Petals */}
      <div style={{ position: 'relative', width: '210px', height: '210px', margin: '0 auto 30px' }}>
        <svg
          viewBox="0 0 240 240"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            animation: 'frRotateSlow 50s linear infinite',
          }}
          aria-hidden="true"
        >
          {Array.from({ length: 12 }, (_, idx) => (
            <ellipse
              key={idx}
              cx="120"
              cy="28"
              rx="13"
              ry="24"
              fill={idx % 2 === 0 ? '#F7CCD1' : '#FCE8DC'}
              stroke="#C89D54"
              strokeWidth="0.9"
              opacity="0.88"
              transform={`rotate(${idx * 30} 120 120)`}
            />
          ))}
        </svg>

        {/* Inner Floral Clock Face */}
        <svg viewBox="0 0 240 240" style={{ position: 'relative', width: '100%', height: '100%' }} aria-hidden="true">
          <circle cx="120" cy="120" r="70" fill="#FFFDFB" stroke="#C89D54" strokeWidth="2.2" />
          <circle cx="120" cy="120" r="61" fill="none" stroke="rgba(200,123,132,0.35)" strokeWidth="1" strokeDasharray="3 5" />
          {/* Clock Hands */}
          <line
            x1="120"
            y1="120"
            x2="120"
            y2="78"
            stroke="#5A2932"
            strokeWidth="2.8"
            strokeLinecap="round"
            transform={`rotate(${minuteAngle} 120 120)`}
          />
          <line
            x1="120"
            y1="120"
            x2="120"
            y2="68"
            stroke="#C87B84"
            strokeWidth="1.6"
            strokeLinecap="round"
            transform={`rotate(${secondAngle} 120 120)`}
          />
          <circle cx="120" cy="120" r="6" fill="#C89D54" />
        </svg>
      </div>

      {/* 4 Circular Floral Wreath Countdown Frames */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(118px, 1fr))',
          gap: '16px',
          maxWidth: '580px',
          margin: '0 auto',
        }}
      >
        {units.map((u) => (
          <div
            key={u.label}
            style={{
              position: 'relative',
              width: '124px',
              height: '124px',
              margin: '0 auto',
              borderRadius: '50%',
              background: '#FFFFFF',
              border: `2px solid ${u.color}`,
              boxShadow: '0 14px 30px -10px rgba(141, 67, 77, 0.2)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Outer Mini Floral Garland */}
            <svg viewBox="0 0 130 130" style={{ position: 'absolute', inset: '-6px', width: 'calc(100% + 12px)', height: 'calc(100% + 12px)', pointerEvents: 'none' }} aria-hidden="true">
              <circle cx="65" cy="6" r="5" fill={u.color} />
              <circle cx="65" cy="124" r="4.5" fill="#95AA8F" />
              <circle cx="6" cy="65" r="4.5" fill="#F5D3D7" />
              <circle cx="124" cy="65" r="4.5" fill="#F5D3D7" />
            </svg>

            <span style={{ fontFamily: 'var(--font-editorial)', fontSize: '2.05rem', fontWeight: 700, color: '#5A2932', lineHeight: 1.05, fontVariantNumeric: 'tabular-nums' }}>
              {u.value}
            </span>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8D434D', marginTop: '4px' }}>
              {u.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
