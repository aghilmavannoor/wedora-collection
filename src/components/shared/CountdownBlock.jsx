import React, { useEffect, useState } from 'react';

function getTimeLeft(targetDate) {
  const diff = Math.max(0, new Date(targetDate).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/**
 * Real-time ticking wedding countdown widget styled via template tokens.
 */
export default function CountdownBlock({
  targetDate,
  boxStyle = {},
  numberStyle = {},
  labelStyle = {},
  containerStyle = {},
}) {
  const [time, setTime] = useState(() => getTimeLeft(targetDate));

  useEffect(() => {
    setTime(getTimeLeft(targetDate));
    const id = setInterval(() => setTime(getTimeLeft(targetDate)), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const units = [
    { key: 'days', label: 'Days', value: String(time.days).padStart(2, '0') },
    { key: 'hours', label: 'Hours', value: String(time.hours).padStart(2, '0') },
    { key: 'minutes', label: 'Minutes', value: String(time.minutes).padStart(2, '0') },
    { key: 'seconds', label: 'Seconds', value: String(time.seconds).padStart(2, '0') },
  ];

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, minmax(64px, 1fr))',
        gap: '12px',
        maxWidth: '520px',
        margin: '0 auto',
        ...containerStyle,
      }}
    >
      {units.map((u) => (
        <div
          key={u.key}
          style={{
            padding: '16px 8px',
            borderRadius: '14px',
            textAlign: 'center',
            transition: 'transform 0.3s ease',
            ...boxStyle,
          }}
        >
          <div
            style={{
              fontSize: 'clamp(1.5rem, 4vw, 2.2rem)',
              fontWeight: 600,
              lineHeight: 1.1,
              fontVariantNumeric: 'tabular-nums',
              ...numberStyle,
            }}
          >
            {u.value}
          </div>
          <div
            style={{
              marginTop: '6px',
              fontSize: '0.68rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              ...labelStyle,
            }}
          >
            {u.label}
          </div>
        </div>
      ))}
    </div>
  );
}
