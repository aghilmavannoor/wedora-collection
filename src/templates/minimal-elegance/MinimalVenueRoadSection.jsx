import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WEDDING_SUITES } from '../../data/weddingSuites';

gsap.registerPlugin(ScrollTrigger);

const SUITE = WEDDING_SUITES['minimal-elegance'];
const VENUE_NAME = SUITE.venueName;
const VENUE_ADDRESS = SUITE.venueAddress;
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=The+Travertine+Gallery+Lavelle+Road+Bengaluru';

/**
 * Section 5: Venue & Minimal Illustrated Road
 * A minimal geometric SVG route across warm ivory: a tiny black vintage coupe
 * drives smoothly along the curve while a thin champagne-gold line draws behind it,
 * arriving at a clean architectural location marker to reveal full venue details.
 */
export default function MinimalVenueRoadSection({ scroller }) {
  const sectionRef = useRef(null);
  const basePathRef = useRef(null);
  const trailPathRef = useRef(null);
  const carGroupRef = useRef(null);
  const pinGroupRef = useRef(null);
  const venueInfoRef = useRef(null);

  const [arrived, setArrived] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const pathEl = basePathRef.current;
    const trailEl = trailPathRef.current;
    const carEl = carGroupRef.current;
    if (!pathEl || !trailEl || !carEl) return undefined;

    const totalLen = pathEl.getTotalLength();

    const positionCarAt = (progress) => {
      const clamped = Math.max(0, Math.min(1, progress));
      const dist = clamped * totalLen;
      const pt = pathEl.getPointAtLength(dist);
      const ahead = pathEl.getPointAtLength(Math.min(totalLen, dist + 2));
      const behind = pathEl.getPointAtLength(Math.max(0, dist - 2));
      const angle = Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * (180 / Math.PI);

      carEl.setAttribute('transform', `translate(${pt.x}, ${pt.y}) rotate(${angle})`);
      trailEl.style.strokeDashoffset = String(totalLen * (1 - clamped));
    };

    const ctx = gsap.context(() => {
      trailEl.style.strokeDasharray = `${totalLen}`;
      trailEl.style.strokeDashoffset = `${totalLen}`;
      positionCarAt(0);

      const driveState = { progress: 0 };

      gsap.to(driveState, {
        progress: 1,
        duration: 2.1,
        ease: 'power2.inOut',
        onUpdate: () => positionCarAt(driveState.progress),
        onComplete: () => {
          setArrived(true);
          if (pinGroupRef.current) {
            gsap.fromTo(
              pinGroupRef.current,
              { scale: 0.72, transformOrigin: 'center center' },
              { scale: 1.06, duration: 0.55, yoyo: true, repeat: 1, ease: 'power2.out' }
            );
          }
          if (venueInfoRef.current) {
            gsap.fromTo(
              venueInfoRef.current.querySelectorAll('.me-venue-reveal'),
              { y: 18, opacity: 0 },
              { y: 0, opacity: 1, stagger: 0.12, duration: 0.75, ease: 'power3.out' }
            );
          }
        },
        scrollTrigger: {
          trigger: sectionRef.current,
          scroller: scroller || undefined,
          start: 'top 68%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [scroller]);

  const handleCopyAddress = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(`${VENUE_NAME}, ${VENUE_ADDRESS}`).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2600);
  };

  return (
    <section
      ref={sectionRef}
      style={{
        background: 'var(--me-ivory)',
        padding: 'clamp(76px, 10vw, 132px) clamp(20px, 5vw, 64px)',
        borderBottom: '1px solid rgba(22, 21, 19, 0.12)',
      }}
    >
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: 16,
            marginBottom: 32,
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 10,
              letterSpacing: '0.36em',
              textTransform: 'uppercase',
              color: 'var(--me-gold)',
            }}
          >
            05 · The Route &amp; Venue
          </p>
          <span
            style={{
              fontSize: 10,
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              color: arrived ? 'var(--me-ink)' : 'var(--me-muted)',
              transition: 'color 0.3s ease',
            }}
          >
            {arrived ? 'Arrived at Lavelle Road Courtyard' : 'En Route · 12°58′17″N 77°35′53″E'}
          </span>
        </div>

        {/* Minimal Architectural Illustrated Road SVG */}
        <div
          style={{
            position: 'relative',
            borderTop: '1px solid rgba(22, 21, 19, 0.14)',
            borderBottom: '1px solid rgba(22, 21, 19, 0.14)',
            padding: '28px 0',
            marginBottom: 42,
          }}
        >
          <svg
            viewBox="0 0 920 230"
            width="100%"
            height="auto"
            role="img"
            aria-label="Minimal route line leading to The Travertine Gallery & Pavilion"
            style={{ display: 'block', overflow: 'visible' }}
          >
            {/* Subtle architectural reference coordinates grid */}
            <line
              x1="40"
              y1="40"
              x2="880"
              y2="40"
              stroke="rgba(22,21,19,0.06)"
              strokeWidth="1"
            />
            <line
              x1="40"
              y1="190"
              x2="880"
              y2="190"
              stroke="rgba(22,21,19,0.06)"
              strokeWidth="1"
            />
            <line
              x1="280"
              y1="20"
              x2="280"
              y2="210"
              stroke="rgba(22,21,19,0.05)"
              strokeWidth="1"
            />
            <line
              x1="640"
              y1="20"
              x2="640"
              y2="210"
              stroke="rgba(22,21,19,0.05)"
              strokeWidth="1"
            />

            {/* Minimal Road Silhouette */}
            <path
              d="M 52 172 C 190 172, 225 74, 385 84 C 540 94, 575 166, 725 138 C 790 126, 828 96, 856 76"
              fill="none"
              stroke="#EAE4D9"
              strokeWidth="20"
              strokeLinecap="round"
            />

            {/* Reference Ink Track */}
            <path
              ref={basePathRef}
              d="M 52 172 C 190 172, 225 74, 385 84 C 540 94, 575 166, 725 138 C 790 126, 828 96, 856 76"
              fill="none"
              stroke="rgba(22,21,19,0.22)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />

            {/* Animated Thin Champagne-Gold Trail Following Behind the Car */}
            <path
              ref={trailPathRef}
              d="M 52 172 C 190 172, 225 74, 385 84 C 540 94, 575 166, 725 138 C 790 126, 828 96, 856 76"
              fill="none"
              stroke="#161513"
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            {/* Origin Marker */}
            <circle cx="52" cy="172" r="4" fill="#161513" />
            <text
              x="52"
              y="198"
              fontSize="9"
              letterSpacing="2.4"
              fill="#6C655C"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              LAVELLE AVE.
            </text>

            {/* Clean Architectural Destination Pin */}
            <g ref={pinGroupRef}>
              <circle
                cx="856"
                cy="76"
                r="14"
                fill="none"
                stroke="#9E8354"
                strokeWidth="1"
                opacity={arrived ? 1 : 0.4}
              />
              <circle cx="856" cy="76" r="5" fill={arrived ? '#9E8354' : '#161513'} />
              <line x1="856" y1="54" x2="856" y2="30" stroke="#161513" strokeWidth="1" />
              <text
                x="856"
                y="22"
                textAnchor="end"
                fontSize="9.5"
                letterSpacing="2.6"
                fill="#161513"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                THE TRAVERTINE PAVILION
              </text>
            </g>

            {/* Tiny Matte-Black Vintage Car */}
            <g ref={carGroupRef}>
              {/* Shadow */}
              <ellipse cx="0" cy="4.5" rx="15" ry="3.5" fill="rgba(22,21,19,0.22)" />
              {/* Lower Chassis */}
              <path
                d="M -14 2 L -14 -3.5 L -9 -4.5 L -5.5 -9.5 L 5.5 -9.5 L 9.5 -4.5 L 14 -3 L 14 2 Z"
                fill="#161513"
              />
              {/* Ivory Windows */}
              <path d="M -4.2 -8.2 L 4.2 -8.2 L 7.2 -4.5 L -6.8 -4.5 Z" fill="#FBF9F5" />
              {/* Window Mullion */}
              <line x1="0" y1="-8.2" x2="0" y2="-4.5" stroke="#161513" strokeWidth="1" />
              {/* Champagne Headlamp Accent */}
              <circle cx="13.5" cy="-1.2" r="1.2" fill="#C6AE82" />
              {/* Wheels */}
              <circle cx="-8.5" cy="2.5" r="3" fill="#161513" stroke="#FBF9F5" strokeWidth="1" />
              <circle cx="8.5" cy="2.5" r="3" fill="#161513" stroke="#FBF9F5" strokeWidth="1" />
            </g>
          </svg>
        </div>

        {/* Clean Location Details Revealed Upon Arrival */}
        <div
          ref={venueInfoRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: '28px 48px',
            alignItems: 'end',
          }}
        >
          <div style={{ opacity: arrived ? 1 : 0.68, transition: 'opacity 0.5s ease' }}>
            <p
              className="me-venue-reveal"
              style={{
                margin: '0 0 8px',
                fontSize: 10,
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: 'var(--me-gold)',
              }}
            >
              Ceremony &amp; Reception Venue
            </p>
            <h3
              className="me-serif me-venue-reveal"
              style={{
                margin: '0 0 10px',
                fontSize: 'clamp(1.85rem, 3.8vw, 2.8rem)',
                fontWeight: 400,
                lineHeight: 1.08,
                color: 'var(--me-ink)',
              }}
            >
              {VENUE_NAME}
            </h3>
            <p
              className="me-venue-reveal"
              style={{
                margin: 0,
                fontSize: 14,
                color: 'var(--me-muted)',
                letterSpacing: '0.03em',
              }}
            >
              {VENUE_ADDRESS} · Valet Courtyard Opens 15:30 IST
            </p>
          </div>

          <div
            className="me-venue-reveal"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              justifySelf: 'start',
            }}
          >
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-me-interactive="true"
              style={{
                background: 'var(--me-ink)',
                color: 'var(--me-ivory)',
                border: '1px solid var(--me-ink)',
                padding: '13px 24px',
                fontSize: 10,
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                display: 'inline-block',
              }}
            >
              Open Google Maps
            </a>
            <button
              type="button"
              data-me-interactive="true"
              onClick={handleCopyAddress}
              style={{
                background: 'transparent',
                color: 'var(--me-ink)',
                border: '1px solid rgba(22, 21, 19, 0.25)',
                padding: '13px 22px',
                fontSize: 10,
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              {copied ? 'Address Copied' : 'Copy Address'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
