import React from 'react';
import { ArrowUp, Share2 } from 'lucide-react';
import { CornerSprig, FloralVineDivider } from './BotanicalOrnament';

export default function ClosingSection({ config, onScrollTop }) {
  const { blessing, couple, wedding, closing, brand } = config;

  const shareMessage = `You are warmly invited to celebrate the wedding of ${couple.groomFull} & ${couple.brideFull} on ${wedding.dateDisplay} in ${wedding.city}.`;
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${shareMessage} ${typeof window !== 'undefined' ? window.location.href : ''}`
  )}`;

  return (
    <>
      {/* Sacred Blessing Band */}
      <section
        className="vb-velvet-linen"
        style={{
          position: 'relative',
          padding: 'clamp(58px, 7vw, 88px) 22px',
          textAlign: 'center',
          color: '#FCF8F5',
          overflow: 'hidden',
        }}
      >
        <CornerSprig position="top-left" opacity={0.26} />
        <CornerSprig position="bottom-right" opacity={0.26} />

        <div style={{ position: 'relative', zIndex: 2, maxWidth: '720px', margin: '0 auto' }}>
          <div
            className="vb-arabic"
            dir="rtl"
            style={{
              fontSize: 'clamp(2.1rem, 5vw, 3.1rem)',
              color: '#E4BBA8',
              lineHeight: 1.5,
              marginBottom: '12px',
            }}
          >
            {blessing.arabic}
          </div>
          <p
            className="vb-serif"
            style={{
              fontStyle: 'italic',
              fontSize: 'clamp(1.1rem, 2.5vw, 1.38rem)',
              color: '#FCF8F5',
              marginBottom: '16px',
            }}
          >
            {blessing.translation}
          </p>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              color: 'rgba(228, 187, 168, 0.8)',
            }}
          >
            <span style={{ width: '28px', height: '1px', background: 'rgba(228, 187, 168, 0.45)' }} />
            <span className="vb-sans" style={{ fontSize: '0.64rem', letterSpacing: '0.28em' }}>
              {blessing.citation}
            </span>
            <span style={{ width: '28px', height: '1px', background: 'rgba(228, 187, 168, 0.45)' }} />
          </div>
        </div>
      </section>

      {/* Closing Invitation Footer */}
      <footer
        className="vb-silk-linen"
        style={{
          padding: 'clamp(58px, 7vw, 92px) 22px 46px',
          textAlign: 'center',
          color: '#2C1528',
        }}
      >
        <div style={{ maxWidth: '640px', margin: '0 auto' }}>
          <div style={{ color: '#C58B72', fontSize: '0.78rem', letterSpacing: '0.35em', marginBottom: '18px' }}>
            ★ ★ ★ ★ ★
          </div>

          <h2
            className="vb-display"
            style={{
              fontSize: 'clamp(2.2rem, 5.5vw, 3.4rem)',
              fontWeight: 400,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              lineHeight: 1.08,
              color: '#2C1528',
              marginBottom: '12px',
            }}
          >
            {couple.groomFirst} &amp; {couple.brideFirst}
          </h2>

          <p
            className="vb-serif"
            style={{
              fontStyle: 'italic',
              fontSize: '1.2rem',
              color: '#9C644D',
              marginBottom: '8px',
            }}
          >
            {closing.title}
          </p>

          <p
            className="vb-sans"
            style={{
              fontSize: '0.76rem',
              letterSpacing: '0.3em',
              color: '#281724',
              marginBottom: '18px',
            }}
          >
            {wedding.dateNumeric}
          </p>

          <p
            className="vb-serif"
            style={{
              fontStyle: 'italic',
              fontSize: '0.98rem',
              color: '#6C5564',
              maxWidth: '460px',
              margin: '0 auto 28px',
              lineHeight: 1.6,
            }}
          >
            {closing.note}
          </p>

          <div style={{ marginBottom: '26px' }}>
            <FloralVineDivider color="#C58B72" width={140} />
          </div>

          <p className="vb-serif" style={{ fontStyle: 'italic', fontSize: '0.94rem', color: '#6C5564', marginBottom: '4px' }}>
            {closing.signaturePrefix}
          </p>
          <p className="vb-display" style={{ fontSize: '1.08rem', color: '#2C1528', marginBottom: '28px' }}>
            {closing.families}
          </p>

          {/* Share & Back to Top */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '34px' }}>
            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="vb-sans"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 20px',
                borderRadius: '999px',
                border: '1px solid rgba(197, 139, 114, 0.5)',
                background: '#FFFFFF',
                color: '#2C1528',
                fontSize: '0.68rem',
                fontWeight: 600,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
            >
              <Share2 size={13} color="#9C644D" />
              <span>Share Invitation</span>
            </a>

            <button
              type="button"
              onClick={onScrollTop}
              aria-label="Back to top"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: '1px solid rgba(197, 139, 114, 0.45)',
                background: '#FFFFFF',
                color: '#2C1528',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <ArrowUp size={15} />
            </button>
          </div>

          <p
            className="vb-sans"
            style={{
              fontSize: '0.64rem',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#9C644D',
            }}
          >
            {brand.designName} · Crafted by {brand.name} · © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </>
  );
}
