import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { playSoftChime } from '../../utils/audio';

gsap.registerPlugin(ScrollTrigger);

const ORGANIC_SHAPES = [
  '200px 200px 18px 18px', // Orchard Conservatory Arch
  '48% 52% 44% 56% / 44% 52% 48% 56%', // Smooth River Stone
  '170px 18px 170px 18px', // Pressed Leaf Asymmetric Frame
  '22px 22px 170px 170px', // Inverted Botanical Chalice
];

/**
 * Section 6: Nature-Inspired Organic Photo Gallery
 * Horizontal scrolling photographic walk preserving all 4 original vineyard images
 * inside alternating organic shapes with overlapping leaf tags & ripple transitions.
 */
export default function NatureOrganicGallerySection({ scroller, photos, onOpenPhoto }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      itemsRef.current.filter(Boolean).forEach((card, idx) => {
        gsap.fromTo(
          card,
          { y: idx % 2 === 1 ? 42 : 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay: idx * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              scroller: scroller || undefined,
              start: 'top 76%',
              once: true,
              onEnter: () => window.dispatchEvent(new CustomEvent('nv:ripple')),
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [scroller]);

  const scrollGallery = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 380, behavior: 'smooth' });
    window.dispatchEvent(new CustomEvent('nv:ripple'));
  };

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 2,
        padding: 'clamp(72px, 10vw, 128px) 0',
        borderBottom: '1px solid rgba(66, 84, 61, 0.14)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          maxWidth: 1080,
          margin: '0 auto 36px',
          padding: '0 clamp(18px, 4vw, 48px)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 18,
        }}
      >
        <div>
          <p
            className="nv-sans"
            style={{
              margin: '0 0 8px',
              fontSize: 10,
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: 'var(--nv-terracotta)',
            }}
          >
            Vineyard Memories
          </p>
          <h2
            className="nv-serif"
            style={{
              margin: 0,
              fontSize: 'clamp(1.95rem, 4.2vw, 2.95rem)',
              fontWeight: 500,
              color: 'var(--nv-ink)',
            }}
          >
            Through Leaves &amp; Sunlight
          </h2>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="button"
            onClick={() => scrollGallery(-1)}
            aria-label="Scroll orchard gallery left"
            style={{
              width: 42,
              height: 42,
              borderRadius: '50%',
              background: '#FAF7F0',
              border: '1px solid rgba(66, 84, 61, 0.34)',
              color: 'var(--nv-olive)',
              cursor: 'pointer',
              fontSize: 16,
            }}
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollGallery(1)}
            aria-label="Scroll orchard gallery right"
            style={{
              width: 42,
              height: 42,
              borderRadius: '50%',
              background: '#FAF7F0',
              border: '1px solid rgba(66, 84, 61, 0.34)',
              color: 'var(--nv-olive)',
              cursor: 'pointer',
              fontSize: 16,
            }}
          >
            →
          </button>
        </div>
      </div>

      {/* Horizontal Scrolling Organic Frames Strip */}
      <div
        ref={trackRef}
        className="nv-hscroll"
        style={{
          paddingLeft: 'clamp(18px, 4vw, 48px)',
          paddingRight: 'clamp(18px, 4vw, 48px)',
        }}
      >
        {photos.map((photo, idx) => {
          const shape = ORGANIC_SHAPES[idx % ORGANIC_SHAPES.length];
          const staggered = idx % 2 === 1;
          return (
            <article
              key={photo.src}
              ref={(el) => {
                itemsRef.current[idx] = el;
              }}
              className="nv-hscroll-item"
              onClick={() => {
                playSoftChime(528, 0.3);
                onOpenPhoto && onOpenPhoto(idx);
              }}
              style={{
                position: 'relative',
                cursor: 'pointer',
                marginTop: staggered ? 28 : 0,
              }}
            >
              <div
                style={{
                  position: 'relative',
                  padding: 10,
                  background: '#FFFDF8',
                  border: '1px solid rgba(66, 84, 61, 0.24)',
                  borderRadius: shape,
                  boxShadow: '0 22px 46px -18px rgba(44, 56, 41, 0.25)',
                }}
              >
                <div
                  style={{
                    height: staggered ? 330 : 370,
                    borderRadius: shape,
                    overflow: 'hidden',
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
                      transition: 'transform 0.5s ease',
                    }}
                  />
                </div>
              </div>

              {/* Overlapping Botanical Caption Placard */}
              <div
                className="nv-paper-sheet"
                style={{
                  position: 'relative',
                  marginTop: -22,
                  marginLeft: 'auto',
                  marginRight: 18,
                  width: '80%',
                  borderRadius: 10,
                  padding: '12px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  zIndex: 2,
                }}
              >
                <span
                  className="nv-serif"
                  style={{ fontSize: 16.5, fontStyle: 'italic', color: 'var(--nv-ink)' }}
                >
                  {photo.caption}
                </span>
                <span
                  className="nv-sans"
                  style={{
                    fontSize: 9.5,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--nv-terracotta)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  View
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
