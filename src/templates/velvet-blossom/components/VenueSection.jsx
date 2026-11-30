import React, { useState } from 'react';
import { Check, Copy, Map, MapPin, Navigation } from 'lucide-react';

export default function VenueSection({ config }) {
  const { venue } = config;
  const [copied, setCopied] = useState(false);
  const [showMapEmbed, setShowMapEmbed] = useState(true);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${venue.name}, ${venue.address}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Ignore if clipboard permission denied
    }
  };

  return (
    <section
      id="vb-venue"
      className="vb-silk-linen"
      style={{
        padding: 'clamp(64px, 8vw, 108px) 22px',
        borderBottom: '1px solid rgba(197, 139, 114, 0.2)',
      }}
    >
      <div style={{ maxWidth: '940px', margin: '0 auto' }}>
        {/* Two-Tone Architectural Venue Card */}
        <div
          style={{
            borderRadius: '24px',
            overflow: 'hidden',
            border: '1px solid rgba(197, 139, 114, 0.42)',
            boxShadow: '0 24px 60px -22px rgba(44, 21, 40, 0.22)',
            background: '#FCF8F5',
          }}
        >
          {/* Rich Velvet Plum Top Header */}
          <div
            className="vb-velvet-linen"
            style={{
              padding: 'clamp(34px, 5vw, 52px) clamp(24px, 4vw, 44px)',
              color: '#FCF8F5',
              textAlign: 'left',
              position: 'relative',
            }}
          >
            <div
              className="vb-sans"
              style={{
                fontSize: '0.66rem',
                fontWeight: 600,
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: '#E4BBA8',
                marginBottom: '10px',
              }}
            >
              {venue.eyebrow}
            </div>
            <h2
              className="vb-display"
              style={{
                fontSize: 'clamp(1.9rem, 4.4vw, 3rem)',
                fontWeight: 400,
                lineHeight: 1.1,
                color: '#FCF8F5',
              }}
            >
              {venue.name}
            </h2>
          </div>

          {/* Crisp Silk Pearl Lower Details */}
          <div style={{ padding: 'clamp(28px, 4vw, 42px) clamp(24px, 4vw, 44px)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '26px' }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  border: '1px solid rgba(197, 139, 114, 0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#C58B72',
                  flexShrink: 0,
                }}
              >
                <MapPin size={16} />
              </div>
              <div style={{ textAlign: 'left' }}>
                <div
                  className="vb-sans"
                  style={{
                    fontSize: '0.62rem',
                    fontWeight: 600,
                    letterSpacing: '0.22em',
                    color: '#9C644D',
                    marginBottom: '3px',
                  }}
                >
                  ADDRESS
                </div>
                <div className="vb-serif" style={{ fontSize: '1.14rem', color: '#2C1528' }}>
                  {venue.address}
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '22px',
                marginBottom: showMapEmbed ? '26px' : '0',
              }}
            >
              <ul
                style={{
                  listStyle: 'none',
                  margin: 0,
                  padding: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  textAlign: 'left',
                  flex: '1 1 320px',
                }}
              >
                {venue.notes.map((note) => (
                  <li
                    key={note}
                    className="vb-sans"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      fontSize: '0.84rem',
                      color: 'rgba(40, 23, 36, 0.8)',
                    }}
                  >
                    <span style={{ color: '#C58B72', fontWeight: 700 }}>✓</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <a
                  href={venue.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vb-sans"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '13px 24px',
                    borderRadius: '999px',
                    background: '#2C1528',
                    color: '#FCF8F5',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                    boxShadow: '0 8px 20px rgba(44, 21, 40, 0.25)',
                  }}
                >
                  <Navigation size={14} />
                  <span>Get Directions</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="vb-sans"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    padding: '12px 18px',
                    borderRadius: '999px',
                    border: '1px solid rgba(197, 139, 114, 0.5)',
                    background: '#FFFFFF',
                    color: '#2C1528',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                  }}
                >
                  {copied ? <Check size={14} color="#5F6F65" /> : <Copy size={14} color="#9C644D" />}
                  <span>{copied ? 'Address Copied' : 'Copy Address'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowMapEmbed((s) => !s)}
                  className="vb-sans"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    padding: '12px 18px',
                    borderRadius: '999px',
                    border: '1px solid rgba(44, 21, 40, 0.16)',
                    background: '#F4EAE3',
                    color: '#2C1528',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                  }}
                >
                  <Map size={14} color="#9C644D" />
                  <span>{showMapEmbed ? 'Hide Map' : 'Interactive Map'}</span>
                </button>
              </div>
            </div>

            {/* Embedded Google Maps Preview */}
            {showMapEmbed && (
              <div
                style={{
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1px solid rgba(197, 139, 114, 0.4)',
                  background: '#EFE4DC',
                  height: '280px',
                }}
              >
                <iframe
                  title={`Google Map for ${venue.name}`}
                  src={venue.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  style={{ width: '100%', height: '100%', border: 0 }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
