import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart } from 'lucide-react';
import RsvpWidget from '../../components/shared/RsvpWidget';
import { playCelebrationChord } from '../../utils/audio';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 7 — Final Blessing:
 * A closed bud gradually blooms open into an 8-petal flower mandala,
 * revealing the final blessing, family wishes, and RSVP blossom.
 */
export default function BloomingBlessingSection({ scroller, onPetalTransition }) {
  const secRef = useRef(null);
  const petalsRef = useRef([]);
  const innerRef = useRef(null);
  const blessingRef = useRef(null);
  const [bloomed, setBloomed] = useState(false);

  const triggerBloom = () => {
    setBloomed(true);
    playCelebrationChord();
    if (onPetalTransition) onPetalTransition();

    const tl = gsap.timeline();
    tl.fromTo(
      petalsRef.current.filter(Boolean),
      { scale: 0.2, opacity: 0.3 },
      {
        scale: 1,
        opacity: 0.94,
        duration: 1.0,
        stagger: 0.08,
        ease: 'back.out(1.5)',
      }
    )
      .fromTo(
        innerRef.current,
        { scale: 0.3, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.65, ease: 'elastic.out(1, 0.7)' },
        '-=0.55'
      )
      .fromTo(
        blessingRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.35'
      );
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: secRef.current,
        scroller: scroller || undefined,
        start: 'top 76%',
        once: true,
        onEnter: () => triggerBloom(),
      });
    }, secRef);

    return () => ctx.revert();
  }, [scroller]);

  return (
    <section
      ref={secRef}
      style={{
        position: 'relative',
        maxWidth: '880px',
        margin: '0 auto',
        padding: '38px 20px 64px',
        textAlign: 'center',
      }}
    >
      <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.24em', color: '#6E846C' }}>
        07 • THE FINAL BLESSING
      </span>
      <h2 style={{ fontFamily: 'var(--font-editorial)', fontSize: 'clamp(1.75rem, 4vw, 2.3rem)', color: '#5A2932', margin: '8px 0 22px' }}>
        A Blessing in Full Bloom
      </h2>

      {/* Gradually Blooming 8-Petal Mandala Flower */}
      <div
        onClick={triggerBloom}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter') triggerBloom();
        }}
        title="Tap to replay flower bloom"
        style={{ position: 'relative', width: '190px', height: '190px', margin: '0 auto 24px', cursor: 'pointer' }}
      >
        <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%' }} aria-hidden="true">
          <defs>
            <radialGradient id="bbGrad" cx="45%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFF5F6" />
              <stop offset="55%" stopColor="#F3B7BF" />
              <stop offset="100%" stopColor="#C87580" />
            </radialGradient>
          </defs>

          {/* Sage Sepals */}
          {[22, 112, 202, 292].map((deg) => (
            <ellipse
              key={deg}
              cx="100"
              cy="34"
              rx="14"
              ry="30"
              fill="#7F967B"
              opacity="0.65"
              transform={`rotate(${deg} 100 100)`}
            />
          ))}

          {/* 8 Unfolding Rose Petals */}
          {Array.from({ length: 8 }, (_, idx) => (
            <g
              key={idx}
              ref={(el) => {
                petalsRef.current[idx] = el;
              }}
              style={{ transformOrigin: '100px 100px' }}
            >
              <ellipse
                cx="100"
                cy="48"
                rx="22"
                ry="38"
                fill="url(#bbGrad)"
                stroke="#FFF7F8"
                strokeWidth="1.2"
                transform={`rotate(${idx * 45} 100 100)`}
              />
            </g>
          ))}

          {/* Inner Golden-Heart Stamen Center */}
          <g ref={innerRef} style={{ transformOrigin: '100px 100px' }}>
            <circle cx="100" cy="100" r="24" fill="#FCE5E8" stroke="#C89D54" strokeWidth="1.8" />
            <circle cx="100" cy="100" r="11" fill="#C87B84" />
          </g>
        </svg>
      </div>

      {/* Revealed Final Blessing & Family Wishes */}
      <div
        ref={blessingRef}
        style={{
          maxWidth: '640px',
          margin: '0 auto 32px',
          padding: '28px 24px',
          borderRadius: '26px',
          background: 'linear-gradient(180deg, #FFFFFF 0%, #FFF5F4 100%)',
          border: '1.5px solid rgba(200, 157, 84, 0.5)',
          boxShadow: '0 18px 42px -14px rgba(141, 67, 77, 0.18)',
        }}
      >
        <Heart size={18} color="#C87B84" fill="#F4C2C7" style={{ margin: '0 auto 10px' }} />
        <p style={{ fontSize: '1.22rem', fontStyle: 'italic', color: '#5A2932', lineHeight: 1.6, marginBottom: '12px' }}>
          “May your love continue to bloom with gentle kindness, laughter, and sunlit mornings for all your years together.”
        </p>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.76rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#6E846C' }}>
          WITH ENDLESS WARMTH &amp; FAMILY BLESSINGS • {bloomed ? 'AARAV & MEERA' : ''}
        </p>
      </div>

      {/* Floral RSVP Card */}
      <div style={{ maxWidth: '540px', margin: '0 auto' }}>
        <RsvpWidget
          coupleNames="Aarav & Meera"
          accentColor="#B76E75"
          textColor="#5A2932"
          mutedColor="#7B575E"
          cardStyle={{
            background: '#FFFFFF',
            border: '1.5px solid rgba(200, 123, 132, 0.4)',
            fontFamily: 'var(--font-sans)',
            boxShadow: '0 16px 38px -14px rgba(141, 67, 77, 0.16)',
          }}
          inputStyle={{
            border: '1px solid rgba(200, 123, 132, 0.4)',
            background: '#FFF9F8',
            color: '#4A232B',
          }}
          buttonStyle={{
            background: 'linear-gradient(135deg, #D98B95, #A35560)',
            color: '#FFFFFF',
          }}
        />
      </div>
    </section>
  );
}
