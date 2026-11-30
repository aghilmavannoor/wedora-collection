import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// September 1, 2027 falls on Wednesday (Mon-start column index = 2 -> 2 empty lead cells)
const SEPT_2027_LEAD_EMPTY = 2;
const SEPT_2027_DAYS = Array.from({ length: 30 }, (_, i) => i + 1);
const WEEK_HEADERS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

/**
 * Section 3: Wedding Date — Ancient Orchard Tree & Hanging Calendar Ornament
 * Detailed painted-style tree trunk & olive foliage canopy with a swinging linen-hung
 * wooden ornament, gently falling leaves, carved date signboard, and September 2027 picker.
 */
export default function NatureTreeCalendarSection({ scroller }) {
  const sectionRef = useRef(null);
  const ornamentRef = useRef(null);
  const canopyRef = useRef(null);
  const fallingLeavesRef = useRef([]);
  const signRef = useRef(null);

  const [selectedDay, setSelectedDay] = useState(18);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Gentle breeze swinging the hanging calendar ornament
      if (ornamentRef.current) {
        gsap.to(ornamentRef.current, {
          rotation: 3.2,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '264px 104px',
        });
      }

      // Soft breathing canopy movement
      if (canopyRef.current) {
        gsap.to(canopyRef.current, {
          scale: 1.015,
          rotation: 0.7,
          duration: 4.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '160px 140px',
        });
      }

      // Continuous gently falling botanical leaves from the boughs
      fallingLeavesRef.current.filter(Boolean).forEach((leafEl, idx) => {
        gsap.fromTo(
          leafEl,
          { y: 0, x: 0, opacity: 0, rotation: 0 },
          {
            keyframes: [
              { opacity: 0.85, duration: 0.6 },
              { y: 120, x: idx % 2 === 0 ? -18 : 22, rotation: idx % 2 === 0 ? 55 : -55, opacity: 0, duration: 3.4 },
            ],
            delay: idx * 0.9,
            repeat: -1,
            ease: 'sine.inOut',
          }
        );
      });

      // Scroll reveal for carved wooden signboard
      gsap.fromTo(
        signRef.current,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            scroller: scroller || undefined,
            start: 'top 72%',
            once: true,
            onEnter: () => window.dispatchEvent(new CustomEvent('nv:ripple')),
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [scroller]);

  const handleSaveCalendar = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//WEDORA//Nature Vibes//EN',
      'BEGIN:VEVENT',
      'DTSTART:20270918T100000Z',
      'DTEND:20270918T163000Z',
      'SUMMARY:Noah & Maya Botanical Wedding',
      'DESCRIPTION:Olive Grove Welcome, Hilltop Orchard Vows & Harvest Feast.',
      'LOCATION:Olive Orchard & Vineyard Estate, Foothills Trail, Nandi Hills, Karnataka',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'noah-maya-wedding-2027.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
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
      <div
        style={{
          maxWidth: 1080,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: 'clamp(32px, 5vw, 60px)',
          alignItems: 'center',
        }}
      >
        {/* Left: Orchard Tree With Hanging Wooden Calendar Ornament & Sign */}
        <div style={{ textAlign: 'center' }}>
          <svg
            viewBox="0 0 360 320"
            width="100%"
            style={{ maxWidth: 370, height: 'auto', margin: '0 auto', display: 'block' }}
            role="img"
            aria-label="Ancient olive tree with hanging wooden ornament showing September 18"
          >
            {/* Soft Sunlight Ground Meadow */}
            <ellipse cx="180" cy="296" rx="138" ry="14" fill="rgba(115, 136, 109, 0.22)" />

            {/* Textured Trunk & Outstretched Right Bough */}
            <path
              d="M 140 296 Q 146 218 142 150 Q 138 112 118 86 M 156 296 Q 158 214 166 156 Q 178 122 268 104"
              fill="none"
              stroke="#5E432C"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 149 296 L 151 154"
              fill="none"
              stroke="#48311E"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Botanical Olive Foliage Crown */}
            <g ref={canopyRef}>
              <ellipse cx="148" cy="96" rx="84" ry="54" fill="#6F8668" fillOpacity="0.88" />
              <ellipse cx="102" cy="112" rx="54" ry="38" fill="#82997A" fillOpacity="0.9" />
              <ellipse cx="196" cy="108" rx="58" ry="40" fill="#5D7356" fillOpacity="0.92" />
              <ellipse cx="152" cy="70" rx="52" ry="34" fill="#9BB093" fillOpacity="0.86" />
              <ellipse cx="242" cy="96" rx="34" ry="22" fill="#7D9476" fillOpacity="0.85" />
            </g>

            {/* Falling Leaves Beneath Canopy */}
            {[
              { x: 112, y: 142 },
              { x: 186, y: 152 },
              { x: 244, y: 144 },
              { x: 148, y: 162 },
            ].map((pos, idx) => (
              <ellipse
                key={`${pos.x}-${pos.y}`}
                ref={(el) => {
                  fallingLeavesRef.current[idx] = el;
                }}
                cx={pos.x}
                cy={pos.y}
                rx="6"
                ry="2.8"
                fill={idx % 2 === 0 ? '#7D9476' : '#B67457'}
              />
            ))}

            {/* Swinging Wooden Ornament Hanging From Bough */}
            <g ref={ornamentRef}>
              <line x1="264" y1="104" x2="264" y2="152" stroke="#7A5A3D" strokeWidth="1.6" />
              <rect
                x="230"
                y="152"
                width="68"
                height="74"
                rx="8"
                fill="#715035"
                stroke="#DFD4C0"
                strokeWidth="1.5"
              />
              <circle cx="264" cy="160" r="2.6" fill="#DFD4C0" />
              <text
                x="264"
                y="181"
                textAnchor="middle"
                fontSize="10"
                letterSpacing="2"
                fill="#EFE8DA"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                SEPT
              </text>
              <text
                x="264"
                y="211"
                textAnchor="middle"
                fontSize="26"
                fill="#FFFDF8"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontWeight="600"
              >
                18
              </text>
            </g>

            {/* Carved Wooden Ground Stake Signboard */}
            <g ref={signRef}>
              <rect x="82" y="254" width="6" height="42" fill="#4A3320" />
              <rect x="212" y="254" width="6" height="42" fill="#4A3320" />
              <rect
                x="62"
                y="228"
                width="176"
                height="44"
                rx="6"
                fill="#62462D"
                stroke="#BFA88B"
                strokeWidth="1.2"
              />
              <text
                x="150"
                y="248"
                textAnchor="middle"
                fontSize="9.5"
                letterSpacing="2.2"
                fill="#EFE8DA"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                18 · 09 · 2027
              </text>
              <text
                x="150"
                y="263"
                textAnchor="middle"
                fontSize="11.5"
                fontStyle="italic"
                fill="#FFFDF8"
                fontFamily="Cormorant Garamond, Georgia, serif"
              >
                Saturday • 03:30 PM
              </text>
            </g>
          </svg>
        </div>

        {/* Right: September 2027 Minimal Calendar Card & ICS Action */}
        <div
          className="nv-paper-sheet"
          style={{
            borderRadius: 12,
            padding: 'clamp(24px, 4vw, 38px)',
          }}
        >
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
            Save The Date
          </p>
          <h2
            className="nv-serif"
            style={{
              margin: '0 0 22px',
              fontSize: 'clamp(1.85rem, 3.6vw, 2.55rem)',
              fontWeight: 500,
              color: 'var(--nv-ink)',
            }}
          >
            September 2027
          </h2>

          {/* Interactive Calendar Matrix */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              gap: 6,
              textAlign: 'center',
              marginBottom: 22,
            }}
          >
            {WEEK_HEADERS.map((wd) => (
              <div
                key={wd}
                className="nv-sans"
                style={{ fontSize: 9, letterSpacing: '0.16em', color: 'var(--nv-muted)', paddingBottom: 6 }}
              >
                {wd}
              </div>
            ))}
            {Array.from({ length: SEPT_2027_LEAD_EMPTY }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {SEPT_2027_DAYS.map((day) => {
              const isWedding = day === 18;
              const isSelected = day === selectedDay;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className="nv-sans"
                  style={{
                    height: 36,
                    width: 36,
                    margin: '0 auto',
                    borderRadius: '50%',
                    border: isWedding
                      ? '1.5px solid #42543D'
                      : isSelected
                        ? '1px solid #B67457'
                        : '1px solid transparent',
                    background: isWedding
                      ? '#42543D'
                      : isSelected
                        ? 'rgba(182, 116, 87, 0.14)'
                        : 'transparent',
                    color: isWedding ? '#FAF7F0' : '#2C3829',
                    fontSize: 12,
                    fontWeight: isWedding ? 700 : 500,
                    cursor: 'pointer',
                  }}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <p
            className="nv-serif"
            style={{
              margin: '0 0 22px',
              fontSize: 16.5,
              fontStyle: 'italic',
              color: 'var(--nv-muted)',
              borderTop: '1px solid rgba(66, 84, 61, 0.16)',
              paddingTop: 14,
            }}
          >
            {selectedDay === 18
              ? 'Saturday, 18 September 2027 • 03:30 PM — Olive Grove Welcome & Orchard Vows.'
              : `September ${selectedDay}, 2027 — Select Saturday the 18th for the Vineyard Ceremony.`}
          </p>

          <button
            type="button"
            onClick={handleSaveCalendar}
            className="nv-sans"
            style={{
              background: '#42543D',
              color: '#FAF7F0',
              border: 'none',
              borderRadius: 999,
              padding: '13px 26px',
              fontSize: 10.5,
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            {downloaded ? 'Saved to Calendar (.ICS)' : 'Add 18 Sept to Calendar'}
          </button>
        </div>
      </div>
    </section>
  );
}
