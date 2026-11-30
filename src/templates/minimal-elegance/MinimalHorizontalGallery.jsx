import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 6: Editorial Photography Gallery
 * Horizontal scrolling full-bleed / overlapping architectural gallery preserving
 * all original Minimal Elegance photographs with subtle scroll zoom & mask transitions.
 */
export default function MinimalHorizontalGallery({ scroller, photos, onOpenPhoto }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardRefs.current.filter(Boolean).forEach((card, idx) => {
        const img = card.querySelector('img');
        gsap.fromTo(
          card,
          { clipPath: 'inset(0 0 18% 0)', y: idx % 2 === 1 ? 34 : 18, opacity: 0.2 },
          {
            clipPath: 'inset(0 0 0% 0)',
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              scroller: scroller || undefined,
              start: 'top 76%',
              once: true,
            },
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.08 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                scroller: scroller || undefined,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.85,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [scroller]);

  const scrollBySlide = (dir) => {
    if (!trackRef.current) return;
    const step = Math.min(480, window.innerWidth * 0.72);
    trackRef.current.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      style={{
        background: 'var(--me-stone)',
        padding: 'clamp(76px, 10vw, 130px) 0',
        borderBottom: '1px solid rgba(22, 21, 19, 0.12)',
        overflow: 'hidden',
      }}
    >
      {/* Header Row */}
      <div
        style={{
          maxWidth: 1180,
          margin: '0 auto 38px',
          padding: '0 clamp(20px, 5vw, 64px)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 20,
        }}
      >
        <div>
          <p
            style={{
              margin: '0 0 12px',
              fontSize: 10,
              letterSpacing: '0.36em',
              textTransform: 'uppercase',
              color: 'var(--me-gold)',
            }}
          >
            06 · Editorial Plates
          </p>
          <h2
            className="me-serif"
            style={{
              margin: 0,
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
              fontWeight: 400,
              lineHeight: 1.02,
              color: 'var(--me-ink)',
            }}
          >
            Light on Limestone
          </h2>
        </div>

        {/* Clean Hairline Prev / Next Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            data-me-interactive="true"
            onClick={() => scrollBySlide(-1)}
            aria-label="Scroll gallery left"
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: 'transparent',
              border: '1px solid rgba(22, 21, 19, 0.28)',
              color: 'var(--me-ink)',
              fontSize: 16,
              cursor: 'pointer',
            }}
          >
            ←
          </button>
          <button
            type="button"
            data-me-interactive="true"
            onClick={() => scrollBySlide(1)}
            aria-label="Scroll gallery right"
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: 'transparent',
              border: '1px solid rgba(22, 21, 19, 0.28)',
              color: 'var(--me-ink)',
              fontSize: 16,
              cursor: 'pointer',
            }}
          >
            →
          </button>
        </div>
      </div>

      {/* Horizontal Editorial Strip with Overlapping Captions & Asymmetric Heights */}
      <div
        ref={trackRef}
        className="me-hscroll"
        style={{
          paddingLeft: 'clamp(20px, 5vw, 64px)',
          paddingRight: 'clamp(20px, 5vw, 64px)',
        }}
      >
        {photos.map((photo, idx) => {
          const isOffset = idx % 2 === 1;
          return (
            <article
              key={photo.src}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="me-hscroll-item"
              data-me-interactive="true"
              onClick={() => onOpenPhoto && onOpenPhoto(idx)}
              style={{
                position: 'relative',
                cursor: 'pointer',
                marginTop: isOffset ? 36 : 0,
              }}
            >
              <div
                style={{
                  position: 'relative',
                  height: isOffset ? 'clamp(310px, 48vh, 460px)' : 'clamp(360px, 58vh, 540px)',
                  overflow: 'hidden',
                  border: '1px solid rgba(22, 21, 19, 0.14)',
                  background: 'var(--me-stone-deep)',
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>

              {/* Overlapping Asymmetric Ivory Caption Plaque */}
              <div
                style={{
                  position: 'relative',
                  marginTop: -24,
                  marginLeft: 'auto',
                  width: '82%',
                  background: 'var(--me-ivory)',
                  border: '1px solid rgba(22, 21, 19, 0.16)',
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  zIndex: 2,
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--me-ink)',
                  }}
                >
                  {photo.caption}
                </span>
                <span
                  style={{
                    fontSize: 9,
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                    color: 'var(--me-gold)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Inspect Plate
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
