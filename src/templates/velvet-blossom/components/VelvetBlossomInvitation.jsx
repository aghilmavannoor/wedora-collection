import React, { useCallback, useEffect, useRef, useState } from 'react';
import { INVITATION_CONFIG } from '../data/invitationConfig';
import OpeningCurtain from './OpeningCurtain';
import FloatingNav, { MusicEqualizerButton } from './FloatingNav';
import HeroSection from './HeroSection';
import CoupleSection from './CoupleSection';
import StorySection from './StorySection';
import CountdownBand from './CountdownBand';
import EventsSection from './EventsSection';
import GallerySection from './GallerySection';
import VenueSection from './VenueSection';
import RsvpSection from './RsvpSection';
import ClosingSection from './ClosingSection';
import {
  playOpenBloomChord,
  startAmbientMusic,
  stopAmbientMusic,
} from '../utils/audio';

const TRACKED_SECTIONS = [
  'vb-home',
  'vb-couple',
  'vb-story',
  'vb-events',
  'vb-gallery',
  'vb-venue',
  'vb-rsvp',
];

/**
 * Reusable Wedding Invitation Component — Design 02 ("Velvet Blossom").
 * Works both as a standalone full-screen website and embedded inside WEDORA PreviewStage.
 */
export default function VelvetBlossomInvitation({
  config = INVITATION_CONFIG,
  assetBase = '',
  embedded = false,
  skipCoverInitially = false,
}) {
  const [coverDismissed, setCoverDismissed] = useState(skipCoverInitially);
  const [activeSection, setActiveSection] = useState('vb-home');
  const [musicPlaying, setMusicPlaying] = useState(false);
  const rootRef = useRef(null);

  const resolveAsset = useCallback(
    (imgPath) => {
      if (!assetBase) return imgPath;
      return imgPath.replace(/^\/images\//, `${assetBase.replace(/\/$/, '')}/`);
    },
    [assetBase]
  );

  const handleCurtainOpened = useCallback(() => {
    setCoverDismissed(true);
    playOpenBloomChord();
    const started = startAmbientMusic();
    setMusicPlaying(started);
  }, []);

  const handleToggleMusic = useCallback(() => {
    setMusicPlaying((prev) => {
      if (prev) {
        stopAmbientMusic();
        return false;
      }
      return startAmbientMusic();
    });
  }, []);

  const handleReplayCover = useCallback(() => {
    stopAmbientMusic();
    setMusicPlaying(false);
    setCoverDismissed(false);
    if (!embedded && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [embedded]);

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && musicPlaying) {
        stopAmbientMusic();
        setMusicPlaying(false);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      stopAmbientMusic();
    };
  }, [musicPlaying]);

  useEffect(() => {
    if (!coverDismissed) return;
    const observers = [];
    TRACKED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { threshold: 0.3 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [coverDismissed]);

  return (
    <div
      ref={rootRef}
      className="vb-root"
      style={
        !coverDismissed
          ? {
              height: embedded ? '80vh' : '100vh',
              overflow: 'hidden',
            }
          : undefined
      }
    >
      {!coverDismissed && (
        <OpeningCurtain
          config={config}
          embedded={embedded}
          onOpened={handleCurtainOpened}
        />
      )}

      {coverDismissed && (
        <FloatingNav
          config={config}
          activeSection={activeSection}
          onNavigate={scrollToSection}
          onReplayCover={handleReplayCover}
          embedded={embedded}
        />
      )}

      <main>
        <HeroSection
          config={config}
          resolveAsset={resolveAsset}
          onScrollToCouple={() => scrollToSection('vb-couple')}
        />

        <CoupleSection config={config} resolveAsset={resolveAsset} />

        <StorySection config={config} resolveAsset={resolveAsset} />

        <CountdownBand config={config} />

        <EventsSection
          config={config}
          onJumpToVenue={() => scrollToSection('vb-venue')}
        />

        <GallerySection config={config} resolveAsset={resolveAsset} />

        <VenueSection config={config} />

        <RsvpSection config={config} />
      </main>

      <ClosingSection
        config={config}
        onScrollTop={() => scrollToSection('vb-home')}
      />

      {coverDismissed && (
        <MusicEqualizerButton
          musicPlaying={musicPlaying}
          onToggleMusic={handleToggleMusic}
          embedded={embedded}
        />
      )}
    </div>
  );
}
