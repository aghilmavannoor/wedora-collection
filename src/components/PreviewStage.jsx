import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Monitor,
  Smartphone,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { getWedoraWhatsappUrl } from '../data/designs';
import { TEMPLATE_COMPONENTS } from '../templates';
import LottieCrest from './shared/LottieCrest';

/**
 * Full-screen interactive Live Preview Stage.
 * Renders the real working wedding invitation for the selected model,
 * supports stepping through models one by one (Prev / Next),
 * offers a desktop/mobile viewport preview toggle, and provides a clear
 * Back to Collection action.
 */
export default function PreviewStage({
  designs,
  activeDesignId,
  onSelectDesign,
  onClose,
}) {
  const [viewportMode, setViewportMode] = useState('desktop'); // 'desktop' | 'mobile'
  const scrollRef = useRef(null);

  const currentIndex = designs.findIndex((d) => d.id === activeDesignId);
  const design = designs[currentIndex] || designs[0];
  const prevDesign = designs[(currentIndex - 1 + designs.length) % designs.length];
  const nextDesign = designs[(currentIndex + 1) % designs.length];

  const ActiveTemplate = TEMPLATE_COMPONENTS[design.id];

  // Reset scroll to top whenever switching to another invitation model
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [design.id]);

  // Notify GSAP ScrollTrigger listeners when switching between desktop and mobile viewports
  useEffect(() => {
    const id = setTimeout(() => {
      window.dispatchEvent(new CustomEvent('wedora:viewport-change', { detail: viewportMode }));
    }, 60);
    return () => clearTimeout(id);
  }, [viewportMode, design.id]);

  // Keyboard navigation: Escape closes preview, Left/Right steps between models
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'SELECT') {
        onSelectDesign(nextDesign.id);
      } else if (e.key === 'ArrowLeft' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'SELECT') {
        onSelectDesign(prevDesign.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, onSelectDesign, prevDesign.id, nextDesign.id]);

  // Lock background page scroll while preview overlay is open
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Live preview of Design ${design.number}: ${design.name}`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        display: 'flex',
        flexDirection: 'column',
        background: '#1E1610',
        animation: 'pageFadeIn 0.3s ease both',
      }}
    >
      {/* Persistent Top Control Bar */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          padding: '10px 14px',
          background: 'rgba(250, 244, 235, 0.97)',
          borderBottom: '1px solid var(--gold-border-strong)',
          boxShadow: '0 6px 24px rgba(24, 15, 10, 0.25)',
          flexWrap: 'wrap',
          zIndex: 5,
        }}
      >
        {/* Back to Collection Button */}
        <button
          type="button"
          onClick={onClose}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 14px',
            borderRadius: 'var(--radius-pill)',
            border: '1px solid var(--gold-border-strong)',
            background: '#FFFDF8',
            color: 'var(--ink-espresso)',
            fontSize: '0.78rem',
            fontWeight: 600,
            letterSpacing: '0.04em',
            cursor: 'pointer',
          }}
        >
          <ArrowLeft size={15} color="#8E6522" />
          <span>Back to Collection</span>
        </button>

        {/* One-by-One Model Switcher */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(239, 225, 202, 0.65)',
            padding: '4px 6px',
            borderRadius: 'var(--radius-pill)',
            border: '1px solid var(--gold-border)',
          }}
        >
          <button
            type="button"
            onClick={() => onSelectDesign(prevDesign.id)}
            aria-label={`Previous model: ${prevDesign.name}`}
            title={`Previous: ${prevDesign.name}`}
            style={stepBtnStyle}
          >
            <ChevronLeft size={16} />
          </button>

          <LottieCrest color="#B98E44" size={22} />

          <label htmlFor="wedora-model-select" style={{ display: 'none' }}>
            Select Wedding Model
          </label>
          <select
            id="wedora-model-select"
            value={design.id}
            onChange={(e) => onSelectDesign(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              fontFamily: 'var(--font-display)',
              fontSize: '0.78rem',
              fontWeight: 600,
              color: 'var(--ink-espresso)',
              padding: '4px 6px',
              cursor: 'pointer',
              outline: 'none',
            }}
          >
            {designs.map((d) => (
              <option key={d.id} value={d.id}>
                {d.number} / {String(designs.length).padStart(2, '0')} — {d.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => onSelectDesign(nextDesign.id)}
            aria-label={`Next model: ${nextDesign.name}`}
            title={`Next: ${nextDesign.name}`}
            style={stepBtnStyle}
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Right Controls: Viewport Toggle + WhatsApp Customize */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Mobile vs Fullscreen Toggle (Desktop only) */}
          <div
            className="preview-device-toggle"
            style={{
              display: 'inline-flex',
              padding: '3px',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--gold-border)',
              background: '#FFFDF8',
            }}
          >
            <button
              type="button"
              onClick={() => setViewportMode('desktop')}
              title="Fullscreen view"
              aria-label="Desktop full view"
              style={{
                padding: '6px 9px',
                borderRadius: '999px',
                border: 'none',
                background: viewportMode === 'desktop' ? 'var(--bg-parchment)' : 'transparent',
                color: viewportMode === 'desktop' ? 'var(--ink-espresso)' : 'var(--ink-soft)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Monitor size={14} />
            </button>
            <button
              type="button"
              onClick={() => setViewportMode('mobile')}
              title="Mobile phone preview"
              aria-label="Mobile phone view"
              style={{
                padding: '6px 9px',
                borderRadius: '999px',
                border: 'none',
                background: viewportMode === 'mobile' ? 'var(--bg-parchment)' : 'transparent',
                color: viewportMode === 'mobile' ? 'var(--ink-espresso)' : 'var(--ink-soft)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Smartphone size={14} />
            </button>
          </div>

          <a
            href={getWedoraWhatsappUrl(`${design.number} – ${design.name}`)}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 15px',
              borderRadius: 'var(--radius-pill)',
              background: 'var(--gold-gradient)',
              color: '#FFFDF8',
              fontSize: '0.76rem',
              fontWeight: 600,
              letterSpacing: '0.06em',
              textDecoration: 'none',
              boxShadow: '0 4px 14px rgba(185, 142, 68, 0.3)',
            }}
          >
            <MessageCircle size={14} />
            <span>Choose This Style</span>
          </a>
        </div>
      </header>

      {/* Scrollable Invitation Canvas */}
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflowY: 'auto',
          display: 'flex',
          justifyContent: 'center',
          background:
            viewportMode === 'mobile'
              ? 'radial-gradient(circle at center, #35271D 0%, #16100B 100%)'
              : 'transparent',
          padding: viewportMode === 'mobile' ? '22px 12px 32px' : '0',
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={design.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            style={{
              width: viewportMode === 'mobile' ? 'min(410px, 100%)' : '100%',
              minHeight: viewportMode === 'mobile' ? 'auto' : '100%',
              height:
                viewportMode === 'mobile'
                  ? '100%'
                  : design.isExternalLive && viewportMode === 'desktop'
                    ? '100%'
                    : 'auto',
              borderRadius: viewportMode === 'mobile' ? '32px' : '0',
              overflow: viewportMode === 'mobile' ? 'hidden auto' : 'visible',
              border: viewportMode === 'mobile' ? '6px solid #2A1E16' : 'none',
              boxShadow:
                viewportMode === 'mobile'
                  ? '0 32px 80px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(214, 176, 106, 0.45)'
                  : 'none',
              background: '#FAF4EB',
            }}
          >
            {ActiveTemplate && (
              <ActiveTemplate
                externalUrl={design.externalUrl}
                standaloneUrl={design.standaloneUrl}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Floating Model Step Bar for Effortless One-by-One Exploration */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          padding: '8px 16px',
          background: 'rgba(28, 20, 14, 0.94)',
          borderTop: '1px solid rgba(185, 142, 68, 0.32)',
          color: '#F2DFB4',
          fontSize: '0.75rem',
        }}
      >
        <button
          type="button"
          onClick={() => onSelectDesign(prevDesign.id)}
          className="preview-bottom-step"
          style={bottomNavBtnStyle}
        >
          <ChevronLeft size={14} style={{ flexShrink: 0 }} />
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>Prev: {prevDesign.name}</span>
        </button>

        {/* Dot Indicators */}
        <div className="preview-dots" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {designs.map((d) => {
            const active = d.id === design.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => onSelectDesign(d.id)}
                title={`Design ${d.number}: ${d.name}`}
                aria-label={`Jump to Design ${d.number}: ${d.name}`}
                style={{
                  width: active ? '22px' : '8px',
                  height: '8px',
                  borderRadius: '999px',
                  border: 'none',
                  background: active ? '#E8CA89' : 'rgba(242, 223, 180, 0.3)',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onSelectDesign(nextDesign.id)}
          className="preview-bottom-step"
          style={bottomNavBtnStyle}
        >
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>Next: {nextDesign.name}</span>
          <ChevronRight size={14} style={{ flexShrink: 0 }} />
        </button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .preview-device-toggle {
            display: none !important;
          }
          .preview-dots {
            display: none !important;
          }
        }
        @media (max-width: 520px) {
          .preview-bottom-step {
            max-width: 44vw;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            padding: 6px 10px !important;
            font-size: 0.7rem !important;
          }
        }
      `}</style>
    </div>
  );
}

const stepBtnStyle = {
  width: '30px',
  height: '30px',
  borderRadius: '50%',
  border: 'none',
  background: '#FFFDF8',
  color: '#3A281C',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  boxShadow: '0 2px 6px rgba(58, 40, 28, 0.08)',
};

const bottomNavBtnStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  background: 'rgba(255, 255, 255, 0.06)',
  border: '1px solid rgba(214, 176, 106, 0.3)',
  color: '#F2DFB4',
  padding: '6px 12px',
  borderRadius: '999px',
  fontSize: '0.73rem',
  fontWeight: 500,
  cursor: 'pointer',
};
