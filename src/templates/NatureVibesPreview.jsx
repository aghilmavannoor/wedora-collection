import React, { useRef, useState } from 'react';
import PhotoLightbox from '../components/shared/PhotoLightbox';
import { WEDDING_SUITES } from '../data/weddingSuites';
import { usePreviewScroller } from '../utils/usePreviewScroller';
import NatureAtmosphereCanvas from './nature-vibes/NatureAtmosphereCanvas';
import BotanicalHandsOpening from './nature-vibes/BotanicalHandsOpening';
import NatureCoupleIntro from './nature-vibes/NatureCoupleIntro';
import NatureParchmentLetter from './nature-vibes/NatureParchmentLetter';
import NatureTreeCalendarSection from './nature-vibes/NatureTreeCalendarSection';
import NatureWoodClockSection from './nature-vibes/NatureWoodClockSection';
import NatureCountrysideVenueSection from './nature-vibes/NatureCountrysideVenueSection';
import NatureOrganicGallerySection from './nature-vibes/NatureOrganicGallerySection';
import NatureSeedBlessingSection from './nature-vibes/NatureSeedBlessingSection';
import './nature-vibes/natureVibes.css';

const SUITE = WEDDING_SUITES['nature-vibes'];
const NATURE_PHOTOS = SUITE.photos;
const ECO_GUIDE = SUITE.ecoGuide;
const VINEYARD_STEPS = SUITE.vineyardSteps;

export default function NatureVibesPreview() {
  const rootRef = useRef(null);
  const [unfolded, setUnfolded] = useState(false);
  const scroller = usePreviewScroller(rootRef, unfolded);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const handleOpenComplete = () => {
    setUnfolded(true);
    if (scroller) {
      scroller.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleReplay = () => {
    setUnfolded(false);
    setScroller(null);
    if (scroller) {
      scroller.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <div ref={rootRef} className="nv-root">
      {/* Persistent Sunlight Shift, Drifting Leaves, Flying Birds & Ripple Canvas */}
      <NatureAtmosphereCanvas scroller={scroller} />

      {!unfolded ? (
        <BotanicalHandsOpening onComplete={handleOpenComplete} />
      ) : (
        <>
          {/* Section 1: Natural Portrait Frames + Growing Branches & Center Blossom */}
          <NatureCoupleIntro
            scroller={scroller}
            onReplayOpening={handleReplay}
            onOpenPhoto={(idx) => setLightboxIdx(idx)}
          />

          {/* Section 2: Natural Parchment Letter Resting on Wood Surface */}
          <NatureParchmentLetter
            scroller={scroller}
            vineyardSteps={VINEYARD_STEPS}
            ecoGuide={ECO_GUIDE}
          />

          {/* Section 3: Ancient Tree With Hanging Calendar Ornament & Wood Sign */}
          <NatureTreeCalendarSection scroller={scroller} />

          {/* Section 4: Rotating Wooden Ring Sundial Countdown */}
          <NatureWoodClockSection scroller={scroller} />

          {/* Section 5: Countryside Hills, Vintage Car & Estate Signboard */}
          <NatureCountrysideVenueSection scroller={scroller} />

          {/* Section 6: Horizontal Scrolling Organic Photo Gallery */}
          <NatureOrganicGallerySection
            scroller={scroller}
            photos={NATURE_PHOTOS}
            onOpenPhoto={(idx) => setLightboxIdx(idx)}
          />

          {/* Section 7: Sprouting Seed Tree Canopy, Blessing & RSVP */}
          <NatureSeedBlessingSection scroller={scroller} />

          <PhotoLightbox
            photos={NATURE_PHOTOS}
            activeIndex={lightboxIdx}
            onClose={() => setLightboxIdx(null)}
            onChangeIndex={setLightboxIdx}
          />
        </>
      )}
    </div>
  );
}
