import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import MagneticText from './MagneticText';

gsap.registerPlugin(ScrollTrigger);

// March 2027 begins on Monday (1st = Mon, 0-based Mon-start offset = 0, 31 days)
const MARCH_2027_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const WEEK_HEADERS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

const DAY_NOTES = {
  20: 'Family welcome dinner & architectural walk at dusk.',
  21: 'Rehearsal at North Travertine Deck · Private family evening.',
  22: 'The Wedding Day · 16:00 Courtyard Welcome · 17:00 Pavilion Vows.',
  23: 'Farewell espresso & brunch at Lavelle Road Garden.',
};

/**
 * Section 3: Wedding Date
 * Giant editorial numbers (22 · 03 · 2027) start separated and assemble cleanly
 * into alignment on scroll, paired with a minimal March 2027 calendar interaction
 * and direct .ics calendar export.
 */
export default function MinimalDateSection({ scroller }) {
  const sectionRef = useRef(null);
  const dayNumRef = useRef(null);
  const monthNumRef = useRef(null);
  const yearNumRef = useRef(null);
  const sepOneRef = useRef(null);
  const sepTwoRef = useRef(null);
  const ruleRef = useRef(null);

  const [selectedDay, setSelectedDay] = useState(22);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          scroller: scroller || undefined,
          start: 'top 76%',
          once: true,
        },
      });

      tl.fromTo(
        dayNumRef.current,
        { x: -120, y: -42, opacity: 0.08, letterSpacing: '0.18em' },
        { x: 0, y: 0, opacity: 1, letterSpacing: '-0.04em', duration: 1.15, ease: 'power3.out' },
        0
      )
        .fromTo(
          monthNumRef.current,
          { y: 68, opacity: 0.08 },
          { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out' },
          0.08
        )
        .fromTo(
          yearNumRef.current,
          { x: 120, y: -36, opacity: 0.08, letterSpacing: '0.18em' },
          { x: 0, y: 0, opacity: 1, letterSpacing: '-0.03em', duration: 1.15, ease: 'power3.out' },
          0.14
        )
        .fromTo(
          [sepOneRef.current, sepTwoRef.current],
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, stagger: 0.12, duration: 0.5, ease: 'power2.out' },
          0.65
        )
        .fromTo(
          ruleRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.95, ease: 'power3.inOut', transformOrigin: 'left center' },
          0.45
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [scroller]);

  const handleDownloadIcs = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//WEDORA//Minimal Elegance//EN',
      'BEGIN:VEVENT',
      'DTSTART:20270322T103000Z',
      'DTEND:20270322T173000Z',
      'SUMMARY:Liam & Clara — Wedding Celebration',
      'DESCRIPTION:Champagne Courtyard Welcome at 4:00 PM followed by Pavilion Vows & Dinner.',
      'LOCATION:The Travertine Gallery & Pavilion, Lavelle Road Courtyard, Bengaluru',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'liam-clara-wedding-2027.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3200);
  };

  return (
    <section
      ref={sectionRef}
      style={{
        background: 'var(--me-ivory)',
        padding: 'clamp(76px, 11vw, 136px) clamp(20px, 5vw, 64px)',
        borderBottom: '1px solid rgba(22, 21, 19, 0.12)',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <p
          style={{
            margin: '0 0 28px',
            fontSize: 10,
            letterSpacing: '0.36em',
            textTransform: 'uppercase',
            color: 'var(--me-gold)',
          }}
        >
          03 · Save The Date — Monday, March
        </p>

        {/* Giant Typographic Assembling Date */}
        <MagneticText strength={0.1} style={{ display: 'block' }}>
          <div
            className="me-serif"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'baseline',
              gap: 'clamp(10px, 3vw, 34px)',
              fontSize: 'clamp(2.75rem, 11vw, 10.6rem)',
              lineHeight: 0.9,
              fontWeight: 400,
              color: 'var(--me-ink)',
              marginBottom: 26,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            <span ref={dayNumRef} style={{ display: 'inline-block' }}>
              22
            </span>
            <span
              ref={sepOneRef}
              style={{
                display: 'inline-block',
                color: 'var(--me-gold)',
                fontSize: '0.42em',
                transform: 'translateY(-0.35em)',
              }}
            >
              ·
            </span>
            <span ref={monthNumRef} style={{ display: 'inline-block', fontStyle: 'italic' }}>
              03
            </span>
            <span
              ref={sepTwoRef}
              style={{
                display: 'inline-block',
                color: 'var(--me-gold)',
                fontSize: '0.42em',
                transform: 'translateY(-0.35em)',
              }}
            >
              ·
            </span>
            <span ref={yearNumRef} style={{ display: 'inline-block' }}>
              2027
            </span>
          </div>
        </MagneticText>

        {/* Drawing Horizontal Rule */}
        <div
          ref={ruleRef}
          style={{
            height: 1,
            width: '100%',
            background: 'rgba(22, 21, 19, 0.2)',
            marginBottom: 'clamp(40px, 6vw, 64px)',
          }}
        />

        {/* Minimal Calendar Interaction Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: 'clamp(32px, 6vw, 72px)',
            alignItems: 'start',
          }}
        >
          {/* Left: Clean Editorial Month Matrix */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                marginBottom: 18,
                paddingBottom: 10,
                borderBottom: '1px solid rgba(22, 21, 19, 0.14)',
              }}
            >
              <span
                className="me-serif"
                style={{ fontSize: 22, color: 'var(--me-ink)', fontStyle: 'italic' }}
              >
                March 2027
              </span>
              <span
                style={{
                  fontSize: 10,
                  letterSpacing: '0.26em',
                  textTransform: 'uppercase',
                  color: 'var(--me-muted)',
                }}
              >
                Tap Date
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                gap: 6,
                textAlign: 'center',
              }}
            >
              {WEEK_HEADERS.map((wd) => (
                <div
                  key={wd}
                  style={{
                    fontSize: 9,
                    letterSpacing: '0.18em',
                    color: 'var(--me-muted)',
                    paddingBottom: 8,
                  }}
                >
                  {wd}
                </div>
              ))}

              {MARCH_2027_DAYS.map((day) => {
                const isWedding = day === 22;
                const isSelected = day === selectedDay;
                const hasNote = Boolean(DAY_NOTES[day]);
                return (
                  <button
                    key={day}
                    type="button"
                    data-me-interactive="true"
                    onClick={() => setSelectedDay(day)}
                    style={{
                      position: 'relative',
                      height: 36,
                      width: 36,
                      margin: '0 auto',
                      borderRadius: '50%',
                      border: isWedding
                        ? '1px solid var(--me-gold)'
                        : isSelected
                          ? '1px solid var(--me-ink)'
                          : '1px solid transparent',
                      background: isWedding
                        ? 'var(--me-ink)'
                        : isSelected
                          ? 'var(--me-stone)'
                          : 'transparent',
                      color: isWedding ? 'var(--me-ivory)' : 'var(--me-ink)',
                      fontSize: 12,
                      fontVariantNumeric: 'tabular-nums',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {day}
                    {hasNote && !isWedding && (
                      <span
                        style={{
                          position: 'absolute',
                          bottom: 3,
                          width: 3,
                          height: 3,
                          borderRadius: '50%',
                          background: 'var(--me-gold)',
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Selected Day Details + ICS Save */}
          <div
            style={{
              borderLeft: '1px solid rgba(158, 131, 84, 0.5)',
              paddingLeft: 'clamp(18px, 3vw, 32px)',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedDay}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <p
                  style={{
                    margin: '0 0 10px',
                    fontSize: 10,
                    letterSpacing: '0.3em',
                    textTransform: 'uppercase',
                    color: 'var(--me-gold)',
                  }}
                >
                  March {String(selectedDay).padStart(2, '0')}, 2027
                </p>
                <h3
                  className="me-serif"
                  style={{
                    margin: '0 0 14px',
                    fontSize: 'clamp(1.6rem, 3vw, 2.3rem)',
                    fontWeight: 400,
                    color: 'var(--me-ink)',
                  }}
                >
                  {selectedDay === 22
                    ? 'Liam & Clara Say I Do'
                    : DAY_NOTES[selectedDay]
                      ? 'Weekend Notes'
                      : 'Quiet Spring Days in Bengaluru'}
                </h3>
                <p
                  style={{
                    margin: '0 0 28px',
                    fontSize: 14,
                    lineHeight: 1.85,
                    color: 'var(--me-muted)',
                  }}
                >
                  {DAY_NOTES[selectedDay] ||
                    'No formal events scheduled on this date. Select Monday 22 March for the ceremony and reception schedule.'}
                </p>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              data-me-interactive="true"
              onClick={handleDownloadIcs}
              style={{
                background: 'var(--me-ink)',
                color: 'var(--me-ivory)',
                border: '1px solid var(--me-ink)',
                padding: '13px 26px',
                fontSize: 10,
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              {downloaded ? 'Saved to Calendar (.ICS)' : 'Add 22 March to Calendar (.ICS)'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
