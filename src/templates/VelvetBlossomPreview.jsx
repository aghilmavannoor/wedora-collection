import React, { useState } from 'react';
import { ExternalLink, RefreshCw, Sparkles } from 'lucide-react';
import VelvetBlossomInvitation from './velvet-blossom/components/VelvetBlossomInvitation';
import { INVITATION_CONFIG } from './velvet-blossom/data/invitationConfig';
import './velvet-blossom/styles/invitation.css';

/**
 * Design 02 — Velvet Blossom
 * Renders inside WEDORA PreviewStage AND links directly to its own standalone URL (/velvet-blossom/).
 */
export default function VelvetBlossomPreview({ standaloneUrl = '/velvet-blossom/' }) {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <div style={{ position: 'relative', width: '100%', background: '#1B0B18' }}>
      {/* Slim Standalone URL Bar matching WEDORA Preview Standards */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          padding: '8px 16px',
          background: 'rgba(34, 15, 31, 0.96)',
          borderBottom: '1px solid rgba(228, 187, 168, 0.28)',
          color: '#F4EAE3',
          fontSize: '0.75rem',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={13} color="#E4BBA8" />
          <span style={{ letterSpacing: '0.05em' }}>
            Standalone Invitation URL: <strong>{standaloneUrl}</strong>
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '4px 10px',
              borderRadius: '999px',
              border: '1px solid rgba(228, 187, 168, 0.45)',
              background: 'transparent',
              color: '#F4EAE3',
              fontSize: '0.72rem',
              cursor: 'pointer',
            }}
          >
            <RefreshCw size={11} />
            <span>Replay Curtain</span>
          </button>

          <a
            href={standaloneUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '4px 11px',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, #E4BBA8, #C58B72)',
              color: '#1B0B18',
              fontSize: '0.72rem',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            <span>Open Standalone URL</span>
            <ExternalLink size={11} />
          </a>
        </div>
      </div>

      <VelvetBlossomInvitation
        key={replayKey}
        config={INVITATION_CONFIG}
        assetBase="/images/design02"
        embedded
      />
    </div>
  );
}
