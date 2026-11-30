import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const INVITATION_LINES = [
  'Under a quiet velvet sky above Powai Lake,',
  'our families invite you to witness a promise spoken at moonrise.',
  'Follow the floating lanterns along the timber pier as evening strings',
  'lead us into music, candlelight, and dinner beneath the constellations.',
];

/**
 * Section 2: Invitation Message & Twilight Chapters
 * A golden feather quill glides across a dark indigo parchment manuscript,
 * revealing each handwritten invitation line and twilight chapter sequentially
 * while small stars illuminate alongside every finished line.
 */
export default function NightQuillLetter({ scroller, chapters }) {
  const sectionRef = useRef(null);
  const parchmentRef = useRef(null);
  const quillRef = useRef(null);
  const lineRefs = useRef([]);
  const starRefs = useRef([]);
  const chapterRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          scroller: scroller || undefined,
          start: 'top 74%',
          once: true,
          onEnter: () => window.dispatchEvent(new CustomEvent('dn:shooting-star')),
        },
      });

      // Bring the golden quill smoothly onto the dark parchment manuscript
      tl.fromTo(
        quillRef.current,
        { opacity: 0, x: -30, y: -24, rotate: -14 },
        { opacity: 1, x: 0, y: 0, rotate: -6, duration: 0.55, ease: 'power2.out' },
        0
      );

      // Write line by line while moving quill horizontally and lighting each line star
      lineRefs.current.filter(Boolean).forEach((lineEl, idx) => {
        const t = 0.25 + idx * 0.45;
        const rowY = idx * 36;
        tl.to(
          quillRef.current,
          {
            keyframes: [
              { x: 18, y: rowY, rotate: -10, duration: 0.14 },
              { x: 148, y: rowY + 3, rotate: 4, duration: 0.24 },
              { x: 26, y: rowY + 34, rotate: -8, duration: 0.16 },
            ],
            ease: 'sine.inOut',
          },
          t
        )
          .fromTo(
            lineEl,
            { clipPath: 'inset(0 100% 0 0)', opacity: 0.15 },
            { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.65, ease: 'power2.out' },
            t + 0.06
          )
          .fromTo(
            starRefs.current[idx],
            { scale: 0, opacity: 0, rotate: -45 },
            { scale: 1, opacity: 1, rotate: 0, duration: 0.42, ease: 'back.out(2.2)' },
            t + 0.36
          );
      });

      // Gentle quill exit & illuminated twilight schedule chapters reveal
      tl.to(
        quillRef.current,
        { opacity: 0, x: 40, y: 120, rotate: 12, duration: 0.55, ease: 'power2.in' },
        2.15
      ).fromTo(
        chapterRefs.current.filter(Boolean),
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.15, duration: 0.7, ease: 'power3.out' },
        1.95
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [scroller]);

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 2,
        padding: 'clamp(68px, 9vw, 118px) clamp(18px, 4vw, 48px)',
        borderBottom: '1px solid rgba(229, 206, 154, 0.12)',
      }}
    >
      <div
        ref={parchmentRef}
        className="dn-glass-panel"
        style={{
          position: 'relative',
          maxWidth: 920,
          margin: '0 auto',
          padding: 'clamp(36px, 6vw, 64px) clamp(24px, 5vw, 60px)',
          borderRadius: 6,
          background:
            'radial-gradient(ellipse at 25% 15%, rgba(44, 34, 92, 0.38) 0%, rgba(10, 16, 44, 0.92) 72%)',
        }}
      >
        {/* Corner Filigree Framing Brackets */}
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 14,
            left: 14,
            width: 22,
            height: 22,
            borderTop: '1px solid rgba(229, 206, 154, 0.5)',
            borderLeft: '1px solid rgba(229, 206, 154, 0.5)',
          }}
        />
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: 14,
            right: 14,
            width: 22,
            height: 22,
            borderBottom: '1px solid rgba(229, 206, 154, 0.5)',
            borderRight: '1px solid rgba(229, 206, 154, 0.5)',
          }}
        />

        {/* Animated Golden Quill */}
        <div
          ref={quillRef}
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 96,
            left: 'min(26%, 180px)',
            width: 48,
            height: 48,
            pointerEvents: 'none',
            zIndex: 8,
            filter: 'drop-shadow(0 6px 14px rgba(229, 206, 154, 0.45))',
          }}
        >
          <svg viewBox="0 0 64 64" width="48" height="48">
            <defs>
              <linearGradient id="dnQuillGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF7E2" />
                <stop offset="48%" stopColor="#E5CE9A" />
                <stop offset="100%" stopColor="#9C7A35" />
              </linearGradient>
            </defs>
            {/* Feather Vanes */}
            <path
              d="M54 8 C38 10 25 22 18 38 L12 52 L14 54 L26 44 C41 37 52 24 54 8 Z"
              fill="url(#dnQuillGold)"
              fillOpacity="0.92"
            />
            {/* Nib + Central Shaft */}
            <path
              d="M8 58 L16 44 L52 10"
              fill="none"
              stroke="#FFF7E2"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <polygon points="8,58 13,51 15,53" fill="#FFF7E2" />
          </svg>
        </div>

        {/* Header */}
        <p
          className="dn-sans"
          style={{
            margin: '0 0 12px',
            fontSize: 10,
            letterSpacing: '0.36em',
            textTransform: 'uppercase',
            color: 'var(--dn-gold)',
          }}
        >
          Celestial Invitation
        </p>
        <h2
          className="dn-serif"
          style={{
            margin: '0 0 28px',
            fontSize: 'clamp(1.85rem, 4vw, 2.75rem)',
            fontWeight: 400,
            color: 'var(--dn-moon)',
            fontStyle: 'italic',
          }}
        >
          An Evening Written in Starlight
        </h2>

        {/* Quill-Written Lines With Illuminating Star Markers */}
        <div style={{ marginBottom: 42 }}>
          {INVITATION_LINES.map((line, idx) => (
            <div
              key={line}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                marginBottom: 12,
              }}
            >
              {/* Small Illuminating Star */}
              <svg
                ref={(el) => {
                  starRefs.current[idx] = el;
                }}
                viewBox="0 0 16 16"
                width="13"
                height="13"
                aria-hidden="true"
                style={{ flexShrink: 0 }}
              >
                <path
                  d="M8 0 L9.8 6.2 L16 8 L9.8 9.8 L8 16 L6.2 9.8 L0 8 L6.2 6.2 Z"
                  fill="#E5CE9A"
                />
              </svg>
              <p
                ref={(el) => {
                  lineRefs.current[idx] = el;
                }}
                className="dn-serif"
                style={{
                  margin: 0,
                  fontSize: 'clamp(1.08rem, 2vw, 1.32rem)',
                  lineHeight: 1.55,
                  color: '#E8EDF9',
                  fontStyle: 'italic',
                }}
              >
                {line}
              </p>
            </div>
          ))}
        </div>

        {/* Twilight Chapter Milestones */}
        <div
          style={{
            borderTop: '1px solid rgba(229, 206, 154, 0.22)',
            paddingTop: 28,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 22,
          }}
        >
          {chapters.map((ch, idx) => (
            <div
              key={ch.label}
              ref={(el) => {
                chapterRefs.current[idx] = el;
              }}
              style={{
                borderLeft: '1px solid rgba(229, 206, 154, 0.38)',
                paddingLeft: 16,
              }}
            >
              <p
                className="dn-sans"
                style={{
                  margin: '0 0 6px',
                  fontSize: 9.5,
                  letterSpacing: '0.24em',
                  color: 'var(--dn-gold)',
                }}
              >
                {ch.label}
              </p>
              <h3
                className="dn-serif"
                style={{
                  margin: '0 0 4px',
                  fontSize: 21,
                  fontWeight: 500,
                  color: 'var(--dn-moon)',
                }}
              >
                {ch.title}
              </h3>
              <p
                className="dn-sans"
                style={{
                  margin: 0,
                  fontSize: 11.5,
                  color: 'var(--dn-mist)',
                }}
              >
                {ch.place}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
