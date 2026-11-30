import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { playSoftNote } from '../utils/audio';

export default function GallerySection({ config, resolveAsset }) {
  const { gallery } = config;
  const [selectedIdx, setSelectedIdx] = useState(null);

  const openPhoto = (idx) => {
    playSoftNote(659.25, 0.55, 0.03);
    setSelectedIdx(idx);
  };

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSelectedIdx(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIdx((i) => (i + 1) % gallery.items.length);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIdx((i) => (i - 1 + gallery.items.length) % gallery.items.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIdx, gallery.items.length]);

  const activePhoto = selectedIdx !== null ? gallery.items[selectedIdx] : null;

  return (
    <section
      id="vb-gallery"
      style={{
        padding: 'clamp(64px, 8vw, 108px) 22px',
        background: '#FBF6F2',
        borderBottom: '1px solid rgba(197, 139, 114, 0.2)',
      }}
    >
      <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <div
            className="vb-sans"
            style={{
              fontSize: '0.68rem',
              fontWeight: 600,
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: '#9C644D',
              marginBottom: '10px',
            }}
          >
            {gallery.eyebrow}
          </div>
          <h2
            className="vb-display"
            style={{
              fontSize: 'clamp(2.1rem, 5vw, 3.4rem)',
              fontWeight: 400,
              color: '#2C1528',
              marginBottom: '8px',
            }}
          >
            {gallery.title}
          </h2>
          <p className="vb-serif" style={{ fontStyle: 'italic', fontSize: '1.05rem', color: '#6C5564' }}>
            {gallery.subtitle}
          </p>
        </div>

        {/* 4-Card Responsive Portrait Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px',
          }}
        >
          {gallery.items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openPhoto(idx)}
              className="vb-gallery-card"
              aria-label={`Open ${item.title}`}
              style={{
                position: 'relative',
                padding: 0,
                border: '1px solid rgba(197, 139, 114, 0.35)',
                borderRadius: '20px',
                overflow: 'hidden',
                aspectRatio: '3 / 4',
                background: '#EFE4DC',
                cursor: 'pointer',
                boxShadow: '0 16px 38px -18px rgba(44, 21, 40, 0.22)',
                textAlign: 'left',
              }}
            >
              <img
                src={resolveAsset(item.src)}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="vb-gallery-img"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />

              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(to top, rgba(27, 11, 24, 0.78) 0%, rgba(27, 11, 24, 0.1) 48%, transparent 100%)',
                }}
              />

              <span
                style={{
                  position: 'absolute',
                  top: '14px',
                  right: '14px',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'rgba(252, 248, 245, 0.85)',
                  color: '#2C1528',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Expand size={14} />
              </span>

              <div style={{ position: 'absolute', left: '16px', right: '16px', bottom: '16px', color: '#FCF8F5' }}>
                <div className="vb-display" style={{ fontSize: '1.15rem', marginBottom: '2px' }}>
                  {item.title}
                </div>
                <div
                  className="vb-sans"
                  style={{ fontSize: '0.72rem', color: 'rgba(252, 248, 245, 0.82)', lineHeight: 1.4 }}
                >
                  {item.caption}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Full-Screen Interactive Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setSelectedIdx(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 95,
            background: 'rgba(18, 7, 16, 0.92)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
        >
          <button
            type="button"
            onClick={() => setSelectedIdx(null)}
            aria-label="Close gallery lightbox"
            style={lightboxIconBtnStyle({ top: '20px', right: '20px' })}
          >
            <X size={20} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIdx((selectedIdx - 1 + gallery.items.length) % gallery.items.length);
            }}
            aria-label="Previous photo"
            style={lightboxIconBtnStyle({ left: '16px', top: '50%', transform: 'translateY(-50%)' })}
          >
            <ChevronLeft size={22} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '520px',
              width: '100%',
              textAlign: 'center',
              color: '#FCF8F5',
            }}
          >
            <img
              src={resolveAsset(activePhoto.src)}
              alt={activePhoto.title}
              style={{
                width: '100%',
                maxHeight: '76vh',
                objectFit: 'contain',
                borderRadius: '20px',
                border: '1px solid rgba(228, 187, 168, 0.4)',
                boxShadow: '0 28px 70px rgba(0, 0, 0, 0.65)',
                margin: '0 auto 14px',
              }}
            />
            <div className="vb-display" style={{ fontSize: '1.35rem', color: '#E4BBA8', marginBottom: '4px' }}>
              {activePhoto.title}
            </div>
            <p className="vb-sans" style={{ fontSize: '0.84rem', color: 'rgba(252, 248, 245, 0.8)', marginBottom: '6px' }}>
              {activePhoto.caption}
            </p>
            <div className="vb-sans" style={{ fontSize: '0.68rem', letterSpacing: '0.2em', color: 'rgba(228, 187, 168, 0.72)' }}>
              {selectedIdx + 1} / {gallery.items.length}
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIdx((selectedIdx + 1) % gallery.items.length);
            }}
            aria-label="Next photo"
            style={lightboxIconBtnStyle({ right: '16px', top: '50%', transform: 'translateY(-50%)' })}
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}

      <style>{`
        .vb-gallery-card:hover .vb-gallery-img {
          transform: scale(1.06);
        }
      `}</style>
    </section>
  );
}

function lightboxIconBtnStyle(pos) {
  return {
    position: 'absolute',
    ...pos,
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    border: '1px solid rgba(228, 187, 168, 0.45)',
    background: 'rgba(44, 21, 40, 0.75)',
    color: '#FCF8F5',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    zIndex: 2,
  };
}
