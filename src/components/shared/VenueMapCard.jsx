import React, { useState } from 'react';
import { CalendarPlus, Check, Copy, MapPin, Navigation } from 'lucide-react';

/**
 * Interactive Venue, Google Maps & Calendar Export (.ics) pass
 * shared across live invitation previews with template-specific styling.
 */
export default function VenueMapCard({
  venueName,
  address,
  dateDisplay,
  icsTitle,
  icsStartIso,
  icsEndIso,
  cardStyle = {},
  accentColor = '#B98E44',
  textColor = '#3A281C',
  mutedColor = '#6E5849',
  buttonStyle = {},
  secondaryBtnStyle = {},
}) {
  const [copied, setCopied] = useState(false);

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${venueName}, ${address}`
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${venueName}, ${address}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleDownloadIcs = () => {
    const fmt = (iso) => iso.replace(/[-:]/g, '').split('.')[0] + 'Z';
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//WEDORA//Wedding Invitation//EN',
      'BEGIN:VEVENT',
      `SUMMARY:${icsTitle}`,
      `DTSTART:${fmt(icsStartIso)}`,
      `DTEND:${fmt(icsEndIso)}`,
      `LOCATION:${venueName}, ${address}`,
      'DESCRIPTION:You are warmly invited to celebrate with us. Created with WEDORA.',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${icsTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      style={{
        padding: '28px 24px',
        borderRadius: '18px',
        textAlign: 'center',
        ...cardStyle,
      }}
    >
      <div
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          margin: '0 auto 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: `${accentColor}1F`,
          color: accentColor,
        }}
      >
        <MapPin size={20} />
      </div>

      <h4
        style={{
          fontSize: '1.35rem',
          fontWeight: 600,
          color: textColor,
          marginBottom: '6px',
        }}
      >
        {venueName}
      </h4>
      <p style={{ fontSize: '0.92rem', color: mutedColor, marginBottom: '6px' }}>
        {address}
      </p>
      <p
        style={{
          fontSize: '0.82rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: accentColor,
          fontWeight: 600,
          marginBottom: '22px',
        }}
      >
        {dateDisplay}
      </p>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            padding: '10px 18px',
            borderRadius: '999px',
            textDecoration: 'none',
            fontSize: '0.8rem',
            fontWeight: 600,
            letterSpacing: '0.06em',
            cursor: 'pointer',
            ...buttonStyle,
          }}
        >
          <Navigation size={14} />
          <span>Open Google Maps</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            padding: '10px 16px',
            borderRadius: '999px',
            fontSize: '0.8rem',
            fontWeight: 600,
            cursor: 'pointer',
            ...secondaryBtnStyle,
          }}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? 'Address Copied' : 'Copy Address'}</span>
        </button>

        <button
          type="button"
          onClick={handleDownloadIcs}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            padding: '10px 16px',
            borderRadius: '999px',
            fontSize: '0.8rem',
            fontWeight: 600,
            cursor: 'pointer',
            ...secondaryBtnStyle,
          }}
        >
          <CalendarPlus size={14} />
          <span>Save Date (.ics)</span>
        </button>
      </div>
    </div>
  );
}
