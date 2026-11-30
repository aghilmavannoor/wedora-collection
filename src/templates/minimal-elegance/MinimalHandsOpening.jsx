import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { playSoftChime } from '../../utils/audio';

/**
 * Original Minimalist Layered Paper Stationery Opening + Realistic Hands Choreography.
 * Tailored stone-ivory cuffs & brushed champagne-gold square seal (L | C).
 */
export default function MinimalHandsOpening({ onComplete }) {
  const [status, setStatus] = useState('idle');
  const stageRef = useRef(null);
  const envRef = useRef(null);
  const flapRef = useRef(null);
  const sealRef = useRef(null);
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
          .to(envRef.current, { y: -3, duration: 2.4, ease: 'sine.inOut' }, 0)
          .to(handLeftRef.current, { y: -2.5, rotate: -0.8, duration: 2.4, ease: 'sine.inOut' }, 0)
          .to(handRightRef.current, { y: -4, rotate: 1.2, duration: 2.2, ease: 'sine.inOut' }, 0);
      }
    }, stageRef);

    return () => ctx.revert();
  }, []);

  const handleOpen = () => {
    if (status !== 'idle') return;
    setStatus('opening');
    playSoftChime(440, 0.5);

    if (idleTlRef.current) {
      idleTlRef.current.kill();
      idleTlRef.current = null;
    }

    if (promptRef.current) {
      gsap.to(promptRef.current, { opacity: 0, duration: 0.3, ease: 'power2.out' });
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setStatus('done');
        onComplete();
      },
    });

    tl.to(handRightRef.current, { x: -24, y: 40, rotate: -5, duration: 0.55, ease: 'power2.out' })
      .to(sealRef.current, {
        scale: 1.14,
        duration: 0.16,
        yoyo: true,
        repeat: 1,
        onStart: () => playSoftChime(587.33, 0.35),
      })
      .to(
        handRightRef.current,
        { x: -6, y: -74, rotate: 10, duration: 0.8, ease: 'power1.inOut' },
        '+=0.05'
      )
      .to(
        flapRef.current,
        {
          rotateX: 180,
          duration: 0.8,
          ease: 'power1.inOut',
          onUpdate: function () {
            if (this.progress() >= 0.5 && flapRef.current) {
              flapRef.current.style.zIndex = '2';
            }
          },
        },
        '<'
      )
      .to(handLeftRef.current, { rotate: -1.8, y: 2.5, duration: 0.45, yoyo: true, repeat: 1 }, '<')
      .to(handRightRef.current, { x: -14, y: -18, rotate: -3, duration: 0.36, ease: 'power2.out' })
      .to(handRightRef.current, { x: 0, y: -175, rotate: 0, duration: 0.9, ease: 'power2.out' }, '+=0.04')
      .to(
        cardRef.current,
        {
          y: -152,
          duration: 0.9,
          ease: 'power2.out',
          onUpdate: function () {
            if (this.progress() >= 0.38 && cardRef.current) {
              cardRef.current.style.zIndex = '10';
            }
          },
        },
        '<'
      )
      .to([linerRef.current, pocketRef.current, flapRef.current], { opacity: 0, y: 40, duration: 0.6, ease: 'power2.in' }, '+=0.04')
      .to(envRef.current, { backgroundColor: 'transparent', borderColor: 'transparent', boxShadow: '0 0 0 rgba(0,0,0,0)', duration: 0.5 }, '<')
      .to(handLeftRef.current, { x: -165, y: 60, opacity: 0, duration: 0.68, ease: 'power2.in' }, '<')
      .to(handRightRef.current, { x: 165, y: -95, opacity: 0, duration: 0.68, ease: 'power2.in' }, '<')
      .to(cardRef.current, { y: 0, scale: 1.04, boxShadow: '0 28px 72px rgba(22,21,19,0.22)', duration: 0.7, ease: 'power2.out' }, '<')
      .to(cardTopRef.current, { rotateX: 0, duration: 0.8, ease: 'power2.out' }, '-=0.16')
      .to(
        cardBottomRef.current,
        {
          rotateX: 0,
          duration: 0.8,
          ease: 'power2.out',
          onStart: () => playSoftChime(523.25, 0.45),
        },
        '<'
      )
      .to(stageRef.current, { opacity: 0, duration: 0.55, delay: 0.8, ease: 'power2.inOut' });
  };

  return (
    <div ref={stageRef} className="me-open-stage">
      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={onComplete}
        style={{
          position: 'absolute',
          top: '18px',
          right: '18px',
          zIndex: 30,
          padding: '7px 14px',
          border: '1px solid rgba(22, 21, 19, 0.25)',
          background: 'rgba(255, 255, 255, 0.72)',
          color: '#161513',
          fontSize: '0.7rem',
          fontWeight: 600,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          cursor: 'pointer',
        }}
      >
        Skip →
      </button>

      <div
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') handleOpen();
        }}
        aria-label="Open Minimal Elegance layered stationery card"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        <div className="me-assembly">
          <div ref={envRef} className="me-env-shell">
            <div ref={linerRef} className="me-env-liner" />

            {/* Original Minimalist Layered Paper Stationery Card */}
            <div ref={cardRef} className="me-card-packet">
              {/* Top Flap */}
              <div ref={cardTopRef} className="me-card-flap me-card-flap-top">
                <div className="me-flap-face me-flap-inner">
                  <span style={{ fontSize: '8px', letterSpacing: '0.28em', color: '#9E8354', fontWeight: 600 }}>
                    ISSUE NO. 04 • THE UNION
                  </span>
                  <div className="me-serif" style={{ fontSize: '15px', letterSpacing: '0.14em', color: '#161513', marginTop: '4px' }}>
                    L &nbsp;|&nbsp; C
                  </div>
                </div>
                <div className="me-flap-face me-flap-outer">
                  <span style={{ fontSize: '9px', letterSpacing: '0.26em', color: '#6C655C' }}>22 . 03 . 2027</span>
                </div>
              </div>

              {/* Center Architectural Card Body */}
              <div style={{ width: '100%', height: '100%', border: '1px solid #E2DCD2', padding: '10px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                <span style={{ fontSize: '7.5px', letterSpacing: '0.26em', color: '#9E8354', fontWeight: 600 }}>
                  WEDDING INVITATION
                </span>
                <div className="me-serif" style={{ fontSize: '26px', fontWeight: 400, color: '#161513', lineHeight: 1.1, margin: '6px 0' }}>
                  Liam <span style={{ fontStyle: 'italic', color: '#9E8354' }}>&amp;</span> Clara
                </div>
                <div style={{ width: '44px', height: '1px', background: '#9E8354', margin: '4px 0 6px' }} />
                <div style={{ fontSize: '8px', letterSpacing: '0.18em', color: '#161513', fontWeight: 600 }}>
                  MONDAY, 22 MARCH 2027 • 16:00
                </div>
                <div style={{ fontSize: '7px', letterSpacing: '0.14em', color: '#6C655C', marginTop: '2px' }}>
                  THE TRAVERTINE PAVILION, BENGALURU
                </div>
              </div>

              {/* Bottom Flap */}
              <div ref={cardBottomRef} className="me-card-flap me-card-flap-bottom">
                <div className="me-flap-face me-flap-inner">
                  <p className="me-serif" style={{ fontSize: '12px', fontStyle: 'italic', color: '#4A453F' }}>
                    “Less noise, more eternity.”
                  </p>
                </div>
                <div className="me-flap-face me-flap-outer">
                  <span style={{ fontSize: '8px', letterSpacing: '0.26em', color: '#9E8354' }}>BENGALURU</span>
                </div>
              </div>
            </div>

            {/* Layered Minimalist Envelope Pocket */}
            <div ref={pocketRef} style={{ position: 'absolute', inset: 0, zIndex: 4, pointerEvents: 'none' }}>
              <div style={{ position: 'absolute', inset: 0, clipPath: 'polygon(0 0, 50% 50%, 0 100%)', background: 'linear-gradient(135deg, #F5F1E9 0%, #EAE3D6 100%)' }} />
              <div style={{ position: 'absolute', inset: 0, clipPath: 'polygon(100% 0, 50% 50%, 100% 100%)', background: 'linear-gradient(225deg, #F9F6F0 0%, #ECE6DA 100%)' }} />
              <div style={{ position: 'absolute', inset: 0, clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)', background: 'linear-gradient(0deg, #FAF8F3 0%, #EFEAE0 100%)', filter: 'drop-shadow(0 -3px 8px rgba(22,21,19,0.08))' }} />
            </div>

            {/* Minimal Envelope Flap + Architectural Square Monogram Seal */}
            <div
              ref={flapRef}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '130px',
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                zIndex: 6,
                filter: 'drop-shadow(0 4px 10px rgba(22,21,19,0.14))',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, #FAF8F3 0%, #EAE2D4 100%)',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  borderTop: '1px solid #9E8354',
                }}
              >
                <div
                  ref={sealRef}
                  style={{
                    position: 'absolute',
                    top: '110px',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '52px',
                    height: '52px',
                    background: 'linear-gradient(135deg, #B59867 0%, #8A6F3F 100%)',
                    border: '1px solid #E5D4B3',
                    boxShadow: '0 8px 20px rgba(22, 21, 19, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    pointerEvents: 'auto',
                  }}
                >
                  <span className="me-serif" style={{ fontSize: '12px', letterSpacing: '0.12em', color: '#FAF8F3' }}>
                    L|C
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Left Supporting Hand (Tailored Stone Cuff + Minimal Gold Watch/Band) */}
          <div ref={handLeftRef} className="me-hand-entity me-hand-left">
            <svg viewBox="0 0 280 340" style={{ width: '100%', height: '100%', display: 'block' }} preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="meSkinL" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FCEEE4" />
                  <stop offset="45%" stopColor="#EBC5AF" />
                  <stop offset="100%" stopColor="#C18A6E" />
                </linearGradient>
                <linearGradient id="meCuffL" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#262421" />
                  <stop offset="100%" stopColor="#141311" />
                </linearGradient>
                <linearGradient id="meGoldM" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#EDE0C4" />
                  <stop offset="50%" stopColor="#B59867" />
                  <stop offset="100%" stopColor="#7C6338" />
                </linearGradient>
              </defs>
              <path d="M-20,360 L140,240 L160,265 L-10,380 Z" fill="url(#meCuffL)" />
              <path d="M125,230 L165,268" stroke="url(#meGoldM)" strokeWidth="3" />
              <ellipse cx="148" cy="245" rx="15" ry="23" transform="rotate(-38 148 245)" fill="none" stroke="url(#meGoldM)" strokeWidth="4" />
              <path d="M135,235 C150,210 165,185 180,170 C195,155 210,150 225,160 C238,170 240,195 230,220 C220,245 195,275 160,285 Z" fill="url(#meSkinL)" />
              <path d="M170,215 C185,195 205,178 228,172 C242,168 255,178 250,192 C245,205 228,218 208,232 C190,245 178,248 168,238 Z" fill="url(#meSkinL)" />
            </svg>
          </div>

          {/* Right Opening Hand */}
          <div ref={handRightRef} className="me-hand-entity me-hand-right">
            <svg viewBox="0 0 320 380" style={{ width: '100%', height: '100%', display: 'block' }} preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="meSkinR" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FCEEE4" />
                  <stop offset="45%" stopColor="#EBC5AF" />
                  <stop offset="100%" stopColor="#C18A6E" />
                </linearGradient>
                <linearGradient id="meCuffR" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#262421" />
                  <stop offset="100%" stopColor="#141311" />
                </linearGradient>
              </defs>
              <path d="M340,360 L180,240 L160,265 L330,380 Z" fill="url(#meCuffR)" />
              <path d="M195,230 L155,268" stroke="url(#meGoldM)" strokeWidth="3" />
              <ellipse cx="172" cy="245" rx="15" ry="23" transform="rotate(38 172 245)" fill="none" stroke="url(#meGoldM)" strokeWidth="4" />
              <path d="M185,235 C170,210 155,185 140,170 C125,155 105,155 90,170 C78,185 85,210 100,235 C120,265 145,280 180,285 Z" fill="url(#meSkinR)" />
              <path d="M128,160 C115,138 98,118 78,102 C66,92 50,104 56,118 C65,138 88,165 110,185 Z" fill="url(#meSkinR)" />
              <path d="M115,175 C102,150 82,130 65,115 C52,104 38,116 45,130 C55,152 78,182 100,202 Z" fill="url(#meSkinR)" />
              <path d="M150,215 C132,192 110,175 88,168 C74,164 62,176 68,190 C75,205 95,218 118,232 C135,244 148,246 156,236 Z" fill="url(#meSkinR)" />
            </svg>
          </div>
        </div>

        {/* Minimalist Prompt */}
        <div ref={promptRef} style={{ marginTop: '34px', textAlign: 'center' }}>
          <div style={{ display: 'inline-block', padding: '10px 26px', border: '1px solid rgba(22, 21, 19, 0.4)', background: 'rgba(255, 255, 255, 0.72)', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#161513' }}>
            Tap Seal To Unfold
          </div>
          <p className="me-serif" style={{ marginTop: '8px', fontSize: '0.95rem', fontStyle: 'italic', color: '#6C655C' }}>
            Issue 04 — Liam &amp; Clara
          </p>
        </div>
      </div>
    </div>
  );
}
