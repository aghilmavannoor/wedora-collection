import React, { useState } from 'react';
import {
  CalendarPlus,
  Check,
  Clock,
  Copy,
  Heart,
  MapPin,
  Navigation,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import CountdownBlock from '../components/shared/CountdownBlock';
import RsvpWidget from '../components/shared/RsvpWidget';
import PhotoLightbox from '../components/shared/PhotoLightbox';
import { playCelebrationChord, playSoftChime } from '../utils/audio';

const MANDAP_PHOTOS = [
  {
    src: '/images/cover-09-golden-mandap.jpg',
    caption: 'Karthik & Devika — Sacred Temple Blessing',
  },
  {
    src: '/images/gallery/t09-ceremony.jpg',
    caption: 'Bridal Silk, Jasmine Garlands & Temple Gold',
  },
  {
    src: '/images/gallery/t09-couple.jpg',
    caption: 'Joyful Marigold & Turmeric Blessing Shower',
  },
];

const VENUES = [
  {
    tag: 'MUHOORTHAM CEREMONY',
    name: 'Sree Vadakkunnathan Temple',
    address: 'Swaraj Round North, Kuruppam, Thekkinkadu Maidan, Thrissur, Kerala 680001',
    date: 'Sunday, 07 November 2027 • 10:15 AM – 11:00 AM',
  },
  {
    tag: 'WEDDING RECEPTION',
    name: 'Hyatt Regency Thrissur',
    address: 'Puzhakkal, Ayyanthole, Thrissur, Kerala 680003',
    date: 'Monday, 08 November 2027 • 05:30 PM onwards',
  },
];

export default function GoldenMandapPreview() {
  const [scrollStage, setScrollStage] = useState('rolled'); // 'rolled' | 'unrolling' | 'open'
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [soundOn, setSoundOn] = useState(false);
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const handleUnrollScroll = () => {
    if (scrollStage !== 'rolled') return;
    playCelebrationChord();
    setSoundOn(true);
    setScrollStage('unrolling');
    setTimeout(() => setScrollStage('open'), 950);
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x, y });
  };

  const handleToggleSound = () => {
    if (!soundOn) {
      playCelebrationChord();
      setSoundOn(true);
    } else {
      setSoundOn(false);
    }
  };

  const handleCopyAddress = async (idx, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  const handleSaveCalendar = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//WEDORA//Golden Mandap Invitation//EN',
      'BEGIN:VEVENT',
      'SUMMARY:Wedding of Karthik Menon & Devika Nair',
      'DTSTART:20271107T044500Z',
      'DTEND:20271107T083000Z',
      'LOCATION:Sree Vadakkunnathan Temple, Swaraj Round North, Thrissur, Kerala 680001',
      'DESCRIPTION:Sacred Muhoortham of Karthik Menon & Devika Nair (10:15 AM - 11:00 AM).',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'karthik-devika-wedding.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      style={{
        position: 'relative',
        minHeight: '100%',
        background: '#FAF5ED',
        color: '#2A161C',
        fontFamily: 'var(--font-serif)',
        overflowX: 'hidden',
      }}
    >
      {scrollStage !== 'open' ? (
        <div
          style={{
            minHeight: '78vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '28px 18px',
            background: 'radial-gradient(circle at center, #5E1428 0%, #24060F 100%)',
            overflow: 'hidden',
          }}
        >
          {/* Imperial Brass-Capped Vertical Temple Scroll */}
          <div
            onClick={handleUnrollScroll}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') handleUnrollScroll();
            }}
            aria-label="Light brass lamp and unroll sacred wedding scroll"
            style={{
              position: 'relative',
              width: 'min(370px, 92vw)',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {/* Top Brass Scroll Rod */}
            <div
              style={{
                width: '108%',
                height: '22px',
                borderRadius: '999px',
                background: 'linear-gradient(180deg, #FFF3C4 0%, #D9A441 55%, #8A5D16 100%)',
                boxShadow: '0 6px 18px rgba(0, 0, 0, 0.45)',
                border: '1px solid #FDE68A',
                zIndex: 3,
                transform: scrollStage === 'unrolling' ? 'translateY(-110px)' : 'translateY(6px)',
                transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />

            {/* Expanding Scroll Parchment */}
            <div
              style={{
                width: '92%',
                padding: '38px 24px',
                background: 'linear-gradient(180deg, #FBF3E1 0%, #FFFDF8 50%, #F5E7CC 100%)',
                borderInline: '3px solid #D4AF37',
                boxShadow: '0 22px 54px rgba(0, 0, 0, 0.55)',
                textAlign: 'center',
                transformOrigin: 'center',
                transform: scrollStage === 'unrolling' ? 'scaleY(1.38)' : 'scaleY(1)',
                opacity: scrollStage === 'unrolling' ? 0 : 1,
                transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.65s ease 0.28s',
              }}
            >
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.24em', color: '#8A5D16', marginBottom: '12px' }}>
                SACRED TEMPLE DECREE
              </div>

              {/* Brass Nilavilakku Lamp SVG (ignites on click) */}
              <div style={{ position: 'relative', width: '74px', height: '86px', margin: '0 auto 10px' }}>
                <div
                  style={{
                    position: 'absolute',
                    top: '-6px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: scrollStage === 'unrolling' ? '80px' : '38px',
                    height: scrollStage === 'unrolling' ? '80px' : '38px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255,215,90,0.85) 0%, rgba(245,158,11,0.3) 55%, transparent 75%)',
                    transition: 'all 0.5s ease',
                  }}
                />
                <svg viewBox="0 0 80 96" fill="none" style={{ width: '100%', height: '100%', position: 'relative' }} aria-hidden="true">
                  {/* Flame */}
                  <path
                    d="M40 6 C46 16, 46 24, 40 28 C34 24, 34 16, 40 6 Z"
                    fill={scrollStage === 'unrolling' ? '#FFFBEB' : '#F59E0B'}
                    stroke="#FBBF24"
                    strokeWidth="1.5"
                  />
                  {/* Lamp Dish & Stem */}
                  <path d="M22 36 C28 48, 52 48, 58 36 L48 34 L32 34 Z" fill="#C98D26" stroke="#784C0E" strokeWidth="1.5" />
                  <rect x="37" y="45" width="6" height="32" rx="2" fill="#D9A441" />
                  <path d="M24 82 C28 74, 52 74, 56 82 L60 88 L20 88 Z" fill="#B67C1B" stroke="#784C0E" strokeWidth="1.5" />
                </svg>
              </div>

              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.85rem, 5vw, 2.35rem)', fontWeight: 700, color: '#4A1224', lineHeight: 1.18, marginBottom: '6px' }}>
                Karthik Menon
                <br />
                <span style={{ fontStyle: 'italic', color: '#B45309', fontSize: '1.35rem' }}>&amp;</span>
                <br />
                Devika Nair
              </h2>
              <p style={{ fontStyle: 'italic', color: '#6E4C51', fontSize: '0.96rem', marginBottom: '18px' }}>
                07 November 2027 • Thrissur
              </p>

              <span
                style={{
                  display: 'inline-block',
                  padding: '10px 22px',
                  borderRadius: '999px',
                  background: 'linear-gradient(135deg, #4A1224, #2B0814)',
                  color: '#FDE68A',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  border: '1px solid #D4AF37',
                }}
              >
                Light Lamp &amp; Unroll Scroll
              </span>
            </div>

            {/* Bottom Brass Scroll Rod */}
            <div
              style={{
                width: '108%',
                height: '22px',
                borderRadius: '999px',
                background: 'linear-gradient(180deg, #FFF3C4 0%, #D9A441 55%, #8A5D16 100%)',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.45)',
                border: '1px solid #FDE68A',
                zIndex: 3,
                transform: scrollStage === 'unrolling' ? 'translateY(110px)' : 'translateY(-6px)',
                transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          </div>
        </div>
      ) : (
        <div style={{ animation: 'pageFadeIn 0.65s ease both' }}>
          {/* Floating Top Mini Navigation + Audio Chime Toggle */}
          <div
            style={{
              position: 'sticky',
              top: 0,
              zIndex: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 18px',
              background: 'rgba(250, 245, 237, 0.9)',
              backdropFilter: 'blur(10px)',
              borderBottom: '1px solid rgba(212, 175, 55, 0.35)',
              gap: '8px',
              flexWrap: 'wrap',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.82rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: '#4A1224',
              }}
            >
              K ✦ D • 07 NOV 2027
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                type="button"
                onClick={() => setScrollStage('rolled')}
                style={{
                  padding: '6px 12px',
                  borderRadius: '999px',
                  border: '1px solid rgba(212, 175, 55, 0.55)',
                  background: '#FFFDF8',
                  color: '#4A1224',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Replay Scroll
              </button>

              <button
                type="button"
                onClick={handleToggleSound}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 13px',
                  borderRadius: '999px',
                  border: '1px solid rgba(212, 175, 55, 0.55)',
                  background: soundOn ? '#4A1224' : '#FFFDF8',
                  color: soundOn ? '#FDE68A' : '#4A1224',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {soundOn ? <Volume2 size={13} /> : <VolumeX size={13} />}
                <span>{soundOn ? 'Chimes Active' : 'Play Chimes'}</span>
              </button>
            </div>
          </div>

      {/* Corner Floral Gold Accents */}
      <div style={{ position: 'relative', maxWidth: '960px', margin: '0 auto', padding: '18px 16px 64px' }}>
        <svg
          viewBox="0 0 180 180"
          fill="none"
          aria-hidden="true"
          style={{ position: 'absolute', top: 0, left: 0, width: '130px', opacity: 0.85, pointerEvents: 'none', zIndex: 2 }}
        >
          <path d="M-8,-8 C34,36 62,88 70,145" stroke="#C59B27" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="34" r="13" fill="#E07A5F" fillOpacity="0.88" />
          <circle cx="62" cy="52" r="14" fill="#D94E34" fillOpacity="0.82" />
          <circle cx="76" cy="100" r="12" fill="#F4A261" fillOpacity="0.9" />
          <path d="M40,20 C56,15 68,30 58,42 C48,54 32,38 40,20 Z" fill="#D4AF37" fillOpacity="0.85" />
        </svg>

        <svg
          viewBox="0 0 180 180"
          fill="none"
          aria-hidden="true"
          style={{ position: 'absolute', top: 0, right: 0, width: '130px', opacity: 0.85, transform: 'scaleX(-1)', pointerEvents: 'none', zIndex: 2 }}
        >
          <path d="M-8,-8 C34,36 62,88 70,145" stroke="#C59B27" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="34" r="13" fill="#E07A5F" fillOpacity="0.88" />
          <circle cx="62" cy="52" r="14" fill="#D94E34" fillOpacity="0.82" />
          <circle cx="76" cy="100" r="12" fill="#F4A261" fillOpacity="0.9" />
          <path d="M40,20 C56,15 68,30 58,42 C48,54 32,38 40,20 Z" fill="#D4AF37" fillOpacity="0.85" />
        </svg>

        {/* 1. Interactive 3D Parallax Golden Mandap Hero Card */}
        <section
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setParallax({ x: 0, y: 0 })}
          style={{
            position: 'relative',
            borderRadius: '26px',
            overflow: 'hidden',
            border: '2px solid rgba(212, 175, 55, 0.45)',
            background: 'linear-gradient(180deg, #FFFDF9 0%, #FDF2DF 55%, #F4E6CE 100%)',
            boxShadow: '0 24px 54px -18px rgba(58, 22, 28, 0.2)',
            padding: '28px 18px 0',
            textAlign: 'center',
            marginBottom: '26px',
          }}
        >
          {/* Ambient Sunburst Halo */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '20%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 'min(540px, 100%)',
              height: '360px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,215,130,0.5) 0%, rgba(253,230,170,0.22) 45%, transparent 72%)',
              pointerEvents: 'none',
            }}
          />

          {/* Parallax SVG Golden Temple Dome & Pillars */}
          <div
            style={{
              position: 'relative',
              transform: `translate3d(${parallax.x * -14}px, ${parallax.y * -8}px, 0)`,
              transition: 'transform 0.25s ease-out',
            }}
          >
            <svg viewBox="0 0 900 220" fill="none" style={{ width: 'min(760px, 100%)', margin: '0 auto -42px', display: 'block' }} aria-hidden="true">
              <defs>
                <linearGradient id="gmDome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFF1B8" />
                  <stop offset="45%" stopColor="#F5C767" />
                  <stop offset="100%" stopColor="#BD7C1E" />
                </linearGradient>
                <linearGradient id="gmArch" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFECA0" />
                  <stop offset="100%" stopColor="#C48421" />
                </linearGradient>
              </defs>
              {/* Side Pillars */}
              <rect x="130" y="95" width="16" height="125" rx="3" fill="#E8D2AF" />
              <rect x="754" y="95" width="16" height="125" rx="3" fill="#E8D2AF" />
              <path d="M100,98 C100,62 130,44 138,36 C146,44 176,62 176,98 Z" fill="url(#gmDome)" opacity="0.82" />
              <path d="M724,98 C724,62 754,44 762,36 C770,44 800,62 800,98 Z" fill="url(#gmDome)" opacity="0.82" />

              {/* Center Grand Dome */}
              <path d="M310,120 C310,55 390,22 450,10 C510,22 590,55 590,120 Z" fill="url(#gmDome)" />
              <line x1="450" y1="0" x2="450" y2="14" stroke="#F5C767" strokeWidth="3.5" />
              <circle cx="450" cy="4" r="4" fill="#FFF7D6" />
              <rect x="290" y="118" width="320" height="12" rx="4" fill="url(#gmArch)" />
              <path d="M315,220 L315,155 C315,134 380,128 450,128 C520,128 585,134 585,155 L585,220" stroke="url(#gmArch)" strokeWidth="8" fill="rgba(255,250,240,0.55)" />
            </svg>
          </div>

          {/* Parallax Couple Showcase inside Pavilion */}
          <div
            onClick={() => {
              playSoftChime(659, 0.35);
              setLightboxIdx(0);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setLightboxIdx(0);
            }}
            style={{
              position: 'relative',
              zIndex: 3,
              maxWidth: '410px',
              margin: '0 auto',
              transform: `translate3d(${parallax.x * 16}px, ${parallax.y * 8}px, 0)`,
              transition: 'transform 0.25s ease-out',
              cursor: 'pointer',
            }}
          >
            <div style={{ animation: 'gentleFloat 4.8s ease-in-out infinite' }}>
              <img
                src="/images/cover-09-golden-mandap.jpg"
                alt="Karthik Menon and Devika Nair under the golden pavilion"
                style={{
                  width: '100%',
                  aspectRatio: '4 / 3',
                  objectFit: 'cover',
                  borderRadius: '22px 22px 0 0',
                  border: '2px solid rgba(212, 175, 55, 0.65)',
                  borderBottom: 'none',
                  boxShadow: '0 -6px 26px rgba(90, 42, 18, 0.18)',
                }}
              />
            </div>
          </div>
        </section>

        <p style={{ textAlign: 'center', fontStyle: 'italic', fontSize: '0.95rem', color: '#6E4C51', marginBottom: '26px' }}>
          Karthik Menon &amp; Devika Nair · Stepping into sacred matrimony under the golden mandap
        </p>

        {/* 2. Deep Plum & Gold Monogram Crest Plaque + Animated Golden Equalizer Bars + Arched Portrait */}
        <section style={{ maxWidth: '460px', margin: '0 auto 38px', textAlign: 'center' }}>
          {/* Burgundy Crest Card */}
          <div
            style={{
              position: 'relative',
              padding: '22px 20px',
              borderRadius: '28px',
              background: 'linear-gradient(180deg, #4A1224 0%, #380E1C 55%, #2B0814 100%)',
              border: '2px solid #F59E0B',
              boxShadow: '0 12px 32px rgba(42, 14, 24, 0.32)',
              color: '#FFF7D6',
            }}
          >
            <div style={{ position: 'absolute', inset: '5px', borderRadius: '22px', border: '1px solid rgba(253, 211, 105, 0.35)', pointerEvents: 'none' }} />
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', letterSpacing: '0.16em', color: '#FDD369', marginBottom: '6px' }}>
              ✦ K &amp; D ✦
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.75rem, 4.5vw, 2.3rem)',
                fontWeight: 700,
                background: 'linear-gradient(180deg, #FFF7D6 0%, #FDD369 52%, #F5A623 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                marginBottom: '8px',
              }}
            >
              Karthik Menon &amp; Devika Nair
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', opacity: 0.85 }}>
              <span style={{ height: '1px', width: '52px', background: 'linear-gradient(90deg, transparent, #FCD34D)' }} />
              <span style={{ width: '6px', height: '6px', transform: 'rotate(45deg)', background: '#FCD34D' }} />
              <span style={{ height: '1px', width: '52px', background: 'linear-gradient(270deg, transparent, #FCD34D)' }} />
            </div>
          </div>

          {/* Animated Golden Soundwave Equalizer Divider */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', margin: '14px 0' }} aria-hidden="true">
            {[10, 18, 12, 24, 14, 22, 10, 20, 14, 18, 10].map((h, i) => (
              <span
                key={i}
                style={{
                  width: '4px',
                  height: `${h}px`,
                  borderRadius: '999px',
                  background: 'linear-gradient(180deg, #FDE68A, #F59E0B, #B45309)',
                  animation: `eqPulse ${1.1 + (i % 3) * 0.25}s ease-in-out ${i * 0.08}s infinite alternate`,
                }}
              />
            ))}
          </div>

          {/* Arched Burgundy Gilded Frame */}
          <div
            onClick={() => setLightboxIdx(1)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setLightboxIdx(1);
            }}
            style={{
              padding: '10px',
              borderRadius: '48px 48px 24px 24px',
              background: 'linear-gradient(180deg, #4A1224 0%, #250812 100%)',
              border: '2.5px solid #F59E0B',
              boxShadow: '0 16px 40px rgba(42, 14, 24, 0.28)',
              cursor: 'pointer',
            }}
          >
            <img
              src="/images/gallery/t09-ceremony.jpg"
              alt="Devika and Karthik floral garlands and bridal details"
              style={{ width: '100%', aspectRatio: '3 / 4', objectFit: 'cover', borderRadius: '40px 40px 16px 16px' }}
            />
          </div>

          <p style={{ marginTop: '14px', fontSize: '1.14rem', fontStyle: 'italic', color: '#4A1224', fontWeight: 600 }}>
            “Two souls, one auspicious journey — blessed by tradition and love.”
          </p>
        </section>

        {/* 3. Ceremony & Venue Showcase ("When & Where") */}
        <section style={{ maxWidth: '520px', margin: '0 auto 38px', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.24em', color: '#B45309', marginBottom: '6px' }}>
            CEREMONY &amp; VENUE
          </div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 5vw, 2.6rem)', fontWeight: 600, color: '#3B111D', marginBottom: '18px' }}>
            When &amp; Where
          </h2>

          {/* Framed Ceremony Image + Floating Dark Burgundy Details Card */}
          <div
            style={{
              position: 'relative',
              padding: '10px',
              borderRadius: '26px',
              background: '#FFFDF9',
              border: '2px solid rgba(245, 158, 11, 0.55)',
              boxShadow: '0 16px 42px rgba(50, 20, 10, 0.16)',
              marginBottom: '22px',
            }}
          >
            <div style={{ position: 'relative', borderRadius: '18px', overflow: 'hidden' }}>
              <img
                src="/images/gallery/t09-couple.jpg"
                alt="Traditional South Indian wedding blessing shower"
                onClick={() => setLightboxIdx(2)}
                style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', cursor: 'pointer' }}
              />
              <div style={{ padding: '18px 16px', background: 'rgba(42, 14, 24, 0.95)', color: '#FFFBEB', borderTop: '1px solid rgba(252, 211, 77, 0.6)' }}>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.16em', color: '#FCD34D', marginBottom: '6px' }}>
                  THALIKETTU CEREMONY
                </div>
                {/* Custom Golden Thali Emblem SVG */}
                <svg viewBox="0 0 64 46" fill="none" style={{ width: '34px', height: '24px', margin: '0 auto 6px', color: '#FDE68A' }} aria-hidden="true">
                  <path d="M10 8 C16 22, 48 22, 54 8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                  <line x1="32" y1="18" x2="32" y2="25" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M32 42 C32 42 22 35 22 28.5 C22 25 25 23 28 23 C30 23 31.2 24 32 25.5 C32.8 24 34 23 36 23 C39 23 42 25 42 28.5 C42 35 32 42 32 42 Z" fill="#2A0E18" stroke="currentColor" strokeWidth="2.2" />
                </svg>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '4px' }}>
                  Sree Vadakkunnathan Temple
                </h3>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.78rem', color: '#FCD34D', marginBottom: '10px' }}>
                  Swaraj Round North, Thrissur, Kerala 680001
                </p>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    padding: '7px 14px',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(252, 211, 77, 0.4)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                  }}
                >
                  <Clock size={13} color="#FCD34D" />
                  <span>Sunday, 07 Nov 2027 • Muhoortham: 10:15 AM – 11:00 AM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Heart Divider & Invitation Text */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '10px' }}>
            <span style={{ width: '32px', height: '1px', background: 'rgba(217, 119, 6, 0.5)' }} />
            <Heart size={14} color="#E11D48" fill="#E11D48" />
            <span style={{ width: '32px', height: '1px', background: 'rgba(217, 119, 6, 0.5)' }} />
          </div>
          <p style={{ fontSize: '1.15rem', fontStyle: 'italic', color: '#3B111D', fontWeight: 600, marginBottom: '22px' }}>
            We cordially invite you and your family to grace the auspicious Wedding &amp; Reception of Karthik Menon &amp; Devika Nair.
          </p>

          {/* Reception White Card */}
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              padding: '24px 20px',
              border: '1px solid rgba(217, 119, 6, 0.35)',
              boxShadow: '0 8px 24px rgba(50, 20, 10, 0.06)',
              marginBottom: '18px',
            }}
          >
            <div style={{ width: '38px', height: '38px', margin: '0 auto 10px', borderRadius: '50%', background: '#FFF1F2', border: '1px solid #FECDD3', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Sparkles size={16} color="#E11D48" />
            </div>
            <h3 style={{ fontSize: '1.55rem', fontWeight: 700, color: '#2A0E18', marginBottom: '4px' }}>
              Hyatt Regency Thrissur
            </h3>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.82rem', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
              Grand Ballroom Reception
            </p>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.76rem', color: '#64748B', marginBottom: '12px' }}>
              Puzhakkal, Ayyanthole, Thrissur, Kerala 680003
            </p>
            <div style={{ display: 'inline-block', padding: '7px 14px', borderRadius: '999px', background: '#FAF5ED', border: '1px solid rgba(217,119,6,0.35)', fontFamily: 'var(--font-sans)', fontSize: '0.75rem', fontWeight: 700, color: '#78350F' }}>
              🗓️ Monday, 08 November 2027 · 05:30 PM onwards
            </div>
          </div>

          {/* Primary Location & Directions Modal Trigger */}
          <button
            type="button"
            onClick={() => {
              playSoftChime(587, 0.3);
              setLocationModalOpen(true);
            }}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px 22px',
              borderRadius: '999px',
              border: '1px solid rgba(252, 211, 77, 0.45)',
              background: 'linear-gradient(90deg, #4A1525 0%, #5C1D2E 50%, #4A1525 100%)',
              color: '#FFFFFF',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.86rem',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 10px 26px rgba(74, 21, 37, 0.25)',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={16} color="#FCD34D" />
              <span>Location &amp; Google Maps Directions</span>
            </span>
            <span style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.16)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <Navigation size={13} />
            </span>
          </button>
        </section>

        {/* 4. Countdown & RSVP */}
        <section style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.65rem', fontWeight: 600, color: '#3B111D', marginBottom: '16px' }}>
            Counting Down to Muhoortham
          </h3>
          <CountdownBlock
            targetDate="2027-11-07T04:45:00Z"
            containerStyle={{ marginBottom: '34px' }}
            boxStyle={{
              background: 'linear-gradient(180deg, #4A1224, #2B0814)',
              border: '1.5px solid #F59E0B',
              color: '#FFFBEB',
            }}
            numberStyle={{ fontFamily: 'var(--font-serif)', color: '#FDE68A' }}
            labelStyle={{ fontFamily: 'var(--font-sans)', color: '#FCD34D' }}
          />

          <RsvpWidget
            coupleNames="Karthik Menon & Devika Nair"
            accentColor="#B45309"
            textColor="#3B111D"
            mutedColor="#645055"
            cardStyle={{ background: '#FFFFFF', border: '1.5px solid rgba(217, 119, 6, 0.35)', fontFamily: 'var(--font-sans)' }}
            inputStyle={{ border: '1px solid rgba(217, 119, 6, 0.3)', background: '#FAF5ED', color: '#2A161C' }}
            buttonStyle={{ background: 'linear-gradient(90deg, #4A1525, #6B2135)', color: '#FFFBEB' }}
          />
        </section>
      </div>

      {/* Location & Google Maps Modal */}
      {locationModalOpen && (
        <div
          onClick={() => setLocationModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Google Maps Venue Directions"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 95,
            background: 'rgba(22, 8, 12, 0.78)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(480px, 100%)',
              background: '#FFFDF9',
              borderRadius: '24px',
              border: '2px solid rgba(217, 119, 6, 0.5)',
              padding: '24px',
              boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h4 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#3B111D' }}>Venue Locations</h4>
              <button
                type="button"
                onClick={() => setLocationModalOpen(false)}
                aria-label="Close modal"
                style={{ background: '#F3ECE1', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ display: 'grid', gap: '14px', marginBottom: '16px' }}>
              {VENUES.map((v, i) => (
                <div key={v.name} style={{ padding: '14px', borderRadius: '14px', background: '#FAF5ED', border: '1px solid rgba(217,119,6,0.28)' }}>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.68rem', fontWeight: 700, color: '#B45309', marginBottom: '4px' }}>{v.tag}</div>
                  <div style={{ fontSize: '1.12rem', fontWeight: 700, color: '#2A0E18', marginBottom: '2px' }}>{v.name}</div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.78rem', color: '#5E4B50', marginBottom: '6px' }}>{v.address}</div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', fontWeight: 600, color: '#78350F', marginBottom: '10px' }}>{v.date}</div>

                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${v.name}, ${v.address}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '7px 13px', borderRadius: '999px', background: '#4A1224', color: '#FFFBEB', fontFamily: 'var(--font-sans)', fontSize: '0.74rem', fontWeight: 600, textDecoration: 'none' }}
                    >
                      <Navigation size={12} /> Open Google Maps
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyAddress(i, `${v.name}, ${v.address}`)}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '7px 12px', borderRadius: '999px', border: '1px solid rgba(217,119,6,0.4)', background: '#FFFFFF', color: '#3B111D', fontFamily: 'var(--font-sans)', fontSize: '0.74rem', fontWeight: 600, cursor: 'pointer' }}
                    >
                      {copiedIdx === i ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copiedIdx === i ? 'Copied' : 'Copy Address'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleSaveCalendar}
              style={{ width: '100%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '7px', padding: '11px', borderRadius: '999px', border: '1px solid rgba(217,119,6,0.45)', background: '#FFFDF8', color: '#4A1224', fontFamily: 'var(--font-sans)', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}
            >
              <CalendarPlus size={14} /> Save Muhoortham Date (.ics)
            </button>
          </div>
        </div>
      )}

      <PhotoLightbox
        photos={MANDAP_PHOTOS}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
        </div>
      )}

      <style>{`
        @keyframes eqPulse {
          0% { transform: scaleY(0.55); opacity: 0.75; }
          100% { transform: scaleY(1.1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
