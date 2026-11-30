import React, { useEffect, useMemo, useState } from 'react';
import PhotoLightbox from '../components/shared/PhotoLightbox';
import { playSoftChime } from '../utils/audio';

const TARGET_ISO = '2027-12-19T11:15:00+05:30';

const KASAVU_PHOTOS = [
  {
    src: '/images/cover-10-kasavu-heritage.jpg',
    caption: 'Nikhil & Sreelakshmi — Kasavu Silk at the Temple Courtyard',
  },
  {
    src: '/images/gallery/t10-couple.jpg',
    caption: 'Golden Sunlight Bridal Portrait',
  },
];

function computeRemaining() {
  const diff = Math.max(0, new Date(TARGET_ISO).getTime() - Date.now());
  const totalSec = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSec / 86400),
    hours: String(Math.floor((totalSec % 86400) / 3600)).padStart(2, '0'),
    minutes: String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0'),
    seconds: String(totalSec % 60).padStart(2, '0'),
    done: diff <= 0,
  };
}

export default function KasavuHeritagePreview() {
  const [bookStage, setBookStage] = useState('closed'); // 'closed' | 'turning' | 'open'
  const [time, setTime] = useState(computeRemaining);
  const [replayKey, setReplayKey] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const handleTurnCover = () => {
    if (bookStage !== 'closed') return;
    playSoftChime(587, 0.45);
    setBookStage('turning');
    setTimeout(() => setBookStage('open'), 950);
  };

  useEffect(() => {
    const id = setInterval(() => setTime(computeRemaining()), 1000);
    return () => clearInterval(id);
  }, []);

  const petals = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        left: `${(i * 6.4 + 3) % 98}%`,
        dx: `${((i % 2 === 0 ? 1 : -1) * (24 + (i * 9) % 45))}px`,
        duration: `${9 + (i % 6) * 1.4}s`,
        delay: `${-(i * 0.9)}s`,
        scale: 0.65 + (i % 4) * 0.18,
      })),
    []
  );

  const handleDownloadIcs = () => {
    playSoftChime(587, 0.35);
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//WEDORA//Kasavu Heritage Invitation//EN',
      'BEGIN:VEVENT',
      'SUMMARY:Wedding of Nikhil Varma & Sreelakshmi Menon',
      'DTSTART:20271219T054500Z',
      'DTEND:20271219T061500Z',
      'LOCATION:Sree Poornathrayeesa Temple, Kottakakom, Thrippunithura, Kochi, Kerala 682301',
      'DESCRIPTION:Muhoortham between 11:15 AM and 11:45 AM. Created with WEDORA.',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nikhil-sreelakshmi-wedding.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const receptionMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(
      'Crowne Plaza Kochi, XI/641A, Kundannoor Junction, NH-47 Bypass, Maradu, Kochi, Kerala 682304'
    );

  const templeMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(
      'Sree Poornathrayeesa Temple, Kottakakom, Thrippunithura, Kochi, Kerala 682301'
    );

  const whatsappShareUrl =
    'https://wa.me/?text=' +
    encodeURIComponent(
      'Nikhil Varma & Sreelakshmi Menon — Wedding Invitation (19 December 2027, Sree Poornathrayeesa Temple, Kochi): ' +
        (typeof window !== 'undefined' ? window.location.href : '')
    );

  return (
    <div key={replayKey} className="kh-root">
      {bookStage !== 'open' ? (
        <div
          style={{
            minHeight: '78vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '28px 18px',
            background: 'radial-gradient(circle at center, #F8F1E1 0%, #E7D6B4 100%)',
            perspective: '1500px',
            overflow: 'hidden',
          }}
        >
          {/* 3D Luxury Wedding Book Assembly */}
          <div
            onClick={handleTurnCover}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') handleTurnCover();
            }}
            aria-label="Turn hardcover emerald book to open invitation"
            style={{
              position: 'relative',
              width: 'min(340px, 86vw)',
              height: '450px',
              cursor: 'pointer',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Inner Warm Ivory Page Revealed Underneath */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '6px 18px 18px 6px',
                background: '#FFFDF6',
                border: '1.5px solid #D2AA55',
                boxShadow: '0 22px 50px rgba(8, 42, 30, 0.25)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.2em', color: '#85601C', textTransform: 'uppercase', marginBottom: '10px' }}>
                Chapter One
              </div>
              <div style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: '1.75rem', fontWeight: 800, color: '#0E3B2C', marginBottom: '6px' }}>
                Nikhil &amp; Sreelakshmi
              </div>
              <div style={{ fontFamily: '"Fraunces", serif', fontStyle: 'italic', color: '#85601C' }}>
                Sunday, 19 December 2027
              </div>
            </div>

            {/* 3D Hinged Forest Emerald Hardcover Flipping Around Left Spine */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '6px 18px 18px 6px',
                background: 'linear-gradient(145deg, #134C39 0%, #0E3B2C 55%, #072219 100%)',
                border: '2px solid #D2AA55',
                boxShadow: '12px 24px 48px rgba(8, 42, 30, 0.38)',
                transformOrigin: 'left center',
                transform: bookStage === 'turning' ? 'rotateY(-165deg)' : 'rotateY(0deg)',
                transition: 'transform 0.95s cubic-bezier(0.65, 0, 0.3, 1)',
                backfaceVisibility: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '22px 24px 26px 34px',
                color: '#F8F1E1',
                textAlign: 'center',
              }}
            >
              {/* Left Raised Gold Spine Rib */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: '18px',
                  borderRight: '2px solid rgba(210, 170, 85, 0.6)',
                  background: 'linear-gradient(90deg, #061A13 0%, #164F3B 60%, #092B20 100%)',
                  borderRadius: '6px 0 0 6px',
                }}
              />

              {/* Top Woven Kasavu Band */}
              <div className="kh-kas" aria-hidden="true" />

              <div>
                <div style={{ fontSize: '0.68rem', letterSpacing: '0.24em', textTransform: 'uppercase', color: '#D2AA55', marginBottom: '14px' }}>
                  Wedding Folio
                </div>
                <div
                  style={{
                    width: '74px',
                    height: '74px',
                    margin: '0 auto 18px',
                    transform: 'rotate(45deg)',
                    border: '2px solid #D2AA55',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(210, 170, 85, 0.12)',
                  }}
                >
                  <span style={{ transform: 'rotate(-45deg)', fontFamily: '"Fraunces", serif', fontSize: '1.2rem', fontWeight: 700, color: '#F8F1E1' }}>
                    N&amp;S
                  </span>
                </div>
                <h2 style={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: 'clamp(1.75rem, 5vw, 2.2rem)', fontWeight: 800, lineHeight: 1.15, marginBottom: '8px' }}>
                  Nikhil Varma
                  <br />
                  <span style={{ fontStyle: 'italic', fontWeight: 400, color: '#D2AA55', fontSize: '1.3rem' }}>&amp;</span>
                  <br />
                  Sreelakshmi
                </h2>
                <p style={{ fontSize: '0.84rem', color: '#D2AA55', marginBottom: '18px' }}>
                  19 December 2027 • Kochi
                </p>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '10px 20px',
                    borderRadius: '999px',
                    background: '#D2AA55',
                    color: '#082A1E',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                  }}
                >
                  Turn Book Cover →
                </span>
              </div>

              {/* Bottom Woven Kasavu Band */}
              <div className="kh-kas" aria-hidden="true" />
            </div>
          </div>
        </div>
      ) : (
        <div style={{ animation: 'khFade 0.55s ease both' }}>
          {/* 1. Forest Emerald & Kasavu Gold Hero with Scalloped Bottom Wave */}
          <header className="kh-hero">
            <div className="kh-kas" aria-hidden="true" />

            {/* Falling Ivory-Gold Petals */}
            {petals.map((p, idx) => (
              <i
                key={idx}
                className="kh-petal"
                aria-hidden="true"
                style={{
                  left: p.left,
                  '--dx': p.dx,
                  animationDuration: p.duration,
                  animationDelay: p.delay,
                  transform: `scale(${p.scale})`,
                }}
              />
            ))}

            <div className="kh-top-row">
              <p className="kh-top">Marriage Invitation</p>
              <button
                type="button"
                className="kh-replay"
                onClick={() => {
                  playSoftChime(528, 0.35);
                  setBookStage('closed');
                  setReplayKey((k) => k + 1);
                }}
              >
                Replay Book Flip
              </button>
            </div>

        {/* Breathing Gold Arch Portrait */}
        <div
          className="kh-arch"
          onClick={() => setLightboxIdx(0)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') setLightboxIdx(0);
          }}
        >
          <img
            src="/images/cover-10-kasavu-heritage.jpg"
            alt="Nikhil Varma and Sreelakshmi Menon in Kerala kasavu silk"
          />
        </div>

        {/* Masked Rising Editorial Couple Names */}
        <h1 className="kh-names">
          <span>
            <i>Nikhil</i>
          </span>
          <span className="kh-amp">
            <i>&amp;</i>
          </span>
          <span>
            <i>Sreelakshmi</i>
          </span>
        </h1>

        <p className="kh-when">
          Sunday, 19 December 2027
          <span className="kh-en">Between 11:15 AM and 11:45 AM</span>
        </p>
      </header>

      {/* 2. Dark Emerald Ticking Countdown Band */}
      <section className="kh-s kh-cd" aria-label="Wedding Countdown">
        <h2 className="kh-h">Counting down to the muhurtham</h2>
        <div className="kh-count" role="timer">
          <div>
            <b>{time.days}</b>
            <span>Days</span>
          </div>
          <div>
            <b>{time.hours}</b>
            <span>Hours</span>
          </div>
          <div>
            <b>{time.minutes}</b>
            <span>Minutes</span>
          </div>
          <div>
            <b key={time.seconds} className="kh-tick">
              {time.seconds}
            </b>
            <span>Seconds</span>
          </div>
        </div>
        {time.done && <p className="kh-done">The celebration has begun!</p>}
      </section>

      {/* 3. Families Proclamation */}
      <section className="kh-s kh-fam">
        <p>I,</p>
        <p className="kh-nm">Nikhil Varma</p>
        <p>am getting married</p>
        <div className="kh-orn" aria-hidden="true" />
        <p className="kh-gap">to my bride</p>
        <p className="kh-nm">Sreelakshmi Menon</p>
        <p>
          Daughter of Madhusoodanan Menon &amp; Geetha Menon
          <br />
          Padma Vihar, Panampilly Nagar, Kochi
        </p>

        {/* Secondary Couple Keepsake Frame */}
        <div
          className="kh-subframe"
          onClick={() => setLightboxIdx(1)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') setLightboxIdx(1);
          }}
        >
          <img src="/images/gallery/t10-couple.jpg" alt="Sunlit bridal portrait" />
        </div>
      </section>

      {/* 4. Celebrations Vertical Gold Timeline */}
      <section className="kh-s" style={{ paddingTop: '1rem' }}>
        <h2 className="kh-h">The celebrations</h2>
        <div className="kh-tl">
          <article>
            <p className="kh-d">Saturday, 18 December 2027</p>
            <h3>Evening Reception</h3>
            <p>
              Join us for dinner and live classical fusion at Crowne Plaza Kochi, Kundannoor Junction, Maradu, from 5:00 PM to 9:30 PM.
            </p>
            <a
              className="kh-btn"
              style={{ marginTop: '0.9rem' }}
              href={receptionMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps
            </a>
          </article>

          <article>
            <p className="kh-d">Sunday, 19 December 2027 · Before 10:00 AM</p>
            <h3>Welcome to our home</h3>
            <p>
              To bless our wedding morning, please join our family at Sreerangam, Tripunithura, before 10:00 AM.
            </p>
          </article>

          <article className="kh-main">
            <p className="kh-d">Sunday, 19 December 2027 · Dhanu 03</p>
            <h3>The Muhurtham</h3>
            <p className="kh-big">Between 11:15 AM and 11:45 AM</p>
          </article>
        </div>
      </section>

      {/* 5. Warm Kasavu Venue Band */}
      <section className="kh-s kh-venue">
        <h2 className="kh-h">Venue</h2>
        <div className="kh-orn" aria-hidden="true" />
        <p className="kh-vn">
          Sree Poornathrayeesa Temple
        </p>
        <p>Kottakakom, Thrippunithura, Kochi, Ernakulam, Kerala 682301</p>
        <div className="kh-btns">
          <a
            className="kh-btn"
            href={templeMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open Temple in Google Maps
          </a>
          <button type="button" className="kh-btn kh-btn-o" onClick={handleDownloadIcs}>
            Add to calendar (.ics)
          </button>
        </div>
      </section>

      {/* 6. Family Closing & Footer */}
      <section className="kh-s kh-end">
        <p>Your presence and warm blessings mean the world to us.</p>
        <p style={{ marginTop: '1.3rem' }}>With love,</p>
        <p className="kh-by">Nikhil Varma</p>
        <p>Parents: Gopalakrishnan Varma &amp; Remadevi Varma (Sreerangam, Tripunithura)</p>
        <div className="kh-orn" aria-hidden="true" />
        <p>With affection from Karthika, family elders, and cherished friends</p>
        <div className="kh-btns">
          <a
            className="kh-btn kh-btn-o"
            href={whatsappShareUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Share on WhatsApp
          </a>
        </div>
      </section>

      <div className="kh-kas" aria-hidden="true" />
      <footer className="kh-footer">
        Nikhil Varma &amp; Sreelakshmi Menon · 19 December 2027
      </footer>

      <PhotoLightbox
        photos={KASAVU_PHOTOS}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
        </div>
      )}

      <style>{`
        .kh-root {
          --kh-g: #0e3b2c;
          --kh-g2: #082a1e;
          --kh-gold: #d2aa55;
          --kh-gd: #85601c;
          --kh-iv: #f8f1e1;
          --kh-iv2: #efe3c8;
          --kh-ink: #1d2b24;
          background: var(--kh-iv);
          color: var(--kh-ink);
          font-family: "DM Sans", system-ui, sans-serif;
          font-size: 1.02rem;
          line-height: 1.72;
          overflow-x: hidden;
        }
        .kh-en {
          font-family: "Fraunces", Georgia, serif;
          font-style: italic;
          font-size: 0.95rem;
          opacity: 0.85;
        }
        .kh-kas {
          height: 16px;
          border-block: 2px solid var(--kh-gold);
          background: repeating-linear-gradient(90deg, var(--kh-gold) 0 3px, transparent 3px 9px) center/100% 6px no-repeat;
          transform-origin: left;
          animation: khDraw 1.5s 0.15s cubic-bezier(0.7, 0, 0.2, 1) both;
        }
        @keyframes khDraw {
          from { transform: scaleX(0); }
        }
        .kh-h, .kh-nm, .kh-by, .kh-vn, .kh-names, .kh-big {
          font-family: "Fraunces", Georgia, serif;
        }
        .kh-hero {
          background: radial-gradient(120% 70% at 50% 30%, #14543e, var(--kh-g) 55%, var(--kh-g2));
          color: var(--kh-iv);
          text-align: center;
          position: relative;
          overflow: hidden;
          padding-bottom: 3.6rem;
        }
        .kh-hero::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: -1px;
          height: 22px;
          background: radial-gradient(circle at 12px 22px, transparent 11px, var(--kh-iv) 11.5px) 0 0 / 24px 22px repeat-x;
        }
        .kh-top-row {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 1.4rem 1rem 0.4rem;
          flex-wrap: wrap;
        }
        .kh-top {
          color: var(--kh-gold);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          font-size: 0.78rem;
          font-weight: 700;
          animation: khFade 1s 0.3s both;
        }
        .kh-replay {
          padding: 4px 12px;
          border-radius: 999px;
          border: 1px solid rgba(210, 170, 85, 0.5);
          background: rgba(255, 255, 255, 0.08);
          color: var(--kh-gold);
          font-size: 0.72rem;
          font-weight: 600;
          cursor: pointer;
        }
        .kh-arch {
          width: min(270px, 70vw);
          aspect-ratio: 3 / 4;
          margin: 1rem auto 0;
          position: relative;
          z-index: 2;
          cursor: pointer;
          animation: khFade 1.2s 0.35s both;
        }
        .kh-arch::before {
          content: "";
          position: absolute;
          inset: -12px;
          border: 2px solid var(--kh-gold);
          border-radius: 999px 999px 0 0;
          animation: khBreathe 5s ease-in-out infinite;
          pointer-events: none;
        }
        .kh-arch img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 15%;
          border-radius: 999px 999px 0 0;
          display: block;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
          animation: khRise 1.4s 0.35s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }
        @keyframes khBreathe {
          50% { transform: scale(1.035); opacity: 0.55; }
        }
        @keyframes khRise {
          from { clip-path: inset(100% 0 0 0); }
        }
        @keyframes khFade {
          from { opacity: 0; }
        }
        .kh-names {
          position: relative;
          z-index: 2;
          font-weight: 800;
          font-size: clamp(2.8rem, 12vw, 4.9rem);
          line-height: 1.12;
          margin-top: 1.8rem;
        }
        .kh-names span {
          display: block;
          overflow: hidden;
        }
        .kh-names span i {
          display: block;
          font-style: normal;
          animation: khUp 1s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }
        .kh-names span:nth-child(1) i { animation-delay: 0.75s; }
        .kh-names span:nth-child(2) i { animation-delay: 0.95s; }
        .kh-names span:nth-child(3) i { animation-delay: 1.15s; }
        .kh-amp {
          font-family: "Fraunces", serif;
          font-style: italic;
          font-weight: 400;
          font-size: 0.45em;
          line-height: 1;
          color: var(--kh-gold);
        }
        @keyframes khUp {
          from { transform: translateY(110%); }
        }
        .kh-when {
          position: relative;
          z-index: 2;
          margin-top: 0.8rem;
          font-size: 1.1rem;
          animation: khFade 1s 1.35s both;
        }
        .kh-when .kh-en {
          display: block;
          color: var(--kh-gold);
          opacity: 1;
        }
        .kh-petal {
          position: absolute;
          top: -30px;
          width: 10px;
          height: 15px;
          background: #fff8e6;
          border-radius: 50% 50% 50% 0;
          opacity: 0.8;
          animation: khFall linear infinite;
          pointer-events: none;
          z-index: 1;
        }
        @keyframes khFall {
          to { transform: translate(var(--dx), 110vh) rotate(540deg); }
        }
        .kh-s {
          max-width: 720px;
          margin: 0 auto;
          padding: 3.5rem 1.4rem;
          text-align: center;
        }
        .kh-h {
          font-size: 1.7rem;
          font-weight: 800;
          color: var(--kh-g);
        }
        .kh-orn {
          width: 64px;
          height: 2px;
          background: var(--kh-gold);
          margin: 1.2rem auto;
          position: relative;
        }
        .kh-orn::after {
          content: "";
          position: absolute;
          left: 50%;
          top: 50%;
          width: 10px;
          height: 10px;
          background: var(--kh-iv);
          border: 2px solid var(--kh-gold);
          transform: translate(-50%, -50%) rotate(45deg);
        }
        .kh-cd {
          background: var(--kh-g);
          color: var(--kh-iv);
          max-width: none !important;
        }
        .kh-cd .kh-h {
          color: var(--kh-gold);
        }
        .kh-count {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0.7rem;
          max-width: 560px;
          margin: 1.8rem auto 0;
        }
        .kh-count div {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(210, 170, 85, 0.4);
          border-radius: 14px;
          padding: 1rem 0.2rem 0.65rem;
        }
        .kh-count b {
          display: block;
          font-weight: 800;
          font-size: clamp(1.9rem, 8vw, 3.1rem);
          line-height: 1.1;
          color: var(--kh-gold);
          font-variant-numeric: tabular-nums;
        }
        .kh-tick {
          animation: khTick 0.45s ease;
        }
        @keyframes khTick {
          from { transform: translateY(-30%); opacity: 0; }
        }
        .kh-count span {
          font-size: 0.85rem;
          display: block;
          margin-top: 4px;
        }
        .kh-done {
          margin-top: 1.2rem;
          font-size: 1.35rem;
          color: var(--kh-gold);
        }
        .kh-fam .kh-nm {
          font-size: 2.25rem;
          font-weight: 800;
          color: var(--kh-g);
          line-height: 1.3;
        }
        .kh-fam .kh-gap {
          margin-top: 1.6rem;
        }
        .kh-subframe {
          max-width: 280px;
          margin: 2rem auto 0;
          padding: 8px;
          border: 1.5px solid var(--kh-gold);
          border-radius: 18px;
          background: #fff9ea;
          cursor: pointer;
          box-shadow: 0 10px 26px rgba(14, 59, 44, 0.12);
        }
        .kh-subframe img {
          width: 100%;
          aspect-ratio: 4 / 5;
          object-fit: cover;
          border-radius: 12px;
        }
        .kh-tl {
          position: relative;
          text-align: left;
          margin-top: 2rem;
          padding-left: 2rem;
        }
        .kh-tl::before {
          content: "";
          position: absolute;
          left: 7px;
          top: 6px;
          bottom: 6px;
          width: 2px;
          background: linear-gradient(var(--kh-gold), var(--kh-gd));
        }
        .kh-tl article {
          position: relative;
          background: #fff9ea;
          border: 1px solid var(--kh-iv2);
          border-radius: 16px;
          padding: 1.15rem 1.25rem;
          margin-bottom: 1.3rem;
          box-shadow: 0 6px 18px rgba(133, 96, 28, 0.08);
        }
        .kh-tl article::before {
          content: "";
          position: absolute;
          left: calc(-2rem + 1px);
          top: 1.5rem;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: var(--kh-iv);
          border: 3px solid var(--kh-gold);
        }
        .kh-tl article.kh-main {
          background: var(--kh-g);
          color: var(--kh-iv);
          border-color: var(--kh-g);
        }
        .kh-tl article.kh-main::before {
          background: var(--kh-gold);
          box-shadow: 0 0 0 6px rgba(210, 170, 85, 0.28);
        }
        .kh-tl .kh-d {
          color: var(--kh-gd);
          font-weight: 600;
          font-size: 0.92rem;
        }
        .kh-main .kh-d {
          color: var(--kh-gold);
        }
        .kh-tl h3 {
          font-size: 1.25rem;
          font-weight: 800;
          line-height: 1.45;
          margin: 4px 0;
        }
        .kh-tl .kh-big {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--kh-gold);
          line-height: 1.35;
        }
        .kh-venue {
          background: var(--kh-iv2);
          max-width: none !important;
        }
        .kh-vn {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--kh-g);
          margin-top: 1rem;
          line-height: 1.45;
        }
        .kh-btns {
          display: flex;
          flex-wrap: wrap;
          gap: 0.8rem;
          justify-content: center;
          margin-top: 1.5rem;
        }
        .kh-btn {
          display: inline-block;
          padding: 0.72rem 1.5rem;
          border-radius: 999px;
          background: var(--kh-g);
          color: var(--kh-iv);
          text-decoration: none;
          font-weight: 600;
          font-size: 0.9rem;
          border: none;
          cursor: pointer;
          transition: transform 0.25s, background 0.25s;
        }
        .kh-btn-o {
          background: transparent;
          color: var(--kh-g);
          border: 2px solid var(--kh-g);
        }
        .kh-btn:hover {
          transform: translateY(-2px);
          background: var(--kh-gd);
          color: #ffffff;
        }
        .kh-by {
          font-size: 1.45rem;
          font-weight: 800;
          color: var(--kh-g);
          line-height: 1.6;
        }
        .kh-footer {
          background: var(--kh-g2);
          color: var(--kh-gold);
          text-align: center;
          padding: 1.5rem 1rem 2.2rem;
          font-size: 0.92rem;
        }
      `}</style>
    </div>
  );
}
