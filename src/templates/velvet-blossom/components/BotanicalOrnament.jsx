import React from 'react';

export function FloralVineDivider({ color = '#C58B72', width = 148 }) {
  return (
    <svg
      width={width}
      height="28"
      viewBox="0 0 180 34"
      fill="none"
      aria-hidden="true"
      style={{ display: 'block', margin: '0 auto' }}
    >
      <path
        d="M8 17 C36 17, 52 9, 76 17 C62 24, 42 22, 24 17"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M172 17 C144 17, 128 9, 104 17 C118 24, 138 22, 156 17"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M52 12 C56 5, 65 4, 68 11 C61 13, 56 13, 52 12 Z"
        stroke={color}
        strokeWidth="1"
        fill={`${color}18`}
      />
      <path
        d="M128 12 C124 5, 115 4, 112 11 C119 13, 124 13, 128 12 Z"
        stroke={color}
        strokeWidth="1"
        fill={`${color}18`}
      />
      {/* Center 5-petal blossom */}
      <g transform="translate(90 17)" stroke={color} strokeWidth="1.1">
        <ellipse rx="2.5" ry="5.5" cy="-5" fill={`${color}18`} />
        <ellipse rx="2.5" ry="5.5" cy="-5" transform="rotate(72)" fill={`${color}18`} />
        <ellipse rx="2.5" ry="5.5" cy="-5" transform="rotate(144)" fill={`${color}18`} />
        <ellipse rx="2.5" ry="5.5" cy="-5" transform="rotate(216)" fill={`${color}18`} />
        <ellipse rx="2.5" ry="5.5" cy="-5" transform="rotate(288)" fill={`${color}18`} />
        <circle r="2" fill={color} />
      </g>
    </svg>
  );
}

export function CornerSprig({ position = 'top-left', color = '#E4BBA8', opacity = 0.4 }) {
  const transforms = {
    'top-left': 'none',
    'top-right': 'scaleX(-1)',
    'bottom-left': 'scaleY(-1)',
    'bottom-right': 'scale(-1, -1)',
  };

  const posStyle = {
    'top-left': { top: '16px', left: '16px' },
    'top-right': { top: '16px', right: '16px' },
    'bottom-left': { bottom: '16px', left: '16px' },
    'bottom-right': { bottom: '16px', right: '16px' },
  }[position];

  return (
    <svg
      width="84"
      height="84"
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        opacity,
        transform: transforms[position],
        ...posStyle,
      }}
    >
      <path
        d="M8 84 C12 48, 34 22, 82 10"
        stroke={color}
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M20 58 C12 46, 16 32, 28 30 C28 42, 26 52, 20 58 Z"
        stroke={color}
        strokeWidth="1"
        fill={`${color}18`}
      />
      <path
        d="M42 32 C34 20, 40 10, 52 10 C50 20, 48 26, 42 32 Z"
        stroke={color}
        strokeWidth="1"
        fill={`${color}18`}
      />
      <path
        d="M34 46 C48 48, 58 40, 62 30 C48 30, 40 36, 34 46 Z"
        stroke={color}
        strokeWidth="1"
        fill={`${color}18`}
      />
      <circle cx="14" cy="14" r="2.2" fill={color} />
    </svg>
  );
}

export function FloatingPetals({ count = 9, tone = 'light', position = 'absolute' }) {
  const petals = Array.from({ length: count }, (_, idx) => ({
    left: `${8 + ((idx * 11) % 86)}%`,
    size: 13 + (idx % 4) * 3,
    duration: `${16 + (idx % 5) * 3.5}s`,
    delay: `${-(idx * 2.7)}s`,
    fill:
      tone === 'dark'
        ? idx % 2 === 0
          ? 'rgba(228, 187, 168, 0.42)'
          : 'rgba(252, 248, 245, 0.32)'
        : idx % 2 === 0
        ? 'rgba(197, 139, 114, 0.25)'
        : 'rgba(95, 111, 101, 0.16)',
  }));

  return (
    <div
      aria-hidden="true"
      style={{
        position,
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 1,
      }}
    >
      {petals.map((p, idx) => (
        <svg
          key={idx}
          viewBox="-12 -12 24 24"
          className="vb-petal"
          style={{
            position: 'absolute',
            top: 0,
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            color: p.fill,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        >
          <ellipse rx="3.2" ry="6.8" cy="-5.2" fill="currentColor" />
          <ellipse rx="3.2" ry="6.8" cy="-5.2" transform="rotate(72)" fill="currentColor" />
          <ellipse rx="3.2" ry="6.8" cy="-5.2" transform="rotate(144)" fill="currentColor" />
          <ellipse rx="3.2" ry="6.8" cy="-5.2" transform="rotate(216)" fill="currentColor" />
          <ellipse rx="3.2" ry="6.8" cy="-5.2" transform="rotate(288)" fill="currentColor" />
          <circle r="1.8" fill="#E4BBA8" />
        </svg>
      ))}
    </div>
  );
}
