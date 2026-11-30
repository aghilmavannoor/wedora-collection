import React from 'react';
import { FloatingPetals } from './BotanicalOrnament';

export default function HeroSection({ config, resolveAsset, onScrollToCouple }) {
  const { couple, wedding, assets } = config;

  return (
    <section
      id="vb-home"
      style={{
        position: 'relative',
        minHeight: '92vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        backgroundColor: '#1E0B1A',
        color: '#FCF8F5',
        padding: '84px 22px 64px',
        textAlign: 'center',
      }}
    >
      {/* Full-Screen Romantic Couple Photograph with Slow Ken Burns Motion */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
        }}
      >
        <img
          src={resolveAsset(assets.heroCouple)}
          alt={`${couple.groomFull} and ${couple.brideFull}`}
          className="vb-kenburns"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 28%',
            opacity: 0.78,
          }}
        />
      </div>

      {/* Atmospheric Velvet Plum Gradient Overlay */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 42%, rgba(44, 21, 40, 0.36) 0%, rgba(28, 12, 26, 0.72) 65%, rgba(22, 8, 20, 0.92) 100%)',
        }}
      />

      {/* Fine Outer Decorative Hairline */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '18px',
          border: '1px solid rgba(228, 187, 168, 0.25)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      <FloatingPetals count={10} tone="dark" />

      {/* Hero Editorial Typography */}
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '820px', width: '100%' }}>
        <p
          className="vb-serif vb-fade-up"
          style={{
            fontStyle: 'italic',
            fontSize: 'clamp(0.98rem, 2vw, 1.15rem)',
            color: 'rgba(252, 248, 245, 0.9)',
            marginBottom: '22px',
          }}
        >
          {wedding.eyebrow}
        </p>

        <h2
          className="vb-display vb-fade-up"
          style={{
            fontSize: 'clamp(3.1rem, 9.5vw, 6.4rem)',
            fontWeight: 400,
            lineHeight: 0.92,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#FCF8F5',
            textShadow: '0 8px 34px rgba(15, 4, 14, 0.55)',
            animationDelay: '100ms',
          }}
        >
          {couple.groomFirst}
        </h2>

        <div
          className="vb-script vb-fade-up"
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            color: '#E4BBA8',
            lineHeight: 1,
            margin: '8px 0',
            animationDelay: '180ms',
          }}
        >
          &amp;
        </div>

        <h2
          className="vb-display vb-fade-up"
          style={{
            fontSize: 'clamp(3.1rem, 9.5vw, 6.4rem)',
            fontWeight: 400,
            lineHeight: 0.92,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#FCF8F5',
            textShadow: '0 8px 34px rgba(15, 4, 14, 0.55)',
            marginBottom: '26px',
            animationDelay: '240ms',
          }}
        >
          {couple.brideFirst}
        </h2>

        <p
          className="vb-sans vb-fade-up"
          style={{
            fontSize: '0.74rem',
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: 'rgba(252, 248, 245, 0.85)',
            marginBottom: '22px',
            animationDelay: '320ms',
          }}
        >
          {wedding.headline}
        </p>

        {/* Hairline Framed Date */}
        <div
          className="vb-fade-up"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '10px',
            animationDelay: '380ms',
          }}
        >
          <span style={{ width: '34px', height: '1px', background: 'rgba(228, 187, 168, 0.65)' }} />
          <span className="vb-display" style={{ fontSize: 'clamp(1.1rem, 2.8vw, 1.55rem)', color: '#FCF8F5' }}>
            {wedding.dateDisplay}
          </span>
          <span style={{ width: '34px', height: '1px', background: 'rgba(228, 187, 168, 0.65)' }} />
        </div>

        <p
          className="vb-sans vb-fade-up"
          style={{
            fontSize: '0.72rem',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: 'rgba(228, 187, 168, 0.9)',
            marginBottom: '44px',
            animationDelay: '440ms',
          }}
        >
          {wedding.city}
        </p>

        {/* Animated Vertical Scroll Cue */}
        <button
          type="button"
          onClick={onScrollToCouple}
          aria-label="Scroll to couple introduction"
          style={{
            background: 'none',
            border: 'none',
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
            color: 'rgba(252, 248, 245, 0.78)',
            cursor: 'pointer',
          }}
        >
          <span className="vb-sans" style={{ fontSize: '0.62rem', letterSpacing: '0.34em', textTransform: 'uppercase' }}>
            Scroll
          </span>
          <span
            style={{
              width: '1px',
              height: '40px',
              background: 'rgba(228, 187, 168, 0.25)',
              position: 'relative',
              overflow: 'hidden',
              display: 'block',
            }}
          >
            <span
              className="vb-scroll-drop"
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: '100%',
                height: '18px',
                background: 'linear-gradient(180deg, transparent, #E4BBA8, transparent)',
              }}
            />
          </span>
        </button>
      </div>
    </section>
  );
}
