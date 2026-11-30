import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagneticText from './MagneticText';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 2: Invitation Message & Order of Events
 * A thin 1px vertical editorial line draws itself downward through the layout
 * while printed-style invitation copy and milestones mask-reveal progressively beside it.
 */
export default function MinimalMessageSection({ scroller, schedule }) {
  const sectionRef = useRef(null);
  const spineRef = useRef(null);
  const leadMaskRef = useRef(null);
  const rowsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Draw the continuous 1px vertical rule down as the reader scrolls
      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: sectionRef.current,
            scroller: scroller || undefined,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.7,
          },
        }
      );

      // Mask reveal for editorial invitation prose
      if (leadMaskRef.current) {
        const blocks = leadMaskRef.current.querySelectorAll('.me-line-mask');
        gsap.fromTo(
          blocks,
          { clipPath: 'inset(0 0 100% 0)', y: 20, opacity: 0 },
          {
            clipPath: 'inset(0 0 0% 0)',
            y: 0,
            opacity: 1,
            stagger: 0.16,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: leadMaskRef.current,
              scroller: scroller || undefined,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      // Progressive reveal for each milestone alongside the drawn line
      rowsRef.current.filter(Boolean).forEach((row) => {
        const dot = row.querySelector('.me-axis-dot');
        const content = row.querySelector('.me-axis-content');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            scroller: scroller || undefined,
            start: 'top 84%',
            once: true,
          },
        });

        tl.fromTo(
          dot,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2)' },
          0
        ).fromTo(
          content,
          { clipPath: 'inset(0 18% 0 0)', x: 24, opacity: 0 },
          { clipPath: 'inset(0 0% 0 0)', x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          0.08
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [scroller]);

  return (
    <section
      ref={sectionRef}
      style={{
        background: 'var(--me-stone)',
        padding: 'clamp(72px, 10vw, 128px) clamp(20px, 5vw, 64px)',
        borderBottom: '1px solid rgba(22, 21, 19, 0.12)',
      }}
    >
      <div
        className="me-msg-grid"
        style={{
          maxWidth: 1120,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '24px 1fr',
          gap: '32px',
          position: 'relative',
        }}
      >
        {/* Left Vertical Drawing Hairline Axis */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          <div
            style={{
              width: 1,
              height: '100%',
              background: 'rgba(22, 21, 19, 0.12)',
              position: 'relative',
            }}
          >
            <div
              ref={spineRef}
              style={{
                position: 'absolute',
                inset: 0,
                background: 'var(--me-gold)',
                transformOrigin: 'top center',
              }}
            />
          </div>
        </div>

        {/* Right Editorial Printed Content Column */}
        <div>
          <div ref={leadMaskRef} style={{ maxWidth: 740, marginBottom: 'clamp(48px, 7vw, 80px)' }}>
            <p
              className="me-line-mask"
              style={{
                margin: '0 0 18px',
                fontSize: 10,
                letterSpacing: '0.36em',
                textTransform: 'uppercase',
                color: 'var(--me-gold)',
              }}
            >
              01 · The Invitation
            </p>

            <MagneticText strength={0.14}>
              <h2
                className="me-serif me-line-mask"
                style={{
                  margin: '0 0 28px',
                  fontSize: 'clamp(2.2rem, 5.2vw, 4.1rem)',
                  fontWeight: 400,
                  lineHeight: 1.08,
                  color: 'var(--me-ink)',
                }}
              >
                An evening of quiet architecture, candlelight &amp; shared vows.
              </h2>
            </MagneticText>

            <p
              className="me-line-mask"
              style={{
                margin: '0 0 18px',
                fontSize: 'clamp(1rem, 1.5vw, 1.16rem)',
                lineHeight: 1.9,
                color: 'var(--me-ink)',
              }}
            >
              Mr. Arthur &amp; Mrs. Margaret Vance, together with Mr. Thomas &amp; Mrs. Linnea
              Lindholm, joyfully invite you to celebrate the union of their children, Liam &amp;
              Clara.
            </p>

            <p
              className="me-line-mask"
              style={{
                margin: 0,
                fontSize: 14,
                lineHeight: 1.9,
                color: 'var(--me-muted)',
              }}
            >
              Surrounded by travertine colonnades, warm linen, and late-afternoon sun, we gather in
              Bengaluru to mark the beginning of a lifetime together.
            </p>
          </div>

          {/* Progressive Schedule Along the Line */}
          <div>
            <p
              style={{
                margin: '0 0 24px',
                fontSize: 10,
                letterSpacing: '0.34em',
                textTransform: 'uppercase',
                color: 'var(--me-muted)',
              }}
            >
              02 · Order of the Day
            </p>

            <div>
              {schedule.map((item, idx) => (
                <div
                  key={item.num}
                  ref={(el) => {
                    rowsRef.current[idx] = el;
                  }}
                  style={{
                    position: 'relative',
                    padding: '24px 0',
                    borderTop: '1px solid rgba(22, 21, 19, 0.14)',
                    borderBottom:
                      idx === schedule.length - 1 ? '1px solid rgba(22, 21, 19, 0.14)' : 'none',
                  }}
                >
                  {/* Node aligned onto the vertical rule on the left */}
                  <span
                    className="me-axis-dot"
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: -48,
                      top: '50%',
                      marginTop: -4,
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: 'var(--me-ivory)',
                      border: '1.5px solid var(--me-gold)',
                    }}
                  />

                  <div
                    className="me-axis-content"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '48px minmax(68px, 96px) 1fr',
                      alignItems: 'baseline',
                      gap: '10px 18px',
                    }}
                  >
                    <span
                      className="me-serif"
                      style={{ fontSize: 22, color: 'var(--me-gold)', fontStyle: 'italic' }}
                    >
                      {item.num}
                    </span>
                    <span
                      style={{
                        fontSize: 12,
                        letterSpacing: '0.2em',
                        color: 'var(--me-ink)',
                        fontWeight: 500,
                      }}
                    >
                      {item.time}
                    </span>
                    <div>
                      <h3
                        className="me-serif"
                        style={{
                          margin: '0 0 4px',
                          fontSize: 'clamp(1.3rem, 2.4vw, 1.75rem)',
                          fontWeight: 400,
                          color: 'var(--me-ink)',
                        }}
                      >
                        {item.title}
                      </h3>
                      <p
                        style={{
                          margin: 0,
                          fontSize: 11,
                          letterSpacing: '0.2em',
                          textTransform: 'uppercase',
                          color: 'var(--me-muted)',
                        }}
                      >
                        {item.place}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
