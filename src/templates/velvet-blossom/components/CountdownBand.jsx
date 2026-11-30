import React, { useEffect, useState } from 'react';
import { Calendar, Download } from 'lucide-react';
import { CornerSprig } from './BotanicalOrnament';

function computeTimeLeft(targetIso) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownBand({ config }) {
  const { wedding, couple, venue } = config;
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(wedding.ceremonyStartIso));

  useEffect(() => {
    setTimeLeft(computeTimeLeft(wedding.ceremonyStartIso));
    const id = setInterval(() => {
      setTimeLeft(computeTimeLeft(wedding.ceremonyStartIso));
    }, 1000);
    return () => clearInterval(id);
  }, [wedding.ceremonyStartIso]);

  const toUtcStamp = (iso) =>
    new Date(iso).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `${couple.groomFirst} & ${couple.brideFirst} Wedding Celebration`
  )}&dates=${toUtcStamp(wedding.ceremonyStartIso)}/${toUtcStamp(
    wedding.ceremonyEndIso
  )}&location=${encodeURIComponent(`${venue.name}, ${venue.address}`)}&details=${encodeURIComponent(
    `With the blessings of our families, we joyfully invite you to celebrate the wedding of ${couple.groomFull} & ${couple.brideFull}.`
  )}`;

  const handleDownloadIcs = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//WEDORA//Velvet Blossom Invitation//EN',
      'BEGIN:VEVENT',
      `SUMMARY:${couple.groomFirst} & ${couple.brideFirst} Wedding Celebration`,
      `DTSTART:${toUtcStamp(wedding.ceremonyStartIso)}`,
      `DTEND:${toUtcStamp(wedding.ceremonyEndIso)}`,
      `LOCATION:${venue.name}, ${venue.address}`,
      `DESCRIPTION:Together with our families, we warmly invite you to celebrate with ${couple.groomFull} & ${couple.brideFull}.`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${couple.groomFirst.toLowerCase()}-${couple.brideFirst.toLowerCase()}-wedding.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  const isDayArrived =
    timeLeft.days === 0 &&
    timeLeft.hours === 0 &&
    timeLeft.minutes === 0 &&
    timeLeft.seconds === 0;

  return (
    <section
      className="vb-velvet-linen"
      aria-label="Countdown to the wedding"
      style={{
        position: 'relative',
        padding: 'clamp(64px, 8vw, 102px) 22px',
        color: '#FCF8F5',
        overflow: 'hidden',
      }}
    >
      {/* Inset Hairline Frames */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '16px',
          border: '1px solid rgba(228, 187, 168, 0.25)',
          pointerEvents: 'none',
        }}
      />
      <CornerSprig position="top-left" opacity={0.28} />
      <CornerSprig position="top-right" opacity={0.28} />
      <CornerSprig position="bottom-left" opacity={0.28} />
      <CornerSprig position="bottom-right" opacity={0.28} />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: '860px', margin: '0 auto', textAlign: 'center' }}>
        <p
          className="vb-sans"
          style={{
            fontSize: '0.68rem',
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: 'rgba(252, 248, 245, 0.72)',
            marginBottom: '12px',
          }}
        >
          {wedding.dateDisplay}
        </p>

        <h2
          className="vb-display"
          style={{
            fontSize: 'clamp(2.1rem, 5.5vw, 3.8rem)',
            fontWeight: 400,
            lineHeight: 1.08,
            color: '#FCF8F5',
            marginBottom: '36px',
          }}
        >
          Counting Down to Forever
        </h2>

        {isDayArrived ? (
          <p className="vb-serif" style={{ fontSize: '1.6rem', fontStyle: 'italic', color: '#E4BBA8', marginBottom: '32px' }}>
            Today is our day. Alhamdulillah.
          </p>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(66px, 1fr))',
              gap: 'clamp(10px, 2vw, 18px)',
              maxWidth: '580px',
              margin: '0 auto 36px',
            }}
          >
            {units.map((u) => (
              <div
                key={u.label}
                style={{
                  padding: 'clamp(16px, 3vw, 24px) 8px',
                  borderRadius: '18px',
                  background: 'rgba(252, 248, 245, 0.06)',
                  border: '1px solid rgba(228, 187, 168, 0.34)',
                  backdropFilter: 'blur(8px)',
                  boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.04)',
                }}
              >
                <div
                  className="vb-display"
                  style={{
                    fontSize: 'clamp(1.75rem, 5vw, 2.9rem)',
                    fontWeight: 400,
                    lineHeight: 1,
                    color: '#E4BBA8',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {u.value}
                </div>
                <div
                  className="vb-sans"
                  style={{
                    marginTop: '8px',
                    fontSize: '0.62rem',
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                    color: 'rgba(252, 248, 245, 0.72)',
                  }}
                >
                  {u.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Calendar Action Pills */}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <a
            href={googleCalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="vb-sans"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '11px 22px',
              borderRadius: '999px',
              background: '#E4BBA8',
              color: '#241020',
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              textDecoration: 'none',
            }}
          >
            <Calendar size={14} />
            <span>Add to Google Calendar</span>
          </a>

          <button
            type="button"
            onClick={handleDownloadIcs}
            className="vb-sans"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '11px 22px',
              borderRadius: '999px',
              border: '1px solid rgba(228, 187, 168, 0.5)',
              background: 'rgba(252, 248, 245, 0.06)',
              color: '#FCF8F5',
              fontSize: '0.7rem',
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            <Download size={14} />
            <span>Save Date (.ics)</span>
          </button>
        </div>
      </div>
    </section>
  );
}
