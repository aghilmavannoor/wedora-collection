import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const LETTER_LINES = [
  'Surrounded by hillside grapevines, olive terraces, and warm afternoon sun,',
  'our families warmly invite you to gather with us at Nandi Hills.',
  'Walk through the rosemary grove to share vows under ancient fig trees,',
  'followed by an organic farm-to-table feast glowing with beeswax candlelight.',
];

/**
 * Section 2: Invitation Message & Orchard Guide
 * A textured cotton-parchment letter resting on a warm wooden surface while
 * botanical leaves gently rustle around its deckled corners as lines reveal.
 */
export default function NatureParchmentLetter({ scroller, vineyardSteps, ecoGuide }) {
  const sectionRef = useRef(null);
  const paperRef = useRef(null);
  const sprigLRef = useRef(null);
  const sprigRRef = useRef(null);
  const linesRef = useRef([]);
  const [activeGuide, setActiveGuide] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Gentle living breeze swaying framing foliage
      if (sprigLRef.current) {
        gsap.to(sprigLRef.current, {
          rotate: 4.5,
          y: -4,
          duration: 3.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (sprigRRef.current) {
        gsap.to(sprigRRef.current, {
          rotate: -4.5,
          y: 4,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          scroller: scroller || undefined,
          start: 'top 74%',
          once: true,
          onEnter: () => window.dispatchEvent(new CustomEvent('nv:ripple')),
        },
      });

      tl.fromTo(
        paperRef.current,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
        0
      ).fromTo(
        linesRef.current.filter(Boolean),
        { clipPath: 'inset(0 100% 0 0)', opacity: 0.15 },
        {
          clipPath: 'inset(0 0% 0 0)',
          opacity: 1,
          stagger: 0.24,
          duration: 0.85,
          ease: 'power2.out',
        },
        0.25
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [scroller]);

  return (
    <section
      ref={sectionRef}
      className="nv-timber-surface"
      style={{
        position: 'relative',
        zIndex: 2,
        padding: 'clamp(72px, 10vw, 128px) clamp(18px, 4vw, 48px)',
        borderBottom: '1px solid rgba(66, 84, 61, 0.2)',
      }}
    >
      <div style={{ maxWidth: 960, margin: '0 auto', position: 'relative' }}>
        {/* Left & Right Gently Moving Botanical Foliage Bordering the Paper */}
        <svg
          ref={sprigLRef}
          viewBox="0 0 120 180"
          aria-hidden="true"
          className="nv-corner-sprig"
          style={{
            position: 'absolute',
            top: -18,
            left: -24,
            width: 'clamp(72px, 12vw, 110px)',
            height: 'auto',
            pointerEvents: 'none',
            zIndex: 4,
            filter: 'drop-shadow(0 8px 14px rgba(32, 22, 12, 0.28))',
          }}
        >
          <path d="M18 164 Q42 88 86 24" fill="none" stroke="#42543D" strokeWidth="2.2" />
          <ellipse cx="42" cy="112" rx="14" ry="6" transform="rotate(-48 42 112)" fill="#7A9173" />
          <ellipse cx="64" cy="94" rx="13" ry="5.5" transform="rotate(14 64 94)" fill="#96AC8E" />
          <ellipse cx="58" cy="64" rx="12" ry="5" transform="rotate(-35 58 64)" fill="#667E5F" />
          <ellipse cx="80" cy="48" rx="11" ry="4.5" transform="rotate(24 80 48)" fill="#8CA282" />
        </svg>

        <svg
          ref={sprigRRef}
          viewBox="0 0 120 180"
          aria-hidden="true"
          className="nv-corner-sprig"
          style={{
            position: 'absolute',
            bottom: -18,
            right: -24,
            width: 'clamp(72px, 12vw, 110px)',
            height: 'auto',
            pointerEvents: 'none',
            zIndex: 4,
            filter: 'drop-shadow(0 8px 14px rgba(32, 22, 12, 0.28))',
          }}
        >
          <path d="M102 16 Q78 92 34 156" fill="none" stroke="#42543D" strokeWidth="2.2" />
          <ellipse cx="78" cy="68" rx="14" ry="6" transform="rotate(-48 78 68)" fill="#7A9173" />
          <ellipse cx="56" cy="86" rx="13" ry="5.5" transform="rotate(14 56 86)" fill="#96AC8E" />
          <ellipse cx="62" cy="116" rx="12" ry="5" transform="rotate(-35 62 116)" fill="#667E5F" />
          <ellipse cx="40" cy="132" rx="11" ry="4.5" transform="rotate(24 40 132)" fill="#8CA282" />
        </svg>

        {/* Deckled Natural Parchment Sheet Resting on Timber */}
        <div
          ref={paperRef}
          className="nv-paper-sheet"
          style={{
            position: 'relative',
            zIndex: 3,
            borderRadius: 4,
            padding: 'clamp(36px, 6vw, 66px) clamp(24px, 5vw, 58px)',
            boxShadow: '0 28px 65px rgba(24, 15, 7, 0.45)',
          }}
        >
          <p
            className="nv-sans"
            style={{
              margin: '0 0 12px',
              fontSize: 10,
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: 'var(--nv-terracotta)',
            }}
          >
            From the Orchard Estate
          </p>
          <h2
            className="nv-serif"
            style={{
              margin: '0 0 26px',
              fontSize: 'clamp(1.9rem, 4vw, 2.75rem)',
              fontWeight: 500,
              color: 'var(--nv-ink)',
            }}
          >
            An Earth-Grown Celebration
          </h2>

          {/* Line-by-Line Natural Invitation Letter Reveal */}
          <div style={{ marginBottom: 40 }}>
            {LETTER_LINES.map((line, idx) => (
              <p
                key={line}
                ref={(el) => {
                  linesRef.current[idx] = el;
                }}
                className="nv-serif"
                style={{
                  margin: '0 0 10px',
                  fontSize: 'clamp(1.08rem, 2vw, 1.32rem)',
                  fontStyle: 'italic',
                  lineHeight: 1.65,
                  color: '#394635',
                }}
              >
                {line}
              </p>
            ))}
          </div>

          {/* Original Vineyard Timeline & Interactive Eco Guide */}
          <div
            style={{
              borderTop: '1px solid rgba(66, 84, 61, 0.2)',
              paddingTop: 28,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: '24px 36px',
            }}
          >
            {/* Vineyard Gatherings */}
            <div>
              <p
                className="nv-sans"
                style={{
                  margin: '0 0 14px',
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: 'var(--nv-olive)',
                }}
              >
                Orchard Gatherings
              </p>
              <div style={{ display: 'grid', gap: 14 }}>
                {vineyardSteps.map((st) => (
                  <div
                    key={st.tag}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      gap: 12,
                      paddingBottom: 10,
                      borderBottom: '1px solid rgba(66, 84, 61, 0.14)',
                    }}
                  >
                    <div>
                      <h3
                        className="nv-serif"
                        style={{ margin: '0 0 2px', fontSize: 19, color: 'var(--nv-ink)' }}
                      >
                        {st.title}
                      </h3>
                      <p className="nv-serif" style={{ margin: 0, fontSize: 14.5, color: 'var(--nv-muted)' }}>
                        {st.detail}
                      </p>
                    </div>
                    <span
                      className="nv-sans"
                      style={{
                        fontSize: 10.5,
                        fontWeight: 700,
                        color: 'var(--nv-terracotta)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {st.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Eco Guest Notes */}
            <div>
              <p
                className="nv-sans"
                style={{
                  margin: '0 0 14px',
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: 'var(--nv-terracotta)',
                }}
              >
                Estate Guest Notes
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
                {ecoGuide.map((item, idx) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveGuide(idx)}
                    className="nv-sans"
                    style={{
                      padding: '7px 13px',
                      borderRadius: 999,
                      border: '1px solid rgba(66, 84, 61, 0.28)',
                      background: activeGuide === idx ? '#42543D' : '#FFFDF8',
                      color: activeGuide === idx ? '#FAF7F0' : '#2C3829',
                      fontSize: 10.5,
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {item.title}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGuide}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22 }}
                >
                  <h3
                    className="nv-serif"
                    style={{ margin: '0 0 6px', fontSize: 21, color: 'var(--nv-ink)' }}
                  >
                    {ecoGuide[activeGuide]?.title}
                  </h3>
                  <p
                    className="nv-serif"
                    style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: 'var(--nv-muted)' }}
                  >
                    {ecoGuide[activeGuide]?.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
