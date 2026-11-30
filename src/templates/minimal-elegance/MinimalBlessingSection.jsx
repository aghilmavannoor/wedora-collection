import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RsvpWidget from '../../components/shared/RsvpWidget';
import MagneticText from './MagneticText';

gsap.registerPlugin(ScrollTrigger);

const BLESSING_TEXT =
  'Thank you for travelling across cities and seasons to stand beside us. Your warmth turns simple limestone and linen into home.';

/**
 * Section 7: Final Blessing & Minimal RSVP
 * Typeset closing message with gradual character-by-character entrance,
 * followed by magnetic couple lockup, a thin animated golden rule, and hairline RSVP.
 */
export default function MinimalBlessingSection({ scroller }) {
  const sectionRef = useRef(null);
  const wordsWrapRef = useRef(null);
  const goldLineRef = useRef(null);
  const signOffRef = useRef(null);

  const tokens = BLESSING_TEXT.split(' ');

  useEffect(() => {
    const ctx = gsap.context(() => {
      const charEls = wordsWrapRef.current?.querySelectorAll('.me-char');
      if (charEls && charEls.length > 0) {
        gsap.fromTo(
          charEls,
          { opacity: 0.08, y: 8 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.016,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: wordsWrapRef.current,
              scroller: scroller || undefined,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      const endTl = gsap.timeline({
        scrollTrigger: {
          trigger: signOffRef.current,
          scroller: scroller || undefined,
          start: 'top 86%',
          once: true,
        },
      });

      endTl
        .fromTo(
          goldLineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 1.05, ease: 'power3.inOut', transformOrigin: 'center center' },
          0
        )
        .fromTo(
          signOffRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          0.32
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [scroller]);

  return (
    <section
      ref={sectionRef}
      style={{
        background: 'var(--me-ivory)',
        padding: 'clamp(80px, 11vw, 136px) clamp(20px, 5vw, 64px) clamp(72px, 10vw, 112px)',
      }}
    >
      <div style={{ maxWidth: 960, margin: '0 auto', textAlign: 'center' }}>
        <p
          style={{
            margin: '0 0 26px',
            fontSize: 10,
            letterSpacing: '0.38em',
            textTransform: 'uppercase',
            color: 'var(--me-gold)',
          }}
        >
          07 · With Gratitude &amp; Family Wishes
        </p>

        {/* Gradual Character-by-Character Editorial Typesetting */}
        <blockquote
          ref={wordsWrapRef}
          className="me-serif"
          style={{
            margin: '0 auto 44px',
            maxWidth: 820,
            fontSize: 'clamp(1.65rem, 3.6vw, 2.75rem)',
            fontWeight: 400,
            lineHeight: 1.42,
            color: 'var(--me-ink)',
          }}
        >
          {tokens.map((word, wIdx) => (
            <span
              key={`${word}-${wIdx}`}
              style={{ display: 'inline-block', whiteSpace: 'nowrap', marginRight: '0.28em' }}
            >
              {word.split('').map((ch, cIdx) => (
                <span key={`${cIdx}-${ch}`} className="me-char" style={{ display: 'inline-block' }}>
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </blockquote>

        {/* Animated Thin Champagne-Gold Line */}
        <div
          ref={goldLineRef}
          style={{
            width: 148,
            height: 1,
            background: 'var(--me-gold)',
            margin: '0 auto 30px',
          }}
        />

        {/* Couple Sign-Off */}
        <div ref={signOffRef} style={{ marginBottom: 'clamp(48px, 7vw, 76px)' }}>
          <MagneticText strength={0.16}>
            <p
              className="me-serif"
              style={{
                margin: '0 0 8px',
                fontSize: 'clamp(2.4rem, 5.2vw, 3.9rem)',
                fontWeight: 400,
                fontStyle: 'italic',
                color: 'var(--me-ink)',
                lineHeight: 1,
              }}
            >
              Liam &amp; Clara
            </p>
          </MagneticText>
          <p
            style={{
              margin: '12px 0 0',
              fontSize: 10,
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: 'var(--me-muted)',
            }}
          >
            The Vance &amp; Lindholm Families · Black Tie Optional
          </p>
        </div>

        {/* Hairline Editorial RSVP Block */}
        <div
          style={{
            maxWidth: 520,
            margin: '0 auto',
            textAlign: 'left',
          }}
        >
          <RsvpWidget
            coupleNames="Liam & Clara"
            accentColor="#161513"
            textColor="#161513"
            mutedColor="#6C655C"
            cardStyle={{
              backgroundColor: '#FAF8F3',
              borderRadius: '0px',
              border: '1px solid rgba(22, 21, 19, 0.22)',
              boxShadow: 'none',
            }}
            inputStyle={{
              backgroundColor: '#FFFFFF',
              color: '#161513',
              border: '1px solid rgba(22, 21, 19, 0.22)',
              borderRadius: '0px',
            }}
            buttonStyle={{
              background: '#161513',
              color: '#FBF9F5',
              borderRadius: '0px',
              fontWeight: 500,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
            }}
          />
        </div>
      </div>
    </section>
  );
}
