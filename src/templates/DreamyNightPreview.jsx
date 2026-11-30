import React, { useEffect, useRef, useState } from 'react';
import PhotoLightbox from '../components/shared/PhotoLightbox';
import { WEDDING_SUITES } from '../data/weddingSuites';
import { usePreviewScroller } from '../utils/usePreviewScroller';
import CelestialSkyCanvas from './dreamy-night/CelestialSkyCanvas';
import MidnightHandsOpening from './dreamy-night/MidnightHandsOpening';
import NightCoupleIntro from './dreamy-night/NightCoupleIntro';
import NightQuillLetter from './dreamy-night/NightQuillLetter';
import NightMoonDateSection from './dreamy-night/NightMoonDateSection';
import NightAstronomicalClock from './dreamy-night/NightAstronomicalClock';
import NightCarriageVenueSection from './dreamy-night/NightCarriageVenueSection';
import NightCircularGallery from './dreamy-night/NightCircularGallery';
import NightFinalConstellation from './dreamy-night/NightFinalConstellation';
import './dreamy-night/dreamyNight.css';

const SUITE = WEDDING_SUITES['dreamy-night'];
const NIGHT_PHOTOS = SUITE.photos;
const MOON_PHASES = SUITE.moonPhases;
const NIGHT_CHAPTERS = SUITE.chapters;

export default function DreamyNightPreview() {
  const rootRef = useRef(null);
  const cursorGlowRef = useRef(null);

  const [lit, setLit] = useState(false);
  const scroller = usePreviewScroller(rootRef, lit);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  // Subtle champagne cursor glow on fine-pointer desktops
  useEffect(() => {
    if (!lit || typeof window === 'undefined') return undefined;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    const glow = cursorGlowRef.current;
    if (!glow) return undefined;
    glow.classList.add('active');

    const handleMove = (e) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      glow.classList.remove('active');
    };
  }, [lit]);

  const handleOpenComplete = () => {
    setLit(true);
    if (scroller) {
      scroller.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleReplay = () => {
    setLit(false);
    setScroller(null);
    if (scroller) {
      scroller.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <div ref={rootRef} className="dn-root">
      {/* Persistent Interactive Starfield, Moonlight Drift, Shooting Stars & Cursor Constellations */}
      <CelestialSkyCanvas scroller={scroller} />

      {!lit ? (
        <MidnightHandsOpening onComplete={handleOpenComplete} />
      ) : (
        <>
          <div ref={cursorGlowRef} className="dn-cursor-glow" aria-hidden="true" />

          {/* Section 1: Glowing Circular Frames, Travelling Stars & Heart Constellation */}
          <NightCoupleIntro
            scroller={scroller}
            onReplayOpening={handleReplay}
            onOpenPhoto={(idx) => setLightboxIdx(idx)}
          />

          {/* Section 2: Golden Quill Writing Across Dark Indigo Parchment */}
          <NightQuillLetter scroller={scroller} chapters={NIGHT_CHAPTERS} />

          {/* Section 3: Animated Moon, Rotating Celestial Calendar & Date Stars */}
          <NightMoonDateSection
            scroller={scroller}
            moonPhases={MOON_PHASES}
            photos={NIGHT_PHOTOS}
            onOpenPhoto={(idx) => setLightboxIdx(idx)}
          />

          {/* Section 4: Astronomical Clock with Golden Rings & Moon Phase */}
          <NightAstronomicalClock scroller={scroller} />

          {/* Section 5: Golden Carriage Beneath Starry Sky & Dotted Constellation Route */}
          <NightCarriageVenueSection scroller={scroller} />

          {/* Section 6: Circular Iris Night-Gallery with Light Trails */}
          <NightCircularGallery
            scroller={scroller}
            photos={NIGHT_PHOTOS}
            onOpenPhoto={(idx) => setLightboxIdx(idx)}
          />

          {/* Section 7: Gathering Stars Constellation, Final Blessing & RSVP */}
          <NightFinalConstellation scroller={scroller} />

          <PhotoLightbox
            photos={NIGHT_PHOTOS}
            activeIndex={lightboxIdx}
            onClose={() => setLightboxIdx(null)}
            onChangeIndex={setLightboxIdx}
          />
        </>
      )}
    </div>
  );
}
