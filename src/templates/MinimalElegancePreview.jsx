import React, { useEffect, useRef, useState } from 'react';
import PhotoLightbox from '../components/shared/PhotoLightbox';
import { WEDDING_SUITES } from '../data/weddingSuites';
import { usePreviewScroller } from '../utils/usePreviewScroller';
import MinimalHandsOpening from './minimal-elegance/MinimalHandsOpening';
import MinimalCoupleIntro from './minimal-elegance/MinimalCoupleIntro';
import MinimalMessageSection from './minimal-elegance/MinimalMessageSection';
import MinimalDateSection from './minimal-elegance/MinimalDateSection';
import MinimalSplitFlapCountdown from './minimal-elegance/MinimalSplitFlapCountdown';
import MinimalVenueRoadSection from './minimal-elegance/MinimalVenueRoadSection';
import MinimalHorizontalGallery from './minimal-elegance/MinimalHorizontalGallery';
import MinimalBlessingSection from './minimal-elegance/MinimalBlessingSection';
import './minimal-elegance/minimalElegance.css';

const SUITE = WEDDING_SUITES['minimal-elegance'];
const MINIMAL_PHOTOS = SUITE.photos;
const SCHEDULE = SUITE.schedule;

export default function MinimalElegancePreview() {
  const rootRef = useRef(null);
  const progressBarRef = useRef(null);
  const cursorRef = useRef(null);

  const [opened, setOpened] = useState(false);
  const scroller = usePreviewScroller(rootRef, opened);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  // Sophisticated top scroll progress indicator bar
  useEffect(() => {
    if (!opened) return undefined;
    const target = scroller || window;

    const updateProgress = () => {
      if (!progressBarRef.current) return;
      let ratio = 0;
      if (scroller) {
        const max = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
        ratio = Math.min(1, Math.max(0, scroller.scrollTop / max));
      } else {
        const max = Math.max(
          1,
          document.documentElement.scrollHeight - document.documentElement.clientHeight
        );
        ratio = Math.min(1, Math.max(0, window.scrollY / max));
      }
      progressBarRef.current.style.transform = `scaleX(${ratio})`;
    };

    updateProgress();
    target.addEventListener('scroll', updateProgress, { passive: true });
    return () => target.removeEventListener('scroll', updateProgress);
  }, [opened, scroller]);

  // Minimal desktop cursor ring
  useEffect(() => {
    if (!opened || typeof window === 'undefined') return undefined;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    const ring = cursorRef.current;
    if (!ring) return undefined;
    ring.classList.add('active');

    const moveCursor = (e) => {
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
      const interactive = e.target?.closest?.('[data-me-interactive="true"], a, button');
      if (interactive) {
        ring.style.width = '44px';
        ring.style.height = '44px';
        ring.style.borderColor = '#161513';
      } else {
        ring.style.width = '24px';
        ring.style.height = '24px';
        ring.style.borderColor = 'rgba(158, 131, 84, 0.65)';
      }
    };

    window.addEventListener('mousemove', moveCursor, { passive: true });
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      ring.classList.remove('active');
    };
  }, [opened]);

  const handleOpenComplete = () => {
    setOpened(true);
    if (scroller) {
      scroller.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleReplay = () => {
    setOpened(false);
    setScroller(null);
    if (scroller) {
      scroller.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <div ref={rootRef} className="me-root">
      {!opened ? (
        <MinimalHandsOpening onComplete={handleOpenComplete} />
      ) : (
        <>
          {/* Minimal Scroll Progress Hairline */}
          <div
            aria-hidden="true"
            style={{
              position: 'sticky',
              top: 0,
              left: 0,
              right: 0,
              height: 2,
              background: 'rgba(22, 21, 19, 0.08)',
              zIndex: 50,
            }}
          >
            <div
              ref={progressBarRef}
              style={{
                height: '100%',
                width: '100%',
                background: 'var(--me-gold)',
                transform: 'scaleX(0)',
                transformOrigin: 'left center',
              }}
            />
          </div>

          {/* Minimal Cursor Follower Ring (Desktop Fine Pointer) */}
          <div ref={cursorRef} className="me-cursor-ring" aria-hidden="true" />

          {/* Section 1: Couple Introduction — Split Panels Sliding into Single Alignment */}
          <MinimalCoupleIntro
            scroller={scroller}
            onReplayOpening={handleReplay}
            onOpenPhoto={(idx) => setLightboxIdx(idx)}
          />

          {/* Section 2: Invitation Message & Progressive Schedule Alongside Drawing Line */}
          <MinimalMessageSection scroller={scroller} schedule={SCHEDULE} />

          {/* Section 3: Wedding Date — Assembling Giant Typography & Minimal Calendar */}
          <MinimalDateSection scroller={scroller} />

          {/* Section 4: Oversized Split-Flap Mechanical Countdown */}
          <MinimalSplitFlapCountdown scroller={scroller} />

          {/* Section 5: Minimal Illustrated Road & Arrival Venue Reveal */}
          <MinimalVenueRoadSection scroller={scroller} />

          {/* Section 6: Horizontal Editorial Gallery with Overlapping Captions & Scroll Zoom */}
          <MinimalHorizontalGallery
            scroller={scroller}
            photos={MINIMAL_PHOTOS}
            onOpenPhoto={(idx) => setLightboxIdx(idx)}
          />

          {/* Section 7: Gradual Typeset Closing Blessing, Gold Hairline & Minimal RSVP */}
          <MinimalBlessingSection scroller={scroller} />

          <PhotoLightbox
            photos={MINIMAL_PHOTOS}
            activeIndex={lightboxIdx}
            onClose={() => setLightboxIdx(null)}
            onChangeIndex={setLightboxIdx}
          />
        </>
      )}
    </div>
  );
}
