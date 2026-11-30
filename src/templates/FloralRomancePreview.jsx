import React, { useRef, useState } from 'react';
import { Heart } from 'lucide-react';
import ParticleCanvas from '../components/shared/ParticleCanvas';
import PhotoLightbox from '../components/shared/PhotoLightbox';
import LottieCrest from '../components/shared/LottieCrest';
import { WEDDING_SUITES } from '../data/weddingSuites';
import { usePreviewScroller } from '../utils/usePreviewScroller';
import FloralHandsOpening from './floral-romance/FloralHandsOpening';
import {
  FloralBorderDivider,
  GardenButterflies,
  WatercolorFloralCorner,
} from './floral-romance/FloralDecorations';
import CoupleIntroSection from './floral-romance/CoupleIntroSection';
import InvitationLetterSection from './floral-romance/InvitationLetterSection';
import FloralCalendarSection from './floral-romance/FloralCalendarSection';
import FloralClockSection from './floral-romance/FloralClockSection';
import GardenRoadVenueSection from './floral-romance/GardenRoadVenueSection';
import FloralAlbumSection from './floral-romance/FloralAlbumSection';
import BloomingBlessingSection from './floral-romance/BloomingBlessingSection';
import './floral-romance/floralRomance.css';

const SUITE = WEDDING_SUITES['floral-romance'];
const FLORAL_PHOTOS = SUITE.photos;

export default function FloralRomancePreview() {
  const [introDone, setIntroDone] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [petalBurstKey, setPetalBurstKey] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const rootRef = useRef(null);
  const scroller = usePreviewScroller(rootRef, introDone);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  return (
    <div ref={rootRef} className="fr-garden-root" onMouseMove={handleMouseMove}>
      {!introDone ? (
        <FloralHandsOpening onComplete={() => setIntroDone(true)} />
      ) : (
        <div style={{ position: 'relative', animation: 'pageFadeIn 0.7s ease both' }}>
          {/* Continuous Falling Rose Petals + Transition Petal Bursts */}
          <ParticleCanvas key={petalBurstKey} mode="petals" active />

          {/* Occasional Flying Butterflies */}
          <GardenButterflies />

          {/* Interactive Watercolor Floral Borders Responding to Mouse Movement */}
          <WatercolorFloralCorner position="tl" mouse={mouse} size={185} />
          <WatercolorFloralCorner position="tr" mouse={mouse} size={185} />

          {/* 1. Couple Introduction (Opposite Sliding Frames + Blooming Rose + Names) */}
          <CoupleIntroSection
            scroller={scroller}
            mouse={mouse}
            onPhotoClick={(idx) => setLightboxIdx(idx)}
            onReplayIntro={() => setIntroDone(false)}
          />

          <FloralBorderDivider mouse={mouse} />

          {/* 2. Invitation Message (Floral Envelope + Falling Petal + Handwriting Reveal) */}
          <InvitationLetterSection
            scroller={scroller}
            onPetalTransition={() => setPetalBurstKey((k) => k + 1)}
          />

          <FloralBorderDivider mouse={mouse} />

          {/* 3. Wedding Date (Growing Flower Garden Around Calendar) */}
          <FloralCalendarSection scroller={scroller} />

          <FloralBorderDivider mouse={mouse} />

          {/* 4. Countdown (Large Floral Clock + Rotating Petals + Circular Wreath Numbers) */}
          <FloralClockSection />

          <FloralBorderDivider mouse={mouse} />

          {/* 5. Venue (Vintage Wedding Car on Curved Garden Road + Blooming Roadside Flowers) */}
          <GardenRoadVenueSection
            scroller={scroller}
            onPetalTransition={() => setPetalBurstKey((k) => k + 1)}
          />

          <FloralBorderDivider mouse={mouse} />

          {/* 6. Interactive Flower-Shaped Photo Album */}
          <FloralAlbumSection
            photos={FLORAL_PHOTOS}
            onOpenLightbox={(idx) => setLightboxIdx(idx)}
          />

          <FloralBorderDivider mouse={mouse} />

          {/* 7. Final Blessing & RSVP (Closed Bud Blooming Into Full Mandala) */}
          <BloomingBlessingSection
            scroller={scroller}
            onPetalTransition={() => setPetalBurstKey((k) => k + 1)}
          />

          <footer style={{ position: 'relative', textAlign: 'center', padding: '12px 20px 44px', color: '#8D434D' }}>
            <LottieCrest color="#C87B84" size={24} style={{ marginBottom: 4 }} />
            <Heart size={15} style={{ margin: '0 auto 6px' }} />
            <p style={{ fontStyle: 'italic' }}>{SUITE.coupleNames} — Floral Romance Garden by WEDORA</p>
          </footer>
        </div>
      )}

      <PhotoLightbox
        photos={FLORAL_PHOTOS}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}
