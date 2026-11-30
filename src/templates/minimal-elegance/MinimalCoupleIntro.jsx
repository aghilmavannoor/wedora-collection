import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagneticText from './MagneticText';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 1: Couple Introduction
 * Two tall editorial portrait panels (Bride on left half, Groom on right half of t03-couple.jpg)
 * that slide smoothly inward toward the center seam to unite into a single composition,
 * paired with oversized asymmetric serif typography and subtle scroll zoom.
 */
export default function MinimalCoupleIntro({ scroller, onReplayOpening, onOpenPhoto }) {
  const sectionRef = useRef(null);
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);
  const leftImgRef = useRef(null);
  const rightImgRef = useRef(null);
  const seamRef = useRef(null);
  const titleWrapRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial entrance choreography: panels glide inward from outer edges to align centrally
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        leftPanelRef.current,
        { x: -64, opacity: 0, clipPath: 'inset(0 12% 0 0)' },
        { x: 0, opacity: 1, clipPath: 'inset(0 0% 0 0)', duration: 1.25 },
        0.1
      )
        .fromTo(
          rightPanelRef.current,
          { x: 64, opacity: 0, clipPath: 'inset(0 0 0 12%)' },
          { x: 0, opacity: 1, clipPath: 'inset(0 0 0 0%)', duration: 1.25 },
          0.1
        )
        .fromTo(
          seamRef.current,
          { scaleY: 0, opacity: 0 },
          { scaleY: 1, opacity: 1, duration: 0.9, transformOrigin: 'center center' },
          0.65
        )
        .fromTo(
          titleWrapRef.current?.querySelectorAll('.me-hero-reveal'),
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.14, duration: 0.85 },
          0.55
        );

      // Scroll-driven subtle image zoom & central alignment tightening
      gsap.to([leftImgRef.current, rightImgRef.current], {
        scale: 1.07,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          scroller: scroller || undefined,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.9,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [scroller]);

  return (
    <section
      ref={sectionRef}
      style={{
        background: 'var(--me-ivory)',
        padding: 'clamp(28px, 5vw, 52px) clamp(20px, 5vw, 64px) clamp(56px, 8vw, 96px)',
        borderBottom: '1px solid rgba(22, 21, 19, 0.12)',
      }}
    >
      {/* Editorial Top Index Bar */}
      <div
        style={{
          maxWidth: 1180,
          margin: '0 auto 36px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          paddingBottom: 16,
          borderBottom: '1px solid rgba(22, 21, 19, 0.14)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            fontSize: 10,
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: 'var(--me-muted)',
          }}
        >
          <span>N° 04</span>
          <span style={{ width: 18, height: 1, background: 'var(--me-gold)' }} />
          <span>Bengaluru Editorial</span>
        </div>

        <button
          type="button"
          data-me-interactive="true"
          onClick={onReplayOpening}
          style={{
            background: 'transparent',
            border: '1px solid rgba(22, 21, 19, 0.22)',
            padding: '7px 14px',
            fontSize: 10,
            letterSpacing: '0.26em',
            textTransform: 'uppercase',
            color: 'var(--me-ink)',
            cursor: 'pointer',
            transition: 'border-color 0.25s ease, color 0.25s ease',
          }}
        >
          Replay Folio
        </button>
      </div>

      {/* Main Asymmetric Split Composition */}
      <div
        style={{
          maxWidth: 1180,
          margin: '0 auto',
        }}
      >
        {/* Twin Large Portrait Panels Sliding Into Single Alignment */}
        <div
          style={{
            position: 'relative',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 2,
            background: 'var(--me-stone-deep)',
            padding: 1,
            marginBottom: 42,
          }}
        >
          {/* Left Panel: Bride (Clara) */}
          <figure
            ref={leftPanelRef}
            data-me-interactive="true"
            onClick={() => onOpenPhoto && onOpenPhoto(0)}
            style={{
              position: 'relative',
              margin: 0,
              height: 'clamp(230px, 44vh, 600px)',
              overflow: 'hidden',
              background: 'var(--me-stone)',
              cursor: 'pointer',
            }}
          >
            <img
              ref={leftImgRef}
              src="/images/gallery/t03-couple.jpg"
              alt="Clara — Architectural bridal portrait"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '12% 18%',
                transformOrigin: 'center center',
              }}
            />
            <figcaption
              style={{
                position: 'absolute',
                left: 16,
                bottom: 16,
                padding: '6px 10px',
                background: 'rgba(251, 249, 245, 0.9)',
                border: '1px solid rgba(22, 21, 19, 0.14)',
                fontSize: 9,
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: 'var(--me-ink)',
              }}
            >
              01 · Clara
            </figcaption>
          </figure>

          {/* Center Hairline Seam */}
          <div
            ref={seamRef}
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '50%',
              top: -12,
              bottom: -12,
              width: 1,
              background: 'var(--me-gold)',
              zIndex: 5,
              pointerEvents: 'none',
            }}
          />

          {/* Right Panel: Groom (Liam) */}
          <figure
            ref={rightPanelRef}
            data-me-interactive="true"
            onClick={() => onOpenPhoto && onOpenPhoto(0)}
            style={{
              position: 'relative',
              margin: 0,
              height: 'clamp(230px, 44vh, 600px)',
              overflow: 'hidden',
              background: 'var(--me-stone)',
              cursor: 'pointer',
            }}
          >
            <img
              ref={rightImgRef}
              src="/images/gallery/t03-couple.jpg"
              alt="Liam — Architectural groom portrait"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '88% 18%',
                transformOrigin: 'center center',
              }}
            />
            <figcaption
              style={{
                position: 'absolute',
                right: 16,
                bottom: 16,
                padding: '6px 10px',
                background: 'rgba(251, 249, 245, 0.9)',
                border: '1px solid rgba(22, 21, 19, 0.14)',
                fontSize: 9,
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: 'var(--me-ink)',
              }}
            >
              02 · Liam
            </figcaption>
          </figure>
        </div>

        {/* Asymmetric Editorial Title Lockup */}
        <div
          ref={titleWrapRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            alignItems: 'end',
            gap: 28,
          }}
        >
          <div>
            <p
              className="me-hero-reveal"
              style={{
                margin: '0 0 12px',
                fontSize: 10,
                letterSpacing: '0.36em',
                textTransform: 'uppercase',
                color: 'var(--me-gold)',
              }}
            >
              Together With Their Families
            </p>
            <MagneticText strength={0.18}>
              <h1
                className="me-serif me-hero-reveal"
                style={{
                  margin: 0,
                  fontSize: 'clamp(3rem, 7.8vw, 6.2rem)',
                  fontWeight: 400,
                  lineHeight: 0.94,
                  letterSpacing: '-0.02em',
                  color: 'var(--me-ink)',
                }}
              >
                Liam{' '}
                <span
                  style={{
                    fontStyle: 'italic',
                    fontWeight: 400,
                    color: 'var(--me-gold)',
                    padding: '0 6px',
                  }}
                >
                  &amp;
                </span>{' '}
                Clara
              </h1>
            </MagneticText>
          </div>

          <div
            className="me-hero-reveal me-hero-meta"
            style={{
              maxWidth: 360,
              borderLeft: '1px solid rgba(158, 131, 84, 0.55)',
              paddingLeft: 20,
            }}
          >
            <p
              style={{
                margin: '0 0 8px',
                fontSize: 11,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: 'var(--me-ink)',
              }}
            >
              Monday, 22 March 2027 • 04:00 PM
            </p>
            <p
              style={{
                margin: 0,
                fontSize: 13,
                lineHeight: 1.75,
                color: 'var(--me-muted)',
              }}
            >
              The Travertine Gallery &amp; Pavilion · Lavelle Road Courtyard, Bengaluru
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
