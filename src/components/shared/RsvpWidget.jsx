import React, { useState } from 'react';
import { CheckCircle2, Heart } from 'lucide-react';
import { playCelebrationChord } from '../../utils/audio';

/**
 * Interactive RSVP form widget with confirmation state across all templates.
 */
export default function RsvpWidget({
  coupleNames,
  cardStyle = {},
  inputStyle = {},
  buttonStyle = {},
  accentColor = '#B98E44',
  textColor = '#3A281C',
  mutedColor = '#6E5849',
}) {
  const [name, setName] = useState('');
  const [guests, setGuests] = useState('2');
  const [attending, setAttending] = useState('yes');
  const [wish, setWish] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    playCelebrationChord();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        style={{
          padding: '32px 24px',
          borderRadius: '18px',
          textAlign: 'center',
          ...cardStyle,
        }}
      >
        <CheckCircle2
          size={36}
          color={accentColor}
          style={{ margin: '0 auto 12px' }}
        />
        <h4
          style={{
            fontSize: '1.35rem',
            fontWeight: 600,
            color: textColor,
            marginBottom: '8px',
          }}
        >
          Thank You, {name}!
        </h4>
        <p style={{ fontSize: '0.94rem', color: mutedColor, marginBottom: '18px' }}>
          {attending === 'yes'
            ? `Your RSVP for ${guests} guest(s) to celebrate with ${coupleNames} has been preview-confirmed.`
            : `Your warm wishes for ${coupleNames} have been noted with gratitude.`}
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName('');
            setWish('');
          }}
          style={{
            padding: '9px 20px',
            borderRadius: '999px',
            border: `1px solid ${accentColor}`,
            background: 'transparent',
            color: textColor,
            fontSize: '0.8rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Edit RSVP Response
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        padding: '28px 24px',
        borderRadius: '18px',
        textAlign: 'left',
        display: 'grid',
        gap: '14px',
        ...cardStyle,
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '4px' }}>
        <Heart size={18} color={accentColor} style={{ margin: '0 auto 6px' }} />
        <p style={{ fontSize: '0.86rem', color: mutedColor }}>
          Kindly confirm your presence to celebrate {coupleNames}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '12px' }}>
        <div>
          <label
            style={{
              display: 'block',
              fontSize: '0.72rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: mutedColor,
              marginBottom: '6px',
            }}
          >
            Your Full Name
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Sophia & Daniel"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              width: '100%',
              padding: '11px 14px',
              borderRadius: '10px',
              fontSize: '0.9rem',
              outline: 'none',
              ...inputStyle,
            }}
          />
        </div>

        <div style={{ minWidth: '100px' }}>
          <label
            style={{
              display: 'block',
              fontSize: '0.72rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: mutedColor,
              marginBottom: '6px',
            }}
          >
            Guests
          </label>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            style={{
              width: '100%',
              padding: '11px 12px',
              borderRadius: '10px',
              fontSize: '0.9rem',
              outline: 'none',
              ...inputStyle,
            }}
          >
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4+ Family</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {[
          { val: 'yes', label: 'Joyfully Attending' },
          { val: 'no', label: 'Sending Warm Wishes' },
        ].map((opt) => (
          <button
            key={opt.val}
            type="button"
            onClick={() => setAttending(opt.val)}
            style={{
              flex: 1,
              minWidth: '140px',
              padding: '10px 14px',
              borderRadius: '10px',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer',
              border:
                attending === opt.val
                  ? `1.5px solid ${accentColor}`
                  : inputStyle.border || '1px solid rgba(150,150,150,0.3)',
              background:
                attending === opt.val ? `${accentColor}1E` : inputStyle.background || 'transparent',
              color: textColor,
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div>
        <label
          style={{
            display: 'block',
            fontSize: '0.72rem',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: mutedColor,
            marginBottom: '6px',
          }}
        >
          Blessing / Note (Optional)
        </label>
        <input
          type="text"
          placeholder="Wishing you a lifetime of joy..."
          value={wish}
          onChange={(e) => setWish(e.target.value)}
          style={{
            width: '100%',
            padding: '11px 14px',
            borderRadius: '10px',
            fontSize: '0.9rem',
            outline: 'none',
            ...inputStyle,
          }}
        />
      </div>

      <button
        type="submit"
        style={{
          marginTop: '4px',
          width: '100%',
          padding: '13px 20px',
          borderRadius: '999px',
          border: 'none',
          fontSize: '0.85rem',
          fontWeight: 600,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          ...buttonStyle,
        }}
      >
        Confirm RSVP
      </button>
    </form>
  );
}
