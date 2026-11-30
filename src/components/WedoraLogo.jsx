import React from 'react';

/**
 * Exact WEDORA luxury emblem matching the brand stationery card:
 * - Sweeping dual-curve golden W monogram
 * - 4-point diamond star crown above the center peak
 * - Tracked serif wordmark + gold tracked tagline
 */
export default function WedoraLogo({
  size = 'md',
  showTagline = true,
  tone = 'dark',
  className = '',
}) {
  const sizes = {
    sm: { iconWidth: 38, titleSize: '1.1rem', subSize: '0.52rem', gap: '4px' },
    md: { iconWidth: 64, titleSize: '1.85rem', subSize: '0.66rem', gap: '6px' },
    lg: { iconWidth: 88, titleSize: '2.55rem', subSize: '0.78rem', gap: '8px' },
  };
  const cfg = sizes[size] || sizes.md;
  const wordmarkColor = tone === 'light' ? '#FAF4EB' : '#3A281C';
  const taglineColor = tone === 'light' ? '#DFC07D' : '#8E6522';

  return (
    <div
      className={className}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: cfg.gap,
        userSelect: 'none',
      }}
    >
      {/* Sweeping W Monogram + 4-Point Diamond Star */}
      <svg
        width={cfg.iconWidth}
        viewBox="0 0 120 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ display: 'block', overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="wedoraGoldGrad" x1="12" y1="8" x2="108" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9A6F29" />
            <stop offset="35%" stopColor="#D7B26A" />
            <stop offset="65%" stopColor="#EAD093" />
            <stop offset="100%" stopColor="#A6792F" />
          </linearGradient>
        </defs>
        {/* 4-Point Crown Star */}
        <path
          d="M60 4 L62.4 12.2 L70.5 14.5 L62.4 16.8 L60 25 L57.6 16.8 L49.5 14.5 L57.6 12.2 Z"
          fill="url(#wedoraGoldGrad)"
        />
        {/* Outer Left Ribbon Sweep */}
        <path
          d="M14 21 C24 19, 30 30, 39 58 C42 66, 44 68, 45 68 C46 68, 49 60, 56 42 C58 37, 60 35, 60 35 C60 35, 62 37, 64 42 C71 60, 74 68, 75 68 C76 68, 78 66, 81 58 C90 30, 96 19, 106 21 C99 24, 94 34, 86 60 C82 71, 78 74, 74 74 C71 74, 68 68, 60 47 C52 68, 49 74, 46 74 C42 74, 38 71, 34 60 C26 34, 21 24, 14 21 Z"
          fill="url(#wedoraGoldGrad)"
        />
        {/* Inner Graceful Arch Lines */}
        <path
          d="M32 23 C41 25, 45 36, 49 52 C51 44, 54 36, 60 29 C66 36, 69 44, 71 52 C75 36, 79 25, 88 23 C81 26, 78 36, 73 56 C71 63, 69 65, 68 65 C65 65, 63 53, 60 41 C57 53, 55 65, 52 65 C51 65, 49 63, 47 56 C42 36, 39 26, 32 23 Z"
          fill="url(#wedoraGoldGrad)"
          opacity="0.88"
        />
      </svg>

      {/* WEDORA Wordmark */}
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: cfg.titleSize,
          fontWeight: 500,
          letterSpacing: '0.18em',
          color: wordmarkColor,
          lineHeight: 1.05,
          paddingLeft: '0.18em',
        }}
      >
        WEDORA
      </div>

      {/* Tagline */}
      {showTagline && (
        <div
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: cfg.subSize,
            fontWeight: 600,
            letterSpacing: '0.2em',
            color: taglineColor,
            textTransform: 'uppercase',
            lineHeight: 1.4,
          }}
        >
          YOUR LOVE STORY. BEAUTIFULLY ONLINE.
        </div>
      )}
    </div>
  );
}
