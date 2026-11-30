import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Copy, MapPin, Navigation, RotateCcw } from 'lucide-react';
import { WEDDING_SUITES } from '../../data/weddingSuites';
import { playCelebrationChord, playSoftChime } from '../../utils/audio';

gsap.registerPlugin(ScrollTrigger);

const SUITE = WEDDING_SUITES['floral-romance'];

const ROAD_FLOWERS = [
  { threshold: 0.14, x: 145, y: 120, color: '#F1B3BA' },
  { threshold: 0.28, x: 250, y: 78, color: '#F6D39A' },
  { threshold: 0.44, x: 365, y: 148, color: '#E497A1' },
  { threshold: 0.60, x: 485, y: 162, color: '#95AA8F' },
  { threshold: 0.76, x: 605, y: 102, color: '#F3BFC4' },
  { threshold: 0.90, x: 715, y: 84, color: '#E99CA4' },
];

/**
 * Section 5 — Venue:
 * Miniature vintage wedding car travels along a curved garden road.
 * Flowers bloom along the roadside as the car approaches, and the venue reveals on arrival.
 */
export default function GardenRoadVenueSection({ scroller, onPetalTransition }) {
  const secRef = useRef(null);
  const pathRef = useRef(null);
  const carRef = useRef(null);
  const venueCardRef = useRef(null);
  const [bloomedCount, setBloomedCount] = useState(0);
  const [arrived, setArrived] = useState(false);
  const [copied, setCopied] = useState(false);

  const venueName = SUITE.venueName;
  const address = SUITE.venueAddress;

  const runCarDrive = () => {
    const pathEl = pathRef.current;
    const carEl = carRef.current;
    if (!pathEl || !carEl) return;

    setBloomedCount(0);
    setArrived(false);
    const totalLen = pathEl.getTotalLength();
    const proxy = { t: 0 };

    gsap.killTweensOf(proxy);
    gsap.to(proxy, {
      t: 1,
      duration: 3.1,
      ease: 'power1.inOut',
      onUpdate: () => {
        const dist = proxy.t * totalLen;
        const p1 = pathEl.getPointAtLength(dist);
        const p2 = pathEl.getPointAtLength(Math.min(totalLen, dist + 2));
        const angle = (Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI;
        carEl.setAttribute(
          'transform',
          `translate(${p1.x}, ${p1.y - 16}) rotate(${angle * 0.45})`
        );

        const nextBloomed = ROAD_FLOWERS.filter((f) => proxy.t >= f.threshold).length;
        setBloomedCount((prev) => (nextBloomed > prev ? nextBloomed : prev));
      },
      onComplete: () => {
        setArrived(true);
        playCelebrationChord();
        if (onPetalTransition) onPetalTransition();
        if (venueCardRef.current) {
          gsap.fromTo(
            venueCardRef.current,
            { y: 24, opacity: 0, scale: 0.94 },
            { y: 0, opacity: 1, scale: 1, duration: 0.75, ease: 'back.out(1.4)' }
          );
        }
      },
    });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: secRef.current,
        scroller: scroller || undefined,
        start: 'top 76%',
        once: true,
        onEnter: () => runCarDrive(),
      });
    }, secRef);

    return () => ctx.revert();
  }, [scroller]);

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${venueName}, ${address}`
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${venueName}, ${address}`);
      playSoftChime(659, 0.25);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  return (
    <section
      ref={secRef}
      style={{
        position: 'relative',
        maxWidth: '940px',
        margin: '0 auto',
        padding: '38px 20px 44px',
        textAlign: 'center',
      }}
    >
      <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.24em', color: '#6E846C' }}>
        05 • FOLLOW THE GARDEN ROAD
      </span>
      <h2 style={{ fontFamily: 'var(--font-editorial)', fontSize: 'clamp(1.75rem, 4vw, 2.3rem)', color: '#5A2932', margin: '8px 0 18px' }}>
        Journey to Our Venue
      </h2>

      {/* Curved Garden Road SVG Scene */}
      <div
        style={{
          position: 'relative',
          background: 'linear-gradient(180deg, #FFFDFB 0%, #F7EFEA 100%)',
          borderRadius: '26px',
          border: '1.5px solid rgba(200, 157, 84, 0.48)',
          padding: '18px 14px',
          boxShadow: '0 20px 44px -16px rgba(141, 67, 77, 0.16)',
          marginBottom: '22px',
          overflow: 'hidden',
        }}
      >
        <svg viewBox="0 0 860 210" style={{ width: '100%', height: 'auto', display: 'block' }} aria-label="Vintage wedding car driving along curved garden road">
          {/* Soft Meadow Hills */}
          <path d="M0,175 Q220,120 460,165 T860,145 L860,210 L0,210 Z" fill="#EDF3EA" />

          {/* Curved Garden Road */}
          <path
            d="M 45,148 C 195,55 375,205 555,112 C 655,62 725,84 785,98"
            stroke="#E7DCD2"
            strokeWidth="26"
            strokeLinecap="round"
            fill="none"
          />
          <path
            ref={pathRef}
            d="M 45,148 C 195,55 375,205 555,112 C 655,62 725,84 785,98"
            stroke="#C89D54"
            strokeWidth="2"
            strokeDasharray="6 8"
            fill="none"
          />

          {/* Glass Conservatory Silhouette at Destination */}
          <g transform="translate(765, 36)">
            <path d="M10,68 L10,36 C10,16 58,16 58,36 L58,68 Z" fill="#FFFDF9" stroke="#C89D54" strokeWidth="2" />
            <line x1="34" y1="20" x2="34" y2="68" stroke="#D7A86E" strokeWidth="1.2" />
            <circle cx="34" cy="14" r="5" fill="#E99CA4" />
          </g>

          {/* Blooming Roadside Flowers */}
          {ROAD_FLOWERS.map((fl, idx) => {
            const isBloomed = idx < bloomedCount;
            return (
              <g
                key={idx}
                transform={`translate(${fl.x}, ${fl.y}) scale(${isBloomed ? 1 : 0.15})`}
                style={{ transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s ease', opacity: isBloomed ? 1 : 0.25 }}
              >
                <line x1="0" y1="0" x2="0" y2="18" stroke="#6E846C" strokeWidth="2" />
                <circle cx="0" cy="-2" r="10" fill={fl.color} stroke="#FFFFFF" strokeWidth="1.2" />
                <circle cx="0" cy="-2" r="4" fill="#FFF7F5" />
              </g>
            );
          })}

          {/* Miniature Vintage Cream & Blush Wedding Car */}
          <g ref={carRef} transform="translate(45, 132)">
            {/* Car Body */}
            <path
              d="M-26,6 L-22,-6 L-8,-14 L12,-14 L22,-4 L30,-2 L30,8 L-26,8 Z"
              fill="#FFF9F3"
              stroke="#C89D54"
              strokeWidth="1.8"
            />
            {/* Rose Trim Stripe & Hood Bouquet */}
            <line x1="-22" y1="2" x2="26" y2="2" stroke="#D98B95" strokeWidth="2" />
            <circle cx="20" cy="-5" r="4.5" fill="#E99CA4" />
            <circle cx="15" cy="-6" r="3.5" fill="#F8D5D8" />
            {/* Trailing Blush Ribbon */}
            <path d="M-26,2 Q-38,-2 -44,4" stroke="#D98B95" strokeWidth="2" fill="none" />
            {/* Wheels */}
            <circle cx="-13" cy="9" r="6" fill="#4A232B" stroke="#FFFDF9" strokeWidth="2" />
            <circle cx="16" cy="9" r="6" fill="#4A232B" stroke="#FFFDF9" strokeWidth="2" />
          </g>
        </svg>

        <button
          type="button"
          onClick={runCarDrive}
          style={{
            marginTop: '10px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 15px',
            borderRadius: '999px',
            border: '1px solid rgba(200, 123, 132, 0.45)',
            background: '#FFFFFF',
            color: '#8D434D',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.72rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          <RotateCcw size={12} />
          <span>Drive Car to Venue</span>
        </button>
      </div>

      {/* Venue Revealed Upon Car Arrival */}
      <div
        ref={venueCardRef}
        style={{
          maxWidth: '560px',
          margin: '0 auto',
          padding: '28px 24px',
          borderRadius: '22px',
          background: '#FFFFFF',
          border: '1.5px solid rgba(200, 123, 132, 0.42)',
          boxShadow: '0 18px 42px -14px rgba(141, 67, 77, 0.2)',
          opacity: arrived ? 1 : 0.65,
          transition: 'opacity 0.4s ease',
        }}
      >
        <div style={{ width: '44px', height: '44px', margin: '0 auto 12px', borderRadius: '50%', background: '#FCE9EB', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#B76E75' }}>
          <MapPin size={20} />
        </div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.18em', color: '#6E846C', marginBottom: '6px' }}>
          {arrived ? 'DESTINATION ARRIVED' : 'APPROACHING DESTINATION...'}
        </div>
        <h3 style={{ fontFamily: 'var(--font-editorial)', fontSize: '1.55rem', color: '#5A2932', marginBottom: '6px' }}>
          {venueName}
        </h3>
        <p style={{ fontSize: '1.05rem', color: '#7B575E', marginBottom: '18px' }}>{address}</p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '11px 20px',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, #D98B95, #B76E75)',
              color: '#FFFFFF',
              textDecoration: 'none',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.78rem',
              fontWeight: 600,
            }}
          >
            <Navigation size={14} />
            <span>Open Google Maps</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '11px 18px',
              borderRadius: '999px',
              border: '1px solid rgba(200, 123, 132, 0.45)',
              background: '#FFF8F6',
              color: '#5A2932',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? 'Address Copied' : 'Copy Address'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
