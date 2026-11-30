import React from 'react';
import { QrCode, Sliders, Share2, MessageCircle } from 'lucide-react';
import WedoraLogo from './WedoraLogo';
import { getWedoraWhatsappUrl, WHATSAPP_DISPLAY } from '../data/designs';

const FOOTER_FEATURES = [
  {
    icon: QrCode,
    title: 'Scan & Explore',
    subtitle: 'Instant Access',
    detail:
      'Guests and couples scan the WEDORA QR card to instantly experience live wedding models with zero app downloads.',
  },
  {
    icon: Sliders,
    title: 'Personalize',
    subtitle: 'Your Details',
    detail:
      'Every chosen model is tailored with your names, portraits, ceremony schedule, countdown, music, and Google Maps venue.',
  },
  {
    icon: Share2,
    title: 'Share Your Invitation',
    subtitle: 'With Loved Ones',
    detail:
      'Deliver your completed wedding website across WhatsApp and social platforms with one elegant personal link.',
  },
];

export default function Footer() {
  return (
    <footer
      id="how-it-works"
      style={{
        position: 'relative',
        zIndex: 1,
        background:
          'linear-gradient(180deg, #F4EBDD 0%, #EFE2CD 100%)',
        borderTop: '1px solid var(--gold-border-strong)',
        padding: 'clamp(48px, 6vw, 76px) 20px clamp(32px, 4vw, 48px)',
      }}
    >
      <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
        {/* Three Feature Pillars */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
            gap: '22px',
            marginBottom: '48px',
          }}
        >
          {FOOTER_FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                style={{
                  background: 'rgba(255, 253, 248, 0.88)',
                  border: '1px solid var(--gold-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '26px 24px',
                  textAlign: 'center',
                  boxShadow: '0 8px 24px -10px rgba(58, 40, 28, 0.1)',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    margin: '0 auto 14px',
                    borderRadius: '14px',
                    background: 'rgba(239, 225, 202, 0.72)',
                    border: '1px solid var(--gold-border-strong)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--gold-deep)',
                  }}
                >
                  <Icon size={22} strokeWidth={1.75} />
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-editorial)',
                    fontSize: '1.22rem',
                    fontWeight: 600,
                    color: 'var(--ink-espresso)',
                    marginBottom: '3px',
                  }}
                >
                  {item.title}
                </h3>
                <div
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'var(--gold-deep)',
                    marginBottom: '10px',
                  }}
                >
                  {item.subtitle}
                </div>
                <p
                  style={{
                    fontSize: '0.85rem',
                    color: 'var(--ink-muted)',
                    lineHeight: 1.55,
                  }}
                >
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* Divider */}
        <div className="wedora-divider" style={{ marginBottom: '38px' }}>
          <span className="wedora-divider-line" />
          <span className="wedora-divider-star">✦</span>
          <span className="wedora-divider-line" />
        </div>

        {/* WEDORA Brand Closing & WhatsApp Concierge */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '16px',
          }}
        >
          <WedoraLogo size="md" showTagline={false} />

          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.2rem, 2.5vw, 1.5rem)',
              fontStyle: 'italic',
              color: 'var(--ink-espresso)',
              fontWeight: 500,
            }}
          >
            “Your Love Story. Beautifully Online.”
          </p>

          {/* Direct WhatsApp Contact matching the WEDORA card */}
          <a
            href={getWedoraWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 24px',
              borderRadius: 'var(--radius-pill)',
              background: '#FFFDF8',
              border: '1px solid var(--gold-border-strong)',
              color: 'var(--ink-espresso)',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: 600,
              boxShadow: '0 6px 20px rgba(58, 40, 28, 0.08)',
              transition: 'transform 0.25s ease, box-shadow 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 10px 26px rgba(185, 142, 68, 0.25)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(58, 40, 28, 0.08)';
            }}
          >
            <MessageCircle size={18} color="#25D366" fill="#25D366" strokeWidth={1.2} />
            <span>Chat with WEDORA</span>
            <span style={{ color: 'var(--gold-deep)', letterSpacing: '0.06em' }}>
              {WHATSAPP_DISPLAY}
            </span>
          </a>

          <p
            style={{
              marginTop: '12px',
              fontSize: '0.75rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--ink-soft)',
            }}
          >
            Scan • Explore • Create Your Wedding Website • © {new Date().getFullYear()} WEDORA
          </p>
        </div>
      </div>
    </footer>
  );
}
