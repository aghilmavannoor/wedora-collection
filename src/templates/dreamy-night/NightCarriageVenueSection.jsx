import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WEDDING_SUITES } from '../../data/weddingSuites';

gsap.registerPlugin(ScrollTrigger);

const SUITE = WEDDING_SUITES['dreamy-night'];
const VENUE_NAME = SUITE.venueName;
const VENUE_ADDRESS = SUITE.venueAddress;
const VENUE_DATE = SUITE.dateDisplay;
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Powai+Lakeside+Promenade+Mumbai';

const CARRIAGE_PATH =
  'M 64 176 C 210 176, 265 92, 430 108 C 590 124, 655 162, 785 118 C 826 104, 852 86, 872 72';

/**
 * Section 5: Venue & Starry Journey
 * Beneath a twilight lake horizon, a miniature golden carriage travels smoothly
 * along a curved path while a dotted champagne-gold constellation trail reveals behind it,
 * lighting up the Powai destination pin upon arrival.
 */
export default function NightCarriageVenueSection({ scroller }) {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const revealMaskPathRef = useRef(null);
  const carriageRef = useRef(null);
  const beaconRef = useRef(null);
  const infoRef = useRef(null);

  const [arrived, setArrived] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const pathEl = pathRef.current;
    const maskEl = revealMaskPathRef.current;
    const carEl = carriageRef.current;
    if (!pathEl || !maskEl || !carEl) return undefined;

    const totalLen = pathEl.getTotalLength();

    const updateAlongPath = (progress) => {
      const p = Math.max(0, Math.min(1, progress));
      const dist = p * totalLen;
      const pt = pathEl.getPointAtLength(dist);
      const ahead = pathEl.getPointAtLength(Math.min(totalLen, dist + 2));
      const behind = pathEl.getPointAtLength(Math.max(0, dist - 2));
      const angle = Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * (180 / Math.PI);

      carEl.setAttribute('transform', `translate(${pt.x}, ${pt.y}) rotate(${angle * 0.45})`);
      maskEl.style.strokeDashoffset = String(totalLen * (1 - p));
    };

    const ctx = gsap.context(() => {
      maskEl.style.strokeDasharray = `${totalLen}`;
      maskEl.style.strokeDashoffset = `${totalLen}`;
      updateAlongPath(0);

      const state = { progress: 0 };

      gsap.to(state, {
        progress: 1,
        duration: 2.35,
        ease: 'power2.inOut',
        onUpdate: () => updateAlongPath(state.progress),
        onComplete: () => {
          setArrived(true);
          window.dispatchEvent(new CustomEvent('dn:shooting-star'));
          if (beaconRef.current) {
            gsap.fromTo(
              beaconRef.current,
              { scale: 0.65, opacity: 0.4, transformOrigin: 'center center' },
              { scale: 1.12, opacity: 1, duration: 0.6, yoyo: true, repeat: 1, ease: 'power2.out' }
            );
          }
          if (infoRef.current) {
            gsap.fromTo(
              infoRef.current.querySelectorAll('.dn-venue-item'),
              { y: 18, opacity: 0 },
              { y: 0, opacity: 1, stagger: 0.12, duration: 0.75, ease: 'power3.out' }
            );
          }
        },
        scrollTrigger: {
          trigger: sectionRef.current,
          scroller: scroller || undefined,
          start: 'top 70%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [scroller]);

  const handleCopy = () => {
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
        position: 'relative',
        zIndex: 2,
        padding: 'clamp(72px, 10vw, 128px) clamp(18px, 4vw, 48px)',
        borderBottom: '1px solid rgba(229, 206, 154, 0.12)',
      }}
    >
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: 14,
            marginBottom: 26,
          }}
        >
          <div>
            <p
              className="dn-sans"
              style={{
                margin: '0 0 8px',
                fontSize: 10,
                letterSpacing: '0.36em',
                textTransform: 'uppercase',
                color: 'var(--dn-gold)',
              }}
            >
              Twilight Journey &amp; Destination
            </p>
            <h2
              className="dn-serif"
              style={{
                margin: 0,
                fontSize: 'clamp(1.95rem, 4vw, 2.85rem)',
                fontWeight: 400,
                color: 'var(--dn-moon)',
              }}
            >
              Follow the Starlit Pier
            </h2>
          </div>

          <span
            className="dn-sans"
            style={{
              fontSize: 10,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: arrived ? '#FFF7E2' : 'var(--dn-gold)',
            }}
          >
            {arrived ? '✧ Beacon Illuminated at Powai Pier' : 'Travelling Toward Lakeside Pier'}
          </span>
        </div>

        {/* Starlit Horizon & Animated Constellation Route */}
        <div
          className="dn-glass-panel"
          style={{
            borderRadius: 16,
            padding: '26px 20px 22px',
            marginBottom: 34,
            overflow: 'hidden',
          }}
        >
          <svg
            viewBox="0 0 940 236"
            width="100%"
            height="auto"
            role="img"
            aria-label="Miniature golden carriage driving along dotted constellation route to Moonlight Pier"
            style={{ display: 'block', overflow: 'visible' }}
          >
            <defs>
              <mask id="dnRouteMask">
                <path
                  ref={revealMaskPathRef}
                  d={CARRIAGE_PATH}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
              </mask>
              <linearGradient id="dnCarriageGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF7E2" />
                <stop offset="55%" stopColor="#E5CE9A" />
                <stop offset="100%" stopColor="#A5823E" />
              </linearGradient>
              <radialGradient id="dnPinGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(255, 247, 226, 0.72)" />
                <stop offset="55%" stopColor="rgba(229, 206, 154, 0.22)" />
                <stop offset="100%" stopColor="rgba(229, 206, 154, 0)" />
              </radialGradient>
            </defs>

            {/* Distant Midnight Hills Silhouette */}
            <path
              d="M 0 185 Q 190 120 380 165 T 760 150 T 940 168 L 940 236 L 0 236 Z"
              fill="rgba(16, 22, 54, 0.72)"
            />
            {/* Quiet Water Horizon Reflection */}
            <line
              x1="20"
              y1="196"
              x2="920"
              y2="196"
              stroke="rgba(229, 206, 154, 0.14)"
              strokeWidth="1"
            />

            {/* Unrevealed Base Guide Track */}
            <path
              ref={pathRef}
              d={CARRIAGE_PATH}
              fill="none"
              stroke="rgba(190, 199, 226, 0.16)"
              strokeWidth="1"
            />

            {/* Dotted Gold Constellation Trail Masked in Behind Carriage */}
            <path
              d={CARRIAGE_PATH}
              fill="none"
              stroke="#E5CE9A"
              strokeWidth="2.4"
              strokeDasharray="2 10"
              strokeLinecap="round"
              mask="url(#dnRouteMask)"
            />

            {/* Start Point */}
            <circle cx="64" cy="176" r="4" fill="#E5CE9A" />
            <text
              x="64"
              y="214"
              fontSize="9.5"
              letterSpacing="2.2"
              fill="#BEC7E2"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              POWAI PROMENADE
            </text>

            {/* Destination Glowing Beacon Pin */}
            <g ref={beaconRef}>
              <circle cx="872" cy="72" r={arrived ? 30 : 16} fill="url(#dnPinGlow)" />
              <path
                d="M 872 44 C 862 44, 856 52, 856 61 C 856 72, 872 86, 872 86 C 872 86, 888 72, 888 61 C 888 52, 882 44, 872 44 Z"
                fill={arrived ? '#FFF7E2' : 'rgba(229, 206, 154, 0.45)'}
                stroke="#E5CE9A"
                strokeWidth="1.2"
              />
              <circle cx="872" cy="60" r="4.5" fill="#0B112D" />
              <text
                x="872"
                y="26"
                textAnchor="end"
                fontSize="10"
                letterSpacing="2.4"
                fill={arrived ? '#FFF7E2' : '#E5CE9A'}
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                MOONLIGHT PIER PAVILION
              </text>
            </g>

            {/* Miniature Golden Starlight Carriage */}
            <g ref={carriageRef}>
              {/* Carriage Shadow */}
              <ellipse cx="0" cy="6" rx="18" ry="3.5" fill="rgba(4, 6, 18, 0.55)" />
              {/* Cabin Arch Silhouette */}
              <path
                d="M -15 2 L -15 -7 C -15 -14, -7 -16, 2 -16 C 9 -16, 14 -12, 15 -5 L 15 2 Z"
                fill="url(#dnCarriageGold)"
              />
              {/* Velvet Window Cutout */}
              <path
                d="M -7 -4 L -7 -11 C -7 -13, 6 -13, 6 -11 L 7 -4 Z"
                fill="#0D1436"
                stroke="#FFF7E2"
                strokeWidth="0.6"
              />
              {/* Warm Carriage Lantern */}
              <circle cx="17" cy="-6" r="2.2" fill="#FFF7E2" />
              <circle cx="17" cy="-6" r="5" fill="rgba(255, 247, 226, 0.25)" />
              {/* Spoked Gold Wheels */}
              <circle cx="-10" cy="3" r="4.2" fill="#0B112D" stroke="#E5CE9A" strokeWidth="1.4" />
              <circle cx="10" cy="3" r="4.2" fill="#0B112D" stroke="#E5CE9A" strokeWidth="1.4" />
            </g>
          </svg>
        </div>

        {/* Venue Information Panel Revealed on Arrival */}
        <div
          ref={infoRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: '24px 40px',
            alignItems: 'center',
          }}
        >
          <div style={{ opacity: arrived ? 1 : 0.72, transition: 'opacity 0.5s ease' }}>
            <p
              className="dn-sans dn-venue-item"
              style={{
                margin: '0 0 8px',
                fontSize: 10,
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: 'var(--dn-gold)',
              }}
            >
              {VENUE_DATE}
            </p>
            <h3
              className="dn-serif dn-venue-item"
              style={{
                margin: '0 0 6px',
                fontSize: 'clamp(1.75rem, 3.6vw, 2.5rem)',
                fontWeight: 500,
                color: 'var(--dn-moon)',
              }}
            >
              {VENUE_NAME}
            </h3>
            <p
              className="dn-sans dn-venue-item"
              style={{
                margin: 0,
                fontSize: 13,
                color: 'var(--dn-mist)',
              }}
            >
              {VENUE_ADDRESS} · Valet &amp; Lantern Boat Shuttle Available
            </p>
          </div>

          <div
            className="dn-venue-item"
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
              className="dn-sans"
              style={{
                background: 'linear-gradient(135deg, #F2DFAF 0%, #B89852 100%)',
                color: '#070B1E',
                borderRadius: 999,
                padding: '13px 26px',
                fontSize: 10.5,
                fontWeight: 700,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
            >
              Open Google Maps
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="dn-sans"
              style={{
                background: 'rgba(12, 18, 46, 0.72)',
                color: '#FFF7E2',
                border: '1px solid rgba(229, 206, 154, 0.42)',
                borderRadius: 999,
                padding: '13px 22px',
                fontSize: 10.5,
                letterSpacing: '0.2em',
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
