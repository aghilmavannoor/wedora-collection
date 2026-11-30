import React from 'react';
import { ArrowDown, Play, Sparkles } from 'lucide-react';
import WedoraLogo from './WedoraLogo';

export default function HeroSection({ onStartTour, totalDesigns }) {
  return (
    <section
      id="top"
      style={{
        position: 'relative',
        overflow: 'hidden',
        padding: 'clamp(40px, 6vw, 76px) 20px clamp(52px, 7vw, 88px)',
        borderBottom: '1px solid var(--gold-border)',
        background:
          'linear-gradient(180deg, #FAF4EB 0%, #F7EFE2 56%, #F2E6D2 100%)',
      }}
    >
      {/* Bespoke generated roses, baby's breath & wedding rings soft studio backdrop */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url("/images/hero-floral-rings.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          opacity: 0.42,
          pointerEvents: 'none',
        }}
      />

      {/* Soft top ivory fade so typography always reads with museum clarity */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 75% 60% at 50% 38%, rgba(250, 244, 235, 0.94) 30%, rgba(250, 244, 235, 0.58) 72%, rgba(244, 234, 217, 0.28) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Subtle golden botanical leaf corner sprigs echoing the WEDORA card */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 140"
        fill="none"
        style={{
          position: 'absolute',
          left: '-10px',
          top: '18px',
          width: 'clamp(120px, 16vw, 210px)',
          opacity: 0.45,
          pointerEvents: 'none',
        }}
      >
        <path
          d="M10 120 C52 95, 92 60, 148 26"
          stroke="#B98E44"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path d="M52 95 C46 74, 58 60, 74 58 C70 76, 62 88, 52 95 Z" stroke="#B98E44" strokeWidth="1.2" fill="rgba(214,176,106,0.12)" />
        <path d="M84 72 C98 76, 110 66, 112 50 C96 52, 86 62, 84 72 Z" stroke="#B98E44" strokeWidth="1.2" fill="rgba(214,176,106,0.12)" />
        <path d="M112 52 C106 34, 118 22, 134 20 C128 36, 122 44, 112 52 Z" stroke="#B98E44" strokeWidth="1.2" fill="rgba(214,176,106,0.12)" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 220 140"
        fill="none"
        style={{
          position: 'absolute',
          right: '-10px',
          top: '18px',
          width: 'clamp(120px, 16vw, 210px)',
          opacity: 0.45,
          transform: 'scaleX(-1)',
          pointerEvents: 'none',
        }}
      >
        <path
          d="M10 120 C52 95, 92 60, 148 26"
          stroke="#B98E44"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path d="M52 95 C46 74, 58 60, 74 58 C70 76, 62 88, 52 95 Z" stroke="#B98E44" strokeWidth="1.2" fill="rgba(214,176,106,0.12)" />
        <path d="M84 72 C98 76, 110 66, 112 50 C96 52, 86 62, 84 72 Z" stroke="#B98E44" strokeWidth="1.2" fill="rgba(214,176,106,0.12)" />
        <path d="M112 52 C106 34, 118 22, 134 20 C128 36, 122 44, 112 52 Z" stroke="#B98E44" strokeWidth="1.2" fill="rgba(214,176,106,0.12)" />
      </svg>

      {/* Main Centered Luxury Frame */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '920px',
          margin: '0 auto',
          textAlign: 'center',
          padding: 'clamp(28px, 4vw, 52px) clamp(20px, 4vw, 48px)',
          borderRadius: '28px',
          background: 'rgba(255, 253, 248, 0.72)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(185, 142, 68, 0.42)',
          boxShadow: '0 24px 64px -20px rgba(58, 40, 28, 0.16), inset 0 0 0 6px rgba(250, 244, 235, 0.65)',
        }}
        className="animate-fade-up"
      >
        {/* Inner Fine Gold Frame Accent */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '10px',
            borderRadius: '20px',
            border: '1px solid rgba(185, 142, 68, 0.22)',
            pointerEvents: 'none',
          }}
        />

        {/* WEDORA Official Brand Logo */}
        <div style={{ marginBottom: '18px' }}>
          <WedoraLogo size="lg" showTagline />
        </div>

        {/* Ornamental Diamond Divider */}
        <div className="wedora-divider" style={{ marginBottom: '26px' }}>
          <span className="wedora-divider-line" />
          <span className="wedora-divider-star">✦</span>
          <span className="wedora-divider-line" />
        </div>

        {/* Intertwined Wedding Rings Emblem */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '6px 16px',
            borderRadius: 'var(--radius-pill)',
            background: 'rgba(243, 233, 216, 0.85)',
            border: '1px solid rgba(185, 142, 68, 0.35)',
            marginBottom: '20px',
          }}
        >
          <svg
            width="30"
            height="18"
            viewBox="0 0 46 28"
            fill="none"
            style={{ animation: 'ringGlow 4s ease-in-out infinite' }}
            aria-hidden="true"
          >
            <circle cx="17" cy="15" r="9.5" stroke="#B98E44" strokeWidth="2.4" />
            <circle cx="29" cy="15" r="9.5" stroke="#D6B06A" strokeWidth="2.4" />
            <path d="M29 2.5 L31.5 5.5 L29 8.5 L26.5 5.5 Z" fill="#E8CA89" stroke="#9A6F29" strokeWidth="0.9" />
          </svg>
          <span
            style={{
              fontSize: '0.73rem',
              fontWeight: 600,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--ink-charcoal)',
            }}
          >
            QR Collection Showcase • {totalDesigns} Curated Models
          </span>
        </div>

        {/* Main Hero Heading with Gold Cursive "Collection" */}
        <h1
          style={{
            fontFamily: 'var(--font-editorial)',
            fontWeight: 500,
            fontSize: 'clamp(2.1rem, 4.8vw, 3.65rem)',
            lineHeight: 1.15,
            color: 'var(--ink-espresso)',
            marginBottom: '18px',
            letterSpacing: '-0.01em',
          }}
        >
          Discover Our Wedding Invitation{' '}
          <span
            className="gold-foil-script"
            style={{
              fontSize: 'clamp(2.75rem, 6.2vw, 4.7rem)',
              fontWeight: 400,
              lineHeight: 0.95,
              padding: '0 8px',
              verticalAlign: 'baseline',
            }}
          >
            Collection
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.15rem, 2.2vw, 1.45rem)',
            fontStyle: 'italic',
            color: 'var(--ink-muted)',
            maxWidth: '610px',
            margin: '0 auto 30px',
            lineHeight: 1.55,
          }}
        >
          Explore stunning designs and choose your favourite style.
        </p>

        {/* Hero Action Buttons */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '14px',
            flexWrap: 'wrap',
          }}
        >
          <button
            type="button"
            onClick={onStartTour}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '15px 30px',
              borderRadius: 'var(--radius-pill)',
              border: 'none',
              background: 'var(--gold-gradient)',
              color: '#FFFDF8',
              fontSize: '0.88rem',
              fontWeight: 600,
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              boxShadow: 'var(--shadow-gold)',
              transition: 'transform 0.25s ease, box-shadow 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 14px 32px rgba(185, 142, 68, 0.38)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'var(--shadow-gold)';
            }}
          >
            <Play size={15} fill="currentColor" />
            <span>Preview Models One by One</span>
          </button>

          <a
            href="#collection"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 26px',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--gold-border-strong)',
              background: 'rgba(255, 253, 248, 0.92)',
              color: 'var(--ink-espresso)',
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--bg-parchment)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 253, 248, 0.92)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <Sparkles size={15} color="#B98E44" />
            <span>Browse All {totalDesigns} Designs</span>
            <ArrowDown size={14} />
          </a>
        </div>
      </div>

      {/* Decorative Sweeping Champagne Gold Silk Wave at Bottom of Hero (echoing front card) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 86"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          bottom: -1,
          left: 0,
          width: '100%',
          height: '46px',
          pointerEvents: 'none',
        }}
      >
        <path
          d="M0,48 C320,90 640,8 980,44 C1200,66 1350,52 1440,34 L1440,86 L0,86 Z"
          fill="rgba(185, 142, 68, 0.16)"
        />
        <path
          d="M0,62 C360,96 700,22 1060,54 C1260,72 1370,58 1440,46 L1440,86 L0,86 Z"
          fill="#FAF4EB"
        />
      </svg>
    </section>
  );
}
