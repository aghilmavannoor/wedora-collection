import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 1 — Couple Introduction:
 * Two original wedding photographs slide in from opposite sides inside floral frames.
 * A central rose blooms petal-by-petal between them, followed by the couple's names.
 */
export default function CoupleIntroSection({ scroller, mouse, onPhotoClick, onReplayIntro }) {
  const secRef = useRef(null);
  const leftFrameRef = useRef(null);
  const rightFrameRef = useRef(null);
  const roseOuterRef = useRef(null);
  const roseMidRef = useRef(null);
  const roseInnerRef = useRef(null);
  const namesRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: secRef.current,
          scroller: scroller || undefined,
          start: 'top 82%',
          once: true,
        },
      });

      tl.fromTo(
        leftFrameRef.current,
        { x: -90, opacity: 0, rotate: -4 },
        { x: 0, opacity: 1, rotate: -1.5, duration: 0.95, ease: 'power3.out' },
        0
      )
        .fromTo(
          rightFrameRef.current,
          { x: 90, opacity: 0, rotate: 4 },
          { x: 0, opacity: 1, rotate: 1.5, duration: 0.95, ease: 'power3.out' },
          0
        )
        .fromTo(
          roseOuterRef.current,
          { scale: 0.1, opacity: 0, rotate: -25 },
          { scale: 1, opacity: 1, rotate: 0, duration: 0.75, ease: 'back.out(1.6)' },
          0.35
        )
        .fromTo(
          roseMidRef.current,
          { scale: 0.1, opacity: 0, rotate: 20 },
          { scale: 1, opacity: 1, rotate: 0, duration: 0.65, ease: 'back.out(1.7)' },
          0.55
        )
        .fromTo(
          roseInnerRef.current,
          { scale: 0.1, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.55, ease: 'elastic.out(1, 0.7)' },
          0.72
        )
        .fromTo(
          namesRef.current,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out' },
          0.85
        );
    }, secRef);

    return () => ctx.revert();
  }, [scroller]);

  return (
    <section
      ref={secRef}
      style={{
        position: 'relative',
        maxWidth: '1040px',
        margin: '0 auto',
        padding: '44px 20px 42px',
        textAlign: 'center',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '26px', flexWrap: 'wrap', gap: '10px' }}>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.24em', color: '#6E846C' }}>
          THE FLORAL ROMANCE CHAPTER
        </span>
        <button
          type="button"
          onClick={onReplayIntro}
          style={{
            padding: '7px 15px',
            borderRadius: '999px',
            border: '1px solid rgba(200, 123, 132, 0.48)',
            background: '#FFFFFF',
            color: '#8D434D',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.72rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Replay Hands Opening
        </button>
      </div>

      {/* Opposite-Side Entering Floral Photo Frames + Center Blooming Rose */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
          alignItems: 'center',
          gap: '18px',
          marginBottom: '28px',
        }}
      >
        {/* Left Floral Frame */}
        <div
          ref={leftFrameRef}
          onClick={() => onPhotoClick(0)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onPhotoClick(0);
          }}
          style={{
            position: 'relative',
            maxWidth: '300px',
            margin: '0 auto',
            padding: '12px',
            borderRadius: '180px 180px 26px 26px',
            background: 'linear-gradient(145deg, #FFFFFF, #FDF0EE)',
            border: '1.5px solid rgba(200, 157, 84, 0.55)',
            boxShadow: '0 20px 44px -14px rgba(141, 67, 77, 0.24)',
            cursor: 'pointer',
          }}
        >
          <img
            src="/images/gallery/t02-couple.jpg"
            alt="Aarav and Meera portrait"
            style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', borderRadius: '170px 170px 18px 18px' }}
          />
          <span style={{ position: 'absolute', bottom: '-10px', left: '50%', transform: 'translateX(-50%)', background: '#FFFDF9', border: '1px solid #C89D54', borderRadius: '999px', padding: '3px 12px', fontFamily: 'var(--font-sans)', fontSize: '0.66rem', fontWeight: 700, letterSpacing: '0.14em', color: '#8D434D', whiteSpace: 'nowrap' }}>
            THE COUPLE
          </span>
        </div>

        {/* Center Blooming Watercolor Rose */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '10px',
            transform: `translate3d(${mouse.x * 8}px, ${mouse.y * 8}px, 0)`,
            transition: 'transform 0.35s ease-out',
          }}
        >
          <svg width="142" height="142" viewBox="0 0 160 160" fill="none" aria-hidden="true">
            <defs>
              <radialGradient id="crPink" cx="45%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#FFF0F2" />
                <stop offset="55%" stopColor="#ECA8B0" />
                <stop offset="100%" stopColor="#B85F6B" />
              </radialGradient>
            </defs>
            {/* Sage Leaves */}
            <path d="M80,80 C45,55 18,75 26,105 C50,108 68,94 80,80 Z" fill="#7D9479" opacity="0.65" />
            <path d="M80,80 C115,55 142,75 134,105 C110,108 92,94 80,80 Z" fill="#7D9479" opacity="0.65" />
            <path d="M80,80 C62,38 98,38 80,14 C62,38 72,62 80,80 Z" fill="#95AA8F" opacity="0.62" />

            {/* Outer Petals */}
            <g ref={roseOuterRef} style={{ transformOrigin: '80px 80px' }}>
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <ellipse
                  key={deg}
                  cx="80"
                  cy="54"
                  rx="22"
                  ry="30"
                  fill="url(#crPink)"
                  opacity="0.86"
                  stroke="#FFF7F8"
                  strokeWidth="1"
                  transform={`rotate(${deg} 80 80)`}
                />
              ))}
            </g>

            {/* Mid Petals */}
            <g ref={roseMidRef} style={{ transformOrigin: '80px 80px' }}>
              {[30, 102, 174, 246, 318].map((deg) => (
                <ellipse
                  key={deg}
                  cx="80"
                  cy="63"
                  rx="15"
                  ry="21"
                  fill="#F5C0C6"
                  opacity="0.92"
                  stroke="#D98B95"
                  strokeWidth="0.9"
                  transform={`rotate(${deg} 80 80)`}
                />
              ))}
            </g>

            {/* Inner Heart Bud */}
            <g ref={roseInnerRef} style={{ transformOrigin: '80px 80px' }}>
              <circle cx="80" cy="80" r="15" fill="#C9737D" />
              <path d="M72,80 C72,72 88,72 86,82 C84,89 75,88 76,80 C77,77 82,77 81,81" stroke="#FCE7EA" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            </g>
          </svg>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.66rem', letterSpacing: '0.2em', color: '#C89D54', fontWeight: 700, marginTop: '4px' }}>
            BLOOMED IN LOVE
          </span>
        </div>

        {/* Right Floral Frame */}
        <div
          ref={rightFrameRef}
          onClick={() => onPhotoClick(1)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onPhotoClick(1);
          }}
          style={{
            position: 'relative',
            maxWidth: '300px',
            margin: '0 auto',
            padding: '12px',
            borderRadius: '26px 26px 180px 180px',
            background: 'linear-gradient(145deg, #FFFFFF, #FDF0EE)',
            border: '1.5px solid rgba(200, 157, 84, 0.55)',
            boxShadow: '0 20px 44px -14px rgba(141, 67, 77, 0.24)',
            cursor: 'pointer',
          }}
        >
          <img
            src="/images/gallery/t02-ceremony.jpg"
            alt="Blush peony ceremony arch"
            style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', borderRadius: '18px 18px 170px 170px' }}
          />
          <span style={{ position: 'absolute', bottom: '-10px', left: '50%', transform: 'translateX(-50%)', background: '#FFFDF9', border: '1px solid #C89D54', borderRadius: '999px', padding: '3px 12px', fontFamily: 'var(--font-sans)', fontSize: '0.66rem', fontWeight: 700, letterSpacing: '0.14em', color: '#8D434D', whiteSpace: 'nowrap' }}>
            GARDEN ARCH
          </span>
        </div>
      </div>

      {/* Couple Names Reveal */}
      <div ref={namesRef}>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', letterSpacing: '0.26em', color: '#6E846C', fontWeight: 700, marginBottom: '6px' }}>
          TOGETHER WITH THEIR FAMILIES
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-calligraphy)',
            fontSize: 'clamp(3.2rem, 8vw, 5.2rem)',
            fontWeight: 400,
            color: '#5A2932',
            lineHeight: 1.05,
            marginBottom: '8px',
          }}
        >
          Aarav &amp; Meera
        </h1>
        <p style={{ fontSize: '1.22rem', fontStyle: 'italic', color: '#7B575E' }}>
          “In bloom together, for all the seasons to come.”
        </p>
      </div>
    </section>
  );
}
