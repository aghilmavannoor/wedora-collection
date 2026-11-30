import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 1: Couple Introduction
 * Displays the original couple photograph across two sunlit botanical arch frames,
 * with two olive & floral branches growing inward from opposite sides to meet
 * at center and bloom into a multi-petaled garden blossom above Noah & Maya.
 */
export default function NatureCoupleIntro({ scroller, onReplayOpening, onOpenPhoto }) {
  const sectionRef = useRef(null);
  const leftFrameRef = useRef(null);
  const rightFrameRef = useRef(null);
  const branchLRef = useRef(null);
  const branchRRef = useRef(null);
  const leavesRef = useRef([]);
  const blossomRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const bL = branchLRef.current;
      const bR = branchRRef.current;
      const lenL = bL ? bL.getTotalLength() : 220;
      const lenR = bR ? bR.getTotalLength() : 220;
      if (bL) {
        bL.style.strokeDasharray = `${lenL}`;
        bL.style.strokeDashoffset = `${lenL}`;
      }
      if (bR) {
        bR.style.strokeDasharray = `${lenR}`;
        bR.style.strokeDashoffset = `${lenR}`;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        leftFrameRef.current,
        { x: -48, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.05 },
        0.1
      )
        .fromTo(
          rightFrameRef.current,
          { x: 48, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.05 },
          0.1
        )
        // Grow branches simultaneously inward toward the center apex
        .to(bL, { strokeDashoffset: 0, duration: 1.25, ease: 'power2.inOut' }, 0.35)
        .to(bR, { strokeDashoffset: 0, duration: 1.25, ease: 'power2.inOut' }, 0.35)
        // Unfurl paired sage leaves along stems
        .fromTo(
          leavesRef.current.filter(Boolean),
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, stagger: 0.08, duration: 0.45, ease: 'back.out(1.9)' },
          0.65
        )
        // Bloom central multi-layered flower where the branches join
        .fromTo(
          blossomRef.current,
          { scale: 0, rotation: -35, opacity: 0 },
          { scale: 1, rotation: 0, opacity: 1, duration: 0.85, ease: 'back.out(1.7)', transformOrigin: '210px 62px' },
          1.25
        )
        .fromTo(
          titleRef.current?.querySelectorAll('.nv-hero-line'),
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.14, duration: 0.8 },
          1.15
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [scroller]);

  const handleBlossomHover = () => {
    if (blossomRef.current) {
      gsap.fromTo(
        blossomRef.current,
        { rotation: -8 },
        { rotation: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' }
      );
    }
    window.dispatchEvent(new CustomEvent('nv:ripple'));
  };

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 2,
        padding: 'clamp(32px, 5vw, 54px) clamp(18px, 4vw, 48px) clamp(62px, 8vw, 96px)',
        borderBottom: '1px solid rgba(66, 84, 61, 0.14)',
      }}
    >
      {/* Top Editorial Navigation Bar */}
      <div
        style={{
          maxWidth: 1080,
          margin: '0 auto 38px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
          paddingBottom: 14,
          borderBottom: '1px solid rgba(66, 84, 61, 0.16)',
        }}
      >
        <div
          className="nv-sans"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontSize: 10,
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: 'var(--nv-olive)',
          }}
        >
          <span>Nandi Hills Edition</span>
          <span style={{ opacity: 0.45 }}>•</span>
          <span>September 18, 2027</span>
        </div>

        <button
          type="button"
          onClick={onReplayOpening}
          className="nv-sans"
          style={{
            background: 'rgba(255, 253, 248, 0.78)',
            border: '1px solid rgba(66, 84, 61, 0.28)',
            color: 'var(--nv-olive)',
            padding: '7px 16px',
            borderRadius: 999,
            fontSize: 10,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            cursor: 'pointer',
          }}
        >
          Replay Botanical Seal
        </button>
      </div>

      {/* Twin Natural Portrait Frames + Growing Central Branches & Bloom */}
      <div style={{ maxWidth: 1020, margin: '0 auto', textAlign: 'center' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 310px))',
            justifyContent: 'center',
            gap: 'clamp(12px, 3.4vw, 36px)',
            position: 'relative',
            marginBottom: 14,
          }}
        >
          {/* Left Portrait Frame — Maya */}
          <figure
            ref={leftFrameRef}
            onClick={() => onOpenPhoto && onOpenPhoto(0)}
            style={{
              margin: 0,
              cursor: 'pointer',
              background: '#FFFDF8',
              padding: 'clamp(8px, 1.5vw, 14px)',
              borderRadius: '180px 180px 12px 12px',
              border: '1px solid rgba(66, 84, 61, 0.26)',
              boxShadow: '0 20px 44px -16px rgba(44, 56, 41, 0.24)',
            }}
          >
            <div
              style={{
                width: '100%',
                aspectRatio: '3 / 4',
                borderRadius: '170px 170px 8px 8px',
                overflow: 'hidden',
              }}
            >
              <img
                src="/images/gallery/t07-couple.jpg"
                alt="Maya standing along the vineyard row"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: '36% 24%',
                  transform: 'scale(1.38)',
                  transformOrigin: '36% 30%',
                  display: 'block',
                }}
              />
            </div>
            <figcaption
              className="nv-serif"
              style={{
                marginTop: 10,
                fontSize: 16,
                fontStyle: 'italic',
                color: 'var(--nv-olive)',
              }}
            >
              Maya
            </figcaption>
          </figure>

          {/* Right Portrait Frame — Noah */}
          <figure
            ref={rightFrameRef}
            onClick={() => onOpenPhoto && onOpenPhoto(0)}
            style={{
              margin: 0,
              cursor: 'pointer',
              background: '#FFFDF8',
              padding: 'clamp(8px, 1.5vw, 14px)',
              borderRadius: '180px 180px 12px 12px',
              border: '1px solid rgba(66, 84, 61, 0.26)',
              boxShadow: '0 20px 44px -16px rgba(44, 56, 41, 0.24)',
            }}
          >
            <div
              style={{
                width: '100%',
                aspectRatio: '3 / 4',
                borderRadius: '170px 170px 8px 8px',
                overflow: 'hidden',
              }}
            >
              <img
                src="/images/gallery/t07-couple.jpg"
                alt="Noah beside Maya in the vineyard"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: '54% 20%',
                  transform: 'scale(1.38)',
                  transformOrigin: '52% 24%',
                  display: 'block',
                }}
              />
            </div>
            <figcaption
              className="nv-serif"
              style={{
                marginTop: 10,
                fontSize: 16,
                fontStyle: 'italic',
                color: 'var(--nv-olive)',
              }}
            >
              Noah
            </figcaption>
          </figure>
        </div>

        {/* Two Branches Growing From Opposite Sides Into a Blooming Rose Centerpiece */}
        <svg
          viewBox="0 0 420 112"
          width="100%"
          onMouseEnter={handleBlossomHover}
          onClick={handleBlossomHover}
          style={{
            maxWidth: 420,
            height: 'auto',
            margin: '0 auto 6px',
            display: 'block',
            cursor: 'pointer',
          }}
          role="img"
          aria-label="Two olive branches growing together and blooming into a white garden flower"
        >
          {/* Left Growing Branch */}
          <path
            ref={branchLRef}
            d="M 22 86 Q 92 42, 152 68 Q 186 78, 210 62"
            fill="none"
            stroke="#5A452E"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Right Growing Branch */}
          <path
            ref={branchRRef}
            d="M 398 86 Q 328 42, 268 68 Q 234 78, 210 62"
            fill="none"
            stroke="#5A452E"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Botanical Leaves Along Branches */}
          {[
            { cx: 74, cy: 62, rot: -28 },
            { cx: 112, cy: 52, rot: 22 },
            { cx: 158, cy: 76, rot: -32 },
            { cx: 346, cy: 62, rot: 28 },
            { cx: 308, cy: 52, rot: -22 },
            { cx: 262, cy: 76, rot: 32 },
          ].map((lf, idx) => (
            <ellipse
              key={`${lf.cx}-${lf.cy}`}
              ref={(el) => {
                leavesRef.current[idx] = el;
              }}
              cx={lf.cx}
              cy={lf.cy}
              rx="10"
              ry="4.5"
              transform={`rotate(${lf.rot} ${lf.cx} ${lf.cy})`}
              fill={idx % 2 === 0 ? '#73886D' : '#96AC8E'}
              stroke="#42543D"
              strokeWidth="0.6"
            />
          ))}

          {/* Multi-Layered White & Sage-blush Center Bloom */}
          <g ref={blossomRef}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <ellipse
                key={deg}
                cx="210"
                cy="48"
                rx="7"
                ry="13"
                transform={`rotate(${deg} 210 62)`}
                fill="#FFFDF8"
                stroke="#C9BCA4"
                strokeWidth="0.8"
              />
            ))}
            {[22, 67, 112, 157, 202, 247, 292, 337].map((deg) => (
              <ellipse
                key={deg}
                cx="210"
                cy="52"
                rx="5"
                ry="9"
                transform={`rotate(${deg} 210 62)`}
                fill="#F4E3D6"
              />
            ))}
            <circle cx="210" cy="62" r="6" fill="#C48464" />
            <circle cx="210" cy="62" r="2.6" fill="#FFF7E2" />
          </g>
        </svg>

        {/* Couple Names Typography */}
        <div ref={titleRef} style={{ maxWidth: 720, margin: '0 auto' }}>
          <h1
            className="nv-serif nv-hero-line"
            style={{
              margin: '0 0 10px',
              fontSize: 'clamp(3rem, 7.6vw, 4.9rem)',
              fontWeight: 500,
              color: 'var(--nv-ink)',
              lineHeight: 1.02,
            }}
          >
            Noah <span style={{ fontStyle: 'italic', color: 'var(--nv-terracotta)' }}>&amp;</span>{' '}
            Maya
          </h1>
          <p
            className="nv-serif nv-hero-line"
            style={{
              margin: '0 0 10px',
              fontSize: 'clamp(1.1rem, 2.2vw, 1.35rem)',
              fontStyle: 'italic',
              color: 'var(--nv-muted)',
            }}
          >
            “Rooted in nature, toasted beneath golden hills.”
          </p>
          <p
            className="nv-sans nv-hero-line"
            style={{
              margin: 0,
              fontSize: 11,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: 'var(--nv-olive)',
            }}
          >
            Saturday, 18 September 2027 • 03:30 PM · Olive Orchard &amp; Vineyard Estate
          </p>
        </div>
      </div>
    </section>
  );
}
