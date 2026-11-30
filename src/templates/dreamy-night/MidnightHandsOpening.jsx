import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { playCelebrationChord, playSoftChime } from '../../utils/audio';

/**
 * Midnight Opening Ceremony:
 * Two realistic dressed hands hold and unseal a midnight-navy envelope trimmed
 * in embossed champagne-gold linework. As the crescent moon wax seal releases,
 * a warm golden aura blooms from within and unfolds the starlit wedding card.
 */
export default function MidnightHandsOpening({ onComplete }) {
  const [status, setStatus] = useState('idle');
  const stageRef = useRef(null);
  const envRef = useRef(null);
  const flapRef = useRef(null);
  const sealRef = useRef(null);
  const auraRef = useRef(null);
  const cardRef = useRef(null);
  const cardTopRef = useRef(null);
  const cardBottomRef = useRef(null);
  const handLeftRef = useRef(null);
  const handRightRef = useRef(null);
  const linerRef = useRef(null);
  const pocketRef = useRef(null);
  const promptRef = useRef(null);
  const idleTlRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardTopRef.current && cardBottomRef.current) {
        gsap.set(cardTopRef.current, { rotateX: -178, transformOrigin: 'bottom center' });
        gsap.set(cardBottomRef.current, { rotateX: 178, transformOrigin: 'top center' });
      }
      if (envRef.current && handLeftRef.current && handRightRef.current) {
        idleTlRef.current = gsap
          .timeline({ repeat: -1, yoyo: true })
          .to(envRef.current, { y: -4, duration: 2.5, ease: 'sine.inOut' }, 0)
          .to(handLeftRef.current, { y: -3, rotate: -0.9, duration: 2.5, ease: 'sine.inOut' }, 0)
          .to(handRightRef.current, { y: -4.5, rotate: 1.3, duration: 2.3, ease: 'sine.inOut' }, 0);
      }
    }, stageRef);

    return () => ctx.revert();
  }, []);

  const handleOpen = () => {
    if (status !== 'idle') return;
    setStatus('opening');
    playSoftChime(523.25, 0.55);

    if (idleTlRef.current) {
      idleTlRef.current.kill();
      idleTlRef.current = null;
    }

    if (promptRef.current) {
      gsap.to(promptRef.current, { opacity: 0, duration: 0.3, ease: 'power2.out' });
    }

    const tl = gsap.timeline({
      onComplete: () => {
        playCelebrationChord();
        setStatus('done');
        onComplete();
      },
    });

    // 1. Right hand lifts subtly; left hand supports midnight-navy corner
    tl.to(handRightRef.current, { x: -16, y: 12, rotate: -5, duration: 0.42, ease: 'power2.out' }, 0)
      .to(handLeftRef.current, { x: 8, y: 4, rotate: 2, duration: 0.42, ease: 'power2.out' }, 0)
      .to(
        sealRef.current,
        { scale: 1.18, opacity: 0, y: -12, duration: 0.34, ease: 'back.in(1.4)' },
        0.24
      )
      // 2. Navy & gold envelope flap hinges open; subtle golden inner light radiates outward
      .to(
        flapRef.current,
        { rotateX: 178, duration: 0.72, ease: 'power2.inOut', transformOrigin: 'top center' },
        0.38
      )
      .set(flapRef.current, { zIndex: 1 }, 0.74)
      .fromTo(
        auraRef.current,
        { scale: 0.4, opacity: 0 },
        { scale: 1.35, opacity: 0.92, duration: 0.95, ease: 'power2.out' },
        0.55
      )
      // 3. Draw inner nocturnal stationery upward and away from envelope pocket
      .to(cardRef.current, { y: -125, duration: 0.72, ease: 'power3.out' }, 0.96)
      .to(
        handRightRef.current,
        { y: -92, x: -24, rotate: -8, duration: 0.72, ease: 'power3.out' },
        0.96
      )
      .set(cardRef.current, { zIndex: 18 }, 1.48)
      .to(
        cardRef.current,
        { y: 12, scale: 1.06, duration: 0.65, ease: 'power3.inOut' },
        1.52
      )
      .to(
        [pocketRef.current, flapRef.current, linerRef.current],
        { y: 215, opacity: 0, duration: 0.62, ease: 'power2.in' },
        1.56
      )
      .to(
        [handLeftRef.current, handRightRef.current],
        { y: 190, opacity: 0, duration: 0.56, ease: 'power2.in' },
        1.64
      )
      // 4. Unfold top and bottom halves in crisp champagne candlelight
      .to(cardTopRef.current, { rotateX: 0, duration: 0.68, ease: 'power3.out' }, 2.02)
      .to(cardBottomRef.current, { rotateX: 0, duration: 0.68, ease: 'power3.out' }, 2.1)
      // 5. Golden light expands cleanly into the full starlit site
      .to(auraRef.current, { scale: 2.2, opacity: 0, duration: 0.75, ease: 'power2.in' }, 2.88)
      .to(stageRef.current, { opacity: 0, duration: 0.52, ease: 'power2.inOut' }, 3.1);
  };

  return (
    <div ref={stageRef} className="dn-open-stage">
      {/* Subtle Golden Inner Illumination Halo */}
      <div
        ref={auraRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: 440,
          height: 440,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(247, 226, 174, 0.52) 0%, rgba(181, 146, 78, 0.2) 42%, transparent 72%)',
          opacity: 0,
          pointerEvents: 'none',
          filter: 'blur(12px)',
          zIndex: 2,
        }}
      />

      {/* Skip Option */}
      <button
        type="button"
        onClick={() => {
          playSoftChime(523.25, 0.4);
          onComplete();
        }}
        className="dn-sans"
        style={{
          position: 'absolute',
          top: 22,
          right: 22,
          background: 'rgba(11, 18, 46, 0.65)',
          border: '1px solid rgba(229, 206, 154, 0.35)',
          color: '#E5CE9A',
          fontSize: 10,
          letterSpacing: '0.24em',
          textTransform: 'uppercase',
          padding: '7px 14px',
          borderRadius: 999,
          cursor: 'pointer',
          zIndex: 20,
        }}
      >
        Enter Starlight
      </button>

      {/* Interactive Midnight Assembly */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Open midnight wedding envelope"
        onClick={handleOpen}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') handleOpen();
        }}
        style={{
          position: 'relative',
          zIndex: 5,
          cursor: status === 'idle' ? 'pointer' : 'default',
          outline: 'none',
        }}
      >
        <div ref={envRef} className="dn-assembly">
          <div className="dn-envelope">
            {/* Gold Foil Inner Lining */}
            <div ref={linerRef} className="dn-gold-liner" />

            {/* Unfolding 3-Panel Midnight Invitation Card */}
            <div ref={cardRef} className="dn-card-packet dn-card-sheet">
              {/* Top Flap Panel */}
              <div ref={cardTopRef} className="dn-card-flap dn-flap-top">
                <div className="dn-flap-face dn-flap-outer" />
                <div className="dn-flap-face dn-flap-inner">
                  <svg width="26" height="16" viewBox="0 0 26 16" fill="none">
                    <path
                      d="M15 2 A6 6 0 1 0 15 14 A4.5 4.5 0 1 1 15 2 Z"
                      fill="#E5CE9A"
                    />
                    <circle cx="19" cy="6" r="1.2" fill="#FFF7E2" />
                  </svg>
                  <p
                    className="dn-sans"
                    style={{
                      margin: '5px 0 0',
                      fontSize: 8.5,
                      letterSpacing: '0.32em',
                      color: '#E5CE9A',
                      textTransform: 'uppercase',
                    }}
                  >
                    Under A Thousand Stars
                  </p>
                </div>
              </div>

              {/* Center Panel */}
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  border: '1px solid rgba(229, 206, 154, 0.35)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '8px 14px',
                  textAlign: 'center',
                }}
              >
                <p
                  className="dn-sans"
                  style={{
                    margin: '0 0 6px',
                    fontSize: 8.5,
                    letterSpacing: '0.28em',
                    color: '#BEC7E2',
                    textTransform: 'uppercase',
                  }}
                >
                  Celestial Wedding Folio
                </p>
                <h2
                  className="dn-script"
                  style={{
                    margin: 0,
                    fontSize: 'clamp(1.75rem, 5vw, 2.3rem)',
                    fontWeight: 400,
                    color: '#FFF7E2',
                    lineHeight: 1.05,
                  }}
                >
                  Rohan &amp; Tara
                </h2>
              </div>

              {/* Bottom Flap Panel */}
              <div ref={cardBottomRef} className="dn-card-flap dn-flap-bottom">
                <div className="dn-flap-face dn-flap-outer" />
                <div className="dn-flap-face dn-flap-inner">
                  <p
                    className="dn-serif"
                    style={{
                      margin: 0,
                      fontSize: 13,
                      fontStyle: 'italic',
                      color: '#E5CE9A',
                      letterSpacing: '0.06em',
                    }}
                  >
                    August 21, 2027 · Moonlight Pier
                  </p>
                </div>
              </div>
            </div>

            {/* Front Envelope Pocket with Gold Geometric Filigree */}
            <div
              ref={pocketRef}
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                zIndex: 4,
                overflow: 'hidden',
              }}
            >
              <svg
                viewBox="0 0 344 226"
                width="100%"
                height="100%"
                preserveAspectRatio="none"
                style={{ display: 'block' }}
              >
                <defs>
                  <linearGradient id="dnPocketGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#141C44" />
                    <stop offset="100%" stopColor="#090E27" />
                  </linearGradient>
                </defs>
                <polygon points="0,0 172,118 0,226" fill="#0F173B" />
                <polygon points="344,0 172,118 344,226" fill="#10183D" />
                <polygon points="0,226 172,102 344,226" fill="url(#dnPocketGrad)" />
                {/* Embossed Champagne-Gold Geometry */}
                <polyline
                  points="0,226 172,102 344,226"
                  fill="none"
                  stroke="#E5CE9A"
                  strokeWidth="1"
                  strokeOpacity="0.65"
                />
                <rect
                  x="12"
                  y="12"
                  width="320"
                  height="202"
                  fill="none"
                  stroke="#E5CE9A"
                  strokeWidth="0.6"
                  strokeOpacity="0.28"
                />
              </svg>
            </div>

            {/* Hinged Top Envelope Flap + Crescent Seal */}
            <div
              ref={flapRef}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 138,
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                zIndex: 6,
                pointerEvents: 'none',
              }}
            >
              <svg viewBox="0 0 344 138" width="100%" height="100%" style={{ display: 'block' }}>
                <defs>
                  <linearGradient id="dnFlapGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#192354" />
                    <stop offset="100%" stopColor="#0C1332" />
                  </linearGradient>
                </defs>
                <polygon
                  points="0,0 344,0 172,126"
                  fill="url(#dnFlapGrad)"
                  stroke="#E5CE9A"
                  strokeWidth="1"
                  strokeOpacity="0.7"
                />
              </svg>

              {/* Crescent Moon Gold Wax Seal */}
              <div
                ref={sealRef}
                style={{
                  position: 'absolute',
                  top: 112,
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: 54,
                  height: 54,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 30%, #F7E5B7 0%, #B89347 68%, #7C5D22 100%)',
                  border: '1px solid rgba(255, 247, 226, 0.72)',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.65), 0 0 18px rgba(229, 206, 154, 0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  pointerEvents: 'auto',
                }}
              >
                <span
                  className="dn-serif"
                  style={{
                    fontSize: 12.5,
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    color: '#0A102A',
                  }}
                >
                  R ☽ T
                </span>
              </div>
            </div>
          </div>

          {/* Left Supporting Hand (Midnight Navy Cuff & Gold Cufflink) */}
          <div ref={handLeftRef} className="dn-hand dn-hand-left">
            <svg viewBox="0 0 280 340" style={{ width: '100%', height: '100%', display: 'block' }}>
              <defs>
                <linearGradient id="dnSkinL" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F5DCD0" />
                  <stop offset="50%" stopColor="#DFAF96" />
                  <stop offset="100%" stopColor="#B47D61" />
                </linearGradient>
                <linearGradient id="dnCuffL" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1A2452" />
                  <stop offset="100%" stopColor="#090D22" />
                </linearGradient>
              </defs>
              <path d="M-20,360 L140,240 L160,265 L-10,380 Z" fill="url(#dnCuffL)" />
              <circle cx="148" cy="248" r="5" fill="#E5CE9A" />
              <path
                d="M135,235 C150,210 165,185 180,170 C195,155 210,150 225,160 C238,170 240,195 230,220 C220,245 195,275 160,285 Z"
                fill="url(#dnSkinL)"
              />
              <path
                d="M170,215 C185,195 205,178 228,172 C242,168 255,178 250,192 C245,205 228,218 208,232 C190,245 178,248 168,238 Z"
                fill="url(#dnSkinL)"
              />
            </svg>
          </div>

          {/* Right Unsealing Hand */}
          <div ref={handRightRef} className="dn-hand dn-hand-right">
            <svg viewBox="0 0 320 380" style={{ width: '100%', height: '100%', display: 'block' }}>
              <defs>
                <linearGradient id="dnSkinR" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#F5DCD0" />
                  <stop offset="50%" stopColor="#DFAF96" />
                  <stop offset="100%" stopColor="#B47D61" />
                </linearGradient>
                <linearGradient id="dnCuffR" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1A2452" />
                  <stop offset="100%" stopColor="#090D22" />
                </linearGradient>
              </defs>
              <path d="M340,360 L180,240 L160,265 L330,380 Z" fill="url(#dnCuffR)" />
              <circle cx="174" cy="248" r="5" fill="#E5CE9A" />
              <path
                d="M185,235 C170,210 155,185 140,170 C125,155 105,155 90,170 C78,185 85,210 100,235 C120,265 145,280 180,285 Z"
                fill="url(#dnSkinR)"
              />
              <path
                d="M128,160 C115,138 98,118 78,102 C66,92 50,104 56,118 C65,138 88,165 110,185 Z"
                fill="url(#dnSkinR)"
              />
              <path
                d="M115,175 C102,150 82,130 65,115 C52,104 38,116 45,130 C55,152 78,182 100,202 Z"
                fill="url(#dnSkinR)"
              />
              <path
                d="M150,215 C132,192 110,175 88,168 C74,164 62,176 68,190 C75,205 95,218 118,232 C135,244 148,246 156,236 Z"
                fill="url(#dnSkinR)"
              />
            </svg>
          </div>
        </div>

        {/* Invitation Seal Call-to-Action */}
        <div ref={promptRef} style={{ marginTop: 34, textAlign: 'center' }}>
          <div
            className="dn-sans"
            style={{
              display: 'inline-block',
              padding: '10px 26px',
              border: '1px solid rgba(229, 206, 154, 0.55)',
              background: 'rgba(13, 20, 50, 0.78)',
              borderRadius: 999,
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#FFF7E2',
              boxShadow: '0 0 28px rgba(229, 206, 154, 0.2)',
            }}
          >
            Tap Crescent Seal To Reveal
          </div>
          <p
            className="dn-serif"
            style={{
              margin: '10px 0 0',
              fontSize: 15,
              fontStyle: 'italic',
              color: '#BEC7E2',
            }}
          >
            Under A Thousand Stars — Rohan &amp; Tara
          </p>
        </div>
      </div>
    </div>
  );
}
