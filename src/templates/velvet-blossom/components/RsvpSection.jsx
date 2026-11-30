import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus } from 'lucide-react';
import { playOpenBloomChord } from '../utils/audio';

export default function RsvpSection({ config }) {
  const { wedding, couple } = config;
  const [fullName, setFullName] = useState('');
  const [attending, setAttending] = useState('accept');
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim()) return;
    playOpenBloomChord();
    setSubmitted(true);
  };

  return (
    <section
      id="vb-rsvp"
      style={{
        padding: 'clamp(64px, 8vw, 108px) 22px',
        background: '#FBF6F2',
        borderBottom: '1px solid rgba(197, 139, 114, 0.2)',
      }}
    >
      <div style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center' }}>
        <div
          className="vb-sans"
          style={{
            fontSize: '0.68rem',
            fontWeight: 600,
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: '#9C644D',
            marginBottom: '10px',
          }}
        >
          RSVP
        </div>
        <h2
          className="vb-display"
          style={{
            fontSize: 'clamp(2.1rem, 5vw, 3.3rem)',
            fontWeight: 400,
            color: '#2C1528',
            marginBottom: '8px',
          }}
        >
          Will You Join Us?
        </h2>
        <p className="vb-serif" style={{ fontStyle: 'italic', fontSize: '1.05rem', color: '#6C5564', marginBottom: '10px' }}>
          Your presence and prayers would make our celebration truly complete.
        </p>
        <p
          className="vb-sans"
          style={{
            fontSize: '0.66rem',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: '#9C644D',
            marginBottom: '34px',
          }}
        >
          Kindly reply by {wedding.rsvpDeadline}
        </p>

        {/* Double-Bordered Stationery Card */}
        <div
          style={{
            padding: '7px',
            borderRadius: '22px',
            border: '1px solid rgba(197, 139, 114, 0.45)',
            background: 'rgba(252, 248, 245, 0.7)',
            boxShadow: '0 20px 50px -22px rgba(44, 21, 40, 0.16)',
          }}
        >
          <div
            style={{
              borderRadius: '16px',
              border: '1px solid rgba(197, 139, 114, 0.3)',
              background: '#FCF8F5',
              padding: 'clamp(28px, 5vw, 42px) clamp(22px, 4vw, 36px)',
            }}
          >
            {submitted ? (
              <div style={{ padding: '16px 8px', textAlign: 'center' }}>
                <CheckCircle2 size={42} color="#C58B72" style={{ margin: '0 auto 14px' }} />
                <h3 className="vb-display" style={{ fontSize: '1.85rem', color: '#2C1528', marginBottom: '8px' }}>
                  Thank You, {fullName}
                </h3>
                <p className="vb-serif" style={{ fontSize: '1.05rem', color: '#6C5564', lineHeight: 1.6, marginBottom: '22px' }}>
                  {attending === 'accept'
                    ? `We are delighted to reserve ${guests} ${
                        guests === 1 ? 'seat' : 'seats'
                      } for you at ${couple.groomFirst} & ${couple.brideFirst}’s celebration.`
                    : `Thank you for sending your warm blessings and duas to ${couple.groomFirst} & ${couple.brideFirst}.`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="vb-sans"
                  style={{
                    padding: '10px 22px',
                    borderRadius: '999px',
                    border: '1px solid rgba(197, 139, 114, 0.6)',
                    background: 'transparent',
                    color: '#2C1528',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                  }}
                >
                  Update Response
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '24px', textAlign: 'center' }}>
                {/* Full Name */}
                <div>
                  <label htmlFor="vb-rsvp-name" style={fieldLabel}>
                    Full Name
                  </label>
                  <input
                    id="vb-rsvp-name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="vb-serif"
                    style={underlineInput}
                  />
                </div>

                {/* Attendance Toggle */}
                <div>
                  <div style={fieldLabel}>Attendance</div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                      gap: '12px',
                      marginTop: '10px',
                    }}
                  >
                    {[
                      { val: 'accept', label: 'Joyfully Accept' },
                      { val: 'decline', label: 'Send Warm Wishes' },
                    ].map((opt) => {
                      const active = attending === opt.val;
                      return (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => setAttending(opt.val)}
                          className="vb-serif"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            padding: '13px 16px',
                            borderRadius: '10px',
                            border: active
                              ? '1px solid #2C1528'
                              : '1px solid rgba(197, 139, 114, 0.45)',
                            background: active ? '#2C1528' : '#FFFFFF',
                            color: active ? '#FCF8F5' : '#2C1528',
                            fontStyle: 'italic',
                            fontSize: '1rem',
                            cursor: 'pointer',
                            transition: 'all 0.25s ease',
                          }}
                        >
                          <span
                            style={{
                              width: '14px',
                              height: '14px',
                              borderRadius: '50%',
                              border: active ? '4px solid #E4BBA8' : '1.5px solid #9C644D',
                              flexShrink: 0,
                            }}
                          />
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Number of Guests Stepper */}
                {attending === 'accept' && (
                  <div>
                    <div style={fieldLabel}>Number of Guests</div>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '20px',
                        marginTop: '10px',
                      }}
                    >
                      <button
                        type="button"
                        aria-label="Decrease guests"
                        disabled={guests <= 1}
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        style={stepperBtn(guests <= 1)}
                      >
                        <Minus size={14} />
                      </button>
                      <span
                        className="vb-display"
                        style={{ fontSize: '1.35rem', color: '#2C1528', minWidth: '24px' }}
                      >
                        {guests}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase guests"
                        disabled={guests >= 8}
                        onClick={() => setGuests((g) => Math.min(8, g + 1))}
                        style={stepperBtn(guests >= 8)}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                )}

                {/* Message */}
                <div>
                  <label htmlFor="vb-rsvp-msg" style={fieldLabel}>
                    Message for the Couple
                  </label>
                  <input
                    id="vb-rsvp-msg"
                    type="text"
                    placeholder="A warm dua, wish, or note..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="vb-serif"
                    style={underlineInput}
                  />
                </div>

                <div style={{ paddingTop: '6px' }}>
                  <button
                    type="submit"
                    className="vb-sans"
                    style={{
                      padding: '15px 40px',
                      borderRadius: '999px',
                      border: 'none',
                      background: '#2C1528',
                      color: '#FCF8F5',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      letterSpacing: '0.24em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      boxShadow: '0 10px 26px rgba(44, 21, 40, 0.25)',
                    }}
                  >
                    Send RSVP
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const fieldLabel = {
  display: 'block',
  fontFamily: 'var(--vb-font-sans)',
  fontSize: '0.62rem',
  fontWeight: 600,
  letterSpacing: '0.26em',
  textTransform: 'uppercase',
  color: '#9C644D',
  marginBottom: '6px',
};

const underlineInput = {
  width: '100%',
  border: 'none',
  borderBottom: '1px solid rgba(44, 21, 40, 0.2)',
  background: 'transparent',
  padding: '10px 4px',
  fontSize: '1.05rem',
  fontStyle: 'italic',
  color: '#2C1528',
  textAlign: 'center',
  outline: 'none',
};

function stepperBtn(disabled) {
  return {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    border: '1px solid rgba(197, 139, 114, 0.48)',
    background: '#FFFFFF',
    color: disabled ? 'rgba(40, 23, 36, 0.28)' : '#2C1528',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: disabled ? 'not-allowed' : 'pointer',
  };
}
