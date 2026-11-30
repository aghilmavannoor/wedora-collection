import React from 'react';
import { DESIGN_CATEGORIES } from '../data/designs';

export default function CategoryFilter({
  activeCategory,
  onSelectCategory,
  categoryCounts,
}) {
  return (
    <div
      role="tablist"
      aria-label="Wedding Invitation Categories"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '10px',
        marginBottom: '38px',
      }}
    >
      {DESIGN_CATEGORIES.map((category) => {
        const isActive = activeCategory === category;
        const count = categoryCounts[category] ?? 0;

        return (
          <button
            key={category}
            role="tab"
            aria-selected={isActive}
            type="button"
            onClick={() => onSelectCategory(category)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 20px',
              borderRadius: 'var(--radius-pill)',
              border: isActive
                ? '1px solid transparent'
                : '1px solid var(--gold-border)',
              background: isActive
                ? 'var(--gold-gradient)'
                : 'rgba(255, 253, 248, 0.85)',
              color: isActive ? '#FFFDF8' : 'var(--ink-charcoal)',
              fontSize: '0.82rem',
              fontWeight: 600,
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              boxShadow: isActive
                ? '0 8px 22px rgba(185, 142, 68, 0.3)'
                : '0 2px 8px rgba(58, 40, 28, 0.04)',
              transition: 'all 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.borderColor = 'var(--gold-base)';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.borderColor = 'var(--gold-border)';
                e.currentTarget.style.transform = 'translateY(0)';
              }
            }}
          >
            <span>{category}</span>
            <span
              style={{
                fontSize: '0.7rem',
                padding: '2px 7px',
                borderRadius: '999px',
                background: isActive
                  ? 'rgba(255, 255, 255, 0.24)'
                  : 'rgba(185, 142, 68, 0.12)',
                color: isActive ? '#FFFDF8' : 'var(--gold-deep)',
              }}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
