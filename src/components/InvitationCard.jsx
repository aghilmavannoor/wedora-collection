import React from 'react';
import { Eye, Sparkles } from 'lucide-react';

/**
 * Reusable luxury wedding invitation collection card.
 * Displays unique artwork, design number, title, category pills,
 * signature description, and interactive Live Preview CTA.
 */
export default function InvitationCard({ design, index, onPreview }) {
  return (
    <article
      className="wedora-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 'var(--radius-md)',
        background: 'var(--bg-ivory)',
        border: '1px solid var(--gold-border)',
        boxShadow: 'var(--shadow-card)',
        overflow: 'hidden',
        transition:
          'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.38s ease, border-color 0.3s ease',
        animation: `fadeSlideUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${Math.min(index * 65, 420)}ms both`,
      }}
    >
      {/* Unique Cover Image Stage */}
      <div
        onClick={() => onPreview(design.id)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onPreview(design.id);
          }
        }}
        aria-label={`Preview Design ${design.number} — ${design.name}`}
        style={{
          position: 'relative',
          aspectRatio: '3 / 4',
          overflow: 'hidden',
          cursor: 'pointer',
          background: design.palette?.[0] || '#F3E9D8',
        }}
      >
        <img
          src={design.coverImage}
          alt={`${design.name} — ${design.subtitle} wedding invitation design`}
          loading="lazy"
          decoding="async"
          className="wedora-card-img"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />

        {/* Delicate Vignette + Gold Inner Border */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '10px',
            borderRadius: '10px',
            border: '1px solid rgba(242, 223, 180, 0.45)',
            pointerEvents: 'none',
          }}
        />

        {/* Top Badges Row */}
        <div
          style={{
            position: 'absolute',
            top: '18px',
            left: '18px',
            right: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          <span
            style={{
              padding: '5px 11px',
              borderRadius: 'var(--radius-pill)',
              background: 'rgba(255, 253, 248, 0.92)',
              backdropFilter: 'blur(8px)',
              color: 'var(--ink-espresso)',
              fontFamily: 'var(--font-display)',
              fontSize: '0.72rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              border: '1px solid rgba(185, 142, 68, 0.4)',
            }}
          >
            DESIGN {design.number}
          </span>

          {design.isExternalLive && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '5px 10px',
                borderRadius: 'var(--radius-pill)',
                background: 'rgba(62, 15, 26, 0.88)',
                color: '#F2DFB4',
                fontSize: '0.66rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                border: '1px solid rgba(214, 176, 106, 0.5)',
              }}
            >
              <Sparkles size={10} />
              Signature
            </span>
          )}
        </div>

        {/* Bottom Subtle Gradient Overlay with Style Caption */}
        <div
          style={{
            position: 'absolute',
            inset: 'auto 0 0 0',
            padding: '44px 18px 16px',
            background:
              'linear-gradient(to top, rgba(32, 20, 12, 0.78) 0%, rgba(32, 20, 12, 0.35) 55%, transparent 100%)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          <div>
            <div
              style={{
                fontSize: '0.68rem',
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#F2DFB4',
                marginBottom: '2px',
              }}
            >
              {design.styleTag}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '0.96rem',
                fontStyle: 'italic',
                color: '#FFFDF8',
                opacity: 0.94,
              }}
            >
              {design.coupleExample}
            </div>
          </div>

          {/* Theme Palette Swatches */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {design.palette.map((hex) => (
              <span
                key={hex}
                style={{
                  width: '11px',
                  height: '11px',
                  borderRadius: '50%',
                  background: hex,
                  border: '1px solid rgba(255,255,255,0.7)',
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div
        style={{
          padding: '20px 20px 22px',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          gap: '10px',
        }}
      >
        {/* Categories */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {design.categories.map((cat) => (
            <span
              key={cat}
              style={{
                fontSize: '0.66rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--gold-deep)',
                background: 'rgba(239, 225, 202, 0.65)',
                padding: '3px 9px',
                borderRadius: 'var(--radius-pill)',
              }}
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Title & Signature Subtitle */}
        <div>
          <h3
            style={{
              fontFamily: 'var(--font-editorial)',
              fontSize: '1.35rem',
              fontWeight: 600,
              color: 'var(--ink-espresso)',
              lineHeight: 1.25,
              marginBottom: '4px',
            }}
          >
            {design.name}
          </h3>
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.05rem',
              fontStyle: 'italic',
              fontWeight: 600,
              color: 'var(--gold-deep)',
            }}
          >
            {design.subtitle}
          </p>
        </div>

        {/* Concise Description */}
        <p
          style={{
            fontSize: '0.84rem',
            color: 'var(--ink-muted)',
            lineHeight: 1.55,
            flex: 1,
          }}
        >
          {design.description}
        </p>

        {/* Functional Live Preview Button */}
        <button
          type="button"
          onClick={() => onPreview(design.id)}
          className="wedora-preview-btn"
          style={{
            marginTop: '6px',
            width: '100%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '12px 18px',
            borderRadius: 'var(--radius-pill)',
            border: '1px solid var(--gold-border-strong)',
            background: 'linear-gradient(135deg, #FFFDF8 0%, #F5EBDA 100%)',
            color: 'var(--ink-espresso)',
            fontSize: '0.8rem',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            transition: 'all 0.28s ease',
          }}
        >
          <Eye size={15} color="#A6792F" />
          <span>Live Preview</span>
        </button>
      </div>

      <style>{`
        .wedora-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-card-hover);
          border-color: var(--gold-border-strong);
        }
        .wedora-card:hover .wedora-card-img {
          transform: scale(1.045);
        }
        .wedora-card:hover .wedora-preview-btn {
          background: var(--gold-gradient) !important;
          color: #FFFDF8 !important;
          border-color: transparent !important;
        }
        .wedora-card:hover .wedora-preview-btn svg {
          color: #FFFDF8 !important;
        }
      `}</style>
    </article>
  );
}
