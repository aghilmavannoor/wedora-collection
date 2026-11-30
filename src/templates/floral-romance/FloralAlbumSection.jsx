import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { playSoftChime } from '../../utils/audio';

const MASK_CLASSES = [
  'fr-petal-mask-1',
  'fr-petal-mask-2',
  'fr-petal-mask-3',
  'fr-petal-mask-4',
];

/**
 * Section 6 — Photo Gallery:
 * Interactive organic flower-shaped photo album supporting swipe and tap navigation
 * with petal-based transitions and lightbox inspection.
 */
export default function FloralAlbumSection({ photos, onOpenLightbox }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const touchStartX = useRef(null);

  const selectPhoto = (nextIdx) => {
    const wrapped = (nextIdx + photos.length) % photos.length;
    playSoftChime(587 + wrapped * 35, 0.25);
    setActiveIdx(wrapped);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) {
      selectPhoto(dx < 0 ? activeIdx + 1 : activeIdx - 1);
    }
    touchStartX.current = null;
  };

  const current = photos[activeIdx];
  const maskClass = MASK_CLASSES[activeIdx % MASK_CLASSES.length];

  return (
    <section
      style={{
        position: 'relative',
        maxWidth: '940px',
        margin: '0 auto',
        padding: '38px 20px 44px',
        textAlign: 'center',
      }}
    >
      <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.24em', color: '#C87B84' }}>
        06 • FLORAL ALBUM
      </span>
      <h2 style={{ fontFamily: 'var(--font-editorial)', fontSize: 'clamp(1.75rem, 4vw, 2.3rem)', color: '#5A2932', margin: '8px 0 10px' }}>
        Petals of Our Memories
      </h2>
      <p style={{ fontSize: '1.05rem', fontStyle: 'italic', color: '#7B575E', marginBottom: '26px' }}>
        Swipe or tap any bloom to turn through our photographs
      </p>

      {/* Main Organic Petal Frame Album Viewer */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{
          position: 'relative',
          maxWidth: '520px',
          margin: '0 auto 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
        }}
      >
        <button
          type="button"
          onClick={() => selectPhoto(activeIdx - 1)}
          aria-label="Previous wedding photo"
          style={navCircleStyle}
        >
          <ChevronLeft size={18} />
        </button>

        {/* Flower-Shaped Image Frame */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIdx}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.34, ease: 'easeOut' }}
            onClick={() => onOpenLightbox(activeIdx)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onOpenLightbox(activeIdx);
            }}
            style={{
              position: 'relative',
              flex: 1,
              maxWidth: '370px',
              padding: '14px',
              background: 'linear-gradient(145deg, #FFFFFF, #FCEEEF)',
              border: '2px solid rgba(200, 157, 84, 0.55)',
              boxShadow: '0 22px 46px -14px rgba(141, 67, 77, 0.25)',
              cursor: 'pointer',
            }}
            className={`fr-petal-enter ${maskClass}`}
          >
            <img
              src={current.src}
              alt={current.caption}
              className={maskClass}
              style={{
                width: '100%',
                aspectRatio: '4 / 4.3',
                objectFit: 'cover',
                display: 'block',
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                right: '18px',
                bottom: '18px',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'rgba(255, 253, 251, 0.9)',
                color: '#8D434D',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(0,0,0,0.16)',
              }}
            >
              <Expand size={14} />
            </span>
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={() => selectPhoto(activeIdx + 1)}
          aria-label="Next wedding photo"
          style={navCircleStyle}
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <p style={{ fontSize: '1.14rem', fontStyle: 'italic', color: '#5A2932', marginBottom: '20px' }}>
        {current.caption}
      </p>

      {/* Organic Thumbnail Blooms */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
        {photos.map((p, idx) => {
          const isCurrent = idx === activeIdx;
          const thumbMask = MASK_CLASSES[idx % MASK_CLASSES.length];
          return (
            <button
              key={p.src}
              type="button"
              onClick={() => selectPhoto(idx)}
              aria-label={`View photo ${idx + 1}: ${p.caption}`}
              className={thumbMask}
              style={{
                width: '72px',
                height: '72px',
                padding: '3px',
                border: isCurrent ? '2.5px solid #C87B84' : '1.5px solid rgba(200,157,84,0.45)',
                background: '#FFFFFF',
                cursor: 'pointer',
                transform: isCurrent ? 'scale(1.1)' : 'scale(0.96)',
                opacity: isCurrent ? 1 : 0.72,
                transition: 'all 0.3s ease',
              }}
            >
              <img
                src={p.src}
                alt=""
                className={thumbMask}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}

const navCircleStyle = {
  width: '40px',
  height: '40px',
  borderRadius: '50%',
  border: '1px solid rgba(200, 123, 132, 0.48)',
  background: '#FFFFFF',
  color: '#8D434D',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  flexShrink: 0,
  boxShadow: '0 6px 16px rgba(141, 67, 77, 0.14)',
};
