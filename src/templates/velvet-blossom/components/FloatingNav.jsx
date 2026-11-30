import React, { useEffect, useState } from 'react';
import { Menu, RotateCcw, VolumeX, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'vb-home', label: 'Home' },
  { id: 'vb-couple', label: 'Couple' },
  { id: 'vb-story', label: 'Story' },
  { id: 'vb-events', label: 'Events' },
  { id: 'vb-gallery', label: 'Gallery' },
  { id: 'vb-venue', label: 'Venue' },
  { id: 'vb-rsvp', label: 'RSVP' },
];

export function MusicEqualizerButton({
  musicPlaying,
  onToggleMusic,
  embedded = false,
}) {
  return (
    <div
      style={{
        position: embedded ? 'sticky' : 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 55,
        display: 'flex',
        justifyContent: 'flex-end',
        paddingRight: embedded ? '20px' : 0,
        pointerEvents: 'none',
        height: embedded ? 0 : 'auto',
        overflow: 'visible',
      }}
    >
      <button
        type="button"
        onClick={onToggleMusic}
        aria-pressed={musicPlaying}
        aria-label={musicPlaying ? 'Pause ambient music' : 'Play ambient music'}
        title={musicPlaying ? 'Pause ambient music' : 'Play ambient wedding music'}
        style={{
          pointerEvents: 'auto',
          width: '48px',
          height: '48px',
          marginTop: embedded ? '-68px' : 0,
          borderRadius: '50%',
          border: '1px solid rgba(197, 139, 114, 0.55)',
          background: 'rgba(252, 248, 245, 0.94)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          boxShadow: '0 10px 28px rgba(44, 21, 40, 0.24)',
          color: '#2C1528',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'transform 0.25s ease',
        }}
      >
        {musicPlaying ? (
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '16px' }}>
            {[0, 0.2, 0.4, 0.15].map((delay, idx) => (
              <span
                key={idx}
                className="vb-eq-bar"
                style={{
                  width: '2.5px',
                  borderRadius: '2px',
                  background: '#2C1528',
                  animationDelay: `${delay}s`,
                }}
              />
            ))}
          </div>
        ) : (
          <VolumeX size={18} color="#9C644D" />
        )}
      </button>
    </div>
  );
}

export default function FloatingNav({
  config,
  activeSection,
  onNavigate,
  onReplayCover,
  embedded = false,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(embedded);
  const { couple } = config;

  useEffect(() => {
    if (embedded) {
      setScrolled(true);
      return;
    }
    const onScroll = () => {
      setScrolled(window.scrollY > 110);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [embedded]);

  const handleLinkClick = (id) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Zero-height sticky/fixed pill overlay so hero remains full-bleed */}
      <header
        style={{
          position: embedded ? 'sticky' : 'fixed',
          top: embedded ? '12px' : '16px',
          left: 0,
          right: 0,
          height: embedded ? 0 : 'auto',
          overflow: 'visible',
          zIndex: 45,
          display: 'flex',
          justifyContent: 'center',
          padding: '0 14px',
          pointerEvents: 'none',
          opacity: scrolled ? 1 : 0,
          transform: scrolled ? 'translateY(0)' : 'translateY(-10px)',
          transition: 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <nav
          aria-label="Invitation sections"
          style={{
            pointerEvents: scrolled ? 'auto' : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            padding: '7px 14px 7px 18px',
            borderRadius: '999px',
            background: 'rgba(252, 248, 245, 0.9)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: '1px solid rgba(197, 139, 114, 0.38)',
            boxShadow: '0 12px 36px -14px rgba(44, 21, 40, 0.25)',
            maxWidth: '860px',
            width: embedded ? '100%' : 'auto',
            height: 'fit-content',
          }}
        >
          {/* Monogram Home Button */}
          <button
            type="button"
            onClick={() => handleLinkClick('vb-home')}
            aria-label="Scroll to top"
            className="vb-display"
            style={{
              background: 'none',
              border: 'none',
              fontSize: '1.15rem',
              color: '#2C1528',
              cursor: 'pointer',
              padding: '4px 6px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '2px',
            }}
          >
            <span>{couple.monogramLeft}</span>
            <span className="vb-script" style={{ color: '#C58B72', fontSize: '1.3rem' }}>
              &amp;
            </span>
            <span>{couple.monogramRight}</span>
          </button>

          {/* Desktop Section Links */}
          <ul
            className="vb-desktop-only"
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              alignItems: 'center',
              gap: '2px',
            }}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className="vb-sans"
                    style={{
                      position: 'relative',
                      background: 'none',
                      border: 'none',
                      padding: '8px 12px',
                      borderRadius: '999px',
                      fontSize: '0.66rem',
                      fontWeight: isActive ? 600 : 500,
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: isActive ? '#2C1528' : 'rgba(40, 23, 36, 0.62)',
                      cursor: 'pointer',
                      transition: 'color 0.25s ease',
                    }}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          bottom: '2px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          width: '4px',
                          height: '4px',
                          borderRadius: '50%',
                          background: '#C58B72',
                        }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right Action Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <button
              type="button"
              onClick={onReplayCover}
              title="Replay opening cover"
              aria-label="Replay opening cover"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 11px',
                borderRadius: '999px',
                border: '1px solid rgba(197, 139, 114, 0.42)',
                background: 'rgba(244, 234, 227, 0.72)',
                color: '#2C1528',
                fontSize: '0.65rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              <RotateCcw size={12} color="#9C644D" />
              <span className="vb-desktop-only">Cover</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="vb-mobile-only"
              style={{
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                borderRadius: '999px',
                border: '1px solid rgba(44, 21, 40, 0.16)',
                background: 'transparent',
                color: '#2C1528',
                fontSize: '0.68rem',
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              <span>Menu</span>
              <Menu size={14} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
          className="vb-velvet-linen"
          style={{
            position: embedded ? 'absolute' : 'fixed',
            inset: 0,
            zIndex: 80,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '28px',
            color: '#FCF8F5',
          }}
        >
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              border: '1px solid rgba(228, 187, 168, 0.45)',
              background: 'rgba(255, 255, 255, 0.08)',
              color: '#FCF8F5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={18} />
          </button>

          <div
            className="vb-sans"
            style={{ fontSize: '0.7rem', letterSpacing: '0.28em', color: '#E4BBA8', marginBottom: '24px' }}
          >
            NAVIGATION
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'center' }}>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="vb-display"
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '1.9rem',
                  color: activeSection === item.id ? '#E4BBA8' : '#FCF8F5',
                  cursor: 'pointer',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
