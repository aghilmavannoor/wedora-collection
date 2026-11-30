import React from 'react';
import { MessageCircle, Play, Sparkles } from 'lucide-react';
import WedoraLogo from './WedoraLogo';
import { getWedoraWhatsappUrl, WHATSAPP_DISPLAY } from '../data/designs';

export default function Navbar({ onStartTour, designCount }) {
  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        backgroundColor: 'rgba(250, 244, 235, 0.86)',
        borderBottom: '1px solid var(--gold-border)',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '10px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        {/* Left Brand Link */}
        <a
          href="#top"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            textDecoration: 'none',
          }}
          aria-label="WEDORA Home"
        >
          <WedoraLogo size="sm" showTagline={false} />
        </a>

        {/* Center Quick Links */}
        <nav
          aria-label="Primary Navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
            fontSize: '0.8rem',
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
          className="nav-links-desktop"
        >
          <a href="#collection" style={navLinkStyle}>
            Collection ({designCount})
          </a>
          <a href="#how-it-works" style={navLinkStyle}>
            Features
          </a>
        </nav>

        {/* Right Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={onStartTour}
            className="nav-preview-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '9px 16px',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--gold-border-strong)',
              background: 'var(--bg-ivory)',
              color: 'var(--ink-espresso)',
              fontSize: '0.78rem',
              fontWeight: 600,
              letterSpacing: '0.06em',
              whiteSpace: 'nowrap',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--bg-parchment)';
              e.currentTarget.style.borderColor = 'var(--gold-base)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--bg-ivory)';
              e.currentTarget.style.borderColor = 'var(--gold-border-strong)';
            }}
          >
            <Play size={13} fill="currentColor" color="#B98E44" />
            <span>Preview One by One</span>
          </button>

          <a
            href={getWedoraWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '9px 16px',
              borderRadius: 'var(--radius-pill)',
              background: 'var(--gold-gradient)',
              color: '#FFFDF8',
              fontSize: '0.78rem',
              fontWeight: 600,
              letterSpacing: '0.05em',
              textDecoration: 'none',
              boxShadow: '0 4px 16px rgba(185, 142, 68, 0.28)',
              transition: 'transform 0.25s ease, box-shadow 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.boxShadow = '0 8px 22px rgba(185, 142, 68, 0.38)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(185, 142, 68, 0.28)';
            }}
            title={`Chat with WEDORA on WhatsApp: ${WHATSAPP_DISPLAY}`}
          >
            <MessageCircle size={14} />
            <span className="nav-wa-label">Chat with WEDORA</span>
            <Sparkles size={12} className="nav-wa-spark" />
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .nav-links-desktop {
            display: none !important;
          }
          .nav-wa-label {
            display: none;
          }
          .nav-wa-spark {
            display: none;
          }
        }
        @media (max-width: 480px) {
          .nav-preview-btn {
            padding: 8px 12px !important;
            font-size: 0.72rem !important;
          }
        }
      `}</style>
    </header>
  );
}

const navLinkStyle = {
  color: 'var(--ink-charcoal)',
  textDecoration: 'none',
  transition: 'color 0.2s ease',
};
