import React from 'react';
import { FloralVineDivider } from './BotanicalOrnament';

export default function CoupleSection({ config, resolveAsset }) {
  const { couple, wedding } = config;

  const people = [
    {
      role: 'THE GROOM',
      name: couple.groomFull,
      parents: couple.groomParents,
      bio: couple.groomBio,
      image: resolveAsset(couple.groomPortrait),
      alt: `Portrait of ${couple.groomFull}`,
    },
    {
      role: 'THE BRIDE',
      name: couple.brideFull,
      parents: couple.brideParents,
      bio: couple.brideBio,
      image: resolveAsset(couple.bridePortrait),
      alt: `Portrait of ${couple.brideFull}`,
    },
  ];

  return (
    <section
      id="vb-couple"
      className="vb-silk-linen"
      style={{
        padding: 'clamp(64px, 8vw, 108px) 22px',
        borderBottom: '1px solid rgba(197, 139, 114, 0.22)',
      }}
    >
      <div style={{ maxWidth: '1040px', margin: '0 auto', textAlign: 'center' }}>
        <div
          className="vb-sans"
          style={{
            fontSize: '0.68rem',
            fontWeight: 600,
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: '#9C644D',
            marginBottom: '12px',
          }}
        >
          THE COUPLE
        </div>

        <h2
          className="vb-display"
          style={{
            fontSize: 'clamp(2.1rem, 5.2vw, 3.6rem)',
            fontWeight: 400,
            lineHeight: 1.08,
            color: '#2C1528',
            maxWidth: '15ch',
            margin: '0 auto 20px',
          }}
        >
          {wedding.tagline}
        </h2>

        <div style={{ marginBottom: '48px' }}>
          <FloralVineDivider color="#C58B72" width={156} />
        </div>

        {/* Arched Portraits Grid with Central Ampersand */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '34px',
            alignItems: 'center',
            maxWidth: '920px',
            margin: '0 auto',
          }}
        >
          {people.map((person, index) => (
            <div
              key={person.role}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <div
                className="vb-arch vb-couple-card"
                style={{
                  width: '100%',
                  maxWidth: '336px',
                  padding: '9px',
                  background: '#FFFFFF',
                  border: '1px solid rgba(197, 139, 114, 0.45)',
                  boxShadow: '0 22px 48px -18px rgba(44, 21, 40, 0.16)',
                  marginBottom: '22px',
                  transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <div
                  className="vb-arch"
                  style={{
                    overflow: 'hidden',
                    aspectRatio: '3 / 4',
                    position: 'relative',
                    background: '#F4EAE3',
                  }}
                >
                  <img
                    src={person.image}
                    alt={person.alt}
                    loading="lazy"
                    decoding="async"
                    className="vb-couple-img"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 20%',
                      transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  />
                </div>
              </div>

              <div
                className="vb-sans"
                style={{
                  fontSize: '0.64rem',
                  fontWeight: 600,
                  letterSpacing: '0.26em',
                  color: '#9C644D',
                  marginBottom: '6px',
                }}
              >
                {person.role}
              </div>

              <h3
                className="vb-display"
                style={{
                  fontSize: 'clamp(1.65rem, 3vw, 2.2rem)',
                  fontWeight: 400,
                  color: '#2C1528',
                  marginBottom: '6px',
                }}
              >
                {person.name}
              </h3>

              <p
                className="vb-serif"
                style={{
                  fontSize: '0.96rem',
                  fontStyle: 'italic',
                  color: '#6C5564',
                  marginBottom: '10px',
                }}
              >
                {person.parents}
              </p>

              <p
                className="vb-sans"
                style={{
                  fontSize: '0.84rem',
                  color: 'rgba(40, 23, 36, 0.72)',
                  lineHeight: 1.6,
                  maxWidth: '300px',
                }}
              >
                {person.bio}
              </p>

              {/* Show subtle ornamental ampersand between cards on stacked mobile */}
              {index === 0 && (
                <div
                  className="vb-script vb-float vb-mobile-only"
                  style={{
                    fontSize: '2.5rem',
                    color: '#C58B72',
                    marginTop: '24px',
                    justifyContent: 'center',
                  }}
                >
                  &amp;
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop Floating Center Bond Badge */}
        <div
          className="vb-desktop-only"
          style={{
            justifyContent: 'center',
            marginTop: '34px',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <span style={{ width: '56px', height: '1px', background: 'rgba(197, 139, 114, 0.45)' }} />
          <span className="vb-script" style={{ fontSize: '2.3rem', color: '#C58B72', lineHeight: 1 }}>
            {couple.monogramLeft} &amp; {couple.monogramRight}
          </span>
          <span style={{ width: '56px', height: '1px', background: 'rgba(197, 139, 114, 0.45)' }} />
        </div>
      </div>

      <style>{`
        .vb-couple-card:hover {
          transform: translateY(-6px);
        }
        .vb-couple-card:hover .vb-couple-img {
          transform: scale(1.045);
        }
      `}</style>
    </section>
  );
}
