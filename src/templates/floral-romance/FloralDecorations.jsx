import React from 'react';

/**
 * Watercolor Blush Rose & Peony Corner Cluster (responds subtly to mouse parallax)
 */
export function WatercolorFloralCorner({ position = 'tl', mouse = { x: 0, y: 0 }, size = 180 }) {
  const isRight = position.includes('r');
  const isBottom = position.includes('b');
  const multX = isRight ? -10 : 10;
  const multY = isBottom ? -10 : 10;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: isBottom ? 'auto' : '-6px',
        bottom: isBottom ? '-6px' : 'auto',
        left: isRight ? 'auto' : '-6px',
        right: isRight ? '-6px' : 'auto',
        width: `${size}px`,
        pointerEvents: 'none',
        zIndex: 2,
        transform: `translate3d(${mouse.x * multX}px, ${mouse.y * multY}px, 0) scaleX(${isRight ? -1 : 1}) scaleY(${isBottom ? -1 : 1})`,
        transition: 'transform 0.35s ease-out',
      }}
    >
      <svg viewBox="0 0 200 200" fill="none" style={{ width: '100%', height: 'auto', opacity: 0.92 }}>
        <defs>
          <radialGradient id="wfBlush" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFF5F6" />
            <stop offset="55%" stopColor="#F1B7BD" />
            <stop offset="100%" stopColor="#C9737D" />
          </radialGradient>
          <radialGradient id="wfCream" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#FAE8DC" />
            <stop offset="100%" stopColor="#DFBA98" />
          </radialGradient>
          <linearGradient id="wfLeaf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#94A98E" />
            <stop offset="100%" stopColor="#5D745B" />
          </linearGradient>
        </defs>

        {/* Gold Botanical Stem */}
        <path
          d="M-6,-6 C35,44 74,92 128,128"
          stroke="#C89D54"
          strokeWidth="1.8"
          strokeDasharray="400"
          style={{ animation: 'frVineDraw 2.2s ease both' }}
        />

        {/* Sage Eucalyptus Leaves */}
        <path d="M52,44 C78,24 114,34 106,62 C92,70 64,62 52,44 Z" fill="url(#wfLeaf)" opacity="0.72" />
        <path d="M36,78 C22,108 38,138 66,126 C72,108 58,86 36,78 Z" fill="url(#wfLeaf)" opacity="0.68" />
        <path d="M88,92 C112,86 138,104 128,126 C110,128 94,114 88,92 Z" fill="url(#wfLeaf)" opacity="0.64" />

        {/* Watercolor Peony Blossom */}
        <circle cx="48" cy="46" r="28" fill="url(#wfBlush)" opacity="0.92" />
        <circle cx="44" cy="42" r="18" fill="#F9D5D8" opacity="0.82" />
        <circle cx="46" cy="44" r="9" fill="#BA646E" opacity="0.55" />

        {/* Secondary Cream Rose */}
        <circle cx="96" cy="44" r="20" fill="url(#wfCream)" opacity="0.94" />
        <circle cx="94" cy="42" r="11" fill="#F5DFCF" opacity="0.85" />
        <circle cx="95" cy="43" r="4.5" fill="#C89D54" opacity="0.7" />

        {/* Lower Rosebud */}
        <circle cx="52" cy="96" r="17" fill="url(#wfBlush)" opacity="0.88" />
        <circle cx="51" cy="94" r="8" fill="#FCE7E8" opacity="0.85" />

        {/* Tiny Baby's Breath Buds */}
        <circle cx="122" cy="76" r="4" fill="#FFFDFB" stroke="#DFC092" strokeWidth="1" />
        <circle cx="132" cy="90" r="3.5" fill="#FFFDFB" stroke="#DFC092" strokeWidth="1" />
        <circle cx="80" cy="126" r="4" fill="#FFFDFB" stroke="#DFC092" strokeWidth="1" />
      </svg>
    </div>
  );
}

/**
 * Animated Floral Border Divider between sections
 */
export function FloralBorderDivider({ mouse = { x: 0, y: 0 } }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        padding: '10px 20px',
        transform: `translateX(${mouse.x * 6}px)`,
        transition: 'transform 0.4s ease-out',
      }}
      aria-hidden="true"
    >
      <span style={{ width: '90px', height: '1px', background: 'linear-gradient(90deg, transparent, #C89D54)' }} />
      <svg width="48" height="30" viewBox="0 0 48 30" fill="none">
        <path d="M6,15 C14,8 18,22 24,15 C30,8 34,22 42,15" stroke="#C89D54" strokeWidth="1.2" />
        <circle cx="24" cy="15" r="7" fill="#F3BFC4" stroke="#B76E75" strokeWidth="1" />
        <circle cx="24" cy="15" r="3" fill="#FFFDF9" />
        <circle cx="14" cy="15" r="3.5" fill="#95AA8F" opacity="0.8" />
        <circle cx="34" cy="15" r="3.5" fill="#95AA8F" opacity="0.8" />
      </svg>
      <span style={{ width: '90px', height: '1px', background: 'linear-gradient(270deg, transparent, #C89D54)' }} />
    </div>
  );
}

/**
 * Occasional Flying Butterflies across the garden
 */
export function GardenButterflies() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 6,
      }}
    >
      <div className="fr-butterfly-a" style={{ position: 'absolute', top: '18%', left: 0 }}>
        <ButterflySvg color="#E5A2AA" accent="#C89D54" />
      </div>
      <div className="fr-butterfly-b" style={{ position: 'absolute', top: '58%', left: 0 }}>
        <ButterflySvg color="#F2C8C0" accent="#B88346" />
      </div>
    </div>
  );
}

function ButterflySvg({ color, accent }) {
  return (
    <svg width="34" height="28" viewBox="0 0 40 34" fill="none" className="fr-wing">
      <path d="M20,16 C12,2 2,4 4,14 C5,20 14,19 20,17 Z" fill={color} opacity="0.85" stroke={accent} strokeWidth="0.8" />
      <path d="M20,16 C28,2 38,4 36,14 C35,20 26,19 20,17 Z" fill={color} opacity="0.85" stroke={accent} strokeWidth="0.8" />
      <path d="M20,18 C14,20 8,28 13,31 C17,33 19,25 20,18 Z" fill={color} opacity="0.72" />
      <path d="M20,18 C26,20 32,28 27,31 C23,33 21,25 20,18 Z" fill={color} opacity="0.72" />
      <line x1="20" y1="10" x2="20" y2="25" stroke="#5A333A" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
