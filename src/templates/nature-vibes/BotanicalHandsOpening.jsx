import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { playSoftChime } from '../../utils/audio';

/**
 * Botanical Opening Ceremony:
 * Two realistic hands unseal and open an ivory deckle envelope adorned with
 * sage-green botanical illustrations and a terracotta olive wax seal. Small
 * leaves stir gently across the seal as the unfolding invitation reveals Noah & Maya.
 */
export default function BotanicalHandsOpening({ onComplete }) {
  const [status, setStatus] = useState('idle');
  const stageRef = useRef(null);
  const envRef = useRef(null);
  const flapRef = useRef(null);
  const sealRef = useRef(null);
  const leavesGroupRef = useRef(null);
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
          .to(envRef.current, { y: -3.5, duration: 2.6, ease: 'sine.inOut' }, 0)
          .to(handLeftRef.current, { y: -2.5, rotate: -0.9, duration: 2.6, ease: 'sine.inOut' }, 0)
          .to(handRightRef.current, { y: -4, rotate: 1.2, duration: 2.4, ease: 'sine.inOut' }, 0);
      }
      if (leavesGroupRef.current) {
        gsap.to(leavesGroupRef.current.querySelectorAll('.nv-open-leaf'), {
          rotate: 6,
          y: -2,
          stagger: 0.25,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, stageRef);

    return () => ctx.revert();
  }, []);

  const handleOpen = () => {
    if (status !== 'idle') return;
    setStatus('opening');
    playSoftChime(493.88, 0.55);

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

    // 1. Hands steady envelope and break terracotta botanical seal
    tl.to(handRightRef.current, { x: -16, y: 12, rotate: -5, duration: 0.42, ease: 'power2.out' }, 0)
      .to(handLeftRef.current, { x: 8, y: 4, rotate: 2, duration: 0.42, ease: 'power2.out' }, 0)
      .to(
        sealRef.current,
        { scale: 1.16, opacity: 0, y: -12, duration: 0.36, ease: 'back.in(1.4)' },
        0.24
      )
      // Gently stir surrounding olive sprigs as flap lifts
      .to(
        leavesGroupRef.current?.querySelectorAll('.nv-open-leaf'),
        { y: -14, x: (i) => (i % 2 === 0 ? -10 : 10), rotate: (i) => (i % 2 === 0 ? -18 : 18), duration: 0.9, ease: 'power2.out' },
        0.4
      )
      // 2. Lift botanical envelope flap
      .to(
        flapRef.current,
        { rotateX: 178, duration: 0.72, ease: 'power2.inOut', transformOrigin: 'top center' },
        0.38
      )
      .set(flapRef.current, { zIndex: 1 }, 0.74)
      // 3. Draw inner deckled invitation upward
      .to(cardRef.current, { y: -125, duration: 0.72, ease: 'power3.out' }, 0.96)
      .to(handRightRef.current, { y: -92, x: -24, rotate: -8, duration: 0.72, ease: 'power3.out' }, 0.96)
      .set(cardRef.current, { zIndex: 18 }, 1.48)
      .to(cardRef.current, { y: 12, scale: 1.06, duration: 0.65, ease: 'power3.inOut' }, 1.52)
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
      // 4. Unfold top and bottom halves in dappled light
      .to(cardTopRef.current, { rotateX: 0, duration: 0.68, ease: 'power3.out' }, 2.02)
      .to(cardBottomRef.current, { rotateX: 0, duration: 0.68, ease: 'power3.out' }, 2.1)
      // 5. Transition into full orchard journey
      .to(stageRef.current, { opacity: 0, duration: 0.52, ease: 'power2.inOut' }, 3.08);
  };

  return (
    <div ref={stageRef} className="nv-open-stage">
      <button
        type="button"
        onClick={() => {
          playSoftChime(493.88, 0.4);
          onComplete();
        }}
        className="nv-sans"
        style={{
          position: 'absolute',
          top: 22,
          right: 22,
          background: 'rgba(255, 253, 248, 0.85)',
          border: '1px solid rgba(66, 84, 61, 0.28)',
          color: '#42543D',
          fontSize: 10,
          letterSpacing: '0.24em',
          textTransform: 'uppercase',
          padding: '7px 14px',
          borderRadius: 999,
          cursor: 'pointer',
          zIndex: 20,
        }}
      >
        Skip Intro
      </button>

      <div
        role="button"
        tabIndex={0}
        aria-label="Open botanical wedding envelope"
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
        <div ref={envRef} className="nv-assembly">
          <div className="nv-envelope">
            {/* Deep Sage Botanical Liner */}
            <div ref={linerRef} className="nv-sage-liner" />

            {/* Unfolding 3-Panel Botanical Paper Suite */}
            <div ref={cardRef} className="nv-card-packet">
              <div ref={cardTopRef} className="nv-card-flap nv-flap-top">
                <div className="nv-flap-face nv-flap-outer" />
                <div className="nv-flap-face nv-flap-inner">
                  <svg width="46" height="16" viewBox="0 0 46 16" fill="none">
                    <path d="M4 12 Q23 2 42 12" stroke="#42543D" strokeWidth="1" />
                    <ellipse cx="14" cy="7" rx="4" ry="2" transform="rotate(-25 14 7)" fill="#8CA282" />
                    <ellipse cx="32" cy="7" rx="4" ry="2" transform="rotate(25 32 7)" fill="#8CA282" />
                    <circle cx="23" cy="6" r="2.2" fill="#B67457" />
                  </svg>
                  <p
                    className="nv-sans"
                    style={{
                      margin: '4px 0 0',
                      fontSize: 8.5,
                      letterSpacing: '0.28em',
                      color: '#5F6C5A',
                      textTransform: 'uppercase',
                    }}
                  >
                    Botanical Vineyard Suite
                  </p>
                </div>
              </div>

              <div
                style={{
                  width: '100%',
                  height: '100%',
                  border: '1px solid rgba(66, 84, 61, 0.25)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '8px 14px',
                  textAlign: 'center',
                }}
              >
                <p
                  className="nv-sans"
                  style={{
                    margin: '0 0 6px',
                    fontSize: 8.5,
                    letterSpacing: '0.28em',
                    color: '#73886D',
                    textTransform: 'uppercase',
                  }}
                >
                  Together in Nature
                </p>
                <h2
                  className="nv-serif"
                  style={{
                    margin: 0,
                    fontSize: 'clamp(1.65rem, 4.6vw, 2.2rem)',
                    fontWeight: 500,
                    color: '#2C3829',
                    lineHeight: 1.05,
                  }}
                >
                  Noah &amp; Maya
                </h2>
              </div>

              <div ref={cardBottomRef} className="nv-card-flap nv-flap-bottom">
                <div className="nv-flap-face nv-flap-outer" />
                <div className="nv-flap-face nv-flap-inner">
                  <p
                    className="nv-serif"
                    style={{
                      margin: 0,
                      fontSize: 12.5,
                      fontStyle: 'italic',
                      color: '#42543D',
                    }}
                  >
                    September 18, 2027 · Nandi Hills Estate
                  </p>
                </div>
              </div>
            </div>

            {/* Front Ivory Envelope Pocket with Green Botanical Sprigs */}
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
              <svg viewBox="0 0 344 226" width="100%" height="100%" style={{ display: 'block' }}>
                <polygon points="0,0 172,118 0,226" fill="#F6F0E4" />
                <polygon points="344,0 172,118 344,226" fill="#F2EAD9" />
                <polygon points="0,226 172,102 344,226" fill="#FAF6EB" />
                <polyline
                  points="0,226 172,102 344,226"
                  fill="none"
                  stroke="#9AA992"
                  strokeWidth="1"
                />
                {/* Fine Green Botanical Illustration Left & Right */}
                <g ref={leavesGroupRef}>
                  <g className="nv-open-leaf" style={{ transformOrigin: '36px 190px' }}>
                    <path d="M22 212 Q44 176 74 162" fill="none" stroke="#42543D" strokeWidth="1.2" />
                    <ellipse cx="44" cy="182" rx="10" ry="4.5" transform="rotate(-38 44 182)" fill="#7F9777" />
                    <ellipse cx="58" cy="172" rx="9" ry="4" transform="rotate(-15 58 172)" fill="#9EB296" />
                    <ellipse cx="32" cy="198" rx="8" ry="3.8" transform="rotate(14 32 198)" fill="#667E5F" />
                  </g>
                  <g className="nv-open-leaf" style={{ transformOrigin: '308px 190px' }}>
                    <path d="M322 212 Q300 176 270 162" fill="none" stroke="#42543D" strokeWidth="1.2" />
                    <ellipse cx="300" cy="182" rx="10" ry="4.5" transform="rotate(38 300 182)" fill="#7F9777" />
                    <ellipse cx="286" cy="172" rx="9" ry="4" transform="rotate(15 286 172)" fill="#9EB296" />
                    <ellipse cx="312" cy="198" rx="8" ry="3.8" transform="rotate(-14 312 198)" fill="#667E5F" />
                  </g>
                </g>
              </svg>
            </div>

            {/* Hinged Ivory Top Flap + Terracotta Wax Seal */}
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
                <polygon
                  points="0,0 344,0 172,126"
                  fill="#FDF9F0"
                  stroke="#C9BFA9"
                  strokeWidth="1"
                />
                {/* Delicate Olive Wreath Etched on Top Flap */}
                <path d="M126 32 Q172 52 218 32" fill="none" stroke="#7F9777" strokeWidth="0.9" />
                <ellipse cx="144" cy="36" rx="6" ry="2.6" transform="rotate(18 144 36)" fill="#9EB296" />
                <ellipse cx="200" cy="36" rx="6" ry="2.6" transform="rotate(-18 200 36)" fill="#9EB296" />
              </svg>

              {/* Terracotta Botanical Seal */}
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
                  background: 'radial-gradient(circle at 35% 30%, #CE8E70 0%, #B06C4E 70%, #8B4E34 100%)',
                  border: '1.5px solid rgba(255, 250, 240, 0.72)',
                  boxShadow: '0 8px 20px rgba(94, 67, 44, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  pointerEvents: 'auto',
                }}
              >
                <span
                  className="nv-serif"
                  style={{ fontSize: 12.5, letterSpacing: '0.08em', color: '#FAF7F0', fontWeight: 600 }}
                >
                  N&amp;M
                </span>
              </div>
            </div>
          </div>

          {/* Left Realistic Hand (Oatmeal Linen Cuff) */}
          <div ref={handLeftRef} className="nv-hand nv-hand-left">
            <svg viewBox="0 0 280 340" style={{ width: '100%', height: '100%', display: 'block' }}>
              <defs>
                <linearGradient id="nvSkinL" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F8E2D4" />
                  <stop offset="50%" stopColor="#E1B299" />
                  <stop offset="100%" stopColor="#B88065" />
                </linearGradient>
                <linearGradient id="nvCuffL" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#DFD5C2" />
                  <stop offset="100%" stopColor="#BFB197" />
                </linearGradient>
              </defs>
              <path d="M-20,360 L140,240 L160,265 L-10,380 Z" fill="url(#nvCuffL)" />
              <path
                d="M135,235 C150,210 165,185 180,170 C195,155 210,150 225,160 C238,170 240,195 230,220 C220,245 195,275 160,285 Z"
                fill="url(#nvSkinL)"
              />
              <path
                d="M170,215 C185,195 205,178 228,172 C242,168 255,178 250,192 C245,205 228,218 208,232 C190,245 178,248 168,238 Z"
                fill="url(#nvSkinL)"
              />
            </svg>
          </div>

          {/* Right Unsealing Hand */}
          <div ref={handRightRef} className="nv-hand nv-hand-right">
            <svg viewBox="0 0 320 380" style={{ width: '100%', height: '100%', display: 'block' }}>
              <defs>
                <linearGradient id="nvSkinR" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#F8E2D4" />
                  <stop offset="50%" stopColor="#E1B299" />
                  <stop offset="100%" stopColor="#B88065" />
                </linearGradient>
                <linearGradient id="nvCuffR" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#4F634A" />
                  <stop offset="100%" stopColor="#354431" />
                </linearGradient>
              </defs>
              <path d="M340,360 L180,240 L160,265 L330,380 Z" fill="url(#nvCuffR)" />
              <path
                d="M185,235 C170,210 155,185 140,170 C125,155 105,155 90,170 C78,185 85,210 100,235 C120,265 145,280 180,285 Z"
                fill="url(#nvSkinR)"
              />
              <path
                d="M128,160 C115,138 98,118 78,102 C66,92 50,104 56,118 C65,138 88,165 110,185 Z"
                fill="url(#nvSkinR)"
              />
              <path
                d="M115,175 C102,150 82,130 65,115 C52,104 38,116 45,130 C55,152 78,182 100,202 Z"
                fill="url(#nvSkinR)"
              />
              <path
                d="M150,215 C132,192 110,175 88,168 C74,164 62,176 68,190 C75,205 95,218 118,232 C135,244 148,246 156,236 Z"
                fill="url(#nvSkinR)"
              />
            </svg>
          </div>
        </div>

        {/* Prompt */}
        <div ref={promptRef} style={{ marginTop: 34, textAlign: 'center' }}>
          <div
            className="nv-sans"
            style={{
              display: 'inline-block',
              padding: '10px 26px',
              borderRadius: 999,
              border: '1px solid rgba(66, 84, 61, 0.35)',
              background: 'rgba(255, 253, 248, 0.85)',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#42543D',
            }}
          >
            Tap Terracotta Seal To Unfold
          </div>
          <p
            className="nv-serif"
            style={{
              margin: '10px 0 0',
              fontSize: 15,
              fontStyle: 'italic',
              color: '#5F6C5A',
            }}
          >
            Botanical Vineyard Edition — Noah &amp; Maya
          </p>
        </div>
      </div>
    </div>
  );
}
