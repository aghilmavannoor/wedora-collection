import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { playCelebrationChord, playSoftChime } from '../../utils/audio';

/**
 * Separately designed realistic anatomical hands + 3D unfolding card experience,
 * featuring an all-new blush floral invitation suite created for Floral Romance.
 */
export default function FloralHandsOpening({ onComplete }) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'opening' | 'done'
  const overlayRef = useRef(null);
  const envRef = useRef(null);
  const flapRef = useRef(null);
  const sealRef = useRef(null);
  const cardRef = useRef(null);
  const cardTopRef = useRef(null);
  const cardBottomRef = useRef(null);
  const handLeftRef = useRef(null);
  const handRightRef = useRef(null);
  const promptRef = useRef(null);
  const linerRef = useRef(null);
  const pocketRef = useRef(null);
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
          .to(envRef.current, { y: -4, duration: 2.2, ease: 'sine.inOut' }, 0)
          .to(handLeftRef.current, { y: -3, rotate: -1, duration: 2.2, ease: 'sine.inOut' }, 0)
          .to(handRightRef.current, { y: -5, rotate: 1.5, duration: 2.0, ease: 'sine.inOut' }, 0);
      }
    }, overlayRef);

    return () => ctx.revert();
  }, []);

  const handleOpen = () => {
    if (status !== 'idle') return;
    setStatus('opening');
    playCelebrationChord();

    if (idleTlRef.current) {
      idleTlRef.current.kill();
      idleTlRef.current = null;
    }

    if (promptRef.current) {
      gsap.to(promptRef.current, { opacity: 0, duration: 0.35, ease: 'power2.out' });
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setStatus('done');
        onComplete();
      },
    });

    // Phase 1: Right hand glides toward the rose-gold wax seal
    tl.to(handRightRef.current, {
      x: -25,
      y: 40,
      rotate: -6,
      duration: 0.58,
      ease: 'power2.out',
    });

    // Phase 2: Press seal with chime
    tl.to(sealRef.current, {
      scale: 1.2,
      duration: 0.18,
      yoyo: true,
      repeat: 1,
      onStart: () => playSoftChime(660, 0.4),
    });

    // Phase 3: Lift triangular floral envelope flap in 3D
    tl.to(
      handRightRef.current,
      {
        x: -6,
        y: -75,
        rotate: 12,
        duration: 0.82,
        ease: 'power1.inOut',
      },
      '+=0.05'
    );

    tl.to(
      flapRef.current,
      {
        rotateX: 180,
        duration: 0.82,
        ease: 'power1.inOut',
        onUpdate: function () {
          if (this.progress() >= 0.5 && flapRef.current) {
            flapRef.current.style.zIndex = '2';
          }
        },
      },
      '<'
    );

    tl.to(
      handLeftRef.current,
      {
        rotate: -2.2,
        y: 3,
        duration: 0.48,
        yoyo: true,
        repeat: 1,
        ease: 'power1.inOut',
      },
      '<'
    );

    // Phase 4: Right hand dips into pocket & extracts the floral card upward
    tl.to(handRightRef.current, {
      x: -14,
      y: -18,
      rotate: -4,
      duration: 0.36,
      ease: 'power2.out',
    });

    tl.to(
      handRightRef.current,
      {
        x: 0,
        y: -175,
        rotate: 0,
        duration: 0.95,
        ease: 'power2.out',
      },
      '+=0.05'
    );

    tl.to(
      cardRef.current,
      {
        y: -150,
        duration: 0.95,
        ease: 'power2.out',
        onUpdate: function () {
          if (this.progress() >= 0.38 && cardRef.current) {
            cardRef.current.style.zIndex = '10';
          }
        },
      },
      '<'
    );

    // Phase 5: Envelope dissolves & hands gracefully part aside
    tl.to(
      [linerRef.current, pocketRef.current, flapRef.current],
      {
        opacity: 0,
        y: 45,
        duration: 0.65,
        ease: 'power2.in',
      },
      '+=0.05'
    );

    tl.to(
      envRef.current,
      {
        backgroundColor: 'transparent',
        borderColor: 'transparent',
        boxShadow: '0 0 0 rgba(0,0,0,0)',
        duration: 0.55,
      },
      '<'
    );

    tl.to(
      handLeftRef.current,
      {
        x: -165,
        y: 60,
        opacity: 0,
        duration: 0.72,
        ease: 'power2.in',
      },
      '<'
    );

    tl.to(
      handRightRef.current,
      {
        x: 165,
        y: -100,
        opacity: 0,
        duration: 0.72,
        ease: 'power2.in',
      },
      '<'
    );

    tl.to(
      cardRef.current,
      {
        y: 0,
        scale: 1.04,
        boxShadow: '0 30px 80px rgba(34, 10, 16, 0.52), 0 0 48px rgba(244, 195, 200, 0.45)',
        duration: 0.75,
        ease: 'power2.out',
      },
      '<'
    );

    // Phase 6: 3D Floral Invitation Flaps Unfold Top & Bottom!
    tl.to(
      cardTopRef.current,
      {
        rotateX: 0,
        duration: 0.85,
        ease: 'power2.out',
      },
      '-=0.18'
    );

    tl.to(
      cardBottomRef.current,
      {
        rotateX: 0,
        duration: 0.85,
        ease: 'power2.out',
        onStart: () => playCelebrationChord(),
      },
      '<'
    );

    // Hold open briefly so guest reads the bespoke floral card, then reveal garden
    tl.to(overlayRef.current, {
      opacity: 0,
      duration: 0.65,
      delay: 0.9,
      ease: 'power2.inOut',
    });
  };

  return (
    <div ref={overlayRef} className="fr-open-overlay">
      {/* Ambient blush glow spot */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '540px',
          height: '540px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(246, 194, 198, 0.25) 0%, transparent 68%)',
          filter: 'blur(26px)',
          pointerEvents: 'none',
        }}
      />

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
          borderRadius: '999px',
          border: '1px solid rgba(250, 212, 214, 0.45)',
          background: 'rgba(255, 255, 255, 0.1)',
          color: '#FCE8E8',
          fontFamily: 'var(--font-sans)',
          fontSize: '0.72rem',
          letterSpacing: '0.1em',
          cursor: 'pointer',
        }}
      >
        Skip Intro →
      </button>

      <div
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') handleOpen();
        }}
        aria-label="Tap envelope to unseal Floral Romance invitation"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        {/* Physical Assembly */}
        <div className="fr-physical-assembly">
          <div ref={envRef} className="fr-envelope-shell">
            {/* Rose Silk Liner */}
            <div ref={linerRef} className="fr-env-liner">
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: 'radial-gradient(#FFF5F6 1.1px, transparent 1.1px)',
                  backgroundSize: '14px 14px',
                  opacity: 0.22,
                }}
              />
            </div>

            {/* ALL-NEW FLORAL 3D UNFOLDING INVITATION CARD */}
            <div ref={cardRef} className="fr-card-packet">
              {/* Top Unfolding Flap */}
              <div ref={cardTopRef} className="fr-card-flap fr-card-flap-top">
                <div className="fr-flap-face fr-flap-inner">
                  <svg width="36" height="22" viewBox="0 0 48 28" fill="none" aria-hidden="true">
                    <circle cx="24" cy="14" r="8" fill="#F1B7BD" stroke="#C87B84" strokeWidth="1" />
                    <circle cx="14" cy="14" r="4.5" fill="#95AA8F" opacity="0.8" />
                    <circle cx="34" cy="14" r="4.5" fill="#95AA8F" opacity="0.8" />
                  </svg>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '12px', fontWeight: 700, color: '#8D434D', letterSpacing: '0.15em', marginTop: '2px' }}>
                    A ❦ M
                  </div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '7.5px', letterSpacing: '0.2em', color: '#7B575E', marginTop: '2px' }}>
                    TOGETHER WITH THEIR FAMILIES
                  </div>
                </div>
                <div className="fr-flap-face fr-flap-outer">
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '14px', fontWeight: 700, color: '#8D434D', letterSpacing: '0.16em', border: '1px solid rgba(200,123,132,0.5)', padding: '5px 14px', borderRadius: '999px', background: 'rgba(255,255,255,0.7)' }}>
                    A ❦ M
                  </span>
                </div>
              </div>

              {/* Center Floral Decree Body */}
              <div style={{ width: '100%', height: '100%', border: '1px dashed rgba(200, 123, 132, 0.5)', borderRadius: '6px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '10px 8px', position: 'relative' }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '7.5px', letterSpacing: '0.22em', color: '#6E846C', fontWeight: 700 }}>
                  FLORAL WEDDING INVITATION
                </span>
                <div style={{ fontFamily: 'var(--font-calligraphy)', fontSize: '28px', color: '#5A2932', lineHeight: 1.1, margin: '4px 0' }}>
                  Aarav &amp; Meera
                </div>
                <div style={{ color: '#C89D54', fontSize: '10px', letterSpacing: '0.26em', marginBottom: '4px' }}>
                  ❀ ✦ ❀
                </div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '8.5px', fontWeight: 700, letterSpacing: '0.15em', color: '#8D434D' }}>
                  THURSDAY, 18 FEBRUARY 2027 • 11:15 AM
                </div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '7px', letterSpacing: '0.12em', color: '#7B575E', marginTop: '2px' }}>
                  THE ROSEWOOD GLASS CONSERVATORY, UDAIPUR
                </div>
              </div>

              {/* Bottom Unfolding Flap */}
              <div ref={cardBottomRef} className="fr-card-flap fr-card-flap-bottom">
                <div className="fr-flap-face fr-flap-inner">
                  <p style={{ fontFamily: 'var(--font-serif)', fontSize: '12px', fontStyle: 'italic', color: '#5A2932' }}>
                    “In bloom together, for all the seasons to come.”
                  </p>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '7.5px', letterSpacing: '0.18em', color: '#C87B84', marginTop: '4px' }}>
                    — SCROLL TO EXPLORE OUR GARDEN —
                  </span>
                </div>
                <div className="fr-flap-face fr-flap-outer">
                  <span style={{ fontSize: '11px', letterSpacing: '0.35em', color: '#8D434D', opacity: 0.75 }}>
                    ❀ ❦ ❀
                  </span>
                </div>
              </div>
            </div>

            {/* Envelope Front Pocket with Watercolor Floral Corner */}
            <div ref={pocketRef} style={{ position: 'absolute', inset: 0, zIndex: 4, pointerEvents: 'none' }}>
              <div style={{ position: 'absolute', inset: 0, clipPath: 'polygon(0 0, 50% 50%, 0 100%)', background: 'linear-gradient(135deg, #FCEAE7 0%, #F3D5D6 100%)', borderRadius: '10px 0 0 10px' }} />
              <div style={{ position: 'absolute', inset: 0, clipPath: 'polygon(100% 0, 50% 50%, 100% 100%)', background: 'linear-gradient(225deg, #FFF2EF 0%, #F4D8D9 100%)', borderRadius: '0 10px 10px 0' }} />
              <div style={{ position: 'absolute', inset: 0, clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)', background: 'linear-gradient(0deg, #FFF7F4 0%, #F9DFDE 100%)', borderRadius: '0 0 10px 10px' }} />
              {/* Printed Peony Sprig on Pocket Bottom */}
              <svg viewBox="0 0 100 60" fill="none" style={{ position: 'absolute', left: '12px', bottom: '8px', width: '68px', opacity: 0.78 }} aria-hidden="true">
                <path d="M8,52 C26,38 44,24 66,14" stroke="#859A82" strokeWidth="1.4" />
                <circle cx="24" cy="40" r="10" fill="#E9A3AA" />
                <circle cx="24" cy="40" r="4.5" fill="#FCE7E9" />
                <circle cx="44" cy="28" r="7" fill="#F6D5C9" />
              </svg>
            </div>

            {/* Envelope Top Triangular Flap */}
            <div
              ref={flapRef}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '132px',
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                zIndex: 6,
                filter: 'drop-shadow(0 5px 12px rgba(45,16,22,0.22))',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, #FFF8F6 0%, #F5DADC 100%)',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  borderTop: '2px solid #D7A86E',
                }}
              >
                {/* Rose-Gold Monogram Wax Seal */}
                <div
                  ref={sealRef}
                  style={{
                    position: 'absolute',
                    top: '112px',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '58px',
                    height: '58px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle at 35% 35%, #F7D3D6 0%, #C97B84 52%, #8F454E 100%)',
                    boxShadow: '0 8px 22px rgba(38, 10, 16, 0.45), inset 0 2px 4px rgba(255,255,255,0.6), 0 0 22px rgba(240, 180, 188, 0.65)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    pointerEvents: 'auto',
                  }}
                >
                  <div style={{ width: '44px', height: '44px', borderRadius: '50%', border: '1.5px dashed rgba(255, 244, 245, 0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '14px', fontWeight: 700, color: '#FFFDFB' }}>A&amp;M</span>
                  </div>
                  <div style={{ position: 'absolute', inset: '-8px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,220,224,0.4) 0%, transparent 70%)', animation: 'frSealHalo 2.4s infinite ease-in-out', pointerEvents: 'none' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Realistic Left Supporting Hand (Blush Silk Sleeve + Gold Bangle) */}
          <div ref={handLeftRef} className="fr-hand-entity fr-hand-left">
            <svg viewBox="0 0 280 340" style={{ width: '100%', height: '100%', display: 'block' }} preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="frSkinL" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FDEDE3" />
                  <stop offset="40%" stopColor="#EBC4AD" />
                  <stop offset="100%" stopColor="#C1896C" />
                </linearGradient>
                <linearGradient id="frGoldJ" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF8E7" />
                  <stop offset="45%" stopColor="#E8C27A" />
                  <stop offset="100%" stopColor="#9A6F29" />
                </linearGradient>
                <linearGradient id="frBlushSleeveL" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D6959C" />
                  <stop offset="55%" stopColor="#B36D75" />
                  <stop offset="100%" stopColor="#7C4148" />
                </linearGradient>
                <filter id="frHandShadowL" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="-4" dy="8" stdDeviation="6" floodColor="rgba(35, 8, 14, 0.38)" />
                </filter>
              </defs>
              <g>
                <path d="M-20,360 L140,240 L160,265 L-10,380 Z" fill="url(#frBlushSleeveL)" />
                <path d="M125,230 L165,268" stroke="url(#frGoldJ)" strokeWidth="6" strokeLinecap="round" />
                <path d="M118,223 L158,261" stroke="url(#frGoldJ)" strokeWidth="2" strokeDasharray="3,3" />
              </g>
              <g>
                <ellipse cx="148" cy="245" rx="16" ry="24" transform="rotate(-38 148 245)" fill="none" stroke="url(#frGoldJ)" strokeWidth="5" />
                <circle cx="156" cy="232" r="3.5" fill="#FFFFFF" />
              </g>
              <g filter="url(#frHandShadowL)">
                <path d="M135,235 C150,210 165,185 180,170 C195,155 210,150 225,160 C238,170 240,195 230,220 C220,245 195,275 160,285 Z" fill="url(#frSkinL)" />
                <path d="M195,165 C205,150 220,152 230,165 C240,178 235,195 225,205" fill="none" stroke="#B87B5E" strokeWidth="12" strokeLinecap="round" />
                <path d="M185,180 C195,165 210,168 220,180 C230,192 225,208 215,218" fill="none" stroke="#B87B5E" strokeWidth="12" strokeLinecap="round" />
                <path d="M170,215 C185,195 205,178 228,172 C242,168 255,178 250,192 C245,205 228,218 208,232 C190,245 178,248 168,238 Z" fill="url(#frSkinL)" />
                <ellipse cx="242" cy="180" rx="6" ry="8" transform="rotate(35 242 180)" fill="#FCE9DE" opacity="0.85" />
              </g>
            </svg>
          </div>

          {/* Realistic Right Opening Hand (Rose Silk Sleeve + Ring) */}
          <div ref={handRightRef} className="fr-hand-entity fr-hand-right">
            <svg viewBox="0 0 320 380" style={{ width: '100%', height: '100%', display: 'block' }} preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="frSkinR" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FDEDE3" />
                  <stop offset="40%" stopColor="#EBC4AD" />
                  <stop offset="100%" stopColor="#C1896C" />
                </linearGradient>
                <linearGradient id="frBlushSleeveR" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#D6959C" />
                  <stop offset="55%" stopColor="#B36D75" />
                  <stop offset="100%" stopColor="#7C4148" />
                </linearGradient>
              </defs>
              <g>
                <path d="M340,360 L180,240 L160,265 L330,380 Z" fill="url(#frBlushSleeveR)" />
                <path d="M195,230 L155,268" stroke="url(#frGoldJ)" strokeWidth="6" strokeLinecap="round" />
                <path d="M202,223 L162,261" stroke="url(#frGoldJ)" strokeWidth="2" strokeDasharray="3,3" />
              </g>
              <g>
                <ellipse cx="172" cy="245" rx="16" ry="24" transform="rotate(38 172 245)" fill="none" stroke="url(#frGoldJ)" strokeWidth="5" />
                <circle cx="164" cy="232" r="3.5" fill="#FFFFFF" />
                <ellipse cx="112" cy="132" rx="4" ry="7" transform="rotate(-25 112 132)" fill="url(#frGoldJ)" />
              </g>
              <g filter="url(#frHandShadowL)">
                <path d="M185,235 C170,210 155,185 140,170 C125,155 105,155 90,170 C78,185 85,210 100,235 C120,265 145,280 180,285 Z" fill="url(#frSkinR)" />
                <path d="M128,160 C115,138 98,118 78,102 C66,92 50,104 56,118 C65,138 88,165 110,185 Z" fill="url(#frSkinR)" />
                <ellipse cx="64" cy="108" rx="5" ry="7" transform="rotate(-48 64 108)" fill="#FCE9DE" opacity="0.85" />
                <path d="M115,175 C102,150 82,130 65,115 C52,104 38,116 45,130 C55,152 78,182 100,202 Z" fill="url(#frSkinR)" />
                <ellipse cx="50" cy="120" rx="5" ry="7" transform="rotate(-42 50 120)" fill="#FCE9DE" opacity="0.85" />
                <path d="M150,215 C132,192 110,175 88,168 C74,164 62,176 68,190 C75,205 95,218 118,232 C135,244 148,246 156,236 Z" fill="url(#frSkinR)" />
                <ellipse cx="76" cy="176" rx="6" ry="8" transform="rotate(-35 76 176)" fill="#FCE9DE" opacity="0.85" />
              </g>
            </svg>
          </div>
        </div>

        {/* Floating Prompt */}
        <div
          ref={promptRef}
          style={{
            marginTop: '34px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(255, 245, 246, 0.16)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(246, 194, 198, 0.65)',
              padding: '10px 24px',
              borderRadius: '999px',
              boxShadow: '0 8px 25px rgba(0, 0, 0, 0.38)',
            }}
          >
            <span style={{ color: '#F7D3D6' }}>❀</span>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#FFFFFF' }}>
              Tap Wax Seal to Open Invitation
            </span>
            <span style={{ color: '#F7D3D6' }}>❀</span>
          </div>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '14px', fontStyle: 'italic', color: '#FADCD9', opacity: 0.9 }}>
            Unfold the floral invitation for Aarav &amp; Meera
          </p>
        </div>
      </div>
    </div>
  );
}
