import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RsvpWidget from '../../components/shared/RsvpWidget';

gsap.registerPlugin(ScrollTrigger);

const TREE_BRANCHES = [
  { d: 'M 340 258 Q 340 198 340 144', width: 9 },
  { d: 'M 340 176 Q 278 140 198 110 Q 124 88 54 96', width: 5.5 },
  { d: 'M 340 176 Q 402 140 482 110 Q 556 88 626 96', width: 5.5 },
  { d: 'M 340 144 Q 302 98 242 64', width: 4 },
  { d: 'M 340 144 Q 378 98 438 64', width: 4 },
  { d: 'M 254 134 Q 214 148 164 142', width: 3 },
  { d: 'M 426 134 Q 466 148 516 142', width: 3 },
];

const CANOPY_LEAVES = [
  { x: 64, y: 90, rot: -24 },
  { x: 112, y: 84, rot: 14 },
  { x: 158, y: 98, rot: -18 },
  { x: 174, y: 136, rot: 22 },
  { x: 224, y: 74, rot: -32 },
  { x: 256, y: 58, rot: 18 },
  { x: 294, y: 92, rot: -15 },
  { x: 340, y: 52, rot: 0 },
  { x: 386, y: 92, rot: 15 },
  { x: 424, y: 58, rot: -18 },
  { x: 456, y: 74, rot: 32 },
  { x: 506, y: 136, rot: -22 },
  { x: 522, y: 98, rot: 18 },
  { x: 568, y: 84, rot: -14 },
  { x: 616, y: 90, rot: 24 },
];

const TREE_BLOSSOMS = [
  { x: 86, y: 82 },
  { x: 196, y: 108 },
  { x: 248, y: 66 },
  { x: 340, y: 86 },
  { x: 432, y: 66 },
  { x: 484, y: 108 },
  { x: 594, y: 82 },
];

/**
 * Section 7: Sprouting Seed Tree & Final Blessing
 * A small seed planted in orchard earth germinates into a wide-spreading
 * canopy tree with unfurling foliage, blossoming orchard flowers, closing blessing,
 * Noah & Maya lockup, and botanical RSVP.
 */
export default function NatureSeedBlessingSection({ scroller }) {
  const sectionRef = useRef(null);
  const seedRef = useRef(null);
  const branchRefs = useRef([]);
  const leafRefs = useRef([]);
  const blossomRefs = useRef([]);
  const blessingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      branchRefs.current.filter(Boolean).forEach((pathEl) => {
        const len = pathEl.getTotalLength();
        pathEl.style.strokeDasharray = `${len}`;
        pathEl.style.strokeDashoffset = `${len}`;
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          scroller: scroller || undefined,
          start: 'top 74%',
          once: true,
          onEnter: () => window.dispatchEvent(new CustomEvent('nv:ripple')),
        },
      });

      // 1. Seed swells in warm soil
      tl.fromTo(
        seedRef.current,
        { scale: 0.75, opacity: 0.7 },
        { scale: 1.15, opacity: 1, duration: 0.5, ease: 'back.out(1.8)', transformOrigin: '340px 260px' },
        0
      );

      // 2. Trunk rises, then branches spread outward across the sky
      branchRefs.current.filter(Boolean).forEach((branchEl, idx) => {
        tl.to(
          branchEl,
          { strokeDashoffset: 0, duration: idx === 0 ? 0.75 : 1.05, ease: 'power2.inOut' },
          idx === 0 ? 0.25 : 0.7 + idx * 0.08
        );
      });

      // 3. Leaves sprout across canopy
      tl.fromTo(
        leafRefs.current.filter(Boolean),
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 0.92, stagger: 0.045, duration: 0.45, ease: 'back.out(2)' },
        1.15
      )
        // 4. Orchard blossoms bloom along tips
        .fromTo(
          blossomRefs.current.filter(Boolean),
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, stagger: 0.09, duration: 0.55, ease: 'back.out(2.2)' },
          1.45
        )
        // 5. Reveal final blessing beneath canopy
        .fromTo(
          blessingRef.current?.querySelectorAll('.nv-end-reveal'),
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.14, duration: 0.85, ease: 'power3.out' },
          1.5
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [scroller]);

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 2,
        padding: 'clamp(72px, 10vw, 128px) clamp(18px, 4vw, 48px) clamp(64px, 8vw, 96px)',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <p
          className="nv-sans"
          style={{
            margin: '0 0 10px',
            fontSize: 10,
            letterSpacing: '0.34em',
            textTransform: 'uppercase',
            color: 'var(--nv-terracotta)',
          }}
        >
          Rooted Forever Together
        </p>

        {/* Growing Botanical Seed-to-Canopy SVG */}
        <svg
          viewBox="0 0 680 280"
          width="100%"
          style={{ maxWidth: 680, height: 'auto', margin: '0 auto 18px', display: 'block' }}
          role="img"
          aria-label="Small seed growing into a blossoming tree whose branches shelter the closing blessing"
        >
          {/* Soft Orchard Earth Mound */}
          <ellipse cx="340" cy="264" rx="140" ry="12" fill="rgba(94, 67, 44, 0.2)" />
          <path d="M 270 264 Q 340 246 410 264 Z" fill="#684B31" />

          {/* Living Growing Trunk & Wide Branches */}
          {TREE_BRANCHES.map((b, idx) => (
            <path
              key={idx}
              ref={(el) => {
                branchRefs.current[idx] = el;
              }}
              d={b.d}
              fill="none"
              stroke="#5E432C"
              strokeWidth={b.width}
              strokeLinecap="round"
            />
          ))}

          {/* Small Germinating Seed */}
          <ellipse ref={seedRef} cx="340" cy="260" rx="8" ry="5.5" fill="#B67457" />

          {/* Botanical Foliage Clusters */}
          {CANOPY_LEAVES.map((lf, idx) => (
            <ellipse
              key={`${lf.x}-${lf.y}`}
              ref={(el) => {
                leafRefs.current[idx] = el;
              }}
              cx={lf.x}
              cy={lf.y}
              rx="15"
              ry="7"
              transform={`rotate(${lf.rot} ${lf.x} ${lf.y})`}
              fill={idx % 2 === 0 ? '#73886D' : '#94AA8C'}
              style={{ transformOrigin: `${lf.x}px ${lf.y}px` }}
            />
          ))}

          {/* Blooming Cream & Terracotta Blossoms */}
          {TREE_BLOSSOMS.map((bl, idx) => (
            <g
              key={`${bl.x}-${bl.y}`}
              ref={(el) => {
                blossomRefs.current[idx] = el;
              }}
              style={{ transformOrigin: `${bl.x}px ${bl.y}px` }}
            >
              {[0, 72, 144, 216, 288].map((deg) => (
                <circle
                  key={deg}
                  cx={bl.x + Math.cos((deg * Math.PI) / 180) * 5.2}
                  cy={bl.y + Math.sin((deg * Math.PI) / 180) * 5.2}
                  r="4.2"
                  fill="#FFFDF8"
                />
              ))}
              <circle cx={bl.x} cy={bl.y} r="3.4" fill="#B67457" />
            </g>
          ))}
        </svg>

        {/* Final Blessing & Couple Names Beneath the Canopy */}
        <div ref={blessingRef}>
          <blockquote
            className="nv-serif nv-end-reveal"
            style={{
              margin: '0 auto 24px',
              maxWidth: 680,
              fontSize: 'clamp(1.4rem, 3vw, 2.05rem)',
              fontWeight: 400,
              fontStyle: 'italic',
              lineHeight: 1.55,
              color: 'var(--nv-ink)',
            }}
          >
            “Like a quiet grove nourished by sunlight and rain, may every season ahead bring peace,
            laughter, and harvest to our home.”
          </blockquote>

          <div
            className="nv-end-reveal"
            style={{
              width: 96,
              height: 1.5,
              background: 'rgba(182, 116, 87, 0.55)',
              margin: '0 auto 22px',
            }}
          />

          <h2
            className="nv-serif nv-end-reveal"
            style={{
              margin: '0 0 8px',
              fontSize: 'clamp(2.5rem, 6vw, 3.8rem)',
              fontWeight: 500,
              color: 'var(--nv-olive)',
            }}
          >
            Noah &amp; Maya
          </h2>
          <p
            className="nv-sans nv-end-reveal"
            style={{
              margin: '0 0 40px',
              fontSize: 10.5,
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              color: 'var(--nv-muted)',
            }}
          >
            September 18, 2027 · Olive Orchard &amp; Vineyard Estate, Nandi Hills
          </p>

          {/* Botanical RSVP Card */}
          <div className="nv-end-reveal" style={{ maxWidth: 510, margin: '0 auto', textAlign: 'left' }}>
            <RsvpWidget
              coupleNames="Noah & Maya"
              accentColor="#42543D"
              textColor="#2C3829"
              mutedColor="#5F6C5A"
              cardStyle={{
                background: '#FAF7F0',
                border: '1px solid rgba(66, 84, 61, 0.26)',
                fontFamily: 'var(--font-sans)',
              }}
              inputStyle={{
                border: '1px solid rgba(66, 84, 61, 0.3)',
                background: '#FFFFFF',
                color: '#2C3829',
              }}
              buttonStyle={{
                background: 'linear-gradient(135deg, #42543D 0%, #313F2D 100%)',
                color: '#FAF7F0',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
