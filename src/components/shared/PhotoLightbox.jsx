import React from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * Interactive full-screen photo lightbox shared across templates
 * with Framer Motion scale & opacity transitions.
 */
export default function PhotoLightbox({ photos, activeIndex, onClose, onChangeIndex }) {
  const isOpen = activeIndex !== null && activeIndex !== undefined && Boolean(photos[activeIndex]);
  const photo = isOpen ? photos[activeIndex] : null;
  const prevIdx = isOpen ? (activeIndex - 1 + photos.length) % photos.length : 0;
  const nextIdx = isOpen ? (activeIndex + 1) % photos.length : 0;

  return (
    <AnimatePresence>
      {isOpen && photo && (
        <motion.div
          key="lightbox-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Wedding photo preview"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(14, 10, 8, 0.9)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo"
            style={{
              position: 'absolute',
              top: '18px',
              right: '18px',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.28)',
              background: 'rgba(255,255,255,0.12)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={20} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              maxWidth: '900px',
              width: '100%',
              justifyContent: 'center',
            }}
          >
            {photos.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex(prevIdx)}
                aria-label="Previous photo"
                style={arrowBtnStyle}
              >
                <ChevronLeft size={20} />
              </button>
            )}

            <div style={{ textAlign: 'center', maxWidth: '720px' }}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.caption || 'Wedding moment'}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  style={{
                    maxHeight: '72vh',
                    maxWidth: '100%',
                    borderRadius: '14px',
                    boxShadow: '0 24px 60px rgba(0, 0, 0, 0.55)',
                  }}
                />
              </AnimatePresence>
              {photo.caption && (
                <p
                  style={{
                    marginTop: '14px',
                    color: '#F5ECE0',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.15rem',
                    fontStyle: 'italic',
                  }}
                >
                  {photo.caption}
                </p>
              )}
            </div>

            {photos.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex(nextIdx)}
                aria-label="Next photo"
                style={arrowBtnStyle}
              >
                <ChevronRight size={20} />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const arrowBtnStyle = {
  width: '40px',
  height: '40px',
  borderRadius: '50%',
  border: '1px solid rgba(255,255,255,0.3)',
  background: 'rgba(255,255,255,0.12)',
  color: '#FFFFFF',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  flexShrink: 0,
};
