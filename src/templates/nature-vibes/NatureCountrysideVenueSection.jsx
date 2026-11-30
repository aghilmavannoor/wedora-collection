import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WEDDING_SUITES } from '../../data/weddingSuites';

gsap.registerPlugin(ScrollTrigger);

const SUITE = WEDDING_SUITES['nature-vibes'];
const VENUE_NAME = SUITE.venueName;
const VENUE_ADDRESS = SUITE.venueAddress;
const VENUE_DATE = SUITE.dateDisplay;
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Olive+Orchard+Nandi+Hills+Karnataka';

const ROAD_CURVE =
  'M 42 204 C 195 204, 235 128, 395 144 C 545 158, 600 198, 725 162 C 775 148, 804 134, 822 124';

/**
 * Section 5: Venue & Countryside Vineyard Road
 * Layered hills with drifting clouds, swaying trees, small birds, and roadside
 * flowers blooming as a miniature olive-green vintage car arrives at the wooden signboard.
 */
export default function NatureCountrysideVenueSection({ scroller }) {
  const sectionRef = useRef(null);
  const roadRef = useRef(null);
  const trailRef = useRef(null);
  const carRef = useRef(null);
  const cloudsRef = useRef([]);
  const birdsRef = useRef([]);
  const roadsideFlowersRef = useRef([]);
  const signGroupRef = useRef(null);
  const detailsRef = useRef(null);

  const [arrived, setArrived] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const roadEl = roadRef.current;
    const trailEl = trailRef.current;
    const carEl = carRef.current;
    if (!roadEl || !trailEl || !carEl) return undefined;

    const totalLen = roadEl.getTotalLength();

    const updateCar = (p) => {
      const clamped = Math.max(0, Math.min(1, p));
      const dist = clamped * totalLen;
      const pt = roadEl.getPointAtLength(dist);
      const ahead = roadEl.getPointAtLength(Math.min(totalLen, dist + 2));
      const behind = roadEl.getPointAtLength(Math.max(0, dist - 2));
      const angle = Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * (180 / Math.PI);

      carEl.setAttribute('transform', `translate(${pt.x}, ${pt.y}) rotate(${angle * 0.5})`);
      trailEl.style.strokeDashoffset = String(totalLen * (1 - clamped));
    };

    const ctx = gsap.context(() => {
      trailEl.style.strokeDasharray = `${totalLen}`;
      trailEl.style.strokeDashoffset = `${totalLen}`;
      updateCar(0);

      // Slow drifting clouds
      cloudsRef.current.filter(Boolean).forEach((cloudEl, idx) => {
        gsap.to(cloudEl, {
          x: idx % 2 === 0 ? 48 : -44,
          duration: 14 + idx * 3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      // Small countryside birds soaring across hill skyline
      birdsRef.current.filter(Boolean).forEach((birdEl, idx) => {
        gsap.to(birdEl, {
          x: 110,
          y: idx % 2 === 0 ? -16 : 12,
          duration: 9 + idx * 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      const driveState = { progress: 0 };
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          scroller: scroller || undefined,
          start: 'top 68%',
          once: true,
        },
      });

      tl.to(
        driveState,
        {
          progress: 1,
          duration: 2.35,
          ease: 'power2.inOut',
          onUpdate: () => updateCar(driveState.progress),
          onComplete: () => {
            setArrived(true);
            window.dispatchEvent(new CustomEvent('nv:ripple'));
            if (signGroupRef.current) {
              gsap.fromTo(
                signGroupRef.current,
                { scale: 0.9, transformOrigin: '844px 128px' },
                { scale: 1.04, duration: 0.55, yoyo: true, repeat: 1, ease: 'power2.out' }
              );
            }
            if (detailsRef.current) {
              gsap.fromTo(
                detailsRef.current.querySelectorAll('.nv-venue-item'),
                { y: 18, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.12, duration: 0.75, ease: 'power3.out' }
              );
            }
          },
        },
        0
      ).fromTo(
        roadsideFlowersRef.current.filter(Boolean),
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.22, duration: 0.55, ease: 'back.out(2)' },
        0.3
      );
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
        borderBottom: '1px solid rgba(66, 84, 61, 0.14)',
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
              className="nv-sans"
              style={{
                margin: '0 0 8px',
                fontSize: 10,
                letterSpacing: '0.32em',
                textTransform: 'uppercase',
                color: 'var(--nv-terracotta)',
              }}
            >
              Countryside Drive &amp; Venue
            </p>
            <h2
              className="nv-serif"
              style={{
                margin: 0,
                fontSize: 'clamp(1.95rem, 4vw, 2.85rem)',
                fontWeight: 500,
                color: 'var(--nv-ink)',
              }}
            >
              Through Nandi Foothills
            </h2>
          </div>

          <span
            className="nv-sans"
            style={{
              fontSize: 10,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: arrived ? 'var(--nv-olive)' : 'var(--nv-muted)',
              fontWeight: arrived ? 700 : 500,
            }}
          >
            {arrived ? 'Arrived at Vineyard Gate' : 'Travelling the Orchard Trail'}
          </span>
        </div>

        {/* Panoramic Countryside Scene SVG */}
        <div
          className="nv-paper-sheet"
          style={{
            borderRadius: 16,
            padding: '22px 18px 18px',
            marginBottom: 34,
            overflow: 'hidden',
          }}
        >
          <svg
            viewBox="0 0 940 250"
            width="100%"
            height="auto"
            role="img"
            aria-label="Miniature vintage car driving through countryside hills to Olive Orchard wooden signboard"
            style={{ display: 'block', overflow: 'visible' }}
          >
            <defs>
              <linearGradient id="nvHillFar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D7DFCE" />
                <stop offset="100%" stopColor="#E6EAD8" />
              </linearGradient>
              <linearGradient id="nvHillNear" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#BCCAA8" />
                <stop offset="100%" stopColor="#DCE1CE" />
              </linearGradient>
            </defs>

            {/* Drifting Soft Clouds */}
            <g
              ref={(el) => {
                cloudsRef.current[0] = el;
              }}
              opacity="0.72"
            >
              <ellipse cx="180" cy="48" rx="46" ry="14" fill="#FFFFFF" />
              <ellipse cx="204" cy="44" rx="28" ry="12" fill="#FFFFFF" />
            </g>
            <g
              ref={(el) => {
                cloudsRef.current[1] = el;
              }}
              opacity="0.65"
            >
              <ellipse cx="640" cy="58" rx="54" ry="15" fill="#FFFFFF" />
              <ellipse cx="614" cy="52" rx="30" ry="12" fill="#FFFFFF" />
            </g>

            {/* Small Birds Flying Over Hills */}
            {[
              { x: 360, y: 54 },
              { x: 392, y: 44 },
            ].map((b, idx) => (
              <path
                key={idx}
                ref={(el) => {
                  birdsRef.current[idx] = el;
                }}
                d={`M ${b.x} ${b.y} Q ${b.x + 6} ${b.y - 6} ${b.x + 12} ${b.y} Q ${b.x + 18} ${b.y - 6} ${b.x + 24} ${b.y}`}
                fill="none"
                stroke="#5F6C5A"
                strokeWidth="1.4"
              />
            ))}

            {/* Distant Sage Hills */}
            <path
              d="M 0 162 Q 190 92 420 132 Q 660 172 940 108 L 940 250 L 0 250 Z"
              fill="url(#nvHillFar)"
            />
            {/* Closer Meadow Ridge */}
            <path
              d="M 0 190 Q 240 144 480 172 Q 740 198 940 142 L 940 250 L 0 250 Z"
              fill="url(#nvHillNear)"
            />

            {/* Olive & Cypress Trees Dot the Ridge */}
            {[115, 290, 520, 680].map((tx, idx) => {
              const ty = idx % 2 === 0 ? 132 : 148;
              return (
                <g key={tx}>
                  <rect x={tx - 2} y={ty} width="4" height="20" fill="#5E432C" />
                  <ellipse cx={tx} cy={ty - 8} rx="14" ry="18" fill="#637A5C" />
                </g>
              );
            })}

            {/* Countryside Dirt & Limestone Ribbon Road */}
            <path
              d={ROAD_CURVE}
              fill="none"
              stroke="#E6DEC8"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <path
              ref={roadRef}
              d={ROAD_CURVE}
              fill="none"
              stroke="rgba(94, 67, 44, 0.24)"
              strokeWidth="1"
              strokeDasharray="5 6"
            />
            <path
              ref={trailRef}
              d={ROAD_CURVE}
              fill="none"
              stroke="#42543D"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Roadside Blooming Wildflowers Along the Trail */}
            {[
              { x: 168, y: 186 },
              { x: 312, y: 152 },
              { x: 472, y: 168 },
              { x: 644, y: 174 },
              { x: 756, y: 146 },
            ].map((fl, idx) => (
              <g
                key={`${fl.x}-${fl.y}`}
                ref={(el) => {
                  roadsideFlowersRef.current[idx] = el;
                }}
                style={{ transformOrigin: `${fl.x}px ${fl.y}px` }}
              >
                <circle cx={fl.x} cy={fl.y} r="4.5" fill={idx % 2 === 0 ? '#FFFDF8' : '#E3B8A0'} />
                <circle cx={fl.x} cy={fl.y} r="1.8" fill="#B67457" />
              </g>
            ))}

            {/* Carved Wooden Estate Signboard at Arrival */}
            <g ref={signGroupRef}>
              <rect x="822" y="122" width="5" height="44" fill="#4A3320" />
              <rect x="908" y="122" width="5" height="44" fill="#4A3320" />
              <rect
                x="804"
                y="84"
                width="126"
                height="48"
                rx="6"
                fill={arrived ? '#42543D' : '#684B31'}
                stroke="#F5EFE2"
                strokeWidth="1.4"
              />
              <text
                x="867"
                y="104"
                textAnchor="middle"
                fontSize="8.5"
                letterSpacing="1.6"
                fill="#EFE8DA"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                NANDI HILLS
              </text>
              <text
                x="867"
                y="120"
                textAnchor="middle"
                fontSize="11.5"
                fontStyle="italic"
                fill="#FFFFFF"
                fontFamily="Cormorant Garamond, Georgia, serif"
              >
                Olive Orchard
              </text>
            </g>

            {/* Miniature Sage-Green Vintage Touring Car */}
            <g ref={carRef}>
              <ellipse cx="0" cy="5.5" rx="17" ry="3.5" fill="rgba(44, 56, 41, 0.25)" />
              <path
                d="M -16 2 L -16 -5 L -10 -6 L -5 -12 L 6 -12 L 10 -6 L 16 -4 L 16 2 Z"
                fill="#42543D"
                stroke="#FAF7F0"
                strokeWidth="0.8"
              />
              <path d="M -4 -10.5 L 5 -10.5 L 8 -6 L -8 -6 Z" fill="#EFE8DA" />
              <circle cx="-10" cy="2.5" r="3.6" fill="#3D2C1D" stroke="#FAF7F0" strokeWidth="1" />
              <circle cx="10" cy="2.5" r="3.6" fill="#3D2C1D" stroke="#FAF7F0" strokeWidth="1" />
            </g>
          </svg>
        </div>

        {/* Venue Address & Directions Panel */}
        <div
          ref={detailsRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: '24px 40px',
            alignItems: 'center',
          }}
        >
          <div style={{ opacity: arrived ? 1 : 0.72, transition: 'opacity 0.5s ease' }}>
            <p
              className="nv-sans nv-venue-item"
              style={{
                margin: '0 0 8px',
                fontSize: 10,
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                color: 'var(--nv-terracotta)',
              }}
            >
              {VENUE_DATE}
            </p>
            <h3
              className="nv-serif nv-venue-item"
              style={{
                margin: '0 0 6px',
                fontSize: 'clamp(1.75rem, 3.6vw, 2.5rem)',
                fontWeight: 500,
                color: 'var(--nv-ink)',
              }}
            >
              {VENUE_NAME}
            </h3>
            <p
              className="nv-sans nv-venue-item"
              style={{
                margin: 0,
                fontSize: 13,
                color: 'var(--nv-muted)',
              }}
            >
              {VENUE_ADDRESS} · Vintage Electric Estate Shuttles from 3:00 PM
            </p>
          </div>

          <div
            className="nv-venue-item"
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
              className="nv-sans"
              style={{
                background: '#42543D',
                color: '#FAF7F0',
                borderRadius: 999,
                padding: '13px 26px',
                fontSize: 10.5,
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
            >
              Open Google Maps
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="nv-sans"
              style={{
                background: '#FAF7F0',
                color: '#2C3829',
                border: '1px solid rgba(66, 84, 61, 0.34)',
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
