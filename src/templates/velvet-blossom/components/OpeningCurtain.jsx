import React, { useState } from 'react';
import { CornerSprig, FloatingPetals } from './BotanicalOrnament';

/**
 * Interactive double-panel velvet plum opening curtain with rotating orbital seal.
 * Parts smoothly left and right when the guest taps "Open Invitation".
 */
export default function OpeningCurtain({
  config,
  embedded = false,
  onOpened,
}) {
  const [opening, setOpening] = useState(false);

  const handleTrigger = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => {
      onOpened?.();
    }, 1280);
  };

  const { couple, wedding } = config;
  const ringText = couple.sealRingText || `${couple.groomFirst.toUpperCase()} · ${couple.brideFirst.toUpperCase()} · `;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation opening cover"
      style={{
        position: embedded ? 'absolute' : 'fixed',
        inset: 0,
        zIndex: 70,
        overflow: 'hidden',
        pointerEvents: opening ? 'none' : 'auto',
      }}
    >
      {/* Left Velvet Curtain Panel */}
      <div
        className="vb-velvet-linen"
        style={{
          position: 'absolute',
          inset: 0,
          clipPath: 'inset(0 50% 0 0)',
          transform: opening ? 'translateX(-52%)' : 'translateX(0)',
          transition: 'transform 1.25s cubic-bezier(0.22, 1, 0.36, 1), opacity 1.1s ease',
          opacity: opening ? 0 : 1,
          boxShadow: '24px 0 60px rgba(10, 4, 10, 0.55)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: '16px',
            border: '1px solid rgba(228, 187, 168, 0.32)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: '24px',
            border: '1px solid rgba(228, 187, 168, 0.14)',
            pointerEvents: 'none',
          }}
        />
        <CornerSprig position="top-left" />
        <CornerSprig position="bottom-left" />
      </div>

      {/* Right Velvet Curtain Panel */}
      <div
        className="vb-velvet-linen"
        style={{
          position: 'absolute',
          inset: 0,
          clipPath: 'inset(0 0 0 50%)',
          transform: opening ? 'translateX(52%)' : 'translateX(0)',
          transition: 'transform 1.25s cubic-bezier(0.22, 1, 0.36, 1), opacity 1.1s ease',
          opacity: opening ? 0 : 1,
          boxShadow: '-24px 0 60px rgba(10, 4, 10, 0.55)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: '16px',
            border: '1px solid rgba(228, 187, 168, 0.32)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: '24px',
            border: '1px solid rgba(228, 187, 168, 0.14)',
            pointerEvents: 'none',
          }}
        />
        <CornerSprig position="top-right" />
        <CornerSprig position="bottom-right" />
      </div>

      {/* Center Vertical Seam Hairline */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '24px',
          bottom: '24px',
          left: '50%',
          width: '1px',
          background:
            'linear-gradient(180deg, transparent 0%, rgba(228, 187, 168, 0.38) 50%, transparent 100%)',
          opacity: opening ? 0 : 1,
          transition: 'opacity 0.35s ease',
          pointerEvents: 'none',
        }}
      />

      <FloatingPetals count={8} tone="dark" />

      {/* Center Content Assembly */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          height: '100%',
          minHeight: embedded ? '78vh' : '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '28px 24px',
          textAlign: 'center',
          color: '#FCF8F5',
          opacity: opening ? 0 : 1,
          transform: opening ? 'scale(0.96)' : 'scale(1)',
          transition: 'opacity 0.55s ease, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <p
          className="vb-sans vb-fade-up"
          style={{
            fontSize: '0.68rem',
            letterSpacing: '0.36em',
            textTransform: 'uppercase',
            color: 'rgba(252, 248, 245, 0.7)',
            marginBottom: '22px',
          }}
        >
          You Are Cordially Invited
        </p>

        {/* Rotating Orbital Monogram Seal */}
        <div
          className="vb-fade-up"
          style={{
            position: 'relative',
            width: '146px',
            height: '146px',
            display: 'grid',
            placeItems: 'center',
            marginBottom: '26px',
            animationDelay: '120ms',
          }}
        >
          <svg
            viewBox="0 0 120 120"
            className="vb-seal-spin"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', color: '#E4BBA8' }}
            aria-hidden="true"
          >
            <defs>
              <path
                id="vbSealRingPath"
                d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0"
              />
            </defs>
            <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="0.45" opacity="0.7" />
            <circle cx="60" cy="60" r="38" fill="none" stroke="currentColor" strokeWidth="0.45" opacity="0.55" />
            <text
              fontSize="6.1"
              letterSpacing="2.8"
              fill="currentColor"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              <textPath href="#vbSealRingPath">{ringText}</textPath>
            </text>
          </svg>

          <div
            className="vb-display"
            style={{
              fontSize: '1.85rem',
              fontWeight: 400,
              letterSpacing: '0.06em',
              color: '#FCF8F5',
            }}
          >
            {couple.monogramLeft}
            <span className="vb-script" style={{ color: '#E4BBA8', fontSize: '2.1rem', margin: '0 4px' }}>
              &amp;
            </span>
            {couple.monogramRight}
          </div>
        </div>

        {/* Couple Names */}
        <h1
          className="vb-display vb-fade-up"
          style={{
            fontSize: 'clamp(2.35rem, 6.2vw, 3.8rem)',
            fontWeight: 400,
            lineHeight: 1.12,
            letterSpacing: '0.02em',
            color: '#FCF8F5',
            marginBottom: '14px',
            animationDelay: '220ms',
          }}
        >
          {couple.groomFirst}{' '}
          <span
            className="vb-script"
            style={{
              color: '#E4BBA8',
              fontSize: 'clamp(2.8rem, 7vw, 4.4rem)',
              padding: '0 4px',
            }}
          >
            &amp;
          </span>{' '}
          {couple.brideFirst}
        </h1>

        <p
          className="vb-sans vb-fade-up"
          style={{
            fontSize: '0.76rem',
            letterSpacing: '0.26em',
            textTransform: 'uppercase',
            color: 'rgba(228, 187, 168, 0.85)',
            marginBottom: '34px',
            animationDelay: '320ms',
          }}
        >
          {wedding.dateNumeric} &nbsp;·&nbsp; {wedding.city}
        </p>

        {/* Interactive Open CTA with Pulse Halo */}
        <div
          className="vb-fade-up"
          style={{ position: 'relative', display: 'inline-flex', animationDelay: '420ms' }}
        >
          <span
            aria-hidden="true"
            className="vb-pulse-ring"
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '999px',
              border: '1px solid rgba(228, 187, 168, 0.55)',
              pointerEvents: 'none',
            }}
          />
          <button
            type="button"
            onClick={handleTrigger}
            style={{
              position: 'relative',
              padding: '15px 38px',
              borderRadius: '999px',
              border: '1px solid rgba(228, 187, 168, 0.72)',
              background: 'rgba(252, 248, 245, 0.08)',
              backdropFilter: 'blur(8px)',
              color: '#FCF8F5',
              fontFamily: 'var(--vb-font-sans)',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'background 0.25s ease, transform 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(228, 187, 168, 0.22)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(252, 248, 245, 0.08)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            Open Invitation
          </button>
        </div>
      </div>
    </div>
  );
}
