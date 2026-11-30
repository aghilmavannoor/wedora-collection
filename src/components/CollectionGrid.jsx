import React from 'react';
import { Play } from 'lucide-react';
import CategoryFilter from './CategoryFilter';
import InvitationCard from './InvitationCard';

export default function CollectionGrid({
  designs,
  activeCategory,
  onSelectCategory,
  categoryCounts,
  onPreviewDesign,
  onStartTour,
}) {
  return (
    <section
      id="collection"
      style={{
        position: 'relative',
        zIndex: 1,
        maxWidth: '1280px',
        margin: '0 auto',
        padding: 'clamp(48px, 6vw, 84px) 20px clamp(56px, 7vw, 92px)',
      }}
    >
      {/* Section Header */}
      <div style={{ textAlign: 'center', marginBottom: '34px' }}>
        <span
          style={{
            display: 'inline-block',
            fontSize: '0.74rem',
            fontWeight: 600,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--gold-deep)',
            marginBottom: '8px',
          }}
        >
          Curated Digital Invitations
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-editorial)',
            fontSize: 'clamp(1.75rem, 3.6vw, 2.6rem)',
            fontWeight: 500,
            color: 'var(--ink-espresso)',
            marginBottom: '10px',
          }}
        >
          Signature Wedding{' '}
          <span
            className="gold-foil-script"
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.3rem)', padding: '0 4px' }}
          >
            Models
          </span>
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.16rem',
            fontStyle: 'italic',
            color: 'var(--ink-muted)',
            maxWidth: '600px',
            margin: '0 auto 18px',
          }}
        >
          Click any model to experience its full live invitation, or launch the guided showcase to preview them one by one.
        </p>

        <button
          type="button"
          onClick={onStartTour}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 18px',
            borderRadius: 'var(--radius-pill)',
            border: '1px dashed var(--gold-border-strong)',
            background: 'rgba(255, 253, 248, 0.72)',
            color: 'var(--gold-deep)',
            fontSize: '0.76rem',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            transition: 'all 0.25s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--bg-parchment)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 253, 248, 0.72)';
          }}
        >
          <Play size={12} fill="currentColor" />
          <span>Start One-by-One Live Walkthrough ({designs.length} models shown)</span>
        </button>
      </div>

      {/* Interactive Category Filters */}
      <CategoryFilter
        activeCategory={activeCategory}
        onSelectCategory={onSelectCategory}
        categoryCounts={categoryCounts}
      />

      {/* Responsive Invitation Cards Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 272px), 1fr))',
          gap: '26px',
        }}
      >
        {designs.map((design, idx) => (
          <InvitationCard
            key={design.id}
            design={design}
            index={idx}
            onPreview={onPreviewDesign}
          />
        ))}
      </div>
    </section>
  );
}
