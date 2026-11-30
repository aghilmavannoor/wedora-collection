import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { DESIGN_CATEGORIES, INVITATION_DESIGNS } from './data/designs';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CollectionGrid from './components/CollectionGrid';
import Footer from './components/Footer';
import PreviewStage from './components/PreviewStage';
import VelvetBlossomInvitation from './templates/velvet-blossom/components/VelvetBlossomInvitation';
import { INVITATION_CONFIG } from './templates/velvet-blossom/data/invitationConfig';
import './templates/velvet-blossom/styles/invitation.css';

function getDesignIdFromHash() {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  if (!hash.startsWith('#preview/')) return null;
  const id = hash.replace('#preview/', '').trim();
  return INVITATION_DESIGNS.some((d) => d.id === id) ? id : null;
}

function isStandaloneVelvetRoute() {
  if (typeof window === 'undefined') return false;
  const cleanPath = window.location.pathname.replace(/\/+$/, '');
  return cleanPath === '/velvet-blossom';
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All Designs');
  const [previewDesignId, setPreviewDesignId] = useState(() => getDesignIdFromHash());
  const standaloneVelvet = useMemo(() => isStandaloneVelvetRoute(), []);

  useEffect(() => {
    if (standaloneVelvet) {
      document.title = `${INVITATION_CONFIG.couple.groomFirst} & ${INVITATION_CONFIG.couple.brideFirst} — Wedding Invitation | WEDORA`;
    }
  }, [standaloneVelvet]);

  // Sync URL hash for natural browser Back/Forward navigation
  useEffect(() => {
    const onHashChange = () => {
      setPreviewDesignId(getDesignIdFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openPreview = useCallback((designId) => {
    setPreviewDesignId(designId);
    const targetHash = `#preview/${designId}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
  }, []);

  const closePreview = useCallback(() => {
    setPreviewDesignId(null);
    if (window.location.hash.startsWith('#preview/')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  // Category counts for pill badges
  const categoryCounts = useMemo(() => {
    const counts = { 'All Designs': INVITATION_DESIGNS.length };
    DESIGN_CATEGORIES.forEach((cat) => {
      if (cat !== 'All Designs') {
        counts[cat] = INVITATION_DESIGNS.filter((d) => d.categories.includes(cat)).length;
      }
    });
    return counts;
  }, []);

  // Filtered designs matching selected category
  const filteredDesigns = useMemo(() => {
    if (activeCategory === 'All Designs') return INVITATION_DESIGNS;
    return INVITATION_DESIGNS.filter((d) => d.categories.includes(activeCategory));
  }, [activeCategory]);

  // Guided one-by-one tour starts from the first currently displayed design
  const startOneByOneTour = useCallback(() => {
    const first = filteredDesigns[0] || INVITATION_DESIGNS[0];
    if (first) openPreview(first.id);
  }, [filteredDesigns, openPreview]);

  if (standaloneVelvet) {
    return (
      <VelvetBlossomInvitation
        config={INVITATION_CONFIG}
        assetBase="/images/design02"
      />
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="paper-grain" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar
          onStartTour={startOneByOneTour}
          designCount={INVITATION_DESIGNS.length}
        />

        <main style={{ flex: 1 }}>
          <HeroSection
            onStartTour={startOneByOneTour}
            totalDesigns={INVITATION_DESIGNS.length}
          />

          <CollectionGrid
            designs={filteredDesigns}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            categoryCounts={categoryCounts}
            onPreviewDesign={openPreview}
            onStartTour={startOneByOneTour}
          />
        </main>

        <Footer />

        {previewDesignId && (
          <PreviewStage
            designs={INVITATION_DESIGNS}
            activeDesignId={previewDesignId}
            onSelectDesign={openPreview}
            onClose={closePreview}
          />
        )}
      </div>
    </MotionConfig>
  );
}
