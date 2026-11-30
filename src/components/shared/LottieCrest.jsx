import React, { useEffect, useRef } from 'react';
import lottie from 'lottie-web/build/player/lottie_light';

/**
 * Generates a self-contained pure-vector Lottie JSON crest (no network fetches)
 * depicting an expanding golden star-petal ring tinted by theme color.
 */
function buildCrestAnimationData(hexColor) {
  const cleanHex = hexColor.replace('#', '');
  const r = parseInt(cleanHex.slice(0, 2) || 'C5', 16) / 255;
  const g = parseInt(cleanHex.slice(2, 4) || '9B', 16) / 255;
  const b = parseInt(cleanHex.slice(4, 6) || '4F', 16) / 255;

  return {
    v: '5.7.4',
    fr: 30,
    ip: 0,
    op: 90,
    w: 64,
    h: 64,
    nm: 'WedoraOrnament',
    ddd: 0,
    assets: [],
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 4,
        nm: 'RotatingStarRing',
        sr: 1,
        ks: {
          o: {
            a: 1,
            k: [
              { t: 0, s: [45] },
              { t: 45, s: [100] },
              { t: 90, s: [45] },
            ],
          },
          r: {
            a: 1,
            k: [
              { t: 0, s: [0] },
              { t: 90, s: [180] },
            ],
          },
          p: { a: 0, k: [32, 32, 0] },
          a: { a: 0, k: [0, 0, 0] },
          s: {
            a: 1,
            k: [
              { t: 0, s: [88, 88, 100] },
              { t: 45, s: [106, 106, 100] },
              { t: 90, s: [88, 88, 100] },
            ],
          },
        },
        shapes: [
          {
            ty: 'sr',
            sy: 1,
            d: 1,
            pt: { a: 0, k: 4 },
            p: { a: 0, k: [0, 0] },
            r: { a: 0, k: 0 },
            ir: { a: 0, k: 7 },
            is: { a: 0, k: 0 },
            or: { a: 0, k: 22 },
            os: { a: 0, k: 0 },
          },
          {
            ty: 'fl',
            c: { a: 0, k: [r, g, b, 1] },
            o: { a: 0, k: 85 },
          },
        ],
        ip: 0,
        op: 90,
        st: 0,
      },
    ],
  };
}

/**
 * Lightweight Lottie vector ornament player with automatic reduced-motion pause.
 */
export default function LottieCrest({ color = '#C59B4F', size = 28, style = {} }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return undefined;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const anim = lottie.loadAnimation({
      container: el,
      renderer: 'svg',
      loop: !reduced,
      autoplay: !reduced,
      animationData: buildCrestAnimationData(color),
    });

    if (reduced) {
      anim.goToAndStop(45, true);
    }

    return () => anim.destroy();
  }, [color]);

  return (
    <span
      ref={hostRef}
      aria-hidden="true"
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        verticalAlign: 'middle',
        ...style,
      }}
    />
  );
}
