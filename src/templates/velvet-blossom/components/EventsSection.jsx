import React from 'react';
import { Calendar, Clock, MapPin, Moon, Sparkles, Sun, ArrowUpRight } from 'lucide-react';

function EventEmblem({ kind }) {
  if (kind === 'moon') return <Moon size={16} color="#C58B72" />;
  if (kind === 'sparkle') return <Sparkles size={16} color="#C58B72" />;
  return <Sun size={16} color="#C58B72" />;
}

export default function EventsSection({ config, onJumpToVenue }) {
  const { events } = config;

  return (
    <section
      id="vb-events"
      className="vb-silk-linen"
      style={{
        padding: 'clamp(64px, 8vw, 108px) 22px',
        borderBottom: '1px solid rgba(197, 139, 114, 0.2)',
      }}
    >
      <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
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
            {events.eyebrow}
          </div>
          <h2
            className="vb-display"
            style={{
              fontSize: 'clamp(2.1rem, 5vw, 3.4rem)',
              fontWeight: 400,
              color: '#2C1528',
              marginBottom: '10px',
            }}
          >
            {events.title}
          </h2>
          <p className="vb-serif" style={{ fontStyle: 'italic', fontSize: '1.08rem', color: '#6C5564' }}>
            {events.subtitle}
          </p>
        </div>

        {/* Double-Bordered Editorial Stationery Event Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
            gap: '24px',
          }}
        >
          {events.list.map((ev) => (
            <article
              key={ev.id}
              className="vb-event-outer"
              style={{
                padding: '7px',
                borderRadius: '20px',
                border: '1px solid rgba(197, 139, 114, 0.44)',
                background: 'rgba(252, 248, 245, 0.65)',
                boxShadow: '0 14px 36px -18px rgba(44, 21, 40, 0.14)',
                transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease',
              }}
            >
              <div
                style={{
                  height: '100%',
                  borderRadius: '14px',
                  border: '1px solid rgba(197, 139, 114, 0.28)',
                  background: '#FCF8F5',
                  padding: '28px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '20px',
                  }}
                >
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      border: '1px solid rgba(197, 139, 114, 0.45)',
                      background: 'rgba(228, 187, 168, 0.16)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <EventEmblem kind={ev.kind} />
                  </div>

                  <span
                    className="vb-sans"
                    style={{
                      fontSize: '0.62rem',
                      fontWeight: 600,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      padding: '4px 10px',
                      borderRadius: '999px',
                      background: '#F4EAE3',
                      color: '#9C644D',
                    }}
                  >
                    {ev.attire}
                  </span>
                </div>

                <h3
                  className="vb-display"
                  style={{
                    fontSize: 'clamp(1.6rem, 2.8vw, 2rem)',
                    fontWeight: 400,
                    color: '#2C1528',
                    lineHeight: 1.12,
                    marginBottom: '6px',
                  }}
                >
                  {ev.name}
                </h3>
                <p
                  className="vb-serif"
                  style={{
                    fontStyle: 'italic',
                    fontSize: '0.96rem',
                    color: '#6C5564',
                    marginBottom: '20px',
                  }}
                >
                  {ev.subtitle}
                </p>

                {/* Hairline Metadata Rows */}
                <div style={{ borderBottom: '1px solid rgba(44, 21, 40, 0.12)', marginBottom: '22px', flex: 1 }}>
                  <div style={rowStyle}>
                    <Calendar size={15} color="#C58B72" style={{ marginTop: '2px', flexShrink: 0 }} />
                    <div>
                      <div style={labelStyle}>DATE</div>
                      <div style={valStyle}>{ev.date}</div>
                    </div>
                  </div>

                  <div style={rowStyle}>
                    <Clock size={15} color="#C58B72" style={{ marginTop: '2px', flexShrink: 0 }} />
                    <div>
                      <div style={labelStyle}>TIME</div>
                      <div style={valStyle}>{ev.time}</div>
                    </div>
                  </div>

                  <div style={rowStyle}>
                    <MapPin size={15} color="#C58B72" style={{ marginTop: '2px', flexShrink: 0 }} />
                    <div>
                      <div style={labelStyle}>VENUE</div>
                      <div style={valStyle}>{ev.venue}</div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <a
                    href={ev.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vb-sans"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '10px 18px',
                      borderRadius: '999px',
                      border: '1px solid rgba(44, 21, 40, 0.18)',
                      background: '#FFFFFF',
                      color: '#2C1528',
                      fontSize: '0.68rem',
                      fontWeight: 600,
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      textDecoration: 'none',
                    }}
                  >
                    <span>View Location</span>
                    <ArrowUpRight size={13} />
                  </a>

                  {onJumpToVenue && (
                    <button
                      type="button"
                      onClick={onJumpToVenue}
                      className="vb-sans"
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#9C644D',
                        fontSize: '0.68rem',
                        fontWeight: 600,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        textDecoration: 'underline',
                        cursor: 'pointer',
                      }}
                    >
                      Directions
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .vb-event-outer:hover {
          transform: translateY(-4px);
          box-shadow: 0 22px 46px -18px rgba(44, 21, 40, 0.22) !important;
        }
      `}</style>
    </section>
  );
}

const rowStyle = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '12px',
  borderTop: '1px solid rgba(44, 21, 40, 0.12)',
  padding: '13px 0',
  textAlign: 'left',
};

const labelStyle = {
  fontFamily: 'var(--vb-font-sans)',
  fontSize: '0.6rem',
  fontWeight: 600,
  letterSpacing: '0.2em',
  color: '#9C644D',
  marginBottom: '2px',
};

const valStyle = {
  fontFamily: 'var(--vb-font-sans)',
  fontSize: '0.86rem',
  color: '#281724',
  fontWeight: 500,
};
