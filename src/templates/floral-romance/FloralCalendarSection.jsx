import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CalendarPlus } from 'lucide-react';
import { playSoftChime } from '../../utils/audio';

gsap.registerPlugin(ScrollTrigger);

const DAYS_HEADER = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
// Feb 2027 begins on Monday (1st = Mon -> 1 leading blank cell)
const FEB_2027_CELLS = [null, ...Array.from({ length: 28 }, (_, i) => i + 1)];

const GARDEN_BLOOMS = [
  { left: '6%', top: '12%', color: '#F1B3BA', stemH: 52 },
  { left: '88%', top: '14%', color: '#F6D39A', stemH: 48 },
  { left: '4%', top: '52%', color: '#E497A1', stemH: 58 },
  { left: '91%', top: '54%', color: '#F3BFC4', stemH: 54 },
  { left: '12%', top: '86%', color: '#95AA8F', stemH: 44 },
  { left: '84%', top: '84%', color: '#E9A3AA', stemH: 46 },
];

/**
 * Section 3 — Wedding Date:
 * Miniature flower garden grows around a February 2027 calendar,
 * blooming flowers one by one until Thursday, 18 February 2027 is highlighted.
 */
export default function FloralCalendarSection({ scroller }) {
  const secRef = useRef(null);
  const bloomRefs = useRef([]);
  const weddingDayRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: secRef.current,
          scroller: scroller || undefined,
          start: 'top 76%',
          once: true,
        },
      });

      tl.fromTo(
        bloomRefs.current.filter(Boolean),
        { scale: 0, opacity: 0, y: 18 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.14,
          ease: 'back.out(1.8)',
        }
      ).fromTo(
        weddingDayRef.current,
        { scale: 0.75, boxShadow: '0 0 0 rgba(200,123,132,0)' },
        {
          scale: 1.08,
          boxShadow: '0 0 22px rgba(200, 123, 132, 0.55)',
          duration: 0.65,
          ease: 'elastic.out(1, 0.6)',
        },
        '-=0.1'
      );
    }, secRef);

    return () => ctx.revert();
  }, [scroller]);

  const handleSaveCalendar = () => {
    playSoftChime(587, 0.35);
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//WEDORA//Floral Romance Invitation//EN',
      'BEGIN:VEVENT',
      'SUMMARY:Wedding of Aarav & Meera',
      'DTSTART:20270218T054500Z',
      'DTEND:20270218T113000Z',
      'LOCATION:The Rosewood Glass Conservatory, Fateh Sagar Lakefront, Udaipur, Rajasthan',
      'DESCRIPTION:Ceremony at 11:15 AM. Floral Romance by WEDORA.',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'aarav-meera-wedding.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      ref={secRef}
      style={{
        position: 'relative',
        maxWidth: '760px',
        margin: '0 auto',
        padding: '38px 20px 44px',
        textAlign: 'center',
      }}
    >
      <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.24em', color: '#6E846C' }}>
        03 • SAVE THE BLOOMING DATE
      </span>
      <h2 style={{ fontFamily: 'var(--font-editorial)', fontSize: 'clamp(1.75rem, 4vw, 2.3rem)', color: '#5A2932', margin: '8px 0 24px' }}>
        February 2027
      </h2>

      {/* Calendar Framed by Growing Miniature Flower Garden */}
      <div
        style={{
          position: 'relative',
          maxWidth: '470px',
          margin: '0 auto',
          padding: '28px 24px',
          borderRadius: '26px',
          background: '#FFFFFF',
          border: '1.5px solid rgba(200, 157, 84, 0.55)',
          boxShadow: '0 22px 48px -16px rgba(141, 67, 77, 0.18)',
        }}
      >
        {/* Blooming Garden Sprigs Growing Around Calendar */}
        {GARDEN_BLOOMS.map((b, idx) => (
          <div
            key={idx}
            ref={(el) => {
              bloomRefs.current[idx] = el;
            }}
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: b.left,
              top: b.top,
              transform: 'translate(-50%, -50%)',
              pointerEvents: 'none',
            }}
          >
            <svg width="38" height={b.stemH} viewBox="0 0 40 60" fill="none">
              <path d="M20,58 Q16,38 20,18" stroke="#6E846C" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M20,42 C10,38 10,30 18,32" fill="#8EA48B" />
              <circle cx="20" cy="14" r="9" fill={b.color} stroke="#FFFFFF" strokeWidth="1.2" />
              <circle cx="20" cy="14" r="4" fill="#FFF7F5" />
            </svg>
          </div>
        ))}

        {/* Day Headers */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px', marginBottom: '10px', fontFamily: 'var(--font-sans)', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', color: '#8D434D', textTransform: 'uppercase' }}>
          {DAYS_HEADER.map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        {/* Date Cells */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px', alignItems: 'center' }}>
          {FEB_2027_CELLS.map((day, idx) => {
            const isWeddingDay = day === 18;
            const isPreEvent = day === 17;
            return (
              <div
                key={idx}
                ref={isWeddingDay ? weddingDayRef : null}
                style={{
                  height: '38px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: isWeddingDay ? 'var(--font-editorial)' : 'var(--font-sans)',
                  fontSize: isWeddingDay ? '1.05rem' : '0.84rem',
                  fontWeight: isWeddingDay ? 700 : 500,
                  background: isWeddingDay
                    ? 'linear-gradient(135deg, #D98B95, #A35560)'
                    : isPreEvent
                      ? '#FCE9EB'
                      : 'transparent',
                  color: isWeddingDay ? '#FFFFFF' : isPreEvent ? '#8D434D' : '#5E4247',
                  border: isWeddingDay ? '2px solid #EBC48A' : 'none',
                  position: 'relative',
                }}
                title={isWeddingDay ? 'Wedding Day — Thursday, 18 Feb 2027' : isPreEvent ? 'Haldi & Sangeet' : undefined}
              >
                {day || ''}
                {isWeddingDay && (
                  <span style={{ position: 'absolute', top: '-7px', right: '-4px', fontSize: '0.72rem' }} aria-hidden="true">
                    🌸
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <p style={{ marginTop: '18px', fontSize: '1.1rem', fontStyle: 'italic', color: '#5A2932', fontWeight: 600 }}>
          Thursday, 18 February 2027 • 11:15 AM
        </p>

        <button
          type="button"
          onClick={handleSaveCalendar}
          style={{
            marginTop: '14px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 20px',
            borderRadius: '999px',
            border: '1px solid #C89D54',
            background: '#FFF8F6',
            color: '#5A2932',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.76rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          <CalendarPlus size={14} color="#B76E75" />
          <span>Add Wedding Date to Calendar (.ics)</span>
        </button>
      </div>
    </section>
  );
}
