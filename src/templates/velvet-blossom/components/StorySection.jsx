import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { playSoftNote } from '../utils/audio';

export default function StorySection({ config, resolveAsset }) {
  const { story, assets } = config;
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="vb-story"
      style={{
        position: 'relative',
        overflow: 'hidden',
        padding: 'clamp(64px, 8vw, 108px) 22px',
        backgroundColor: '#FAF3ED',
        borderBottom: '1px solid rgba(197, 139, 114, 0.22)',
      }}
    >
      {/* Bespoke Soft Floral Botanical Backdrop */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("${resolveAsset(assets.floralBackdrop)}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.34,
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 74% 72% at 50% 50%, rgba(252, 248, 245, 0.92) 30%, rgba(250, 243, 237, 0.72) 100%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '1080px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
          gap: 'clamp(32px, 5vw, 60px)',
          alignItems: 'center',
        }}
      >
        {/* Left Framed Story Photograph */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '410px',
              padding: '10px',
              borderRadius: '220px 220px 18px 18px',
              background: '#FFFFFF',
              border: '1px solid rgba(197, 139, 114, 0.5)',
              boxShadow: '0 26px 58px -20px rgba(44, 21, 40, 0.2)',
            }}
          >
            <div
              style={{
                borderRadius: '210px 210px 12px 12px',
                overflow: 'hidden',
                aspectRatio: '3 / 4',
                background: '#F4EAE3',
              }}
            >
              <img
                src={resolveAsset(assets.storyCouple)}
                alt="Couple engagement walk along waterfront colonnade"
                loading="lazy"
                decoding="async"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>

            {/* Overlapping Poetic Caption Tag */}
            <div
              style={{
                position: 'absolute',
                left: '24px',
                right: '24px',
                bottom: '-18px',
                background: '#2C1528',
                color: '#FCF8F5',
                padding: '12px 18px',
                borderRadius: '14px',
                border: '1px solid rgba(228, 187, 168, 0.45)',
                boxShadow: '0 14px 32px rgba(24, 9, 21, 0.28)',
                textAlign: 'center',
              }}
            >
              <p className="vb-serif" style={{ fontStyle: 'italic', fontSize: '0.88rem', lineHeight: 1.45, margin: 0 }}>
                {story.quote}
              </p>
            </div>
          </div>
        </div>

        {/* Right Interactive Story Chapters */}
        <div style={{ paddingTop: '14px' }}>
          <div
            className="vb-sans"
            style={{
              fontSize: '0.68rem',
              fontWeight: 600,
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: '#9C644D',
              marginBottom: '10px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <Sparkles size={13} color="#C58B72" />
            <span>{story.eyebrow}</span>
          </div>

          <h2
            className="vb-display"
            style={{
              fontSize: 'clamp(2rem, 4.4vw, 3.2rem)',
              fontWeight: 400,
              color: '#2C1528',
              lineHeight: 1.1,
              marginBottom: '26px',
            }}
          >
            {story.title}
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {story.chapters.map((chapter, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={chapter.number}
                  type="button"
                  onClick={() => {
                    playSoftNote(587.33 + idx * 80, 0.7, 0.03);
                    setActiveIdx(idx);
                  }}
                  style={{
                    textAlign: 'left',
                    width: '100%',
                    padding: '18px 20px',
                    borderRadius: '16px',
                    border: active
                      ? '1px solid rgba(197, 139, 114, 0.75)'
                      : '1px solid rgba(197, 139, 114, 0.28)',
                    background: active ? 'rgba(255, 255, 255, 0.94)' : 'rgba(255, 255, 255, 0.6)',
                    boxShadow: active ? '0 14px 34px -14px rgba(44, 21, 40, 0.16)' : 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      marginBottom: active ? '8px' : '0',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span
                        className="vb-display"
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.82rem',
                          background: active ? '#2C1528' : '#F4EAE3',
                          color: active ? '#E4BBA8' : '#9C644D',
                          flexShrink: 0,
                          transition: 'all 0.25s ease',
                        }}
                      >
                        {chapter.number}
                      </span>
                      <span
                        className="vb-display"
                        style={{
                          fontSize: '1.18rem',
                          color: '#2C1528',
                          fontWeight: 500,
                        }}
                      >
                        {chapter.title}
                      </span>
                    </div>

                    <span
                      className="vb-sans"
                      style={{
                        fontSize: '0.64rem',
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        color: '#9C644D',
                        fontWeight: 600,
                        flexShrink: 0,
                      }}
                    >
                      {chapter.season}
                    </span>
                  </div>

                  {active && (
                    <p
                      className="vb-sans"
                      style={{
                        fontSize: '0.88rem',
                        color: '#5D4856',
                        lineHeight: 1.65,
                        paddingLeft: '44px',
                        margin: 0,
                      }}
                    >
                      {chapter.summary}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
