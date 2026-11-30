import React, { useState } from 'react';
import { ExternalLink, RefreshCw, Sparkles } from 'lucide-react';

/**
 * Design 01 — Royal Nikah
 * Connects directly to the independent existing wedding invitation site:
 * https://irfanweddingfinu.vercel.app/
 */
export default function RoyalNikahPreview({ externalUrl }) {
  const [loaded, setLoaded] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '76vh',
        background: '#160409',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Subtle External Live Indicator Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          padding: '8px 16px',
          background: 'rgba(30, 7, 12, 0.96)',
          borderBottom: '1px solid rgba(197, 160, 89, 0.3)',
          color: '#F2DFB4',
          fontSize: '0.75rem',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={13} color="#D7B26A" />
          <span style={{ letterSpacing: '0.06em' }}>
            Live Connected Invitation: <strong>irfanweddingfinu.vercel.app</strong>
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            onClick={() => {
              setLoaded(false);
              setReloadKey((k) => k + 1);
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '4px 10px',
              borderRadius: '999px',
              border: '1px solid rgba(197, 160, 89, 0.45)',
              background: 'transparent',
              color: '#F2DFB4',
              fontSize: '0.72rem',
              cursor: 'pointer',
            }}
          >
            <RefreshCw size={11} />
            <span>Replay Intro</span>
          </button>

          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '4px 11px',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, #C5A059, #8F6B23)',
              color: '#FFFDF8',
              fontSize: '0.72rem',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            <span>Open Live Site</span>
            <ExternalLink size={11} />
          </a>
        </div>
      </div>

      {/* Loading Shimmer Overlay until external site mounts */}
      {!loaded && (
        <div
          style={{
            position: 'absolute',
            inset: '40px 0 0 0',
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '14px',
            background: 'radial-gradient(circle at center, #3E0F1A 0%, #160409 100%)',
            color: '#F2DFB4',
            textAlign: 'center',
            padding: '24px',
          }}
        >
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              border: '2px solid rgba(242, 223, 180, 0.25)',
              borderTopColor: '#D7B26A',
              animation: 'wedoraSpin 0.9s linear infinite',
            }}
          />
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.92rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}
          >
            Opening Royal Nikah Experience...
          </p>
          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: '0.78rem',
              color: '#D7B26A',
              textDecoration: 'underline',
            }}
          >
            Tap here if external embed is blocked by your network ↗
          </a>
          <style>{`
            @keyframes wedoraSpin {
              to { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      )}

      {/* Independent Live Iframe */}
      <iframe
        key={reloadKey}
        title="Design 01 — Royal Nikah Live Wedding Invitation"
        src={externalUrl}
        onLoad={() => setLoaded(true)}
        allow="autoplay; fullscreen"
        style={{
          width: '100%',
          flex: 1,
          minHeight: '74vh',
          border: 'none',
          background: '#160409',
        }}
      />
    </div>
  );
}
