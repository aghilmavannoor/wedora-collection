import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WEDDING_SUITES } from '../../data/weddingSuites';
import { playSoftChime } from '../../utils/audio';

gsap.registerPlugin(ScrollTrigger);

const SUITE = WEDDING_SUITES['floral-romance'];
const LETTER_LINES = SUITE.letterLines;
const CELEBRATION_SCHEDULE = SUITE.schedule;

/**
 * Section 2 — Invitation Message:
 * A floral envelope appears, a falling rose petal lands on its seal,
 * the envelope opens, and the invitation letter reveals with handwriting animation.
 */
export default function InvitationLetterSection({ scroller, onPetalTransition }) {
  const secRef = useRef(null);
  const envRef = useRef(null);
  const petalRef = useRef(null);
  const flapRef = useRef(null);
  const letterRef = useRef(null);
  const lineRefs = useRef([]);
  const [opened, setOpened] = useState(false);

  const playLetterAnimation = () => {
    setOpened(true);
    playSoftChime(587, 0.45);
    if (onPetalTransition) onPetalTransition();

    const tl = gsap.timeline();
    tl.fromTo(
      petalRef.current,
      { y: -90, x: -30, rotate: -35, opacity: 0 },
      { y: 4, x: 0, rotate: 12, opacity: 1, duration: 0.9, ease: 'power2.out' }
    )
      .to(flapRef.current, {
        rotateX: -175,
        duration: 0.75,
        ease: 'power2.inOut',
      })
      .fromTo(
        letterRef.current,
        { y: 60, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.85, ease: 'power3.out' },
        '-=0.25'
      )
      .fromTo(
        lineRefs.current.filter(Boolean),
        { clipPath: 'inset(0 100% 0 0)', opacity: 0.25 },
        {
          clipPath: 'inset(0 0% 0 0)',
          opacity: 1,
          duration: 0.9,
          stagger: 0.28,
          ease: 'power2.out',
        },
        '-=0.3'
      );
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        envRef.current,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: secRef.current,
            scroller: scroller || undefined,
            start: 'top 76%',
            once: true,
            onEnter: () => playLetterAnimation(),
          },
        }
      );
    }, secRef);

    return () => ctx.revert();
  }, [scroller]);

  return (
    <section
      ref={secRef}
      style={{
        position: 'relative',
        maxWidth: '860px',
        margin: '0 auto',
        padding: '38px 20px 44px',
        textAlign: 'center',
      }}
    >
      <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.24em', color: '#C87B84' }}>
        02 • THE INVITATION LETTER
      </span>
      <h2 style={{ fontFamily: 'var(--font-editorial)', fontSize: 'clamp(1.75rem, 4vw, 2.3rem)', color: '#5A2932', margin: '8px 0 28px' }}>
        A Note Written From Our Hearts
      </h2>

      {/* Envelope + Falling Petal Trigger Stage */}
      <div
        ref={envRef}
        style={{
          position: 'relative',
          maxWidth: '640px',
          margin: '0 auto',
          perspective: '1000px',
        }}
      >
        {/* Falling Single Rose Petal */}
        <svg
          ref={petalRef}
          width="34"
          height="26"
          viewBox="0 0 36 28"
          aria-hidden="true"
          style={{
            position: 'relative',
            margin: '0 auto -12px',
            zIndex: 8,
            display: 'block',
            opacity: 0,
          }}
        >
          <path d="M18,2 C28,2 34,12 28,22 C22,28 10,25 6,17 C2,9 9,2 18,2 Z" fill="#E99CA4" stroke="#B76E75" strokeWidth="1" />
        </svg>

        {/* Blush Envelope Rim */}
        <div
          style={{
            position: 'relative',
            margin: '0 auto',
            maxWidth: '520px',
            height: '58px',
            borderRadius: '14px 14px 0 0',
            background: 'linear-gradient(135deg, #F6D8DA, #EBBEC2)',
            border: '1.5px solid rgba(200, 123, 132, 0.45)',
            borderBottom: 'none',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            ref={flapRef}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, #FBEAE9, #F1C9CC)',
              borderRadius: '14px 14px 0 0',
              transformOrigin: 'top center',
              backfaceVisibility: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-display)',
              fontSize: '0.78rem',
              letterSpacing: '0.16em',
              color: '#8D434D',
            }}
          >
            {opened ? '❀' : 'A ❦ M'}
          </div>
        </div>

        {/* Scalloped Handwritten Parchment Letter */}
        <div
          ref={letterRef}
          style={{
            position: 'relative',
            zIndex: 4,
            background: 'linear-gradient(180deg, #FFFDFB 0%, #FFF6F4 100%)',
            border: '1.5px solid rgba(200, 157, 84, 0.5)',
            borderRadius: '18px',
            padding: 'clamp(26px, 4vw, 42px) clamp(20px, 4vw, 38px)',
            boxShadow: '0 22px 48px -14px rgba(141, 67, 77, 0.2)',
          }}
        >
          {/* Handwritten Calligraphy Lines */}
          <div style={{ marginBottom: '26px', display: 'grid', gap: '8px' }}>
            {LETTER_LINES.map((line, i) => (
              <p
                key={line}
                ref={(el) => {
                  lineRefs.current[i] = el;
                }}
                className="fr-handwriting-line"
                style={{
                  fontFamily: i === 0 ? 'var(--font-calligraphy)' : 'var(--font-serif)',
                  fontSize: i === 0 ? 'clamp(1.7rem, 4vw, 2.2rem)' : 'clamp(1.08rem, 2.4vw, 1.24rem)',
                  fontStyle: i === 0 ? 'normal' : 'italic',
                  color: i === 0 ? '#8D434D' : '#523138',
                  lineHeight: 1.5,
                }}
              >
                {line}
              </p>
            ))}
          </div>

          {/* 3 Celebration Milestones inside the Letter */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '12px', borderTop: '1px dashed rgba(200, 157, 84, 0.5)', paddingTop: '20px' }}>
            {CELEBRATION_SCHEDULE.map((item) => (
              <div key={item.event} style={{ padding: '12px 10px', borderRadius: '12px', background: 'rgba(255, 255, 255, 0.78)', border: '1px solid rgba(200, 123, 132, 0.24)' }}>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.68rem', fontWeight: 700, color: '#C87B84', marginBottom: '4px' }}>
                  {item.time}
                </div>
                <div style={{ fontFamily: 'var(--font-editorial)', fontSize: '1.04rem', fontWeight: 600, color: '#4A232B', marginBottom: '2px' }}>
                  {item.event}
                </div>
                <div style={{ fontSize: '0.86rem', fontStyle: 'italic', color: '#6E846C' }}>
                  {item.dress}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={playLetterAnimation}
            style={{
              marginTop: '20px',
              padding: '7px 16px',
              borderRadius: '999px',
              border: '1px solid rgba(200, 123, 132, 0.4)',
              background: '#FFFFFF',
              color: '#8D434D',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.72rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Replay Petal &amp; Letter Reveal
          </button>
        </div>
      </div>
    </section>
  );
}
