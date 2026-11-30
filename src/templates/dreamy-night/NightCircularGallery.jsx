import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { playSoftChime } from '../../utils/audio';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 6: Cinematic Night-Gallery Experience
 * Displays all original Dreamy Night photos through glowing circular iris reveals
 * surrounded by orbital champagne-gold rings and animated light trails between plates.
 */
export default function NightCircularGallery({ scroller, photos, onOpenPhoto }) {
  const sectionRef = useRef(null);
  const trailRef = useRef(null);
  const ringOrbitRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (ringOrbitRef.current) {
        gsap.to(ringOrbitRef.current, {
          rotation: 360,
          duration: 42,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });
      }

      gsap.fromTo(
        sectionRef.current?.querySelector('.dn-gallery-stage'),
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            scroller: scroller || undefined,
            start: 'top 74%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [scroller]);

  // Animate light trail arc on every plate change
  useEffect(() => {
    if (!trailRef.current) return;
    const len = trailRef.current.getTotalLength();
    trailRef.current.style.strokeDasharray = `${len}`;
    gsap.fromTo(
      trailRef.current,
      { strokeDashoffset: len },
      { strokeDashoffset: 0, duration: 0.9, ease: 'power2.out' }
    );
  }, [activeIdx]);

  const selectPlate = (idx) => {
    const safeIdx = ((idx % photos.length) + photos.length) % photos.length;
    playSoftChime(587.33 + safeIdx * 45, 0.35);
    setActiveIdx(safeIdx);
  };

  const current = photos[activeIdx] || photos[0];

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 2,
        padding: 'clamp(72px, 10vw, 128px) clamp(18px, 4vw, 48px)',
        borderBottom: '1px solid rgba(229, 206, 154, 0.12)',
      }}
    >
      <div className="dn-gallery-stage" style={{ maxWidth: 1020, margin: '0 auto', textAlign: 'center' }}>
        <p
          className="dn-sans"
          style={{
            margin: '0 0 10px',
            fontSize: 10,
            letterSpacing: '0.36em',
            textTransform: 'uppercase',
            color: 'var(--dn-gold)',
          }}
        >
          Illuminated Plates
        </p>
        <h2
          className="dn-serif"
          style={{
            margin: '0 0 38px',
            fontSize: 'clamp(1.95rem, 4.2vw, 2.95rem)',
            fontWeight: 400,
            color: 'var(--dn-moon)',
          }}
        >
          Reflections Beneath the Sky
        </h2>

        {/* Centered Glowing Circular Lens + Orbital Trail */}
        <div
          style={{
            position: 'relative',
            width: 'min(86vw, 410px)',
            height: 'min(86vw, 410px)',
            margin: '0 auto 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Rotating Gold Orbital Halo */}
          <svg
            ref={ringOrbitRef}
            viewBox="0 0 420 420"
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
            }}
          >
            <circle
              cx="210"
              cy="210"
              r="202"
              fill="none"
              stroke="rgba(229, 206, 154, 0.32)"
              strokeWidth="1"
              strokeDasharray="5 12"
            />
            <circle cx="210" cy="8" r="3" fill="#FFF7E2" />
            <circle cx="210" cy="412" r="2.2" fill="#E5CE9A" />
          </svg>

          {/* Animated Sweeping Light Trail */}
          <svg
            viewBox="0 0 420 420"
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
            }}
          >
            <circle
              ref={trailRef}
              cx="210"
              cy="210"
              r="186"
              fill="none"
              stroke="#E5CE9A"
              strokeWidth="1.5"
              strokeOpacity="0.82"
            />
          </svg>

          {/* Circular Iris-Revealed Photograph */}
          <button
            type="button"
            onClick={() => onOpenPhoto && onOpenPhoto(activeIdx)}
            aria-label={`Open full screen photo: ${current.caption}`}
            style={{
              position: 'relative',
              width: '84%',
              height: '84%',
              borderRadius: '50%',
              padding: 0,
              overflow: 'hidden',
              border: '1.5px solid rgba(255, 247, 226, 0.6)',
              boxShadow: '0 0 54px rgba(229, 206, 154, 0.24)',
              cursor: 'pointer',
              background: '#090E27',
            }}
          >
            <img
              key={current.src}
              src={current.src}
              alt={current.caption}
              className="dn-iris-anim"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </button>
        </div>

        {/* Active Caption + Controls */}
        <p
          className="dn-serif"
          style={{
            margin: '0 0 6px',
            fontSize: 'clamp(1.2rem, 2.4vw, 1.55rem)',
            fontStyle: 'italic',
            color: 'var(--dn-moon)',
          }}
        >
          {current.caption}
        </p>
        <p
          className="dn-sans"
          style={{
            margin: '0 0 24px',
            fontSize: 10,
            letterSpacing: '0.26em',
            textTransform: 'uppercase',
            color: 'var(--dn-gold)',
          }}
        >
          Plate 0{activeIdx + 1} / 0{photos.length} · Tap Orb For Full View
        </p>

        {/* Orbital Thumbnail Nodes Connected By Fine Gold Light Trail */}
        <div
          style={{
            position: 'relative',
            maxWidth: 540,
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'clamp(12px, 3vw, 24px)',
          }}
        >
          {/* Underlying Light Filament Linking All Circular Plates */}
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '14%',
              right: '14%',
              top: '50%',
              height: 1,
              background:
                'linear-gradient(90deg, transparent, rgba(229, 206, 154, 0.55), transparent)',
              pointerEvents: 'none',
            }}
          />

          <button
            type="button"
            onClick={() => selectPlate(activeIdx - 1)}
            aria-label="Previous night photograph"
            style={{
              position: 'relative',
              zIndex: 2,
              width: 38,
              height: 38,
              borderRadius: '50%',
              border: '1px solid rgba(229, 206, 154, 0.4)',
              background: 'rgba(11, 18, 46, 0.88)',
              color: 'var(--dn-gold)',
              cursor: 'pointer',
              fontSize: 14,
            }}
          >
            ←
          </button>

          {photos.map((photo, idx) => {
            const selected = idx === activeIdx;
            return (
              <button
                key={photo.src}
                type="button"
                onClick={() => selectPlate(idx)}
                aria-label={`Select photo ${idx + 1}: ${photo.caption}`}
                style={{
                  position: 'relative',
                  zIndex: 2,
                  width: selected ? 68 : 54,
                  height: selected ? 68 : 54,
                  borderRadius: '50%',
                  padding: 3,
                  border: selected
                    ? '1.5px solid #FFF7E2'
                    : '1px solid rgba(229, 206, 154, 0.35)',
                  background: selected ? 'rgba(229, 206, 154, 0.24)' : 'rgba(11, 18, 46, 0.85)',
                  boxShadow: selected ? '0 0 22px rgba(229, 206, 154, 0.42)' : 'none',
                  cursor: 'pointer',
                  overflow: 'hidden',
                  transition: 'all 0.28s ease',
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => selectPlate(activeIdx + 1)}
            aria-label="Next night photograph"
            style={{
              position: 'relative',
              zIndex: 2,
              width: 38,
              height: 38,
              borderRadius: '50%',
              border: '1px solid rgba(229, 206, 154, 0.4)',
              background: 'rgba(11, 18, 46, 0.88)',
              color: 'var(--dn-gold)',
              cursor: 'pointer',
              fontSize: 14,
            }}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
